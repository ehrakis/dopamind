import type { AnswerSource } from '../thinkingLevels'
import type { AnswerProvider } from './types'
import { loremProvider } from './lorem'
import { wikipediaProvider } from './wikipedia'

/** Maps a level's `source` to the provider that fulfils it. */
const PROVIDERS: Record<AnswerSource, AnswerProvider> = {
  lorem: loremProvider,
  wikipedia: wikipediaProvider,
}

export function getProvider(source: AnswerSource): AnswerProvider {
  return PROVIDERS[source]
}

export type { AnswerProvider, AnswerResult } from './types'
