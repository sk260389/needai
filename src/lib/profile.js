/**
 * profile.js
 * Profile-aware scoring modifiers and resource routing.
 *
 * The profile doesn't replace the base scoring engine — it applies
 * targeted modifiers to specific dimensions based on seniority and domain.
 *
 * Modifier logic:
 *   Senior engineers → higher diyEffort + verifiability → lower worthiness
 *   Junior/Students  → lower  diyEffort + verifiability → higher worthiness
 *   Domain match     → small additional diyEffort boost
 *   Language breadth → small additional diyEffort boost
 */

import { SENIORITY_LEVELS, LANGUAGE_DOCS, TASK_DOMAIN_ROUTES, DOMAIN_FALLBACK_ROUTES } from './constants'

/**
 * Applies profile-based modifiers to raw dimension scores.
 * Returns a new scores object — originals are preserved as baseScores in the result.
 *
 * @param {{ ambiguity, creativity, personalContext, verifiability, diyEffort }} baseScores
 * @param {{ seniority: string, domains: string[], languages: string[] } | null} profile
 * @returns {object} modified scores + profileApplied flag
 */
export function applyProfileModifiers(baseScores, profile) {
  if (!profile) return { ...baseScores, profileApplied: false }

  const seniority   = SENIORITY_LEVELS.find(s => s.key === profile.seniority) ?? SENIORITY_LEVELS[2]
  const domainBoost = profile.domains.length > 0 ? 0.1  : 0
  const langBoost   = profile.languages.length > 2 ? 0.08 : 0

  // Clamp helpers
  const clamp = (v, min = 0, max = 1) => Math.min(max, Math.max(min, v))

  const diyEffort     = clamp(baseScores.diyEffort     + seniority.diyMod    + domainBoost + langBoost)
  const verifiability = clamp(baseScores.verifiability + seniority.verifyMod + domainBoost * 0.5)

  // Staff/lead are better at scoping creative work themselves
  const creativityAdj = (seniority.key === 'staff' || seniority.key === 'lead') ? -0.1 : 0
  const creativity    = clamp(baseScores.creativity + creativityAdj)

  return {
    ...baseScores,
    diyEffort,
    verifiability,
    creativity,
    profileApplied: true,
  }
}

/**
 * Generates a personalised verdict reason that references the user's seniority.
 *
 * @param {object} scores  — profile-adjusted scores
 * @param {boolean} worthy
 * @param {object|null} profile
 * @returns {string}
 */
export function generateProfileReason(scores, worthy, profile) {
  const seniority   = profile ? SENIORITY_LEVELS.find(s => s.key === profile.seniority) : null
  const seniorLabel = seniority ? `As a ${seniority.label.split(' ')[0].toLowerCase()}, ` : ''

  if (worthy) {
    const reasons = []
    if (scores.ambiguity > 0.6)       reasons.push('nuanced and open-ended')
    if (scores.creativity > 0.6)      reasons.push('requires generation or synthesis')
    if (scores.personalContext > 0.6) reasons.push('context-specific to your situation')
    const base = reasons.length > 0
      ? `This query is ${reasons.join(', ')} — exactly where AI adds real value.`
      : 'This query has enough complexity and ambiguity to benefit from AI reasoning.'
    return seniorLabel ? seniorLabel + base.charAt(0).toLowerCase() + base.slice(1) : base
  }

  const reasons = []
  if (scores.diyEffort > 0.6 && profile) reasons.push('you have the expertise to resolve this quickly')
  else if (scores.diyEffort > 0.6)        reasons.push('is trivial to solve with existing tools')
  if (scores.verifiability > 0.6)         reasons.push('has a fixed, verifiable answer')
  if (scores.ambiguity < 0.3)             reasons.push('is clear and structured')

  const base = reasons.length > 0
    ? `This query ${reasons.join(' and ')} — AI would be overkill here.`
    : "This is straightforward enough that AI isn't necessary."
  return seniorLabel ? seniorLabel + base.charAt(0).toLowerCase() + base.slice(1) : base
}

/**
 * Returns the most specific resource links possible for the "Skip the AI" card.
 *
 * Priority order:
 *   1. Language-specific docs (if task is code/lookup AND profile has matching languages)
 *   2. Task-type × domain specific routes
 *   3. Domain fallback routes
 *   4. Generic default
 *
 * Limits to 4 links max to keep the card compact.
 *
 * @param {{ domains: string[], languages: string[], seniority: string } | null} profile
 * @param {string} taskType
 * @param {string} query  — used to detect language mentions in the query text
 * @returns {Array<{ label, url, icon }> | null}
 */
export function getResourceRoutes(profile, taskType, query = '') {
  if (!profile) return null

  const domain   = profile.domains[0] ?? 'default'
  const q        = query.toLowerCase()
  const results  = []

  // ── 1. Language-specific docs ──────────────────────────────────────────────
  // Check if query mentions a language OR profile has declared languages
  if (taskType === 'code' || taskType === 'lookup') {
    const profileLangs = (profile.languages ?? []).map(l => l.toLowerCase())

    // Which languages appear in the query text?
    const queryLangs = Object.keys(LANGUAGE_DOCS).filter(lang =>
      q.includes(lang) || q.includes(lang.replace('#', 'sharp'))
    )

    // Prefer query-detected language, then first profile language
    const targetLang = queryLangs[0] ?? profileLangs[0] ?? null

    if (targetLang && LANGUAGE_DOCS[targetLang]) {
      results.push(...LANGUAGE_DOCS[targetLang].slice(0, 2))
    }
  }

  // ── 2. Task-type × domain routes ──────────────────────────────────────────
  const taskDomainRoutes = TASK_DOMAIN_ROUTES[taskType]?.[domain]
  if (taskDomainRoutes) {
    // Add up to 2 that aren't already in results
    const existing = new Set(results.map(r => r.url))
    const toAdd    = taskDomainRoutes.filter(r => !existing.has(r.url)).slice(0, 2)
    results.push(...toAdd)
  }

  // ── 3. Fill remaining slots from domain fallback ───────────────────────────
  if (results.length < 3) {
    const fallback  = DOMAIN_FALLBACK_ROUTES[domain] ?? DOMAIN_FALLBACK_ROUTES.default
    const existing  = new Set(results.map(r => r.url))
    const toAdd     = fallback.filter(r => !existing.has(r.url)).slice(0, 4 - results.length)
    results.push(...toAdd)
  }

  return results.slice(0, 4)
}

/**
 * Empty/default profile shape — use as initial state.
 */
export const EMPTY_PROFILE = {
  seniority: '',
  domains:   [],
  languages: [],
  createdAt: null,
}
