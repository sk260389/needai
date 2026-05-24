/**
 * scoring.js
 * Core query evaluation engine — entirely rule-based, zero AI calls.
 *
 * v0.3: generateReason removed — use generateProfileReason from profile.js instead.
 * evaluateQuery now accepts an optional pre-modded scores object so the
 * profile layer can be applied before worthiness is computed.
 */

// ─── TASK TYPE DETECTION ──────────────────────────────────────────────────────
export function detectTaskType(query) {
  const q = query.toLowerCase()
  if (/\d[+\-*/^%]\d|calculate|percent|convert \d|how many|formula/.test(q)) return 'math'
  if (/what is|who is|when did|where is|define|meaning of|capital of|year of/.test(q))   return 'lookup'
  if (/format|template|write a|draft|subject line|email for/.test(q))                    return 'format'
  if (/code|function|bug|error|syntax|import|library|api|script/.test(q))                return 'code'
  if (/should i|decide|choose between|worth it|good idea|pros and cons/.test(q))         return 'decision'
  if (/data|csv|spreadsheet|sort|filter|average|sum|chart/.test(q))                      return 'data'
  return 'default'
}

// ─── DIMENSION SCORING ────────────────────────────────────────────────────────
export function scoreQuery(query) {
  const q     = query.toLowerCase()
  const words = query.trim().split(/\s+/).length

  const hasQuestionWord = /^(what|who|when|where|why|how|is|are|can|could|should|would|do|does)/.test(q)
  const isShort         = words < 8

  const ambiguity       = isShort && hasQuestionWord ? 0.1 : words > 20 ? 0.8 : 0.45
  const creativity      = /write|create|explain|analyze|compare|suggest|imagine|brainstorm|draft|design|help me think|strategy|plan/.test(q) ? 0.85 : 0.15
  const personalContext = /my |i |we |our |me |myself|should i|for me|my situation|my project/.test(q) ? 0.8 : 0.1
  const verifiability   = /what is|who is|when did|where is|define|capital of|how many|year of|price of|phone number/.test(q) ? 0.9 : 0.2
  const diyEffort       = /calculate|convert|translate|spell|format date|\d[+\-*/]\d/.test(q) ? 0.9 : 0.25

  return { ambiguity, creativity, personalContext, verifiability, diyEffort }
}

// ─── WORTHINESS SCORE ─────────────────────────────────────────────────────────
export function computeWorthiness(scores) {
  const proAI  = (scores.ambiguity + scores.creativity + scores.personalContext) / 3
  const antiAI = (scores.verifiability + scores.diyEffort) / 2
  return Math.round(((proAI * 0.65 - antiAI * 0.35) + 0.35) * 100)
}

// ─── FULL EVALUATION ──────────────────────────────────────────────────────────
/**
 * @param {string}  query
 * @param {number}  threshold     0–100
 * @param {object}  modScores     profile-adjusted scores (from applyProfileModifiers)
 * @returns {{ query, taskType, baseScores, modScores, baseWorthiness, worthiness, worthy }}
 */
export function evaluateQuery(query, threshold, modScores) {
  const taskType       = detectTaskType(query)
  const baseScores     = scoreQuery(query)
  const effectiveScores = modScores ?? baseScores
  const baseWorthiness = computeWorthiness(baseScores)
  const worthiness     = computeWorthiness(effectiveScores)
  const worthy         = worthiness >= threshold

  return { query, taskType, baseScores, modScores: effectiveScores, baseWorthiness, worthiness, worthy }
}
