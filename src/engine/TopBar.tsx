import { AnimatePresence, motion } from 'motion/react'
import logoSrc from '../assets/logo.png'

interface TopBarProps {
  current: number
  total: number
  direction: 1 | -1
}

function pad(n: number) {
  return String(n).padStart(2, '0')
}

/** Logo + brand name on the left; rolling slide counter on the right. */
export function TopBar({ current, total, direction }: TopBarProps) {
  return (
    <div
      style={{
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        height: 72,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: '0 56px',
        zIndex: 20,
        pointerEvents: 'none',
      }}
    >
      {/* Logo + brand */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
        <img
          src={logoSrc}
          alt="PSS"
          style={{ width: 32, height: 32, objectFit: 'contain' }}
        />
        <span
          className="font-body font-medium text-text-2"
          style={{ fontSize: 18, letterSpacing: '0.01em' }}
        >
          Power Source Sports
        </span>
      </div>

      {/* Slide counter with rolling current number */}
      <div
        className="font-body text-muted"
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: 5,
          fontSize: 18,
          fontVariantNumeric: 'tabular-nums',
        }}
      >
        {/* Animated digit */}
        <div
          style={{
            overflow: 'hidden',
            height: '1.4em',
            display: 'flex',
            alignItems: 'center',
          }}
        >
          <AnimatePresence mode="popLayout" custom={direction}>
            <motion.span
              key={current}
              custom={direction}
              initial={{ y: direction > 0 ? '100%' : '-100%' }}
              animate={{ y: 0 }}
              exit={{ y: direction > 0 ? '-100%' : '100%' }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              style={{ display: 'block', lineHeight: 1 }}
            >
              {pad(current + 1)}
            </motion.span>
          </AnimatePresence>
        </div>

        <span style={{ opacity: 0.35 }}>/</span>
        <span>{pad(total)}</span>
      </div>
    </div>
  )
}
