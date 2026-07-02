/**
 * The star of the show: produces a fake AI answer with zero AI.
 *
 * This function is intentionally isolated. It only knows how to turn a user
 * input into a full response STRING. The word-by-word streaming is handled
 * elsewhere (see streamText.ts), so we can later swap the internals here —
 * templated buzzwords, echoing the user, markdown, etc. — without touching
 * any UI or streaming code.
 *
 * Phase 1 (now): lorem ipsum of a randomized length.
 */

const LOREM = [
  'lorem ipsum dolor sit amet consectetur adipiscing elit',
  'sed do eiusmod tempor incididunt ut labore et dolore magna aliqua',
  'ut enim ad minim veniam quis nostrud exercitation ullamco laboris',
  'nisi ut aliquip ex ea commodo consequat',
  'duis aute irure dolor in reprehenderit in voluptate velit esse',
  'cillum dolore eu fugiat nulla pariatur',
  'excepteur sint occaecat cupidatat non proident',
  'sunt in culpa qui officia deserunt mollit anim id est laborum',
  'at vero eos et accusamus et iusto odio dignissimos ducimus',
  'qui blanditiis praesentium voluptatum deleniti atque corrupti',
]

function pick<T>(arr: T[]): T {
  return arr[Math.floor(Math.random() * arr.length)]
}

function randInt(min: number, max: number): number {
  return Math.floor(Math.random() * (max - min + 1)) + min
}

function capitalize(s: string): string {
  return s.charAt(0).toUpperCase() + s.slice(1)
}

function makeSentence(): string {
  const parts = randInt(1, 3)
  const chunks: string[] = []
  for (let i = 0; i < parts; i++) chunks.push(pick(LOREM))
  return capitalize(chunks.join(', ')) + '.'
}

function makeParagraph(): string {
  const sentences = randInt(2, 4)
  const out: string[] = []
  for (let i = 0; i < sentences; i++) out.push(makeSentence())
  return out.join(' ')
}

// eslint-disable-next-line @typescript-eslint/no-unused-vars
export function generateBullshit(_userInput: string): string {
  const paragraphs = randInt(1, 3)
  const out: string[] = []
  for (let i = 0; i < paragraphs; i++) out.push(makeParagraph())
  return out.join('\n\n')
}
