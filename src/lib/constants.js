// ─── WORTHINESS THRESHOLD PRESETS ────────────────────────────────────────────
export const PRESETS = [
  {
    key: 'strict',
    label: 'Strict',
    threshold: 72,
    icon: '🔒',
    color: '#ef4444',
    description: 'Only clearly complex, creative, or deeply personal queries pass. Aggressively filters routine tasks.',
  },
  {
    key: 'balanced',
    label: 'Balanced',
    threshold: 55,
    icon: '⚖️',
    color: '#7c6fff',
    description: 'Default mode. Passes queries with meaningful ambiguity or synthesis requirements.',
  },
  {
    key: 'relaxed',
    label: 'Relaxed',
    threshold: 38,
    icon: '🌊',
    color: '#22c55e',
    description: 'Permissive — most queries pass. Use when you prefer AI assistance even for borderline tasks.',
  },
]

// ─── SCORING DIMENSIONS ───────────────────────────────────────────────────────
export const DIMENSIONS = [
  { key: 'ambiguity',       label: 'Ambiguity',           aiPositive: true  },
  { key: 'creativity',      label: 'Creativity Required', aiPositive: true  },
  { key: 'personalContext', label: 'Personal Context',    aiPositive: true  },
  { key: 'verifiability',   label: 'Easy to Verify',      aiPositive: false },
  { key: 'diyEffort',       label: 'Low DIY Effort',      aiPositive: false },
]

// ─── DIY SUGGESTIONS BY TASK TYPE ────────────────────────────────────────────
export const DIY_SUGGESTIONS = {
  math:     { label: 'Use a Calculator',    icon: '🔢', tip: 'Wolfram Alpha or your phone calculator handles this instantly.' },
  lookup:   { label: 'Search the Web',      icon: '🔍', tip: 'Google, Wikipedia, or a quick search will give a reliable answer.' },
  format:   { label: 'Use a Template',      icon: '📋', tip: 'Most writing tools or office suites have templates for this.' },
  code:     { label: 'Check Documentation', icon: '📖', tip: 'Official docs, Stack Overflow, or MDN are more reliable than AI for specifics.' },
  decision: { label: 'Use a Framework',     icon: '🧠', tip: 'Try a pros/cons list, a decision matrix, or talk it through with a peer.' },
  data:     { label: 'Use a Spreadsheet',   icon: '📊', tip: 'Excel or Google Sheets can compute, sort, and analyse data without AI.' },
  default:  { label: 'Handle Yourself',     icon: '⚡', tip: 'This is straightforward enough to solve with existing tools or a quick search.' },
}

// ─── AI MODELS & PRICING (per 1M tokens) ─────────────────────────────────────
export const AI_MODELS = [
  { key: 'claude-sonnet', label: 'Claude Sonnet 4',  inputPer1M: 3.00,  outputPer1M: 15.00 },
  { key: 'claude-haiku',  label: 'Claude Haiku',     inputPer1M: 0.25,  outputPer1M: 1.25  },
  { key: 'gpt4o',         label: 'GPT-4o',           inputPer1M: 2.50,  outputPer1M: 10.00 },
  { key: 'gpt4o-mini',    label: 'GPT-4o mini',      inputPer1M: 0.15,  outputPer1M: 0.60  },
  { key: 'gemini15pro',   label: 'Gemini 1.5 Pro',   inputPer1M: 1.25,  outputPer1M: 5.00  },
]

// Expected output token counts by task category
export const EXPECTED_OUTPUT_TOKENS = {
  math:     60,
  lookup:   120,
  format:   350,
  code:     400,
  decision: 450,
  data:     300,
  default:  280,
}

// ─── ENVIRONMENTAL CONSTANTS ──────────────────────────────────────────────────
// Sources:
//   Energy  — Patterson et al. 2021; Goldman Sachs AI Energy report 2024
//   Water   — Microsoft Sustainability Report 2023
//   CO₂     — US EPA eGrid 2023 average grid emission factor
export const ENV_PER_TOKEN = {
  energyKwh:  0.000005,  // ~0.005 kWh per 1 000 tokens
  waterMl:    0.0005,    // ~0.5 ml  per 1 000 tokens
  co2gPerKwh: 386,       // g CO₂ per kWh (US avg grid)
}

// ─── SAMPLE QUERIES ───────────────────────────────────────────────────────────
export const SAMPLE_QUERIES = [
  "What is the capital of Australia?",
  "Help me think through whether to accept this job offer",
  "Convert 250 USD to EUR",
  "Write a strategy for reducing churn in a B2B SaaS product",
  "What does the word 'ephemeral' mean?",
  "Help me draft a performance review for a team member who is strong technically but struggles with communication",
]
