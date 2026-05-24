/**
 * useEvaluator.js
 * Drives the evaluation flow — now profile-aware.
 *
 * v0.3 changes:
 *   - Accepts profile from useProfile hook
 *   - Calls applyProfileModifiers before evaluateQuery
 *   - Calls generateProfileReason instead of the old generateReason
 *   - Includes resource routes in result when verdict is "Skip"
 */

import { useState, useCallback } from 'react'
import { PRESETS, DIY_SUGGESTIONS } from '../lib/constants'
import { evaluateQuery, scoreQuery } from '../lib/scoring'
import { applyProfileModifiers, generateProfileReason, getResourceRoutes } from '../lib/profile'
import { estimateTokens, computeCost, computeEnvImpact } from '../lib/cost'

export function useEvaluator({ onResult, selectedModel, profile }) {
  const [threshold,    setThreshold]    = useState(55)
  const [activePreset, setActivePreset] = useState('balanced')
  const [result,       setResult]       = useState(null)
  const [animating,    setAnimating]    = useState(false)
  const [feedback,     setFeedback]     = useState(null)

  const recomputeVerdict = useCallback((prev, t, prof) => {
    if (!prev) return prev
    const modScores = applyProfileModifiers(prev.baseScores, prof)
    const worthy    = prev.worthiness >= t   // worthiness already baked — only threshold changes
    const reason    = generateProfileReason(modScores, worthy, prof)
    return { ...prev, worthy, reason }
  }, [])

  const applyPreset = useCallback((preset) => {
    setActivePreset(preset.key)
    setThreshold(preset.threshold)
    setResult(prev => recomputeVerdict(prev, preset.threshold, profile))
  }, [profile, recomputeVerdict])

  const handleThresholdChange = useCallback((val) => {
    const t = Number(val)
    setThreshold(t)
    const match = PRESETS.find(p => p.threshold === t)
    setActivePreset(match ? match.key : 'custom')
    setResult(prev => recomputeVerdict(prev, t, profile))
  }, [profile, recomputeVerdict])

  const evaluate = useCallback((query, t = threshold) => {
    if (!query.trim()) return
    setAnimating(true)
    setResult(null)
    setFeedback(null)

    // Simulate async (swap for real async classifier in Phase 3)
    setTimeout(() => {
      const baseScores = scoreQuery(query)
      const modScores  = applyProfileModifiers(baseScores, profile)
      const evaluated  = evaluateQuery(query, t, modScores)
      const reason     = generateProfileReason(modScores, evaluated.worthy, profile)
      const diy        = DIY_SUGGESTIONS[evaluated.taskType] ?? DIY_SUGGESTIONS.default
      const resources  = !evaluated.worthy ? getResourceRoutes(profile, evaluated.taskType, query) : null
      const tokens     = estimateTokens(query, evaluated.taskType)
      const cost       = computeCost(tokens, selectedModel)
      const env        = computeEnvImpact(tokens)

      const full = { ...evaluated, reason, diy, resources, tokens, cost, env }
      setResult(full)
      onResult(full)
      setAnimating(false)
    }, 900)
  }, [threshold, selectedModel, profile, onResult])

  return {
    threshold, activePreset, result, animating, feedback,
    setFeedback, applyPreset, handleThresholdChange, evaluate,
  }
}
