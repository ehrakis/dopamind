/**
 * Thin wrapper over the browser's Web Speech API so the fake AI can read its
 * answer aloud. No dependency; works client-side. Speaking is triggered off
 * the Send gesture, so the browser's autoplay policy permits it.
 */

/** Read `text` aloud, cancelling anything currently being spoken. */
export function speak(text: string): void {
  const synth = window.speechSynthesis
  if (!synth || !text.trim()) return

  synth.cancel() // drop any previous utterance first
  const utterance = new SpeechSynthesisUtterance(text)
  utterance.rate = 1.25
  utterance.pitch = 1
  synth.speak(utterance)
}

/** Stop any in-progress narration (new chat, unmount, etc.). */
export function stopSpeaking(): void {
  window.speechSynthesis?.cancel()
}
