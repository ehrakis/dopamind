import type { Message } from '../types'

/**
 * Persists the meaningful app state to localStorage so a returning user (same
 * browser + machine) picks up where they left off. Transient UI state
 * (thinking, streaming, video, narration) is intentionally NOT persisted.
 */
export interface PersistedState {
  tokens: number
  coins: number
  spinMeter: number
  messages: Message[]
}

const STORAGE_KEY = 'dopamind:v1'

export const DEFAULT_TOKENS = 1000

/** Read saved state, or null if absent/corrupt/unavailable. */
export function loadState(): PersistedState | null {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return null
    const parsed = JSON.parse(raw) as Partial<PersistedState>
    return {
      tokens: typeof parsed.tokens === 'number' ? parsed.tokens : DEFAULT_TOKENS,
      coins: typeof parsed.coins === 'number' ? parsed.coins : 0,
      spinMeter: typeof parsed.spinMeter === 'number' ? parsed.spinMeter : 0,
      // Never restore a message as still-streaming (would show a stuck caret).
      messages: Array.isArray(parsed.messages)
        ? parsed.messages.map((m) => ({ ...m, streaming: false }))
        : [],
    }
  } catch {
    return null
  }
}

/** Write state, stripping the transient `streaming` flag. Failures are ignored. */
export function saveState(state: PersistedState): void {
  try {
    const clean: PersistedState = {
      ...state,
      messages: state.messages.map((m) =>
        m.streaming ? { ...m, streaming: false } : m,
      ),
    }
    localStorage.setItem(STORAGE_KEY, JSON.stringify(clean))
  } catch {
    // storage full or disabled — nothing we can do, just don't crash
  }
}
