/**
 * Silly grey status lines shown under the "thinking" indicator on medium/high,
 * mimicking how a real agent narrates the sub-tasks it's spawning.
 */
const PHRASES = [
  'Asking a hamster',
  'Consulting the void',
  'Bribing a neuron',
  'Shaking the magic 8-ball',
  'Waking up the intern',
  'Rummaging through couch cushions',
  'Rolling a d20',
  'Summoning vibes',
  'Reticulating splines',
  'Pretending to reason',
  'Interrogating a goldfish',
  'Checking the horoscope',
]

export function randomThinkingPhrase(): string {
  return PHRASES[Math.floor(Math.random() * PHRASES.length)]
}
