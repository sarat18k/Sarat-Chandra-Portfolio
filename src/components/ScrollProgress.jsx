import { motion, useScroll, useTransform } from 'framer-motion'

export default function ScrollProgress() {
  const { scrollYProgress } = useScroll()
  const scaleX = useTransform(scrollYProgress, (v) => v)

  return (
    <motion.div
      aria-hidden
      className="fixed top-0 left-0 right-0 z-[70] h-0.5 origin-left will-change-transform"
      style={{ scaleX, background: 'linear-gradient(90deg, var(--accent), #38bdf8)' }}
    />
  )
}