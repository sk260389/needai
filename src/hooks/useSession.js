/**
 * useSession.js
 * Manages per-session evaluation history and accumulated cost/env stats.
 */

import { useState, useCallback } from 'react'
import { EMPTY_SESSION, deriveSessionSavings } from '../lib/cost'

export function useSession() {
  const [session,  setSession]  = useState(EMPTY_SESSION)
  const [history,  setHistory]  = useState([])

  const addResult = useCallback((result) => {
    const { worthy, tokens, cost, env } = result

    setHistory(prev => [result, ...prev].slice(0, 10))

    setSession(prev => ({
      evaluated:     prev.evaluated + 1,
      aiWorthy:      prev.aiWorthy  + (worthy ? 1 : 0),
      skipped:       prev.skipped   + (worthy ? 0 : 1),
      withoutTokens: prev.withoutTokens + tokens.totalTokens,
      withoutCost:   prev.withoutCost   + cost,
      withoutEnergy: prev.withoutEnergy + env.energyKwh,
      withoutWater:  prev.withoutWater  + env.waterMl,
      withoutCo2:    prev.withoutCo2    + env.co2g,
      withTokens:    prev.withTokens    + (worthy ? tokens.totalTokens : 0),
      withCost:      prev.withCost      + (worthy ? cost               : 0),
      withEnergy:    prev.withEnergy    + (worthy ? env.energyKwh      : 0),
      withWater:     prev.withWater     + (worthy ? env.waterMl        : 0),
      withCo2:       prev.withCo2       + (worthy ? env.co2g           : 0),
    }))
  }, [])

  const resetSession = useCallback(() => {
    setSession(EMPTY_SESSION)
    setHistory([])
  }, [])

  const saved = deriveSessionSavings(session)

  return { session, history, saved, addResult, resetSession }
}
