/**
 * App.jsx
 * v0.3 — profile-aware root. Orchestrates three screens:
 *   onboarding → profile-setup → app
 * Profile state lives in useProfile (localStorage-persisted).
 */

import { useState, useCallback } from 'react'
import { AI_MODELS, SAMPLE_QUERIES, SENIORITY_LEVELS } from './lib/constants'
import { useProfile }    from './hooks/useProfile'
import { useSession }    from './hooks/useSession'
import { useEvaluator }  from './hooks/useEvaluator'
import { ThresholdControl } from './components/ThresholdControl'
import { VerdictCard }      from './components/VerdictCard'
import { ImpactDashboard }  from './components/ImpactDashboard'
import { ProfileSetup }     from './components/ProfileSetup'

// ─── ONBOARDING WELCOME SCREEN ────────────────────────────────────────────────
function OnboardingScreen({ onSetup, onSkip }) {
  return (
    <div style={{ maxWidth: 560, margin: '0 auto', padding: '48px 24px' }}>
      <h1 style={{
        fontFamily: 'var(--font-display)', fontWeight: 800,
        fontSize: 'clamp(1.8rem,4vw,2.8rem)', letterSpacing: '-0.03em', lineHeight: 1.1,
        background: 'linear-gradient(135deg,#e8e8f0 0%,#7c6fff 50%,#ff6b9d 100%)',
        WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text',
        marginBottom: 14,
      }}>
        Smarter queries<br />start with knowing you.
      </h1>
      <p style={{ fontSize: '0.88rem', color: 'var(--text-faint)', lineHeight: 1.7, maxWidth: 420, marginBottom: 32 }}>
        NeedAI? scores every query on whether it genuinely needs AI.
        Tell us about yourself and we personalise those verdicts — a senior engineer
        asking a basic question gets routed to docs, not tokens.
      </p>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 10, marginBottom: 32 }}>
        {[
          { icon: '🎯', text: 'Verdicts calibrated to your experience level' },
          { icon: '📖', text: 'Directed to the right docs and resources for your stack' },
          { icon: '💰', text: 'Session savings tracked — cost, energy, water, CO₂' },
        ].map((f, i) => (
          <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 12, background: 'var(--bg-surface)', border: '1px solid var(--border-dim)', borderRadius: 10, padding: '12px 16px' }}>
            <span style={{ fontSize: '1.1rem' }}>{f.icon}</span>
            <span style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>{f.text}</span>
          </div>
        ))}
      </div>
      <div style={{ display: 'flex', gap: 10 }}>
        <button onClick={onSetup} style={{ flex: 1, background: 'linear-gradient(135deg,#7c6fff,#ff6b9d)', border: 'none', borderRadius: 10, color: 'white', cursor: 'pointer', fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: '0.92rem', padding: '14px 24px' }}>
          Set up my profile →
        </button>
        <button onClick={onSkip} style={{ background: 'var(--bg-surface)', border: '1px solid var(--border-mid)', borderRadius: 10, color: 'var(--text-faint)', cursor: 'pointer', fontFamily: 'var(--font-mono)', fontSize: '0.82rem', padding: '14px 20px' }}>
          Skip
        </button>
      </div>
    </div>
  )
}

// ─── MAIN APP ─────────────────────────────────────────────────────────────────
export default function App() {
  const { profile, screen, setScreen, saveProfile, skipProfile, clearProfile } = useProfile()
  const { session, history, saved, addResult, resetSession } = useSession()

  const [query,          setQuery]          = useState('')
  const [activeTab,      setActiveTab]      = useState('evaluator')
  const [selectedModel,  setSelectedModel]  = useState('claude-sonnet')
  const [showProfileEdit,setShowProfileEdit]= useState(false)

  const { threshold, activePreset, result, animating, feedback,
          setFeedback, applyPreset, handleThresholdChange, evaluate } =
    useEvaluator({ onResult: addResult, selectedModel, profile })

  const handleSample = useCallback(s => { setQuery(s); evaluate(s, threshold) }, [evaluate, threshold])

  const seniority = profile ? SENIORITY_LEVELS.find(s => s.key === profile.seniority) : null

  const tabStyle = tab => ({
    background:   activeTab === tab ? 'var(--bg-elevated)' : 'transparent',
    border:       `1px solid ${activeTab === tab ? 'var(--border-mid)' : 'transparent'}`,
    borderRadius: 8, color: activeTab === tab ? 'var(--text-primary)' : 'var(--text-faint)',
    cursor: 'pointer', fontFamily: 'var(--font-mono)', fontSize: '0.78rem',
    padding: '8px 18px', transition: 'all 0.2s',
  })

  // ── ONBOARDING ──
  if (screen === 'onboarding') {
    return (
      <div style={{ minHeight: '100vh' }}>
        <OnboardingScreen onSetup={() => setScreen('profile-setup')} onSkip={skipProfile} />
      </div>
    )
  }

  // ── PROFILE SETUP ──
  if (screen === 'profile-setup') {
    return (
      <div style={{ minHeight: '100vh' }}>
        <ProfileSetup onSave={saveProfile} onSkip={skipProfile} />
      </div>
    )
  }

  // ── MAIN APP ──
  return (
    <>
      <style>{`
        @keyframes slideUp { from { opacity:0; transform:translateY(16px); } to { opacity:1; transform:translateY(0); } }
        @keyframes ringFill { from { stroke-dashoffset:283; } }
        @keyframes spin { from{transform:rotate(0deg);} to{transform:rotate(360deg);} }
        .spin { animation: spin .8s linear infinite; }
        textarea { background:var(--bg-elevated); border:1.5px solid var(--border-mid); border-radius:12px; color:var(--text-primary); font-family:var(--font-mono); font-size:.95rem; padding:16px 20px; width:100%; resize:none; outline:none; transition:border-color .2s; line-height:1.6; }
        textarea:focus { border-color:var(--accent); }
        textarea::placeholder { color:var(--text-ghost); }
        .eval-btn { background:linear-gradient(135deg,#7c6fff,#ff6b9d); border:none; border-radius:10px; color:white; cursor:pointer; font-family:var(--font-display); font-size:.95rem; font-weight:700; letter-spacing:.04em; padding:14px 32px; transition:opacity .2s,transform .1s; }
        .eval-btn:hover:not(:disabled) { opacity:.88; transform:translateY(-1px); }
        .eval-btn:disabled { opacity:.4; cursor:not-allowed; }
        .sample-chip { background:var(--bg-hover); border:1px solid var(--border-mid); border-radius:20px; color:var(--text-muted); cursor:pointer; font-family:var(--font-mono); font-size:.72rem; padding:6px 14px; transition:all .2s; white-space:nowrap; }
        .sample-chip:hover { border-color:var(--accent); color:var(--text-primary); background:var(--bg-elevated); }
        input[type=range]::-webkit-slider-thumb { -webkit-appearance:none; width:20px; height:20px; border-radius:50%; background:#e8e8f0; border:3px solid #0a0a0f; box-shadow:0 0 0 2px #7c6fff; cursor:pointer; margin-top:-7px; }
        select.model-select { background:var(--bg-elevated); border:1px solid var(--border-mid); border-radius:8px; color:var(--text-primary); font-family:var(--font-mono); font-size:.78rem; padding:8px 12px; outline:none; cursor:pointer; }
        .history-item { background:var(--bg-elevated); border:1px solid var(--border-dim); border-radius:10px; cursor:pointer; padding:12px 16px; transition:border-color .2s; }
        .history-item:hover { border-color:var(--border-mid); }
        .pulse { animation: pulse 2s infinite; }
        @keyframes pulse { 0%,100%{opacity:1;} 50%{opacity:.4;} }
      `}</style>

      {/* ── HEADER ── */}
      <header style={{ borderBottom: '1px solid var(--border-subtle)', padding: '16px 32px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <div className="pulse" style={{ width: 8, height: 8, borderRadius: '50%', background: 'var(--accent)' }} />
          <span style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: '0.95rem', letterSpacing: '0.06em', color: 'var(--accent)' }}>NEEDAI?</span>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          {profile ? (
            <button onClick={() => setShowProfileEdit(true)} style={{ display: 'flex', alignItems: 'center', gap: 8, background: 'var(--bg-surface)', border: '1px solid var(--border-mid)', borderRadius: 20, padding: '5px 12px', cursor: 'pointer' }}>
              <span style={{ fontSize: '0.85rem' }}>{seniority?.icon}</span>
              <span style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>{seniority?.label.split(' ')[0]}</span>
              <span style={{ fontSize: '0.62rem', color: 'var(--text-ghost)' }}>· {profile.domains.slice(0, 2).join(', ') || 'General'}</span>
            </button>
          ) : (
            <button onClick={() => setScreen('profile-setup')} style={{ fontSize: '0.72rem', color: 'var(--text-faint)', background: 'transparent', border: '1px solid var(--border-mid)', borderRadius: 20, padding: '5px 14px', cursor: 'pointer' }}>
              + Set up profile
            </button>
          )}
          {session.evaluated > 0 && (
            <span style={{ fontSize: '0.7rem', color: 'var(--green)', background: 'var(--green-bg)', border: '1px solid var(--green-border)', borderRadius: 20, padding: '3px 10px' }}>
              ${saved.cost.toFixed(4)} saved
            </span>
          )}
          <span style={{ fontSize: '0.7rem', color: 'var(--text-ghost)', letterSpacing: '0.08em' }}>v0.3.0</span>
        </div>
      </header>

      {/* Profile edit modal */}
      {showProfileEdit && (
        <div style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.85)', zIndex: 100, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 24 }}>
          <div style={{ background: 'var(--bg-base)', border: '1px solid var(--border-mid)', borderRadius: 16, width: '100%', maxWidth: 560, maxHeight: '85vh', overflowY: 'auto', position: 'relative' }}>
            <button onClick={() => setShowProfileEdit(false)} style={{ position: 'absolute', top: 14, right: 16, background: 'transparent', border: 'none', color: 'var(--text-faint)', cursor: 'pointer', fontSize: '1rem' }}>✕</button>
            <ProfileSetup
              onSave={p => { saveProfile(p); setShowProfileEdit(false) }}
              onSkip={() => setShowProfileEdit(false)}
            />
          </div>
        </div>
      )}

      <main style={{ maxWidth: 860, margin: '0 auto', padding: '36px 24px' }}>
        {/* Hero */}
        <div style={{ marginBottom: 24, textAlign: 'center' }}>
          <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(1.6rem,4vw,2.8rem)', fontWeight: 800, letterSpacing: '-0.03em', lineHeight: 1.1, background: 'linear-gradient(135deg,#e8e8f0 0%,#7c6fff 50%,#ff6b9d 100%)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text', marginBottom: 10 }}>
            Does this query deserve AI?
          </h1>
          {profile && (
            <p style={{ fontSize: '0.82rem', color: 'var(--text-faint)' }}>
              Scoring as: <span style={{ color: '#c8b8ff' }}>{seniority?.icon} {seniority?.label}</span>
              {profile.domains.length > 0 && <span> · <span style={{ color: '#c8b8ff' }}>{profile.domains.join(', ')}</span></span>}
            </p>
          )}
        </div>

        {/* Tabs */}
        <div style={{ display: 'flex', gap: 8, marginBottom: 24, justifyContent: 'center' }}>
          <button style={tabStyle('evaluator')} onClick={() => setActiveTab('evaluator')}>⚡ Evaluator</button>
          <button style={tabStyle('dashboard')} onClick={() => setActiveTab('dashboard')}>
            📊 Impact Dashboard
            {session.skipped > 0 && <span style={{ marginLeft: 6, background: 'var(--accent)', borderRadius: 10, padding: '1px 7px', fontSize: '0.65rem', color: 'white' }}>{session.skipped}</span>}
          </button>
        </div>

        {/* ── EVALUATOR TAB ── */}
        {activeTab === 'evaluator' && (
          <>
            <ThresholdControl threshold={threshold} activePreset={activePreset} onPreset={applyPreset} onChange={handleThresholdChange} />

            {/* Model selector */}
            <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 16, background: 'var(--bg-surface)', border: '1px solid var(--border-dim)', borderRadius: 12, padding: '12px 18px' }}>
              <span style={{ fontSize: '0.74rem', color: 'var(--text-faint)', flexShrink: 0 }}>Compare against:</span>
              <select className="model-select" value={selectedModel} onChange={e => setSelectedModel(e.target.value)}>
                {AI_MODELS.map(m => <option key={m.key} value={m.key}>{m.label} (in ${m.inputPer1M}/M · out ${m.outputPer1M}/M)</option>)}
              </select>
            </div>

            {/* Query input */}
            <div style={{ marginBottom: 20 }}>
              <textarea rows={4} placeholder="Type your query here..." value={query} onChange={e => setQuery(e.target.value)}
                onKeyDown={e => { if (e.key === 'Enter' && e.metaKey) evaluate(query) }} />
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: 10 }}>
                <span style={{ fontSize: '0.72rem', color: 'var(--text-ghost)' }}>⌘ + Enter to evaluate</span>
                <button className="eval-btn" onClick={() => evaluate(query)} disabled={!query.trim() || animating}>
                  {animating ? 'Evaluating...' : 'Evaluate Query →'}
                </button>
              </div>
            </div>

            {/* Sample queries */}
            <div style={{ marginBottom: 32 }}>
              <p style={{ fontSize: '0.7rem', color: 'var(--text-ghost)', letterSpacing: '0.08em', marginBottom: 8 }}>TRY A SAMPLE</p>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                {SAMPLE_QUERIES.map((s, i) => <button key={i} className="sample-chip" onClick={() => handleSample(s)}>{s.length > 42 ? s.slice(0, 42) + '…' : s}</button>)}
              </div>
            </div>

            {/* Loading */}
            {animating && (
              <div style={{ textAlign: 'center', padding: '48px 0' }}>
                <div className="spin" style={{ width: 40, height: 40, border: '2px solid var(--border-mid)', borderTopColor: 'var(--accent)', borderRadius: '50%', margin: '0 auto 14px' }} />
                <p style={{ color: 'var(--text-ghost)', fontSize: '0.8rem' }}>ANALYSING QUERY…</p>
              </div>
            )}

            {/* Verdict */}
            {result && !animating && <VerdictCard result={result} threshold={threshold} feedback={feedback} onFeedback={setFeedback} profile={profile} />}

            {/* History */}
            {history.length > 1 && (
              <div style={{ marginTop: 36 }}>
                <p style={{ fontSize: '0.68rem', color: 'var(--text-ghost)', letterSpacing: '0.1em', marginBottom: 10 }}>RECENT EVALUATIONS</p>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 7 }}>
                  {history.slice(1).map((h, i) => {
                    const w = h.worthiness >= threshold
                    return (
                      <div key={i} className="history-item" onClick={() => { setQuery(h.query); setFeedback(null) }}>
                        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                          <span style={{ fontSize: '0.78rem', color: 'var(--text-muted)', flex: 1, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap', marginRight: 14 }}>{h.query}</span>
                          <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexShrink: 0 }}>
                            <span style={{ fontSize: '0.67rem', color: 'var(--text-ghost)' }}>${h.cost.toFixed(5)}</span>
                            <span style={{ fontSize: '0.7rem', fontWeight: 500, color: w ? 'var(--green-text)' : '#fdba74' }}>{w ? '✓' : '✗'} {h.worthiness}</span>
                          </div>
                        </div>
                      </div>
                    )
                  })}
                </div>
              </div>
            )}
          </>
        )}

        {/* ── DASHBOARD TAB ── */}
        {activeTab === 'dashboard' && <ImpactDashboard session={session} saved={saved} onReset={resetSession} />}

        {/* Footer */}
        <footer style={{ marginTop: 52, paddingTop: 18, borderTop: '1px solid var(--border-subtle)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <span style={{ fontSize: '0.67rem', color: 'var(--text-ghost)' }}>
            Rule-based engine · No AI calls during evaluation · Env estimates are directional
          </span>
          <span style={{ fontSize: '0.67rem', color: 'var(--text-ghost)' }}>v0.3.0</span>
        </footer>
      </main>
    </>
  )
}
