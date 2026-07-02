import type { AnswerProvider, AnswerResult } from './types'

/**
 * Pulls a random Wikipedia article's intro as the "answer". We ignore the
 * user's input entirely — maximally absurd, and it keeps the call to a single
 * request. `origin=*` enables anonymous CORS so no backend is needed.
 *
 * Throws on any network/parse failure so the caller can show an error reply.
 */
const ENDPOINT =
  'https://en.wikipedia.org/w/api.php?format=json&origin=*' +
  '&action=query&generator=random&grnnamespace=0&grnlimit=1' +
  '&prop=extracts&exintro=1&explaintext=1&exchars=1500'

interface WikiPage {
  pageid: number
  title: string
  extract?: string
}

interface WikiResponse {
  query?: { pages?: Record<string, WikiPage> }
}

export const wikipediaProvider: AnswerProvider = async (
  _userInput,
  signal,
): Promise<AnswerResult> => {
  const res = await fetch(ENDPOINT, { signal })
  if (!res.ok) throw new Error(`Wikipedia responded ${res.status}`)

  const data: WikiResponse = await res.json()
  const pages = data.query?.pages
  const page = pages ? Object.values(pages)[0] : undefined
  const text = page?.extract?.trim()

  if (!page || !text) throw new Error('Wikipedia returned no usable content')

  return {
    text,
    source: {
      title: page.title,
      url: `https://en.wikipedia.org/?curid=${page.pageid}`,
    },
  }
}
