/**
 * App.jsx
 * Root component — composes evaluator tab and dashboard tab.
 */

import { useState, useCallback } from 'react'
import { AI_MODELS, SAMPLE_QUERIES } from './lib/constants'
import { useSession }    from './hooks/useSession'
import { useEvaluator }  from './hooks/useEvaluator'
import { ThresholdControl } from './components/ThresholdControl'
import { VerdictCard }      from './components/VerdictCard'
import { ImpactDashboard }  from './components/ImpactDashboard'

export default function App() {
  const [query,         setQuery]         = useState('')
  const [activeTab,     setActiveTab]     = useState('evaluator')
  const [selectedModel, setSelectedModel] = useState('claude-sonnet')

  const { session, history, saved, addResult, resetSession } = useSession()

  const { threshold, activePreset, result, animating, feedback,
          setFeedback, applyPreset, handleThresholdChange, evaluate } =
    useEvaluator({ onResult: addResult, selectedModel })

  const handleSample = useCallback((s) => {
    setQuery(s)
    evaluate(s, threshold)
  }, [evaluate, threshold])

  const tabStyle = (tab) => ({
    background:    activeTab === tab ? 'var(--bg-elevated)' : 'transparent',
    border:        `1px solid ${activeTab === tab ? 'var(--border-mid)' : 'transparent'}`,
    borderRadius:  8,
    color:         activeTab === tab ? 'var(--text-primary)' : 'var(--text-faint)',
    cursor:        'pointer',
    fontFamily:    'var(--font-mono)',
    fontSize:      '0.78rem',
    padding:       '8px 18px',
    transition:    'all 0.2s',
  })

  return (
    <div style={{ minHeight: '100vh' }}>
      <style>{`
        @keyframes slideUp { from { opacity:0; transform:translateY(16px); } to { opacity:1; transform:translateY(0); } }
        @keyframes ringFill { from { stroke-dashoffset:283; } }
        @keyframes pulse { 0%,100%{opacity:1;} 50%{opacity:.4;} }
        @keyframes spin  { from{transform:rotate(0deg);} to{transform:rotate(360deg);} }
        .pulse { animation: pulse 2s infinite; }
        .spin  { animation: spin .8s linear infinite; }
        input[type=range]::-webkit-slider-thumb {
          -webkit-appearance:none; appearance:none; width:20px; height:20px; border-radius:50%;
          background:#e8e8f0; border:3px solid #0a0a0f; box-shadow:0 0 0 2px #7c6fff;
          cursor:pointer; margin-top:-7px; transition:box-shadow .2s;
        }
        input[type=range]::-webkit-slider-thumb:hover { box-shadow:0 0 0 4px rgba(124,111,255,.3); }
        input[type=range]::-webkit-slider-runnable-track { height:6px; border-radius:4px; background:transparent; }
        .surface-card { background:var(--bg-surface); border:1px solid var(--border-dim); border-radius:16px; padding:24px 28px; }
        .history-item { background:var(--bg-elevated); border:1px solid var(--border-dim); border-radius:10px; cursor:pointer; padding:12px 16px; transition:border-color .2s; }
        .history-item:hover { border-color:var(--border-mid); }
        textarea { background:var(--bg-elevated); border:1.5px solid var(--border-mid); border-radius:12px; color:var(--text-primary); font-family:var(--font-mono); font-size:.95rem; padding:16px 20px; width:100%; resize:none; outline:none; transition:border-color .2s; line-height:1.6; }
        textarea:focus { border-color:var(--accent); }
        textarea::placeholder { color:var(--text-ghost); }
        .eval-btn { background:linear-gradient(135deg,#7c6fff,#ff6b9d); border:none; border-radius:10px; color:white; cursor:pointer; font-family:var(--font-display); font-size:.95rem; font-weight:700; letter-spacing:.04em; padding:14px 32px; transition:opacity .2s,transform .1s; }
        .eval-btn:hover:not(:disabled) { opacity:.88; transform:translateY(-1px); }
        .eval-btn:active:not(:disabled) { transform:translateY(0); }
        .eval-btn:disabled { opacity:.4; cursor:not-allowed; }
        .sample-chip { background:var(--bg-hover); border:1px solid var(--border-mid); border-radius:20px; color:var(--text-muted); cursor:pointer; font-family:var(--font-mono); font-size:.72rem; padding:6px 14px; transition:all .2s; white-space:nowrap; }
        .sample-chip:hover { border-color:var(--accent); color:var(--text-primary); background:var(--bg-elevated); }
        select.model-select { background:var(--bg-elevated); border:1px solid var(--border-mid); border-radius:8px; color:var(--text-primary); font-family:var(--font-mono); font-size:.78rem; padding:8px 12px; outline:none; cursor:pointer; transition:border-color .2s; }
        select.model-select:focus { border-color:var(--accent); }
      `}</style>

      {/* ── HEADER ── */}
      <header style={{ borderBottom: '1px solid var(--border-subtle)', padding: '20px 32px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <div className="pulse" style={{ width: 10, height: 10, borderRadius: '50%', background: 'var(--accent)' }} />
          <span style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: '1rem', letterSpacing: '0.06em', color: 'var(--accent)' }}>
            NEEDAI?
          </span>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          {session.evaluated > 0 && (
            <span style={{ fontSize: '0.7rem', color: 'var(--green)', background: 'var(--green-bg)', border: '1px solid var(--green-border)', borderRadius: 20, padding: '3px 10px' }}>
              ${saved.cost.toFixed(4)} saved
            </span>
          )}
          <span style={{ fontSize: '0.7rem', color: 'var(--text-ghost)', letterSpacing: '0.08em' }}>v0.2.0</span>
        </div>
      </header>

      <main style={{ maxWidth: 860, margin: '0 auto', padding: '40px 24px' }}>

        {/* Hero */}
        <div style={{ marginBottom: 32, textAlign: 'center' }}>
          <h1 style={{
            fontFamily: 'var(--font-display)', fontSize: 'clamp(1.8rem,4.5vw,3.2rem)',
            fontWeight: 800, letterSpacing: '-0.03em', lineHeight: 1.1,
            background: 'linear-gradient(135deg,#e8e8f0 0%,#7c6fff 50%,#ff6b9d 100%)',
            WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text',
            marginBottom: 14,
          }}>
            Does this query<br />deserve AI?
          </h1>
          <p style={{ color: 'var(--text-faint)', fontSize: '0.9rem', lineHeight: 1.7, maxWidth: 460, margin: '0 auto' }}>
            Evaluate queries. Skip the unnecessary ones. See exactly what you save in cost, energy, and water.
          </p>
        </div>

        {/* Tabs */}
        <div style={{ display: 'flex', gap: 8, marginBottom: 28, justifyContent: 'center' }}>
          <button style={tabStyle('evaluator')} onClick={() => setActiveTab('evaluator')}>⚡ Evaluator</button>
          <button style={tabStyle('dashboard')} onClick={() => setActiveTab('dashboard')}>
            📊 Impact Dashboard
            {session.skipped > 0 && (
              <span style={{ marginLeft: 6, background: 'var(--accent)', borderRadius: 10, padding: '1px 7px', fontSize: '0.65rem', color: 'white' }}>
                {session.skipped}
              </span>
            )}
          </button>
        </div>

        {/* ── EVALUATOR TAB ── */}
        {activeTab === 'evaluator' && (
          <>
            <ThresholdControl
              threshold={threshold} activePreset={activePreset}
              onPreset={applyPreset} onChange={handleThresholdChange}
            />

            {/* Model selector */}
            <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 20, background: 'var(--bg-surface)', border: '1px solid var(--border-dim)', borderRadius: 12, padding: '14px 20px' }}>
              <span style={{ fontSize: '0.75rem', color: 'var(--text-faint)', flexShrink: 0 }}>Compare against:</span>
              <select className="model-select" value={selectedModel} onChange={e => setSelectedModel(e.target.value)}>
                {AI_MODELS.map(m => (
                  <option key={m.key} value={m.key}>
                    {m.label} (in ${m.inputPer1M}/M · out ${m.outputPer1M}/M)
                  </option>
                ))}
              </select>
            </div>

            {/* Query input */}
            <div style={{ marginBottom: 24 }}>
              <textarea
                rows={4}
                placeholder="Type your query here... e.g. 'What is 20% of 450?' or 'Help me design a pricing strategy for my startup'"
                value={query}
                onChange={e => setQuery(e.target.value)}
                onKeyDown={e => { if (e.key === 'Enter' && e.metaKey) evaluate(query) }}
              />
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: 12 }}>
                <span style={{ fontSize: '0.72rem', color: 'var(--text-ghost)' }}>⌘ + Enter to evaluate</span>
                <button className="eval-btn" onClick={() => evaluate(query)} disabled={!query.trim() || animating}>
                  {animating ? 'Evaluating...' : 'Evaluate Query →'}
                </button>
              </div>
            </div>

            {/* Sample queries */}
            <div style={{ marginBottom: 36 }}>
              <p style={{ fontSize: '0.72rem', color: 'var(--text-ghost)', letterSpacing: '0.08em', marginBottom: 10 }}>TRY A SAMPLE</p>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                {SAMPLE_QUERIES.map((s, i) => (
                  <button key={i} className="sample-chip" onClick={() => handleSample(s)}>
                    {s.length > 42 ? s.slice(0, 42) + '…' : s}
                  </button>
                ))}
              </div>
            </div>

            {/* Loading */}
            {animating && (
              <div style={{ textAlign: 'center', padding: '48px 0' }}>
                <div className="spin" style={{ width: 40, height: 40, border: '2px solid var(--border-mid)', borderTopColor: 'var(--accent)', borderRadius: '50%', margin: '0 auto 16px' }} />
                <p style={{ color: 'var(--text-ghost)', fontSize: '0.8rem', letterSpacing: '0.06em' }}>ANALYSING QUERY…</p>
              </div>
            )}

            {/* Verdict */}
            {result && !animating && (
              <VerdictCard result={result} threshold={threshold} feedback={feedback} onFeedback={setFeedback} />
            )}

            {/* History */}
            {history.length > 1 && (
              <div style={{ marginTop: 40 }}>
                <p style={{ fontSize: '0.68rem', color: 'var(--text-ghost)', letterSpacing: '0.1em', marginBottom: 12 }}>RECENT EVALUATIONS</p>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                  {history.slice(1).map((h, i) => {
                    const w = h.worthiness >= threshold
                    return (
                      <div key={i} className="history-item"
                        onClick={() => { setQuery(h.query); setFeedback(null) }}>
                        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                          <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)', flex: 1, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap', marginRight: 16 }}>
                            {h.query}
                          </span>
                          <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexShrink: 0 }}>
                            <span style={{ fontSize: '0.68rem', color: 'var(--text-ghost)' }}>${h.cost.toFixed(5)}</span>
                            <span style={{ fontSize: '0.7rem', fontWeight: 500, color: w ? 'var(--green-text)' : '#fdba74' }}>
                              {w ? '✓' : '✗'} {h.worthiness}
                            </span>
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
        {activeTab === 'dashboard' && (
          <ImpactDashboard session={session} saved={saved} onReset={resetSession} />
        )}

        {/* Footer */}
        <footer style={{ marginTop: 56, paddingTop: 20, borderTop: '1px solid var(--border-subtle)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <span style={{ fontSize: '0.68rem', color: 'var(--text-ghost)' }}>
            Rule-based engine · No AI calls during evaluation · Environmental estimates are directional
          </span>
          <span style={{ fontSize: '0.68rem', color: 'var(--text-ghost)' }}>v0.2.0</span>
        </footer>
      </main>
    </div>
  )
}
