/**
 * ImpactDashboard.jsx
 * Session-level cost & environmental impact summary.
 */
import PropTypes from 'prop-types'
import { AnimatedNumber } from './AnimatedNumber'
import { toPhoneCharges, toWaterGlasses, toDrivingMeters } from '../lib/cost'

function MetricCard({ icon, label, savedValue, totalValue, unit, analogy, analogyIcon, color, decimals }) {
  const pct = totalValue > 0 ? Math.round((savedValue / totalValue) * 100) : 0
  return (
    <div style={{ background: 'var(--bg-surface)', border: '1px solid var(--border-dim)', borderRadius: 14, padding: '18px 20px' }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 10 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <span style={{ fontSize: '1.1rem' }}>{icon}</span>
          <span style={{ fontSize: '0.72rem', color: 'var(--text-faint)', letterSpacing: '0.08em' }}>{label}</span>
        </div>
        <span style={{ fontSize: '0.68rem', color, fontWeight: 600 }}>{pct}% saved</span>
      </div>
      <div style={{ marginBottom: 8 }}>
        <span style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: '1.5rem', color }}>
          <AnimatedNumber value={savedValue} decimals={decimals} />
        </span>
        <span style={{ fontSize: '0.75rem', color: 'var(--text-faint)', marginLeft: 4 }}>{unit} saved</span>
      </div>
      <div style={{ background: 'var(--border-subtle)', borderRadius: 4, height: 5, marginBottom: 10, overflow: 'hidden' }}>
        <div style={{ width: `${pct}%`, height: '100%', background: color, borderRadius: 4, transition: 'width 1s cubic-bezier(0.16,1,0.3,1)' }} />
      </div>
      {savedValue > 0 && analogy && (
        <div style={{ fontSize: '0.72rem', color: 'var(--text-ghost)', lineHeight: 1.5 }}>
          {analogyIcon} {analogy}
        </div>
      )}
      <div style={{ fontSize: '0.68rem', color: 'var(--text-ghost)', marginTop: 6 }}>
        of {totalValue.toFixed(decimals)} {unit} if all queries used AI
      </div>
    </div>
  )
}

MetricCard.propTypes = {
  icon: PropTypes.string.isRequired,
  label: PropTypes.string.isRequired,
  savedValue: PropTypes.number.isRequired,
  totalValue: PropTypes.number.isRequired,
  unit: PropTypes.string.isRequired,
  analogy: PropTypes.string,
  analogyIcon: PropTypes.string,
  color: PropTypes.string.isRequired,
  decimals: PropTypes.number,
}
MetricCard.defaultProps = { analogy: null, analogyIcon: '', decimals: 3 }

export function ImpactDashboard({ session, saved, onReset }) {
  if (session.evaluated === 0) {
    return (
      <div style={{ textAlign: 'center', padding: '80px 24px', color: 'var(--text-ghost)' }}>
        <div style={{ fontSize: '2.5rem', marginBottom: 16 }}>📊</div>
        <p style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: '1.1rem', color: 'var(--text-faint)', marginBottom: 8 }}>
          No data yet
        </p>
        <p style={{ fontSize: '0.82rem' }}>Evaluate some queries first, then come back here to see your impact.</p>
      </div>
    )
  }

  const skipRate = Math.round(session.skipped / session.evaluated * 100)

  return (
    <div style={{ animation: 'slideUp 0.4s cubic-bezier(0.16,1,0.3,1)' }}>
      {/* Session summary */}
      <div style={{ background: 'var(--bg-surface)', border: '1px solid var(--border-dim)', borderRadius: 16, padding: '24px 28px', marginBottom: 24 }}>
        <p style={{ fontSize: '0.68rem', color: 'var(--text-ghost)', letterSpacing: '0.1em', marginBottom: 16 }}>THIS SESSION</p>
        <div style={{ display: 'flex' }}>
          {[
            { label: 'Evaluated',  value: session.evaluated,   color: 'var(--accent)' },
            { label: 'Sent to AI', value: session.aiWorthy,    color: 'var(--orange)' },
            { label: 'Skipped',    value: session.skipped,     color: 'var(--green)'  },
            { label: 'Skip Rate',  value: `${skipRate}%`,      color: 'var(--green)'  },
          ].map((s, i) => (
            <div key={i} style={{ flex: 1, textAlign: 'center', padding: '0 8px', borderRight: i < 3 ? '1px solid var(--border-dim)' : 'none' }}>
              <div style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: '1.8rem', color: s.color }}>{s.value}</div>
              <div style={{ fontSize: '0.68rem', color: 'var(--text-dim)', marginTop: 2 }}>{s.label}</div>
            </div>
          ))}
        </div>
        <div style={{ marginTop: 20 }}>
          <div style={{ display: 'flex', borderRadius: 6, overflow: 'hidden', height: 8 }}>
            <div style={{ width: `${session.aiWorthy / session.evaluated * 100}%`, background: 'var(--orange)', transition: 'width 0.8s' }} />
            <div style={{ width: `${session.skipped  / session.evaluated * 100}%`, background: 'var(--green)',  transition: 'width 0.8s' }} />
          </div>
          <div style={{ display: 'flex', gap: 16, marginTop: 8, fontSize: '0.68rem', color: 'var(--text-dim)' }}>
            <span><span style={{ color: 'var(--orange)' }}>■</span> AI calls</span>
            <span><span style={{ color: 'var(--green)'  }}>■</span> Skipped</span>
          </div>
        </div>
      </div>

      {/* Before / After */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr auto 1fr', gap: 12, alignItems: 'center', marginBottom: 24 }}>
        <div style={{ background: '#1a0808', border: '1px solid #5c2d1a', borderRadius: 14, padding: '18px 20px' }}>
          <p style={{ fontSize: '0.68rem', color: '#7c2d12', letterSpacing: '0.1em', marginBottom: 12 }}>WITHOUT NEEDAI?</p>
          {[
            ['Tokens', session.withoutTokens.toLocaleString()],
            ['Cost',   `$${session.withoutCost.toFixed(4)}`],
            ['Energy', `${(session.withoutEnergy * 1000).toFixed(2)} Wh`],
            ['Water',  `${session.withoutWater.toFixed(2)} ml`],
            ['CO₂',   `${session.withoutCo2.toFixed(3)} g`],
          ].map(([l, v]) => (
            <div key={l} style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 4 }}>
              <span style={{ fontSize: '0.74rem', color: 'var(--text-faint)' }}>{l}</span>
              <span style={{ fontSize: '0.74rem', color: '#fca5a5' }}>{v}</span>
            </div>
          ))}
        </div>
        <div style={{ textAlign: 'center' }}>
          <div style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: '1.5rem', color: 'var(--green)' }}>→</div>
          <div style={{ fontSize: '0.62rem', color: 'var(--text-ghost)', marginTop: 4 }}>saved</div>
        </div>
        <div style={{ background: 'var(--green-bg)', border: '1px solid var(--green-border)', borderRadius: 14, padding: '18px 20px' }}>
          <p style={{ fontSize: '0.68rem', color: '#166534', letterSpacing: '0.1em', marginBottom: 12 }}>WITH NEEDAI? ✓</p>
          {[
            ['Tokens', session.withTokens.toLocaleString()],
            ['Cost',   `$${session.withCost.toFixed(4)}`],
            ['Energy', `${(session.withEnergy * 1000).toFixed(2)} Wh`],
            ['Water',  `${session.withWater.toFixed(2)} ml`],
            ['CO₂',   `${session.withCo2.toFixed(3)} g`],
          ].map(([l, v]) => (
            <div key={l} style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 4 }}>
              <span style={{ fontSize: '0.74rem', color: 'var(--text-faint)' }}>{l}</span>
              <span style={{ fontSize: '0.74rem', color: 'var(--green-text)' }}>{v}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Savings cards */}
      <p style={{ fontSize: '0.68rem', color: 'var(--text-ghost)', letterSpacing: '0.1em', marginBottom: 14 }}>SAVINGS BREAKDOWN</p>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(200px,1fr))', gap: 14, marginBottom: 24 }}>
        <MetricCard icon="💰" label="API COST"  color="#fbbf24" decimals={5}
          savedValue={saved.cost}           totalValue={session.withoutCost}           unit="USD"
          analogy={saved.cost   > 0 ? `≈ ${Math.round(saved.cost / 0.001)} skipped lookups` : null} analogyIcon="🧮" />
        <MetricCard icon="🔤" label="TOKENS"    color="#7c6fff" decimals={0}
          savedValue={saved.tokens}         totalValue={session.withoutTokens}         unit="tok"
          analogy={saved.tokens > 0 ? `≈ ${Math.round(saved.tokens / 750)} pages not processed` : null} analogyIcon="📄" />
        <MetricCard icon="⚡" label="ENERGY"    color="#f59e0b" decimals={4}
          savedValue={saved.energy * 1000}  totalValue={session.withoutEnergy * 1000}  unit="Wh"
          analogy={saved.energy > 0 ? `≈ ${toPhoneCharges(saved.energy)} phone charge(s)` : null} analogyIcon="📱" />
        <MetricCard icon="💧" label="WATER"     color="#38bdf8" decimals={3}
          savedValue={saved.water}          totalValue={session.withoutWater}          unit="ml"
          analogy={saved.water  > 0 ? `≈ ${toWaterGlasses(saved.water)} glass(es) of water` : null} analogyIcon="🥛" />
      </div>

      {/* CO2 */}
      <div style={{ background: 'var(--bg-surface)', border: '1px solid var(--border-dim)', borderRadius: 14, padding: '20px 24px', marginBottom: 24 }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 12 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <span>🌿</span>
            <span style={{ fontSize: '0.72rem', color: 'var(--text-faint)', letterSpacing: '0.08em' }}>CO₂ AVOIDED</span>
          </div>
          <span style={{ fontSize: '0.68rem', color: 'var(--green)', fontWeight: 600 }}>
            {session.withoutCo2 > 0 ? Math.round(saved.co2 / session.withoutCo2 * 100) : 0}% saved
          </span>
        </div>
        <div style={{ display: 'flex', alignItems: 'flex-end', gap: 16 }}>
          <div>
            <span style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: '2rem', color: 'var(--green)' }}>
              <AnimatedNumber value={saved.co2} decimals={4} />
            </span>
            <span style={{ fontSize: '0.75rem', color: 'var(--text-faint)', marginLeft: 4 }}>g CO₂</span>
          </div>
          {saved.co2 > 0 && (
            <div style={{ fontSize: '0.78rem', color: 'var(--text-dim)', paddingBottom: 4 }}>
              🚗 not driving {toDrivingMeters(saved.co2)} m
            </div>
          )}
        </div>
        <div style={{ background: 'var(--border-subtle)', borderRadius: 4, height: 5, marginTop: 12, overflow: 'hidden' }}>
          <div style={{ width: `${session.withoutCo2 > 0 ? Math.round(saved.co2 / session.withoutCo2 * 100) : 0}%`, height: '100%', background: 'var(--green)', borderRadius: 4, transition: 'width 1s cubic-bezier(0.16,1,0.3,1)' }} />
        </div>
      </div>

      {/* Annual projection */}
      {session.evaluated >= 3 && (
        <div style={{ background: 'var(--bg-surface)', border: '1px solid var(--border-mid)', borderRadius: 14, padding: '20px 24px', marginBottom: 24 }}>
          <p style={{ fontSize: '0.68rem', color: 'var(--text-ghost)', letterSpacing: '0.1em', marginBottom: 16 }}>IF THIS WERE YOUR DAILY USAGE</p>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(160px,1fr))', gap: 12 }}>
            {[
              { label: 'Cost saved / year',   value: `$${(saved.cost   * 365).toFixed(2)}`,          icon: '💰' },
              { label: 'Tokens saved / year',  value: `${(saved.tokens * 365 / 1000).toFixed(0)}K`,  icon: '🔤' },
              { label: 'Energy saved / year',  value: `${(saved.energy * 365).toFixed(2)} kWh`,      icon: '⚡' },
              { label: 'Water saved / year',   value: `${(saved.water  * 365 / 1000).toFixed(2)} L`, icon: '💧' },
            ].map((p) => (
              <div key={p.label} style={{ background: 'var(--bg-elevated)', border: '1px solid var(--border-dim)', borderRadius: 10, padding: '14px 16px' }}>
                <div style={{ fontSize: '0.72rem', color: 'var(--text-dim)', marginBottom: 6 }}>{p.icon} {p.label}</div>
                <div style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: '1.1rem', color: 'var(--text-primary)' }}>{p.value}</div>
              </div>
            ))}
          </div>
          <p style={{ fontSize: '0.65rem', color: 'var(--text-ghost)', marginTop: 12 }}>
            * Projections assume today&apos;s session pattern repeated daily. Figures use EPA 2023 grid factors and Microsoft 2023 sustainability data.
          </p>
        </div>
      )}

      <button onClick={onReset} style={{
        background: 'transparent', border: '1px solid var(--border-mid)', borderRadius: 8,
        color: 'var(--text-faint)', cursor: 'pointer', fontFamily: 'var(--font-mono)', fontSize: '0.75rem', padding: '8px 16px',
      }}>
        Reset session
      </button>
    </div>
  )
}

ImpactDashboard.propTypes = {
  session: PropTypes.shape({
    evaluated:      PropTypes.number.isRequired,
    aiWorthy:       PropTypes.number.isRequired,
    skipped:        PropTypes.number.isRequired,
    withoutTokens:  PropTypes.number.isRequired,
    withoutCost:    PropTypes.number.isRequired,
    withoutEnergy:  PropTypes.number.isRequired,
    withoutWater:   PropTypes.number.isRequired,
    withoutCo2:     PropTypes.number.isRequired,
    withTokens:     PropTypes.number.isRequired,
    withCost:       PropTypes.number.isRequired,
    withEnergy:     PropTypes.number.isRequired,
    withWater:      PropTypes.number.isRequired,
    withCo2:        PropTypes.number.isRequired,
  }).isRequired,
  saved: PropTypes.shape({
    tokens: PropTypes.number.isRequired,
    cost:   PropTypes.number.isRequired,
    energy: PropTypes.number.isRequired,
    water:  PropTypes.number.isRequired,
    co2:    PropTypes.number.isRequired,
  }).isRequired,
  onReset: PropTypes.func.isRequired,
}
