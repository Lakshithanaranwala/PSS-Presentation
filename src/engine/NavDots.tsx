import { AnimatePresence, LayoutGroup, motion } from 'motion/react'
import { useState } from 'react'

/** Short display names for each slide — used in dot tooltips. */
const SLIDE_NAMES = [
  'Title',
  'The Problem',
  'What We Do',
  'Where We Are Today',
  'The Market',
  'The Numbers',
  'The Team',
  'The Ask',
  'Closing',
]

interface NavDotsProps {
  current: number
  total: number
  goTo: (i: number) => void
}

interface DotProps {
  index: number
  isActive: boolean
  onClick: () => void
  label: string
}

function Dot({ index, isActive, onClick, label }: DotProps) {
  const [hovered, setHovered] = useState(false)

  return (
    <div
      style={{
        position: 'relative',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'flex-end',
        height: 10,
      }}
    >
      {/* Tooltip — appears to the left of the dot */}
      <AnimatePresence>
        {hovered && (
          <motion.span
            initial={{ opacity: 0, x: 8 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 8 }}
            transition={{ duration: 0.14 }}
            className="font-body text-text-2 bg-card border border-border"
            style={{
              position: 'absolute',
              right: 20,
              fontSize: 13,
              padding: '4px 10px',
              borderRadius: 8,
              whiteSpace: 'nowrap',
              pointerEvents: 'none',
              zIndex: 30,
            }}
          >
            {label}
          </motion.span>
        )}
      </AnimatePresence>

      {/* Hit target + dot */}
      <button
        onClick={onClick}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        aria-label={`Go to slide ${index + 1}: ${label}`}
        style={{
          position: 'relative',
          width: 20,
          height: 20,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          border: 'none',
          background: 'none',
          padding: 0,
          cursor: 'pointer',
        }}
      >
        {/* Inactive dot */}
        <div
          style={{
            width: 6,
            height: 6,
            borderRadius: 3,
            background: isActive ? 'transparent' : '#1F2A24',
            transition: 'background 0.2s',
          }}
        />

        {/* Active elongated pill — layoutId provides the smooth cross-dot spring */}
        {isActive && (
          <motion.div
            layoutId="nav-active-dot"
            transition={{ type: 'spring', stiffness: 380, damping: 30 }}
            style={{
              position: 'absolute',
              width: 6,
              height: 26,
              borderRadius: 3,
              background: '#36C659',
              boxShadow: '0 0 12px 2px rgba(54, 198, 89, 0.5)',
            }}
          />
        )}
      </button>
    </div>
  )
}

/** Vertical stack of 9 navigation dots on the right edge of the stage. */
export function NavDots({ current, total, goTo }: NavDotsProps) {
  return (
    <LayoutGroup>
      <div
        style={{
          position: 'absolute',
          right: 36,
          top: '50%',
          transform: 'translateY(-50%)',
          display: 'flex',
          flexDirection: 'column',
          gap: 10,
          zIndex: 20,
        }}
      >
        {Array.from({ length: total }, (_, i) => (
          <Dot
            key={i}
            index={i}
            isActive={i === current}
            onClick={() => goTo(i)}
            label={SLIDE_NAMES[i] ?? `Slide ${i + 1}`}
          />
        ))}
      </div>
    </LayoutGroup>
  )
}
