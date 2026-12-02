import { useEffect, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'

export default function RoleRotator({ roles, interval = 2800 }) {
  const reduce = useReducedMotion()
  const [index, setIndex] = useState(0)

  useEffect(() => {
    if (reduce || !roles?.length) return undefined
    const t = setInterval(() => setIndex((v) => (v + 1) % roles.length), interval)
    return () => clearInterval(t)
  }, [roles, interval, reduce])

  if (!roles?.length) return null
  if (reduce) return <span>{roles[0]}</span>

  const active = roles[index]

  return (
    <span className="inline-flex items-center min-h-[1.5rem]">
      <AnimatePresence mode="wait" initial={false}>
        <motion.span
          key={active}
          initial={{ opacity: 0, y: 10, filter: 'blur(4px)' }}
          animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
          exit={{ opacity: 0, y: -10, filter: 'blur(4px)' }}
          transition={{ duration: 0.35, ease: 'easeOut' }}
        >
          {active}
        </motion.span>
      </AnimatePresence>
      <span className="caret" aria-hidden />
    </span>
  )
}