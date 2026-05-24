/**
 * scoring.js
 * Core query evaluation engine — entirely rule-based, zero AI calls.
 *
 * Pipeline:
 *   query → detectTaskType → scoreQuery → computeWorthiness → generateReason
 */

// ─── TASK TYPE DETECTION ──────────────────────────────────────────────────────
/**
 * Classifies a query into one of 7 task categories using regex rules.
 * @param {string} query
 * @returns {'math'|'lookup'|'format'|'code'|'decision'|'data'|'default'}
 */
export function detectTaskType(query) {
  const q = query.toLowerCase()
  if (/\d[\+\-\*\/\^%]\d|calculate|percent|convert \d|how many|formula/.test(q)) return 'math'
  if (/what is|who is|when did|where is|define|meaning of|capital of|year of/.test(q))   return 'lookup'
  if (/format|template|write a|draft|subject line|email for/.test(q))                    return 'format'
  if (/code|function|bug|error|syntax|import|library|api|script/.test(q))                return 'code'
  if (/should i|decide|choose between|worth it|good idea|pros and cons/.test(q))         return 'decision'
  if (/data|csv|spreadsheet|sort|filter|average|sum|chart/.test(q))                      return 'data'
  return 'default'
}

// ─── DIMENSION SCORING ────────────────────────────────────────────────────────
/**
 * Scores a query across 5 dimensions, each 0–1.
 * aiPositive dims (ambiguity, creativity, personalContext): higher → more AI-worthy
 * antiAI dims     (verifiability, diyEffort):               higher → less AI-worthy
 *
 * @param {string} query
 * @returns {{ ambiguity: number, creativity: number, personalContext: number, verifiability: number, diyEffort: number }}
 */
export function scoreQuery(query) {
  const q     = query.toLowerCase()
  const words = query.trim().split(/\s+/).length

  const hasQuestionWord = /^(what|who|when|where|why|how|is|are|can|could|should|would|do|does)/.test(q)
  const isShort         = words < 8

  const ambiguity = isShort && hasQuestionWord ? 0.1 : words > 20 ? 0.8 : 0.45

  const creativity = /write|create|explain|analyze|compare|suggest|imagine|brainstorm|draft|design|help me think|strategy|plan/.test(q)
    ? 0.85 : 0.15

  const personalContext = /my |i |we |our |me |myself|should i|for me|my situation|my project/.test(q)
    ? 0.8 : 0.1

  const verifiability = /what is|who is|when did|where is|define|capital of|how many|year of|price of|phone number/.test(q)
    ? 0.9 : 0.2

  const diyEffort = /calculate|convert|translate|spell|format date|\d[\+\-\*\/]\d/.test(q)
    ? 0.9 : 0.25

  return { ambiguity, creativity, personalContext, verifiability, diyEffort }
}

// ─── WORTHINESS SCORE ─────────────────────────────────────────────────────────
/**
 * Combines dimension scores into a single 0–100 worthiness score.
 * Formula: weighted blend of pro-AI and anti-AI signals.
 *
 * @param {{ ambiguity: number, creativity: number, personalContext: number, verifiability: number, diyEffort: number }} scores
 * @returns {number} 0–100
 */
export function computeWorthiness(scores) {
  const proAI  = (scores.ambiguity + scores.creativity + scores.personalContext) / 3
  const antiAI = (scores.verifiability + scores.diyEffort) / 2
  return Math.round(((proAI * 0.65 - antiAI * 0.35) + 0.35) * 100)
}

// ─── VERDICT REASON ───────────────────────────────────────────────────────────
/**
 * Generates a human-readable one-sentence verdict explanation.
 *
 * @param {{ ambiguity: number, creativity: number, personalContext: number, verifiability: number, diyEffort: number }} scores
 * @param {boolean} worthy
 * @returns {string}
 */
export function generateReason(scores, worthy) {
  if (worthy) {
    const reasons = []
    if (scores.ambiguity > 0.6)       reasons.push('nuanced and open-ended')
    if (scores.creativity > 0.6)      reasons.push('requires generation or synthesis')
    if (scores.personalContext > 0.6) reasons.push('context-specific to your situation')
    return reasons.length > 0
      ? `This query is ${reasons.join(', ')} — exactly where AI adds real value.`
      : 'This query has enough complexity and ambiguity to benefit from AI reasoning.'
  }

  const reasons = []
  if (scores.verifiability > 0.6) reasons.push('has a fixed, verifiable answer')
  if (scores.diyEffort > 0.6)     reasons.push('is trivial to solve with existing tools')
  if (scores.ambiguity < 0.3)     reasons.push('is clear and structured')
  return reasons.length > 0
    ? `This query ${reasons.join(' and ')} — AI would be overkill here.`
    : 'This is straightforward enough that AI isn\'t necessary.'
}

// ─── FULL EVALUATION ──────────────────────────────────────────────────────────
/**
 * Top-level evaluation function. Returns a complete result object.
 *
 * @param {string} query
 * @param {number} threshold  0–100
 * @returns {{ query, taskType, scores, worthiness, worthy, reason }}
 */
export function evaluateQuery(query, threshold) {
  const taskType   = detectTaskType(query)
  const scores     = scoreQuery(query)
  const worthiness = computeWorthiness(scores)
  const worthy     = worthiness >= threshold
  const reason     = generateReason(scores, worthy)
  return { query, taskType, scores, worthiness, worthy, reason }
}
