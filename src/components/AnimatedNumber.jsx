/**
 * AnimatedNumber.jsx
 * Smoothly animates a numeric value change using requestAnimationFrame.
 */

import { useState, useEffect, useRef } from 'react'

export function AnimatedNumber({ value, decimals = 2, duration = 800 }) {
  const [display, setDisplay] = useState(0)
  const prevRef = useRef(0)

  useEffect(() => {
    const start     = prevRef.current
    const end       = value
    const startTime = performance.now()

    const tick = (now) => {
      const t    = Math.min((now - startTime) / duration, 1)
      const ease = 1 - Math.pow(1 - t, 3) // cubic ease-out
      setDisplay(start + (end - start) * ease)
      if (t < 1) requestAnimationFrame(tick)
      else prevRef.current = end
    }

    requestAnimationFrame(tick)
  }, [value, duration])

  return <>{display.toFixed(decimals)}</>
}
