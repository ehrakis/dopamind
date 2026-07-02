/** One slice of the fortune wheel shown when the 0/500 meter fills up. */
export type WheelOutcome =
  | { kind: 'tokens'; delta: number; label: string; color: string }
  | { kind: 'coins'; amount: number; label: string; color: string }
  | { kind: 'timeout'; seconds: number; label: string; color: string }
  | { kind: 'bankrupt'; label: string; color: string }

/**
 * The slices, in the order they appear around the wheel (clockwise from the
 * top pointer). Good/bad are interleaved so it looks fair. Dopacoins (gold)
 * can only be won here.
 */
export const WHEEL_SEGMENTS: WheelOutcome[] = [
  { kind: 'coins', amount: 50, label: '+50 🪙', color: '#e0a80d' },
  { kind: 'tokens', delta: -50, label: '−50', color: '#e5484d' },
  { kind: 'tokens', delta: 100, label: '+100', color: '#2ea043' },
  { kind: 'timeout', seconds: 20, label: '20s wait', color: '#8957e5' },
  { kind: 'coins', amount: 50, label: '+50 🪙', color: '#f0b429' },
  { kind: 'tokens', delta: -100, label: '−100', color: '#da3633' },
  { kind: 'coins', amount: 50, label: '+50 🪙', color: '#c68a06' },
  { kind: 'timeout', seconds: 60, label: '60s wait', color: '#6e40c9' },
  { kind: 'tokens', delta: -500, label: '−500', color: '#b62324' },
  { kind: 'bankrupt', label: 'BANKRUPT', color: '#0d1117' },
]

export function randomSegmentIndex(): number {
  return Math.floor(Math.random() * WHEEL_SEGMENTS.length)
}
