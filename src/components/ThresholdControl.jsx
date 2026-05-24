/**
 * ThresholdControl.jsx
 * Preset buttons + continuous slider for adjusting the worthiness threshold.
 */

import { PRESETS } from '../lib/constants'

export function ThresholdControl({ threshold, activePreset, onPreset, onChange }) {
  const currentPreset = PRESETS.find(p => p.key === activePreset)

  return (
    <div className="surface-card" style={{ marginBottom: 24 }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 16 }}>
        <div>
          <p style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: '0.88rem', color: 'var(--text-primary)', marginBottom: 2 }}>
            Worthiness Threshold
          </p>
          <p style={{ fontSize: '0.72rem', color: 'var(--text-faint)' }}>
            Queries scoring above this pass to AI.
          </p>
        </div>
        <div style={{ textAlign: 'right' }}>
          <span style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: '2rem', color: currentPreset?.color ?? '#f59e0b' }}>
            {threshold}
          </span>
          <span style={{ fontSize: '0.72rem', color: 'var(--text-ghost)', display: 'block' }}>
            {activePreset === 'custom' ? 'CUSTOM' : activePreset.toUpperCase()}
          </span>
        </div>
      </div>

      {/* Preset buttons */}
      <div style={{ display: 'flex', gap: 8, marginBottom: 18 }}>
        {PRESETS.map(p => (
          <button
            key={p.key}
            onClick={() => onPreset(p)}
            style={{
              flex: 1, textAlign: 'left', padding: '10px 16px', borderRadius: 10, cursor: 'pointer',
              fontFamily: 'var(--font-mono)', fontSize: '0.78rem', transition: 'all 0.2s',
              background: activePreset === p.key ? `${p.color}18` : 'var(--bg-elevated)',
              border: `1.5px solid ${activePreset === p.key ? p.color : 'var(--border-mid)'}`,
              color: activePreset === p.key ? p.color : 'var(--text-muted)',
            }}
          >
            <span style={{ display: 'block', marginBottom: 3 }}>{p.icon} {p.label}</span>
            <span style={{ fontSize: '0.68rem', opacity: 0.6 }}>≥{p.threshold}</span>
          </button>
        ))}
        {activePreset === 'custom' && (
          <button style={{
            flex: '0 0 auto', textAlign: 'left', padding: '10px 16px', borderRadius: 10, cursor: 'default',
            fontFamily: 'var(--font-mono)', fontSize: '0.78rem',
            background: '#f59e0b18', border: '1.5px solid #f59e0b', color: '#f59e0b',
          }}>
            ✏️ Custom<br />
            <span style={{ fontSize: '0.68rem', opacity: 0.6 }}>≥{threshold}</span>
          </button>
        )}
      </div>

      {/* Slider */}
      <div style={{ position: 'relative', paddingTop: 8 }}>
        <div style={{
          position: 'relative', height: 6, borderRadius: 4,
          background: 'linear-gradient(to right, #22c55e, #7c6fff, #ef4444)',
        }}>
          <input
            type="range" min={10} max={90} step={1} value={threshold}
            onChange={e => onChange(e.target.value)}
            style={{
              WebkitAppearance: 'none', appearance: 'none', width: '100%', height: 6,
              background: 'transparent', position: 'absolute', top: 0, left: 0, margin: 0, cursor: 'pointer',
            }}
          />
        </div>
        <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 10, fontSize: '0.65rem' }}>
          <span style={{ color: '#22c55e' }}>← Relaxed (most pass)</span>
          <span style={{ color: '#ef4444' }}>Strict (few pass) →</span>
        </div>
      </div>

      <p style={{ fontSize: '0.76rem', color: 'var(--text-faint)', marginTop: 14, lineHeight: 1.6, borderTop: '1px solid var(--border-subtle)', paddingTop: 12 }}>
        {activePreset === 'custom'
          ? `Custom threshold — queries scoring ≥${threshold} will be marked AI Worthy.`
          : currentPreset?.description}
      </p>
    </div>
  )
}
