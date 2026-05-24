# NeedAI? 🔍

> **Evaluate before you call AI.** A query worthiness evaluator that tells you whether a task genuinely needs an AI call — and shows exactly what you save in cost, energy, and water when you skip it.

---

## What It Does

Most AI queries don't need AI. Factual lookups, math, format conversions, template fills — these are handled faster and more reliably by deterministic tools. **NeedAI?** scores each query across 5 dimensions and gives you an instant verdict.

```
User query → Intent scoring → Worthiness verdict → DIY suggestion or AI call
```

Zero AI calls are made during evaluation. The evaluator itself is entirely rule-based.

---

## Features

- **Worthiness score (0–100)** with animated ring meter
- **Adjustable threshold** — Strict / Balanced / Relaxed presets + custom slider
- **5 scoring dimensions** — Ambiguity, Creativity, Personal Context, Verifiability, DIY Effort
- **DIY suggestions** — when AI isn't needed, tells you which tool to use instead
- **Per-query cost tags** — tokens, $, energy (Wh), water (ml), CO₂
- **Model selector** — compare savings against Claude Sonnet, Haiku, GPT-4o, GPT-4o mini, Gemini 1.5 Pro
- **Impact Dashboard** — session before/after comparison, savings cards, annual projections
- **Feedback loop** — agree/disagree on verdicts (foundation for Phase 2 calibration)

---

## Architecture

```
src/
├── lib/
│   ├── constants.js    # Presets, dimensions, model pricing, env constants
│   ├── scoring.js      # Task detection, dimension scoring, worthiness formula
│   └── cost.js         # Token estimation, financial & environmental cost engine
├── hooks/
│   ├── useEvaluator.js # Threshold management, evaluation flow
│   └── useSession.js   # Session accumulation, history, savings delta
├── components/
│   ├── ThresholdControl.jsx  # Preset buttons + slider
│   ├── VerdictCard.jsx       # Score ring, reason, dimensions, DIY tip
│   ├── ImpactDashboard.jsx   # Before/after, savings cards, projections
│   └── AnimatedNumber.jsx    # Smooth numeric counter
├── App.jsx             # Root — tab layout, model selector, query input
├── main.jsx            # React entry point
└── index.css           # CSS custom properties / design tokens
```

---

## Scoring Formula

```
proAI  = avg(ambiguity, creativity, personalContext)
antiAI = avg(verifiability, diyEffort)
score  = clamp(round((proAI × 0.65 − antiAI × 0.35 + 0.35) × 100), 0, 100)
worthy = score ≥ threshold
```

---

## Environmental Estimates

| Metric | Rate | Source |
|--------|------|--------|
| Energy | ~0.005 kWh / 1K tokens | Patterson et al. 2021; Goldman Sachs 2024 |
| Water  | ~0.5 ml / 1K tokens    | Microsoft Sustainability Report 2023 |
| CO₂    | 386 g / kWh            | US EPA eGrid 2023 avg grid factor |

All figures are estimates. Clearly labelled as directional in the UI.

---

## Quickstart

```bash
# Install dependencies
npm install

# Start dev server
npm run dev

# Build for production
npm run build
```

---

## Roadmap

| Phase | Status | What |
|-------|--------|------|
| 1 | ✅ Done | Rule-based evaluator, threshold control |
| 2 | ✅ Done | Cost & environmental impact dashboard |
| 3 | Planned | Local ML classifier (distilbert/fastText) for edge cases |
| 4 | Planned | REST API + JS SDK for embedding |
| 5 | Planned | User accounts, team mode, cumulative analytics |

---

## Contributing

PRs welcome. Run `npm run lint` before submitting.
