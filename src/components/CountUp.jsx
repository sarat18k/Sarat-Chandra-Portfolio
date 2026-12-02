import { useEffect, useRef, useState } from 'react'
import { animate, useInView, useReducedMotion } from 'framer-motion'

// Animates the numeric part of values like "1.5+ yrs", "50%+", "7+", "9.09".
export default function CountUp({ value, duration = 1.4 }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true })
  const reduce = useReducedMotion()

  const match = String(value).match(/^(\d+(?:\.\d+)?)(.*)$/)
  const target = match ? parseFloat(match[1]) : null
  const decimals = match && match[1].includes('.') ? match[1].split('.')[1].length : 0
  const suffix = match ? match[2] : ''
  const staticMode = reduce || target === null

  const [display, setDisplay] = useState(() => (0).toFixed(decimals))

  useEffect(() => {
    if (staticMode || !inView) return undefined
    const controls = animate(0, target, {
      duration,
      ease: 'easeOut',
      onUpdate: (v) => setDisplay(v.toFixed(decimals)),
    })
    return () => controls.stop()
  }, [inView, staticMode, target, decimals, duration])

  return (
    <span ref={ref}>
      {staticMode ? value : `${display}${suffix}`}
    </span>
  )
}
