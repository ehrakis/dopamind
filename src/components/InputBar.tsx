import { useState } from 'react'
import type { KeyboardEvent } from 'react'
import Select from '@mui/material/Select'
import MenuItem from '@mui/material/MenuItem'
import {
  THINKING_LEVELS,
  THINKING_ORDER,
  type ThinkingLevel,
} from '../lib/thinkingLevels'

interface InputBarProps {
  onSend: (text: string, level: ThinkingLevel) => void
  disabled?: boolean
}

export function InputBar({ onSend, disabled }: InputBarProps) {
  const [value, setValue] = useState('')
  const [level, setLevel] = useState<ThinkingLevel>('low')

  const submit = () => {
    const text = value.trim()
    if (!text) return
    onSend(text, level)
    setValue('')
  }

  const onKeyDown = (e: KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      submit()
    }
  }

  return (
    <div className="input-bar">
      <textarea
        className="input-field"
        placeholder="Ask anything (it won't help)…"
        value={value}
        rows={1}
        onChange={(e) => setValue(e.target.value)}
        onKeyDown={onKeyDown}
      />
      <Select
        value={level}
        onChange={(e) => setLevel(e.target.value as ThinkingLevel)}
        aria-label="Thinking complexity"
        size="small"
        sx={{
          flexShrink: 0,
          height: 42,
          borderRadius: '12px',
          backgroundColor: 'var(--panel)',
          color: 'var(--text)',
          fontSize: 14,
          '& .MuiOutlinedInput-notchedOutline': {
            borderColor: 'var(--border)',
          },
          '&:hover .MuiOutlinedInput-notchedOutline': {
            borderColor: 'var(--accent)',
          },
          '&.Mui-focused .MuiOutlinedInput-notchedOutline': {
            borderColor: 'var(--accent)',
          },
          '& .MuiSvgIcon-root': { color: 'var(--text-dim)' },
        }}
      >
        {THINKING_ORDER.map((key) => (
          <MenuItem key={key} value={key}>
            {THINKING_LEVELS[key].label}
          </MenuItem>
        ))}
      </Select>
      <button
        className="send"
        onClick={submit}
        disabled={disabled || !value.trim()}
        aria-label="Send"
      >
        ▸
      </button>
    </div>
  )
}
