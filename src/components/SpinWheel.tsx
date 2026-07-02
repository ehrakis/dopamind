import { useEffect, useRef, useState } from 'react'
import Button from '@mui/material/Button'
import {
  WHEEL_SEGMENTS,
  randomSegmentIndex,
  type WheelOutcome,
} from '../lib/wheel'
import { playSpinTicks } from '../lib/spinSound'

interface SpinWheelProps {
  /** Called with the landed slice once the user collects the result. */
  onResult: (outcome: WheelOutcome) => void
}

const SEG = WHEEL_SEGMENTS.length
const SLICE = 360 / SEG // degrees per slice
const SPINS = 6 // full turns before landing
const SPIN_MS = 4500 // MUST match the CSS transition duration on .wheel

/** Build the conic-gradient for the coloured slices, centred on the top. */
function conic(): string {
  const stops = WHEEL_SEGMENTS.map((s, i) => {
    const start = i * SLICE
    const end = (i + 1) * SLICE
    return `${s.color} ${start}deg ${end}deg`
  }).join(', ')
  // -SLICE/2 so slice 0 is centred under the top pointer.
  return `conic-gradient(from ${-SLICE / 2}deg, ${stops})`
}

export function SpinWheel({ onResult }: SpinWheelProps) {
  const [rotation, setRotation] = useState(0)
  const [landed, setLanded] = useState<WheelOutcome | null>(null)
  const targetRef = useRef<number>(-1)
  const stopSoundRef = useRef<(() => void) | null>(null)

  // Kick off the spin shortly after mount so the transition animates.
  useEffect(() => {
    const i = randomSegmentIndex()
    targetRef.current = i
    // Bring slice i's centre (at i*SLICE from top) up to the pointer.
    const dest = SPINS * 360 - i * SLICE
    const ticks = Math.max(1, Math.round(dest / SLICE)) // slices passing the pointer
    const t = setTimeout(() => {
      setRotation(dest)
      stopSoundRef.current = playSpinTicks(SPIN_MS, ticks)
    }, 250)
    return () => {
      clearTimeout(t)
      stopSoundRef.current?.()
    }
  }, [])

  const handleEnd = () => {
    if (targetRef.current >= 0 && !landed) {
      setLanded(WHEEL_SEGMENTS[targetRef.current])
    }
  }

  return (
    <div className="modal-overlay">
      <div className="wheel-modal" role="dialog" aria-modal="true">
        <h2 className="modal-title">🎡 Bonus spin!</h2>
        <p className="modal-body">You filled the meter. Let fate decide.</p>

        <div className="wheel-wrap">
          <div className="wheel-pointer" />
          <div
            className="wheel"
            style={{
              background: conic(),
              transform: `rotate(${rotation}deg)`,
            }}
            onTransitionEnd={handleEnd}
          >
            {WHEEL_SEGMENTS.map((s, i) => (
              <span
                key={i}
                className="wheel-label"
                style={{
                  transform: `translate(-50%, -50%) rotate(${i * SLICE}deg) translateY(-108px) rotate(90deg)`,
                }}
              >
                {s.label}
              </span>
            ))}
          </div>
        </div>

        {landed ? (
          <div className="wheel-result">
            <div className="wheel-result-label">{landed.label}</div>
            <Button
              variant="contained"
              fullWidth
              onClick={() => onResult(landed)}
            >
              {landed.kind === 'timeout' ? 'Serve the timeout' : 'Collect'}
            </Button>
          </div>
        ) : (
          <p className="modal-hint">Spinning…</p>
        )}
      </div>
    </div>
  )
}
