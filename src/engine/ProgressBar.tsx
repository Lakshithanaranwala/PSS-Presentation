import { motion } from 'motion/react'

interface ProgressBarProps {
  current: number
  total: number
}

/** Thin gradient bar at the very bottom edge of the stage. */
export function ProgressBar({ current, total }: ProgressBarProps) {
  return (
    <div
      style={{
        position: 'absolute',
        bottom: 0,
        left: 0,
        right: 0,
        height: 3,
        background: '#1F2A24',
        zIndex: 20,
      }}
    >
      <motion.div
        style={{
          height: '100%',
          background: 'linear-gradient(to right, #36C659, #C9D944)',
          transformOrigin: 'left center',
        }}
        animate={{ scaleX: (current + 1) / total }}
        // Don't animate the initial render (avoids crawling from 0 on page load)
        initial={false}
        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      />
    </div>
  )
}
