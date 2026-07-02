import type { Message as MessageType } from '../types'

interface MessageProps {
  message: MessageType
}

export function Message({ message }: MessageProps) {
  const isUser = message.role === 'user'
  return (
    <div className={`msg msg--${message.role}`}>
      <div className="msg-avatar">{isUser ? '🙂' : message.error ? '⚠️' : '🧠'}</div>
      <div className={`msg-bubble${message.error ? ' msg-bubble--error' : ''}`}>
        {message.content.split('\n\n').map((para, i) => (
          <p key={i}>{para}</p>
        ))}
        {message.streaming && <span className="caret" />}
        {!message.streaming && message.source && (
          <div className="msg-source">
            Source:{' '}
            <a href={message.source.url} target="_blank" rel="noreferrer">
              Wikipedia — {message.source.title}
            </a>
          </div>
        )}
      </div>
    </div>
  )
}
