/**
 * useProfile.js
 * Manages user profile state with localStorage persistence.
 * Profile survives page refreshes but can be cleared/updated at any time.
 */

import { useState, useCallback } from 'react'
import { EMPTY_PROFILE } from '../lib/profile'

const STORAGE_KEY = 'needai_profile'

function loadFromStorage() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    return raw ? JSON.parse(raw) : null
  } catch {
    return null
  }
}

function saveToStorage(profile) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(profile))
  } catch {
    // storage unavailable — degrade gracefully
  }
}

/**
 * @returns {{
 *   profile: object|null,
 *   screen: 'onboarding'|'profile-setup'|'app',
 *   setScreen: function,
 *   saveProfile: function,
 *   clearProfile: function,
 * }}
 */
export function useProfile() {
  const stored = loadFromStorage()

  const [profile, setProfileState] = useState(stored)
  const [screen,  setScreen]       = useState(stored ? 'app' : 'onboarding')

  const saveProfile = useCallback((p) => {
    const withTimestamp = { ...p, createdAt: Date.now() }
    setProfileState(withTimestamp)
    saveToStorage(withTimestamp)
    setScreen('app')
  }, [])

  const clearProfile = useCallback(() => {
    setProfileState(null)
    try { localStorage.removeItem(STORAGE_KEY) } catch { /* noop */ }
  }, [])

  const skipProfile = useCallback(() => {
    setProfileState(null)
    setScreen('app')
  }, [])

  return { profile, screen, setScreen, saveProfile, skipProfile, clearProfile }
}
