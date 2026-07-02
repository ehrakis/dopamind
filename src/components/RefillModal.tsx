import { useEffect, useRef, useState } from 'react'

interface RefillModalProps {
  /** Called once the timer reaches zero. */
  onComplete: () => void
  /** Countdown length in seconds. Defaults to the 60s refill reset. */
  seconds?: number
  title?: string
  body?: string
}

const DEFAULT_SECONDS = 60
const DEFAULT_TITLE = 'Resetting your dopamine sensor…'
const DEFAULT_BODY =
  'Your receptors are saturated. Please wait while we recalibrate them so you can properly enjoy more content.'

export function RefillModal({
  onComplete,
  seconds = DEFAULT_SECONDS,
  title = DEFAULT_TITLE,
  body = DEFAULT_BODY,
}: RefillModalProps) {
  const [remaining, setRemaining] = useState(seconds)
  const done = useRef(false)

  // Tick the countdown down once per second.
  useEffect(() => {
    const id = setInterval(() => {
      setRemaining((r) => Math.max(0, r - 1))
    }, 1000)
    return () => clearInterval(id)
  }, [])

  // Fire the completion callback exactly once when the timer hits zero.
  useEffect(() => {
    if (remaining <= 0 && !done.current) {
      done.current = true
      onComplete()
    }
  }, [remaining, onComplete])

  // Every spacebar press shaves a second off the wait.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.code === 'Space' || e.key === ' ') {
        e.preventDefault()
        setRemaining((r) => Math.max(0, r - 1))
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  return (
    <div className="modal-overlay">
      <div className="modal" role="dialog" aria-modal="true">
        <div className="modal-mark">🧠</div>
        <h2 className="modal-title">{title}</h2>
        <p className="modal-body">{body}</p>

        <div className="modal-timer">{remaining}s</div>

        <p className="modal-hint">
          💡 Press <kbd>Space</kbd> to shave <strong>−1 second</strong> off per
          press.
        </p>
      </div>
    </div>
  )
}
