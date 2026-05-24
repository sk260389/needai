/**
 * VerdictCard.jsx
 * Displays the evaluation verdict: score ring, reason, dimension breakdown, DIY tip.
 */

import { DIMENSIONS } from '../lib/constants'

export function VerdictCard({ result, threshold, feedback, onFeedback }) {
  const { worthy, worthiness, reason, taskType, scores, tokens, cost, env, diy } = result
  const flipDistance   = Math.abs(worthiness - threshold)
  const isNearBoundary = flipDistance <= 10

  return (
    <div style={{
      borderRadius: 16, padding: '28px 32px',
      animation: 'slideUp 0.4s cubic-bezier(0.16,1,0.3,1)',
      background: worthy ? 'linear-gradient(135deg,#0d1f17,#0a1a12)' : 'linear-gradient(135deg,#1a0f0a,#160c08)',
      border: `1.5px solid ${worthy ? '#1a5c38' : '#5c2d1a'}`,
    }}>
      {/* Top row: ring + verdict text */}
      <div style={{ display: 'flex', alignItems: 'flex-start', gap: 24, marginBottom: 24 }}>
        {/* Score ring */}
        <div style={{ flexShrink: 0 }}>
          <svg width="90" height="90" viewBox="0 0 100 100">
            <circle cx="50" cy="50" r="42" fill="none" stroke="var(--border-dim)" strokeWidth="8" />
            {/* Threshold marker */}
            <circle cx="50" cy="50" r="42" fill="none" stroke="var(--border-mid)" strokeWidth="3"
              strokeDasharray="2 4" strokeDashoffset={283 - (283 * threshold / 100)} transform="rotate(-90 50 50)" />
            {/* Score arc */}
            <circle cx="50" cy="50" r="42" fill="none"
              stroke={worthy ? '#22c55e' : '#f97316'} strokeWidth="8" strokeLinecap="round"
              strokeDasharray="283" strokeDashoffset={283 - (283 * worthiness / 100)}
              transform="rotate(-90 50 50)"
              style={{ animation: 'ringFill 1s cubic-bezier(0.16,1,0.3,1) forwards' }} />
            <text x="50" y="46" textAnchor="middle" fill="var(--text-primary)"
              fontSize="20" fontFamily="Syne,sans-serif" fontWeight="800">{worthiness}</text>
            <text x="50" y="62" textAnchor="middle" fill="var(--text-faint)"
              fontSize="9" fontFamily="DM Mono,monospace">/100</text>
          </svg>
          <div style={{ textAlign: 'center', fontSize: '0.62rem', color: 'var(--text-ghost)', marginTop: 2 }}>
            threshold: {threshold}
          </div>
        </div>

        {/* Verdict text */}
        <div style={{ flex: 1 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 10 }}>
            <span style={{
              background: worthy ? '#166534' : '#7c2d12', borderRadius: 6,
              color: worthy ? '#86efac' : '#fdba74',
              fontSize: '0.72rem', fontWeight: 500, letterSpacing: '0.1em', padding: '4px 10px',
            }}>
              {worthy ? '✓ AI WORTHY' : '✗ SKIP THE AI'}
            </span>
            <span style={{ color: 'var(--text-ghost)', fontSize: '0.72rem' }}>{taskType.toUpperCase()}</span>
          </div>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.88rem', lineHeight: 1.65, marginBottom: 12 }}>
            {reason}
          </p>
          {/* Cost tags */}
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
            {[
              { label: 'tokens', value: `~${tokens.totalTokens.toLocaleString()}` },
              { label: '$',      value: cost.toFixed(5), color: worthy ? '#86efac' : '#f97316' },
              { label: '💧',    value: `${env.waterMl.toFixed(2)}ml` },
              { label: '⚡',    value: `${(env.energyKwh * 1000).toFixed(3)}Wh` },
              { label: '🌿',    value: `${env.co2g.toFixed(3)}g CO₂` },
            ].map((t, i) => (
              <span key={i} style={{
                display: 'inline-flex', alignItems: 'center', gap: 4,
                background: 'var(--bg-subtle,#1a1a2a)', borderRadius: 20, padding: '4px 10px', fontSize: '0.72rem',
              }}>
                <span style={{ color: 'var(--text-faint)' }}>{t.label}</span>
                <span style={{ color: t.color ?? 'var(--text-primary)' }}>{t.value}</span>
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Near-boundary warning */}
      {isNearBoundary && (
        <div style={{
          background: '#1a1508', border: '1px solid #92400e', borderRadius: 8,
          padding: '10px 14px', marginBottom: 16, fontSize: '0.78rem', color: '#fbbf24',
        }}>
          ⚠️ <strong>Borderline</strong> — only {flipDistance} pt {worthy ? 'above' : 'below'} threshold.
          Adjust the slider to flip this verdict.
        </div>
      )}

      {/* Dimension breakdown */}
      <div style={{ marginBottom: 20 }}>
        <p style={{ fontSize: '0.68rem', color: 'var(--text-ghost)', letterSpacing: '0.1em', marginBottom: 12 }}>
          SCORING BREAKDOWN
        </p>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          {DIMENSIONS.map(dim => {
            const val      = scores[dim.key]
            const pct      = Math.round(val * 100)
            const barColor = dim.aiPositive
              ? (val > 0.5 ? '#7c6fff' : '#2a2a4a')
              : (val > 0.5 ? '#f97316' : '#2a2a2a')
            return (
              <div key={dim.key} style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                <span style={{ width: 160, fontSize: '0.75rem', color: 'var(--text-dim)', flexShrink: 0 }}>
                  {dim.label}
                </span>
                <div style={{ flex: 1, background: 'var(--border-dim)', borderRadius: 4, height: 6, overflow: 'hidden' }}>
                  <div style={{ width: `${pct}%`, height: '100%', background: barColor, borderRadius: 4, transition: 'width 0.8s cubic-bezier(0.16,1,0.3,1)' }} />
                </div>
                <span style={{ width: 36, fontSize: '0.72rem', color: 'var(--text-faint)', textAlign: 'right', flexShrink: 0 }}>
                  {pct}%
                </span>
              </div>
            )
          })}
        </div>
        <p style={{ fontSize: '0.68rem', color: 'var(--border-mid)', marginTop: 8 }}>
          <span style={{ color: '#7c6fff' }}>■</span> pro-AI &nbsp;
          <span style={{ color: '#f97316' }}>■</span> anti-AI
        </p>
      </div>

      {/* DIY suggestion */}
      {!worthy && (
        <div style={{ background: 'var(--bg-surface)', border: '1px solid var(--border-mid)', borderRadius: 12, padding: '18px 22px', marginBottom: 20 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 8 }}>
            <span style={{ fontSize: '1.3rem' }}>{diy.icon}</span>
            <span style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: '0.9rem', color: 'var(--text-primary)' }}>
              {diy.label}
            </span>
          </div>
          <p style={{ color: 'var(--text-dim)', fontSize: '0.82rem', lineHeight: 1.6 }}>{diy.tip}</p>
        </div>
      )}

      {/* Feedback */}
      <div style={{ paddingTop: 20, borderTop: '1px solid var(--border-dim)' }}>
        <p style={{ fontSize: '0.72rem', color: 'var(--text-ghost)', letterSpacing: '0.08em', marginBottom: 10 }}>
          WAS THIS VERDICT ACCURATE?
        </p>
        <div style={{ display: 'flex', gap: 8 }}>
          {['agree', 'disagree'].map(fb => (
            <button key={fb} onClick={() => onFeedback(fb)} style={{
              background: feedback === fb ? '#2a2040' : 'var(--border-dim)',
              border: `1px solid ${feedback === fb ? '#7c6fff' : 'var(--border-mid)'}`,
              borderRadius: 8, color: feedback === fb ? '#c8b8ff' : 'var(--text-muted)',
              cursor: 'pointer', fontFamily: 'var(--font-mono)', fontSize: '0.8rem', padding: '8px 16px', transition: 'all 0.2s',
            }}>
              {fb === 'agree' ? '👍 Agree' : '👎 Disagree'}
            </button>
          ))}
          {feedback && (
            <span style={{ fontSize: '0.78rem', color: 'var(--text-faint)', alignSelf: 'center', marginLeft: 8 }}>
              {feedback === 'agree' ? 'Thanks! Helps calibrate the model.' : 'Noted — helps us improve scoring.'}
            </span>
          )}
        </div>
      </div>
    </div>
  )
}
