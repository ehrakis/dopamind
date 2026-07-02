import { generateBullshit } from '../generateBullshit'
import type { AnswerProvider } from './types'

/** Wraps the synchronous lorem generator in the async provider shape. */
export const loremProvider: AnswerProvider = async (userInput) => {
  return { text: generateBullshit(userInput) }
}
