/**
 * ProfileSetup.jsx
 * 3-step onboarding wizard: Seniority → Domains → Languages.
 * Used both on first launch (full-screen) and when editing profile (modal).
 */

import { useState } from 'react'
import { SENIORITY_LEVELS, DOMAINS, LANGUAGES } from '../lib/constants'

export function ProfileSetup({ onSave, onSkip }) {
  const [step,      setStep]      = useState(0)
  const [seniority, setSeniority] = useState('')
  const [domains,   setDomains]   = useState([])
  const [languages, setLanguages] = useState([])

  const toggleDomain = d => setDomains(prev => prev.includes(d) ? prev.filter(x => x !== d) : [...prev, d])
  const toggleLang   = l => setLanguages(prev => prev.includes(l) ? prev.filter(x => x !== l) : [...prev, l])

  const canNext = (step === 0 && seniority) || step > 0

  const STEP_META = [
    { title: 'Your experience level',  sub: 'Calibrates how strictly to filter routine queries.' },
    { title: 'Your domain(s)',          sub: 'Routes you to the right docs and resources.'        },
    { title: 'Your main languages',     sub: 'Optional — used for resource suggestions.'          },
  ]

  return (
    <div style={{ maxWidth: 560, width: '100%', margin: '0 auto', padding: '40px 24px' }}>
      {/* Progress bar */}
      <div style={{ display: 'flex', gap: 6, marginBottom: 32 }}>
        {[0, 1, 2].map(i => (
          <div key={i} style={{ flex: 1, height: 3, borderRadius: 2, background: i <= step ? '#7c6fff' : '#1e1e2e', transition: 'background 0.3s' }} />
        ))}
      </div>

      <p style={{ fontSize: '0.68rem', color: '#5a5a7a', letterSpacing: '0.1em', marginBottom: 6 }}>STEP {step + 1} OF 3</p>
      <h2 style={{ fontFamily: "'Syne',sans-serif", fontWeight: 800, fontSize: '1.6rem', color: '#e8e8f0', marginBottom: 6 }}>
        {STEP_META[step].title}
      </h2>
      <p style={{ fontSize: '0.82rem', color: '#5a5a7a', marginBottom: 28, lineHeight: 1.6 }}>{STEP_META[step].sub}</p>

      {/* Step 0 — Seniority */}
      {step === 0 && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          {SENIORITY_LEVELS.map(s => (
            <button key={s.key} onClick={() => setSeniority(s.key)} style={{
              background: seniority === s.key ? '#14122a' : '#0e0e18',
              border: `1.5px solid ${seniority === s.key ? '#7c6fff' : '#1e1e2e'}`,
              borderRadius: 12, padding: '14px 18px', cursor: 'pointer', textAlign: 'left', transition: 'all 0.18s',
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 3 }}>
                <span style={{ fontSize: '1rem' }}>{s.icon}</span>
                <span style={{ fontFamily: "'Syne',sans-serif", fontWeight: 700, fontSize: '0.9rem', color: seniority === s.key ? '#c8b8ff' : '#e8e8f0' }}>{s.label}</span>
              </div>
              <p style={{ fontSize: '0.74rem', color: '#5a5a7a', marginLeft: 28, lineHeight: 1.5 }}>{s.desc}</p>
            </button>
          ))}
        </div>
      )}

      {/* Step 1 — Domains */}
      {step === 1 && (
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
          {DOMAINS.map(d => (
            <button key={d.key} onClick={() => toggleDomain(d.key)} style={{
              background: domains.includes(d.key) ? '#14122a' : '#0e0e18',
              border: `1.5px solid ${domains.includes(d.key) ? '#7c6fff' : '#1e1e2e'}`,
              borderRadius: 10, padding: '10px 16px', cursor: 'pointer', transition: 'all 0.18s',
              color: domains.includes(d.key) ? '#c8b8ff' : '#8888aa',
              fontFamily: "'DM Mono',monospace", fontSize: '0.82rem',
              display: 'flex', alignItems: 'center', gap: 7,
            }}>
              <span>{d.icon}</span>{d.label}
              {domains.includes(d.key) && <span style={{ color: '#7c6fff', fontSize: '0.68rem' }}>✓</span>}
            </button>
          ))}
        </div>
      )}

      {/* Step 2 — Languages */}
      {step === 2 && (
        <>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 14 }}>
            {LANGUAGES.map(l => (
              <button key={l} onClick={() => toggleLang(l)} style={{
                background: languages.includes(l) ? '#14122a' : '#0e0e18',
                border: `1.5px solid ${languages.includes(l) ? '#7c6fff' : '#1e1e2e'}`,
                borderRadius: 8, padding: '7px 14px', cursor: 'pointer', transition: 'all 0.18s',
                color: languages.includes(l) ? '#c8b8ff' : '#8888aa',
                fontFamily: "'DM Mono',monospace", fontSize: '0.8rem',
              }}>
                {l}{languages.includes(l) && <span style={{ color: '#7c6fff', marginLeft: 5 }}>✓</span>}
              </button>
            ))}
          </div>
          <p style={{ fontSize: '0.72rem', color: '#3a3a5a' }}>Select all that apply — or skip this step.</p>
        </>
      )}

      {/* Navigation */}
      <div style={{ display: 'flex', gap: 10, marginTop: 28, justifyContent: 'space-between', alignItems: 'center' }}>
        <button onClick={onSkip} style={{ background: 'transparent', border: 'none', color: '#3a3a5a', cursor: 'pointer', fontFamily: "'DM Mono',monospace", fontSize: '0.78rem' }}>
          Skip profile →
        </button>
        <div style={{ display: 'flex', gap: 8 }}>
          {step > 0 && (
            <button onClick={() => setStep(s => s - 1)} style={{ background: '#0e0e18', border: '1px solid #2a2a3a', borderRadius: 8, color: '#8888aa', cursor: 'pointer', fontFamily: "'DM Mono',monospace", fontSize: '0.82rem', padding: '10px 20px' }}>
              ← Back
            </button>
          )}
          {step < 2 ? (
            <button onClick={() => setStep(s => s + 1)} disabled={!canNext} style={{
              background: canNext ? 'linear-gradient(135deg,#7c6fff,#ff6b9d)' : '#1e1e2e',
              border: 'none', borderRadius: 8, color: canNext ? 'white' : '#3a3a5a',
              cursor: canNext ? 'pointer' : 'not-allowed', fontFamily: "'Syne',sans-serif",
              fontWeight: 700, fontSize: '0.88rem', padding: '10px 24px', transition: 'all 0.2s',
            }}>
              Continue →
            </button>
          ) : (
            <button onClick={() => onSave({ seniority, domains, languages })} style={{
              background: 'linear-gradient(135deg,#7c6fff,#ff6b9d)', border: 'none', borderRadius: 8,
              color: 'white', cursor: 'pointer', fontFamily: "'Syne',sans-serif",
              fontWeight: 700, fontSize: '0.88rem', padding: '10px 24px',
            }}>
              Save Profile ✓
            </button>
          )}
        </div>
      </div>
    </div>
  )
}
