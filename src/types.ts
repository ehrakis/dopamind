export type Role = 'user' | 'ai'

export interface Message {
  id: string
  role: Role
  content: string
  /** true while the typewriter effect is still revealing the text */
  streaming?: boolean
  /** true for the red "out of tokens" / "model unavailable" error reply */
  error?: boolean
  /** optional "Source: Wikipedia — Title" citation shown under the reply */
  source?: { title: string; url: string }
}
