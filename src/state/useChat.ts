import { useCallback, useEffect, useRef, useState } from 'react'
import type { Message } from '../types'
import { streamText } from '../lib/streamText'
import { THINKING_LEVELS, type ThinkingLevel } from '../lib/thinkingLevels'
import { randomThinkingPhrase } from '../lib/thinkingPhrases'
import { getProvider } from '../lib/providers'
import { randomBrainrotId } from '../lib/brainrotVideos'
import { speak, stopSpeaking } from '../lib/speak'
import { loadState, saveState } from '../lib/storage'

const STARTING_TOKENS = 1000
/** Tokens spent needed to earn a bonus wheel spin. */
export const SPIN_METER_MAX = 500

const OUT_OF_TOKENS_MESSAGE =
  "⚠️ Error 429: Token balance depleted. You've run out of tokens — hit Refill to reset your dopamine sensor and keep the content flowing."

const FETCH_FAILED_MESSAGE =
  '⚠️ Error 503: upstream model unreachable. Give it another shot in a moment.'

function newId(): string {
  return Math.random().toString(36).slice(2) + Date.now().toString(36)
}

/** Random base "token cost", scaled by the thinking level's multiplier. */
function messageCost(multiplier: number): number {
  const base = Math.floor(Math.random() * 18) + 8 // 8–25
  return base * multiplier
}

export function useChat() {
  // Restore persisted state once (or fall back to defaults for a fresh user).
  const [initial] = useState(loadState)

  const [messages, setMessages] = useState<Message[]>(initial?.messages ?? [])
  const [tokens, setTokens] = useState<number>(initial?.tokens ?? STARTING_TOKENS)
  // Dopacoins: a premium currency only won on the wheel.
  const [coins, setCoins] = useState(initial?.coins ?? 0)
  const [isThinking, setIsThinking] = useState(false)
  const [thinkingStatus, setThinkingStatus] = useState<string | null>(null)
  const [thinkingVideoId, setThinkingVideoId] = useState<string | null>(null)
  // Gacha meter: fills with tokens spent up to SPIN_METER_MAX, then the user
  // may click the sidebar button to spin the wheel.
  const [spinMeter, setSpinMeter] = useState(initial?.spinMeter ?? 0)
  const spinMeterRef = useRef(initial?.spinMeter ?? 0)
  const busy = useRef(false)
  // In-flight provider fetch, aborted on newChat / unmount.
  const abortRef = useRef<AbortController | null>(null)
  // Mirror of `tokens` so `send` can read the latest balance without stale closures.
  const tokensRef = useRef(tokens)
  useEffect(() => {
    tokensRef.current = tokens
  }, [tokens])

  // Persist to localStorage, debounced so word-by-word streaming coalesces
  // into a single write instead of one per revealed word.
  useEffect(() => {
    const id = setTimeout(() => {
      saveState({ tokens, coins, spinMeter, messages })
    }, 400)
    return () => clearTimeout(id)
  }, [tokens, coins, spinMeter, messages])

  const send = useCallback(async (text: string, level: ThinkingLevel) => {
    const trimmed = text.trim()
    if (!trimmed || busy.current) return
    busy.current = true

    // Cut off any narration still reading the previous answer.
    stopSpeaking()

    const config = THINKING_LEVELS[level]

    const userMsg: Message = { id: newId(), role: 'user', content: trimmed }
    setMessages((prev) => [...prev, userMsg])

    // Out of tokens: no real answer, just a red error reply. No tokens spent.
    if (tokensRef.current <= 0) {
      setMessages((prev) => [
        ...prev,
        { id: newId(), role: 'ai', content: OUT_OF_TOKENS_MESSAGE, error: true },
      ])
      busy.current = false
      return
    }

    // Fake "thinking" pause — longer the deeper the thinking level.
    setIsThinking(true)
    if (config.showVideo) setThinkingVideoId(randomBrainrotId())
    const think =
      config.thinkMinMs + Math.random() * (config.thinkMaxMs - config.thinkMinMs)

    let statusTimer: ReturnType<typeof setInterval> | undefined
    if (config.showStatus) {
      // Cycle silly grey "sub-agent" status lines while it pretends to work.
      setThinkingStatus(randomThinkingPhrase())
      statusTimer = setInterval(
        () => setThinkingStatus(randomThinkingPhrase()),
        1400,
      )
    }

    // Fetch the real content in parallel with the fake pause, so the network
    // latency hides behind the thinking time.
    const controller = new AbortController()
    abortRef.current = controller
    const provider = getProvider(config.source)

    const stopThinking = () => {
      if (statusTimer) clearInterval(statusTimer)
      setThinkingStatus(null)
      setThinkingVideoId(null)
      setIsThinking(false)
    }

    let result: Awaited<ReturnType<typeof provider>>
    try {
      const [, res] = await Promise.all([
        new Promise((r) => setTimeout(r, think)),
        provider(trimmed, controller.signal),
      ])
      result = res
    } catch (err) {
      // Aborted (new chat / unmount): bail quietly, no error bubble.
      if (controller.signal.aborted) {
        stopThinking()
        busy.current = false
        return
      }
      stopThinking()
      setMessages((prev) => [
        ...prev,
        { id: newId(), role: 'ai', content: FETCH_FAILED_MESSAGE, error: true },
      ])
      busy.current = false
      return
    } finally {
      abortRef.current = null
    }

    // Only charge tokens once we actually have content to deliver.
    const cost = messageCost(config.costMultiplier)
    setTokens((t) => Math.max(0, t - cost))

    // Feed the gacha meter with the tokens spent, capped at max.
    spinMeterRef.current = Math.min(SPIN_METER_MAX, spinMeterRef.current + cost)
    setSpinMeter(spinMeterRef.current)

    stopThinking()

    const aiId = newId()
    setMessages((prev) => [
      ...prev,
      {
        id: aiId,
        role: 'ai',
        content: '',
        streaming: true,
        source: result.source,
      },
    ])

    // Read the answer aloud while the typewriter reveals it.
    speak(result.text)

    await streamText(result.text, (partial) => {
      setMessages((prev) =>
        prev.map((m) => (m.id === aiId ? { ...m, content: partial } : m)),
      )
    })

    setMessages((prev) =>
      prev.map((m) => (m.id === aiId ? { ...m, streaming: false } : m)),
    )
    busy.current = false
  }, [])

  const newChat = useCallback(() => {
    abortRef.current?.abort()
    stopSpeaking()
    setMessages([])
  }, [])

  const refill = useCallback(() => {
    setTokens(STARTING_TOKENS)
  }, [])

  /** Apply a wheel token reward/penalty, floored at zero. */
  const adjustTokens = useCallback((delta: number) => {
    setTokens((t) => Math.max(0, t + delta))
  }, [])

  /** Wheel "bankrupt": wipe the token balance (Dopacoins are safe). */
  const bankrupt = useCallback(() => {
    setTokens(0)
  }, [])

  /** Award Dopacoins from the wheel. */
  const addCoins = useCallback((amount: number) => {
    setCoins((c) => c + amount)
  }, [])

  /** Empty the meter after a spin. */
  const resetSpinMeter = useCallback(() => {
    spinMeterRef.current = 0
    setSpinMeter(0)
  }, [])

  // Abort any in-flight fetch and stop narration when the hook unmounts.
  useEffect(
    () => () => {
      abortRef.current?.abort()
      stopSpeaking()
    },
    [],
  )

  return {
    messages,
    tokens,
    coins,
    isThinking,
    thinkingStatus,
    thinkingVideoId,
    spinMeter,
    send,
    newChat,
    refill,
    adjustTokens,
    bankrupt,
    addCoins,
    resetSpinMeter,
  }
}
