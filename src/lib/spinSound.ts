/**
 * Synthesizes a wheel-of-fortune "ratchet" sound with the Web Audio API — a
 * series of clicks that spread apart as the wheel decelerates, matching the
 * CSS ease-out. No audio asset needed, and it stays in sync with the spin.
 *
 * Must be started from (or just after) a user gesture — the Spin button click
 * qualifies. Returns a canceller that stops the sound and frees the context.
 */
export function playSpinTicks(durationMs: number, ticks: number): () => void {
  const AudioCtx =
    window.AudioContext ||
    (window as unknown as { webkitAudioContext?: typeof AudioContext })
      .webkitAudioContext
  if (!AudioCtx) return () => {}

  const ctx = new AudioCtx()
  void ctx.resume()

  const start = ctx.currentTime + 0.02
  const dur = durationMs / 1000

  for (let k = 1; k <= ticks; k++) {
    // easeOutCubic: the wheel reaches progress p = k/ticks at time t below,
    // so clicks bunch up early and stretch out as it slows.
    const p = k / ticks
    const t = 1 - Math.pow(1 - p, 1 / 3)
    scheduleClick(ctx, start + t * dur, p)
  }

  const timer = setTimeout(() => void ctx.close().catch(() => {}), durationMs + 400)
  return () => {
    clearTimeout(timer)
    void ctx.close().catch(() => {})
  }
}

/** One short peg "click". Pitch and volume ease down as the wheel slows. */
function scheduleClick(ctx: AudioContext, when: number, p: number) {
  const osc = ctx.createOscillator()
  const gain = ctx.createGain()

  osc.type = 'square'
  osc.frequency.value = 1000 - p * 400 // drops from ~1000Hz to ~600Hz

  const peak = 0.16 * (1 - p * 0.4) // slightly softer near the end
  gain.gain.setValueAtTime(0.0001, when)
  gain.gain.exponentialRampToValueAtTime(peak, when + 0.001)
  gain.gain.exponentialRampToValueAtTime(0.0001, when + 0.03)

  osc.connect(gain).connect(ctx.destination)
  osc.start(when)
  osc.stop(when + 0.04)
}
