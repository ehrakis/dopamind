/** The text of a fake answer, plus an optional source to cite. */
export interface AnswerResult {
  text: string
  source?: { title: string; url: string }
}

/**
 * Produces a full answer STRING (async). Streaming/presentation is handled
 * elsewhere. Providers may throw — the caller decides how to surface failures.
 */
export type AnswerProvider = (
  userInput: string,
  signal: AbortSignal,
) => Promise<AnswerResult>
