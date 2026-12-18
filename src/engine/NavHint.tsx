import { AnimatePresence, motion } from 'motion/react'

interface NavHintProps {
  hasNavigated: boolean
}

function Chevron({ flip = false }: { flip?: boolean }) {
  return (
    <svg
      width="14"
      height="8"
      viewBox="0 0 14 8"
      fill="none"
      style={{ transform: flip ? 'rotate(180deg)' : undefined, opacity: 0.6 }}
    >
      <path
        d="M1 1L7 7L13 1"
        stroke="#7F90A3"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

/**
 * Bottom-centre navigation hint.
 * Shows until the user navigates for the first time, then fades out permanently.
 */
export function NavHint({ hasNavigated }: NavHintProps) {
  return (
    <AnimatePresence>
      {!hasNavigated && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5 }}
          style={{
            position: 'absolute',
            bottom: 44,
            left: '50%',
            transform: 'translateX(-50%)',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: 6,
            zIndex: 20,
            pointerEvents: 'none',
          }}
        >
          {/* Gently bouncing chevrons */}
          <motion.div
            animate={{ y: [0, 5, 0] }}
            transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}
            style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: 2,
            }}
          >
            <Chevron flip />
            <Chevron />
          </motion.div>

          <span
            className="font-body text-muted uppercase"
            style={{ fontSize: 12, letterSpacing: '0.16em' }}
          >
            ↑ ↓ to navigate
          </span>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
