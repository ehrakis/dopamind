import { useEffect, useRef } from 'react'
import type { Message as MessageType } from '../types'
import { Message } from './Message'
import { InputBar } from './InputBar'
import { BrainrotPlayer } from './BrainrotPlayer'
import type { ThinkingLevel } from '../lib/thinkingLevels'

interface ChatAreaProps {
  messages: MessageType[]
  isThinking: boolean
  thinkingStatus: string | null
  thinkingVideoId: string | null
  onSend: (text: string, level: ThinkingLevel) => void
}

export function ChatArea({
  messages,
  isThinking,
  thinkingStatus,
  thinkingVideoId,
  onSend,
}: ChatAreaProps) {
  const bottomRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages, isThinking, thinkingStatus, thinkingVideoId])

  const empty = messages.length === 0

  return (
    <main className="chat">
      <div className="messages">
        {empty && (
          <div className="empty">
            <div className="empty-mark">🧠</div>
            <h1>Out of tokens? Not here.</h1>
            <p>Ask anything and get that sweet, meaningless AI dopamine.</p>
          </div>
        )}

        {messages.map((m) => (
          <Message key={m.id} message={m} />
        ))}

        {isThinking && (
          <div className="msg msg--ai">
            <div className="msg-avatar">🧠</div>
            <div className="msg-bubble">
              <span className="dots">
                <span />
                <span />
                <span />
              </span>
              {thinkingStatus && (
                <div className="thinking-status">{thinkingStatus}…</div>
              )}
              {thinkingVideoId && <BrainrotPlayer videoId={thinkingVideoId} />}
            </div>
          </div>
        )}

        <div ref={bottomRef} />
      </div>

      <InputBar onSend={onSend} disabled={isThinking} />
    </main>
  )
}
