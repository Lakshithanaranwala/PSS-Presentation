import type { Variants } from 'motion/react'

const EASE = [0.22, 1, 0.36, 1] as [number, number, number, number]
const DURATION = 0.7

/**
 * Full slide transition: directional Y shift, opacity, slight scale + blur.
 * Uses `custom={direction}` passed from AnimatePresence.
 */
export const slideVariants: Variants = {
  initial: (dir: number) => ({
    y: `${dir > 0 ? 10 : -10}%`,
    opacity: 0,
    scale: 0.98,
    filter: 'blur(6px)',
  }),
  animate: {
    y: 0,
    opacity: 1,
    scale: 1,
    filter: 'blur(0px)',
    transition: { duration: DURATION, ease: EASE },
  },
  exit: (dir: number) => ({
    y: `${dir > 0 ? -8 : 8}%`,
    opacity: 0,
    scale: 0.96,
    filter: 'blur(6px)',
    transition: { duration: DURATION, ease: EASE },
  }),
}

/** Fallback for prefers-reduced-motion: simple 200 ms crossfade only. */
export const reducedVariants: Variants = {
  initial: { opacity: 0 },
  animate: { opacity: 1, transition: { duration: 0.2 } },
  exit:    { opacity: 0, transition: { duration: 0.2 } },
}
