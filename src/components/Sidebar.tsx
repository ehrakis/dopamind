import LinearProgress from '@mui/material/LinearProgress'
import { SPIN_METER_MAX } from '../state/useChat'

interface SidebarProps {
  tokens: number
  coins: number
  spinMeter: number
  onNewChat: () => void
  onRefill: () => void
  onSpin: () => void
}

/** Full bar corresponds to a fresh refill. */
const TOKEN_BAR_MAX = 1000

/** Bar colour by how full it is: green → orange → red. */
function barColor(pct: number): string {
  if (pct > 50) return '#3fb950'
  if (pct > 20) return '#e3a008'
  return '#e5484d'
}

export function Sidebar({
  tokens,
  coins,
  spinMeter,
  onNewChat,
  onRefill,
  onSpin,
}: SidebarProps) {
  const depleted = tokens <= 0
  const pct = Math.max(0, Math.min(100, (tokens / TOKEN_BAR_MAX) * 100))
  const color = barColor(pct)
  const meterPct = Math.min(100, (spinMeter / SPIN_METER_MAX) * 100)
  const spinReady = spinMeter >= SPIN_METER_MAX

  return (
    <aside className="sidebar">
      <div className="brand">
        <span className="brand-mark">🧠</span>
        <span className="brand-name">Dopamind</span>
      </div>

      <button className="new-chat" onClick={onNewChat}>
        + New chat
      </button>

      <nav className="history">
        <button className="history-item history-item--active" title="New chat">
          New chat
        </button>
      </nav>

      <div className="coins">
        <span className="coins-icon">🪙</span>
        <span className="coins-label">Dopacoins</span>
        <span className="coins-value">{coins.toLocaleString()}</span>
      </div>

      <div className={`tokens${depleted ? ' tokens--overdrawn' : ''}`}>
        {/* Bonus-wheel meter */}
        <div className="meter">
          <div className="meter-row">
            <span className="meter-label">Next spin</span>
            <span className="meter-count">
              {spinMeter}/{SPIN_METER_MAX}
            </span>
          </div>
          <LinearProgress
            variant="determinate"
            value={meterPct}
            sx={{
              height: 6,
              borderRadius: 3,
              backgroundColor: 'var(--border)',
              '& .MuiLinearProgress-bar': { backgroundColor: 'var(--accent)' },
            }}
          />
          <button
            className={`spin-btn${spinReady ? ' spin-btn--ready' : ''}`}
            onClick={onSpin}
            disabled={!spinReady}
          >
            🎡 Spin the wheel
          </button>
        </div>

        <div className="tokens-label">Tokens</div>
        <div className="tokens-value" style={{ color: depleted ? undefined : color }}>
          {tokens.toLocaleString()}
        </div>
        <LinearProgress
          variant="determinate"
          value={pct}
          sx={{
            height: 10,
            borderRadius: 5,
            marginTop: '6px',
            backgroundColor: 'var(--border)',
            '& .MuiLinearProgress-bar': {
              backgroundColor: color,
              transition: 'width .4s ease, background-color .4s ease',
            },
          }}
        />
        {depleted && <div className="tokens-warn">Out of tokens — refill to continue</div>}
        <button className="refill" onClick={onRefill}>
          Refill
        </button>
      </div>
    </aside>
  )
}
