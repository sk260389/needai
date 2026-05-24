/**
 * useEvaluator.js
 * Drives the evaluation flow: threshold management, query scoring, cost computing.
 */

import { useState, useCallback } from 'react'
import { PRESETS, DIY_SUGGESTIONS } from '../lib/constants'
import { evaluateQuery, generateReason } from '../lib/scoring'
import { estimateTokens, computeCost, computeEnvImpact } from '../lib/cost'

export function useEvaluator({ onResult, selectedModel }) {
  const [threshold,    setThreshold]    = useState(55)
  const [activePreset, setActivePreset] = useState('balanced')
  const [result,       setResult]       = useState(null)
  const [animating,    setAnimating]    = useState(false)
  const [feedback,     setFeedback]     = useState(null)

  const applyPreset = useCallback((preset) => {
    setActivePreset(preset.key)
    setThreshold(preset.threshold)
    setResult(prev => {
      if (!prev) return prev
      const worthy = prev.worthiness >= preset.threshold
      return { ...prev, worthy, reason: generateReason(prev.scores, worthy) }
    })
  }, [])

  const handleThresholdChange = useCallback((val) => {
    const t = Number(val)
    setThreshold(t)
    const match = PRESETS.find(p => p.threshold === t)
    setActivePreset(match ? match.key : 'custom')
    setResult(prev => {
      if (!prev) return prev
      const worthy = prev.worthiness >= t
      return { ...prev, worthy, reason: generateReason(prev.scores, worthy) }
    })
  }, [])

  const evaluate = useCallback((query, t = threshold) => {
    if (!query.trim()) return
    setAnimating(true)
    setResult(null)
    setFeedback(null)

    // Simulate async (preserves UX animation; swap for real async classifier in Phase 3)
    setTimeout(() => {
      const base   = evaluateQuery(query, t)
      const tokens = estimateTokens(query, base.taskType)
      const cost   = computeCost(tokens, selectedModel)
      const env    = computeEnvImpact(tokens)
      const diy    = DIY_SUGGESTIONS[base.taskType] ?? DIY_SUGGESTIONS.default

      const full = { ...base, tokens, cost, env, diy }
      setResult(full)
      onResult(full)
      setAnimating(false)
    }, 900)
  }, [threshold, selectedModel, onResult])

  return {
    threshold, activePreset, result, animating, feedback,
    setFeedback, applyPreset, handleThresholdChange, evaluate,
  }
}
