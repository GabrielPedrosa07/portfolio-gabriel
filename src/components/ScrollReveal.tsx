import type { ReactNode } from 'react'
import { motion, useReducedMotion } from 'framer-motion'

interface ScrollRevealProps {
  children: ReactNode
  className?: string
  delay?: number
  yOffset?: number
}

const REVEAL_EASE = [0.22, 1, 0.36, 1] as const

/**
 * Subtle viewport-triggered reveal wrapper that automatically simplifies
 * to static rendering when the user prefers reduced motion.
 */
export function ScrollReveal({
  children,
  className,
  delay = 0,
  yOffset = 14,
}: ScrollRevealProps) {
  const prefersReducedMotion = useReducedMotion()

  if (prefersReducedMotion) {
    return <div className={className}>{children}</div>
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: yOffset }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.08 }}
      transition={{ duration: 0.42, delay, ease: REVEAL_EASE }}
      className={className}
    >
      {children}
    </motion.div>
  )
}
