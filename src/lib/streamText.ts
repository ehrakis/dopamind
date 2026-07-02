/**
 * Reveals a full string word-by-word to fake an LLM streaming its answer.
 *
 * `onChunk` is called with the growing partial text. Returns a promise that
 * resolves once the whole string has been revealed.
 */
export async function streamText(
  full: string,
  onChunk: (partial: string) => void,
  opts: { minDelay?: number; maxDelay?: number } = {},
): Promise<void> {
  const { minDelay = 20, maxDelay = 70 } = opts
  // Split on spaces but keep newlines attached so paragraph breaks survive.
  const tokens = full.match(/\S+\s*/g) ?? []
  let partial = ''
  for (const token of tokens) {
    partial += token
    onChunk(partial)
    const delay = Math.floor(Math.random() * (maxDelay - minDelay + 1)) + minDelay
    await new Promise((r) => setTimeout(r, delay))
  }
  onChunk(full)
}
