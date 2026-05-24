/**
 * cost.js
 * Token, financial, and environmental cost estimation engine.
 *
 * All figures are estimates — clearly labelled as such in the UI.
 * Sources:
 *   Token energy  — Patterson et al. 2021; Goldman Sachs AI Energy report 2024
 *   Water         — Microsoft Sustainability Report 2023
 *   CO₂           — US EPA eGrid 2023 avg grid emission factor (386 g CO₂/kWh)
 */

import { AI_MODELS, EXPECTED_OUTPUT_TOKENS, ENV_PER_TOKEN } from './constants'

// ─── TOKEN ESTIMATION ─────────────────────────────────────────────────────────
/**
 * Estimates input and output token counts for a query.
 * Input:  word count × 1.35 (average tokens-per-word ratio)
 * Output: category-based expected response length
 *
 * @param {string} query
 * @param {string} taskType
 * @returns {{ inputTokens: number, outputTokens: number, totalTokens: number }}
 */
export function estimateTokens(query, taskType) {
  const inputTokens  = Math.ceil(query.trim().split(/\s+/).length * 1.35)
  const outputTokens = EXPECTED_OUTPUT_TOKENS[taskType] ?? 280
  return { inputTokens, outputTokens, totalTokens: inputTokens + outputTokens }
}

// ─── FINANCIAL COST ───────────────────────────────────────────────────────────
/**
 * Computes API cost in USD based on token counts and model pricing.
 *
 * @param {{ inputTokens: number, outputTokens: number }} tokens
 * @param {string} modelKey
 * @returns {number} cost in USD
 */
export function computeCost(tokens, modelKey) {
  const model = AI_MODELS.find(m => m.key === modelKey) ?? AI_MODELS[0]
  const inputCost  = (tokens.inputTokens  / 1_000_000) * model.inputPer1M
  const outputCost = (tokens.outputTokens / 1_000_000) * model.outputPer1M
  return inputCost + outputCost
}

// ─── ENVIRONMENTAL IMPACT ─────────────────────────────────────────────────────
/**
 * Computes environmental impact from token count.
 *
 * @param {{ totalTokens: number }} tokens
 * @returns {{ energyKwh: number, waterMl: number, co2g: number }}
 */
export function computeEnvImpact(tokens) {
  const energyKwh = tokens.totalTokens * ENV_PER_TOKEN.energyKwh
  const waterMl   = tokens.totalTokens * ENV_PER_TOKEN.waterMl
  const co2g      = energyKwh * ENV_PER_TOKEN.co2gPerKwh
  return { energyKwh, waterMl, co2g }
}

// ─── HUMAN-SCALE ANALOGIES ────────────────────────────────────────────────────
/** Smartphone charges equivalent (avg phone battery = 13 Wh) */
export const toPhoneCharges  = (kwh)  => (kwh / 0.013).toFixed(2)
/** Glasses of water equivalent (240 ml per glass) */
export const toWaterGlasses  = (ml)   => (ml  / 240  ).toFixed(2)
/** Metres not driven (404 g CO₂/km) */
export const toDrivingMeters = (co2g) => Math.round(co2g / 0.404 * 1000)
/** Minutes of a 10 W LED bulb powered */
export const toLedMinutes    = (kwh)  => (kwh / (10 / 60 / 1000)).toFixed(1)

// ─── SESSION STATS INITIAL STATE ─────────────────────────────────────────────
export const EMPTY_SESSION = {
  evaluated:      0,
  aiWorthy:       0,
  skipped:        0,
  withoutTokens:  0,
  withoutCost:    0,
  withoutEnergy:  0,
  withoutWater:   0,
  withoutCo2:     0,
  withTokens:     0,
  withCost:       0,
  withEnergy:     0,
  withWater:      0,
  withCo2:        0,
}

/**
 * Derives the savings delta from a session object.
 * @param {typeof EMPTY_SESSION} session
 */
export function deriveSessionSavings(session) {
  return {
    tokens: session.withoutTokens  - session.withTokens,
    cost:   session.withoutCost    - session.withCost,
    energy: session.withoutEnergy  - session.withEnergy,
    water:  session.withoutWater   - session.withWater,
    co2:    session.withoutCo2     - session.withCo2,
  }
}
