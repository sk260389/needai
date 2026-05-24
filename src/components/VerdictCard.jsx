/**
 * VerdictCard.jsx
 * v0.3: Shows profile impact delta, adjusted dimension bars with ▲▼ markers,
 * and personalised resource links when verdict is "Skip the AI".
 */

import PropTypes from 'prop-types'
import { DIMENSIONS } from '../lib/constants'
import { SENIORITY_LEVELS } from '../lib/constants'

export function VerdictCard({ result, threshold, feedback, onFeedback, profile }) {
  const { worthy, worthiness, baseWorthiness, reason, taskType, baseScores, modScores, tokens, cost, env, diy, resources } = result
  const flipDistance   = Math.abs(worthiness - threshold)
  const isNearBoundary = flipDistance <= 10
  const seniority      = profile ? SENIORITY_LEVELS.find(s => s.key === profile.seniority) : null
  const profileChanged = profile && baseWorthiness !== worthiness

  return (
    <div style={{
      borderRadius: 16, padding: '24px 28px',
      animation: 'slideUp 0.4s cubic-bezier(0.16,1,0.3,1)',
      background: worthy ? 'linear-gradient(135deg,#0d1f17,#0a1a12)' : 'linear-gradient(135deg,#1a0f0a,#160c08)',
      border: `1.5px solid ${worthy ? '#1a5c38' : '#5c2d1a'}`,
    }}>

      {/* ── Top row: ring + verdict ── */}
      <div style={{ display: 'flex', alignItems: 'flex-start', gap: 20, marginBottom: 20 }}>
        {/* Score ring */}
        <div style={{ flexShrink: 0 }}>
          <svg width="84" height="84" viewBox="0 0 100 100">
            <circle cx="50" cy="50" r="42" fill="none" stroke="#1e1e2e" strokeWidth="8" />
            <circle cx="50" cy="50" r="42" fill="none" stroke="#2a2a3a" strokeWidth="3"
              strokeDasharray="2 4" strokeDashoffset={283 - (283 * threshold / 100)} transform="rotate(-90 50 50)" />
            <circle cx="50" cy="50" r="42" fill="none"
              stroke={worthy ? '#22c55e' : '#f97316'} strokeWidth="8" strokeLinecap="round"
              strokeDasharray="283" strokeDashoffset={283 - (283 * worthiness / 100)}
              transform="rotate(-90 50 50)" style={{ animation: 'ringFill 1s cubic-bezier(0.16,1,0.3,1) forwards' }} />
            <text x="50" y="46" textAnchor="middle" fill="#e8e8f0" fontSize="20" fontFamily="Syne,sans-serif" fontWeight="800">{worthiness}</text>
            <text x="50" y="62" textAnchor="middle" fill="#5a5a7a" fontSize="9" fontFamily="DM Mono,monospace">/100</text>
          </svg>
          {/* Profile delta */}
          {profileChanged && (
            <div style={{ textAlign: 'center', marginTop: 3, fontSize: '0.62rem' }}>
              <span style={{ color: '#3a3a5a' }}>base: </span>
              <span style={{ color: baseWorthiness > worthiness ? '#f97316' : '#22c55e' }}>{baseWorthiness}</span>
              <span style={{ color: '#3a3a5a' }}> → {worthiness}</span>
            </div>
          )}
          <div style={{ textAlign: 'center', fontSize: '0.6rem', color: '#3a3a5a', marginTop: 2 }}>threshold: {threshold}</div>
        </div>

        {/* Verdict text */}
        <div style={{ flex: 1 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 8, flexWrap: 'wrap' }}>
            <span style={{ background: worthy ? '#166534' : '#7c2d12', borderRadius: 6, color: worthy ? '#86efac' : '#fdba74', fontSize: '0.7rem', fontWeight: 500, letterSpacing: '0.1em', padding: '4px 10px' }}>
              {worthy ? '✓ AI WORTHY' : '✗ SKIP THE AI'}
            </span>
            <span style={{ color: '#3a3a5a', fontSize: '0.7rem' }}>{taskType.toUpperCase()}</span>
            {profile && <span style={{ color: '#5a5a7a', fontSize: '0.67rem', background: '#1a1a2a', borderRadius: 10, padding: '2px 8px' }}>{seniority?.icon} profile applied</span>}
          </div>
          <p style={{ color: '#c8c8e0', fontSize: '0.86rem', lineHeight: 1.65, marginBottom: 10 }}>{reason}</p>

          {/* Cost tags */}
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 5 }}>
            {[
              { l: 'tokens', v: `~${tokens.totalTokens.toLocaleString()}` },
              { l: '$',      v: cost.toFixed(5), c: worthy ? '#86efac' : '#f97316' },
              { l: '💧',    v: `${env.waterMl.toFixed(2)}ml` },
              { l: '⚡',    v: `${(env.energyKwh * 1000).toFixed(3)}Wh` },
              { l: '🌿',    v: `${env.co2g.toFixed(3)}g` },
            ].map((t, i) => (
              <span key={i} style={{ display: 'inline-flex', alignItems: 'center', gap: 4, background: '#1a1a2a', borderRadius: 20, padding: '3px 10px', fontSize: '0.7rem' }}>
                <span style={{ color: '#5a5a7a' }}>{t.l}</span>
                <span style={{ color: t.c ?? '#e8e8f0' }}>{t.v}</span>
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Borderline warning */}
      {isNearBoundary && (
        <div style={{ background: '#1a1508', border: '1px solid #92400e', borderRadius: 8, padding: '9px 14px', marginBottom: 16, fontSize: '0.77rem', color: '#fbbf24' }}>
          ⚠️ Borderline — only {flipDistance} pt {worthy ? 'above' : 'below'} threshold. Adjust slider to flip.
        </div>
      )}

      {/* Profile impact summary */}
      {profileChanged && (
        <div style={{ background: '#0e0e18', border: '1px solid #2a2a3a', borderRadius: 10, padding: '11px 15px', marginBottom: 16 }}>
          <p style={{ fontSize: '0.67rem', color: '#3a3a5a', letterSpacing: '0.08em', marginBottom: 6 }}>PROFILE IMPACT</p>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: '0.78rem', flexWrap: 'wrap' }}>
            <span style={{ color: '#5a5a7a' }}>Generic score:</span>
            <span style={{ color: '#8888aa', fontWeight: 600 }}>{baseWorthiness}</span>
            <span style={{ color: '#3a3a5a' }}>→</span>
            <span style={{ color: baseWorthiness > worthiness ? '#f97316' : '#22c55e', fontWeight: 600 }}>{worthiness}</span>
            <span style={{ color: '#5a5a7a' }}>
              ({worthiness > baseWorthiness ? '+' : ''}{worthiness - baseWorthiness} from {seniority?.label} profile)
            </span>
          </div>
        </div>
      )}

      {/* Dimension breakdown */}
      <div style={{ marginBottom: 18 }}>
        <p style={{ fontSize: '0.67rem', color: '#3a3a5a', letterSpacing: '0.1em', marginBottom: 11 }}>
          SCORING BREAKDOWN{profile ? ' (profile-adjusted)' : ''}
        </p>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 9 }}>
          {DIMENSIONS.map(dim => {
            const base    = baseScores[dim.key]
            const mod     = modScores[dim.key]
            const pct     = Math.round(mod * 100)
            const changed = Math.abs(mod - base) > 0.01
            const barColor = dim.aiPositive ? (mod > 0.5 ? '#7c6fff' : '#2a2a4a') : (mod > 0.5 ? '#f97316' : '#2a2a2a')
            return (
              <div key={dim.key} style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                <span style={{ width: 155, fontSize: '0.74rem', color: '#6a6a8a', flexShrink: 0 }}>{dim.label}</span>
                <div style={{ flex: 1, background: '#1e1e2e', borderRadius: 4, height: 6, overflow: 'hidden' }}>
                  <div style={{ width: `${pct}%`, height: '100%', background: barColor, borderRadius: 4, transition: 'width 0.8s cubic-bezier(0.16,1,0.3,1)' }} />
                </div>
                <span style={{ width: 32, fontSize: '0.71rem', color: '#5a5a7a', textAlign: 'right', flexShrink: 0 }}>{pct}%</span>
                {changed && profile && (
                  <span style={{ fontSize: '0.65rem', color: mod > base ? '#f97316' : '#22c55e', flexShrink: 0, width: 18 }}>
                    {mod > base ? '▲' : '▼'}
                  </span>
                )}
              </div>
            )
          })}
        </div>
        <p style={{ fontSize: '0.67rem', color: '#2a2a4a', marginTop: 7 }}>
          <span style={{ color: '#7c6fff' }}>■</span> pro-AI &nbsp;
          <span style={{ color: '#f97316' }}>■</span> anti-AI
          {profile && <span style={{ color: '#3a3a5a' }}> &nbsp; ▲▼ profile-adjusted</span>}
        </p>
      </div>

      {/* DIY + Resource routing */}
      {!worthy && (
        <div style={{ background: '#0e0e18', border: '1px solid #2a2a3a', borderRadius: 12, padding: '16px 20px', marginBottom: 16 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 7 }}>
            <span style={{ fontSize: '1.2rem' }}>{diy.icon}</span>
            <span style={{ fontFamily: "'Syne',sans-serif", fontWeight: 700, fontSize: '0.88rem', color: '#e8e8f0' }}>{diy.label}</span>
          </div>
          <p style={{ color: '#6a6a8a', fontSize: '0.8rem', lineHeight: 1.6, marginBottom: resources ? 14 : 0 }}>{diy.tip}</p>

          {/* Personalised resource links */}
          {resources && (
            <>
              <p style={{ fontSize: '0.67rem', color: '#3a3a5a', letterSpacing: '0.08em', marginBottom: 8 }}>
                {seniority?.icon} RESOURCES FOR YOUR STACK
              </p>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                {resources.map((r, i) => (
                  r.url ? (
                    <a key={i} href={r.url} target="_blank" rel="noreferrer"
                      style={{ display: 'inline-flex', alignItems: 'center', gap: 6, background: '#12121a', border: '1px solid #2a2a3a', borderRadius: 8, padding: '6px 12px', fontSize: '0.76rem', color: '#8888aa', textDecoration: 'none', transition: 'all 0.2s' }}
                      onMouseOver={e => { e.currentTarget.style.borderColor = '#7c6fff'; e.currentTarget.style.color = '#c8b8ff' }}
                      onMouseOut={e  => { e.currentTarget.style.borderColor = '#2a2a3a'; e.currentTarget.style.color = '#8888aa' }}>
                      <span>{r.icon}</span>{r.label} ↗
                    </a>
                  ) : (
                    <span key={i} style={{ display: 'inline-flex', alignItems: 'center', gap: 6, background: '#12121a', border: '1px solid #1e1e2e', borderRadius: 8, padding: '6px 12px', fontSize: '0.76rem', color: '#4a4a6a' }}>
                      <span>{r.icon}</span>{r.label}
                    </span>
                  )
                ))}
              </div>
            </>
          )}
        </div>
      )}

      {/* Feedback */}
      <div style={{ paddingTop: 18, borderTop: '1px solid #1e1e2e' }}>
        <p style={{ fontSize: '0.7rem', color: '#3a3a5a', letterSpacing: '0.08em', marginBottom: 8 }}>WAS THIS VERDICT ACCURATE?</p>
        <div style={{ display: 'flex', gap: 8 }}>
          {['agree', 'disagree'].map(fb => (
            <button key={fb} onClick={() => onFeedback(fb)} style={{
              background: feedback === fb ? '#2a2040' : '#1e1e2e',
              border: `1px solid ${feedback === fb ? '#7c6fff' : '#2a2a3a'}`,
              borderRadius: 8, color: feedback === fb ? '#c8b8ff' : '#8888aa',
              cursor: 'pointer', fontFamily: "'DM Mono',monospace", fontSize: '0.78rem', padding: '7px 14px', transition: 'all 0.2s',
            }}>
              {fb === 'agree' ? '👍 Agree' : '👎 Disagree'}
            </button>
          ))}
          {feedback && (
            <span style={{ fontSize: '0.76rem', color: '#5a5a7a', alignSelf: 'center', marginLeft: 6 }}>
              {feedback === 'agree' ? 'Thanks — helps calibrate!' : 'Noted — improves scoring.'}
            </span>
          )}
        </div>
      </div>
    </div>
  )
}

VerdictCard.propTypes = {
  result:     PropTypes.object.isRequired,
  threshold:  PropTypes.number.isRequired,
  feedback:   PropTypes.string,
  onFeedback: PropTypes.func.isRequired,
  profile:    PropTypes.object,
}
VerdictCard.defaultProps = { feedback: null, profile: null }
