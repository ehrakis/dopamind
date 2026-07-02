export type ThinkingLevel = 'low' | 'medium' | 'high'

/** Where a level pulls its "answer" content from. */
export type AnswerSource = 'lorem' | 'wikipedia'

export interface ThinkingConfig {
  label: string
  /** Range of the fake "thinking" pause before the reply streams in. */
  thinkMinMs: number
  thinkMaxMs: number
  /** Multiplies the base per-message token cost. */
  costMultiplier: number
  /** Show the rotating grey "sub-agent" status line while thinking. */
  showStatus: boolean
  /** Which provider produces the reply text. */
  source: AnswerSource
  /** Play a brainrot short in the assistant slot while it "thinks". */
  showVideo: boolean
}

/**
 * Ordered from shallowest to deepest. Deeper = longer thinking + more tokens.
 * The `source`/`showVideo` fields branch the actual response behavior.
 */
export const THINKING_LEVELS: Record<ThinkingLevel, ThinkingConfig> = {
  low: {
    label: 'Low',
    thinkMinMs: 1000,
    thinkMaxMs: 2000,
    costMultiplier: 1,
    showStatus: false,
    source: 'lorem',
    showVideo: false,
  },
  medium: {
    label: 'Medium',
    thinkMinMs: 2000,
    thinkMaxMs: 5000,
    costMultiplier: 3,
    showStatus: true,
    source: 'wikipedia',
    showVideo: false,
  },
  high: {
    label: 'High',
    thinkMinMs: 10000,
    thinkMaxMs: 20000,
    costMultiplier: 6,
    showStatus: true,
    source: 'wikipedia',
    showVideo: true,
  },
}

/** Display order for the dropdown. */
export const THINKING_ORDER: ThinkingLevel[] = ['low', 'medium', 'high']
