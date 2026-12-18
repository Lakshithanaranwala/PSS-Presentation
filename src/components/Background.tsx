import { useReducedMotion } from 'motion/react'
import { motion } from 'motion/react'

/**
 * Full-bleed background layer:
 *   • Near-black base (#0A0D0B)
 *   • Two slow-drifting radial green glows
 *   • Faint SVG stadium field-line pattern at 4% opacity
 *
 * Position the parent as `relative` and place <Background /> as the first child.
 */
export function Background() {
  const reduced = useReducedMotion()

  const glow1Anim = reduced
    ? {}
    : {
        animate: { x: [0, 60, -20, 0], y: [0, -40, 20, 0] },
        transition: { duration: 18, repeat: Infinity, ease: 'easeInOut' as const },
      }

  const glow2Anim = reduced
    ? {}
    : {
        animate: { x: [0, -40, 30, 0], y: [0, 50, -20, 0] },
        transition: { duration: 22, repeat: Infinity, ease: 'easeInOut' as const },
      }

  return (
    <div
      aria-hidden="true"
      className="absolute inset-0 overflow-hidden bg-bg pointer-events-none"
    >
      {/* Glow 1 — upper-right */}
      <motion.div
        {...glow1Anim}
        style={{
          position: 'absolute',
          width: 900,
          height: 900,
          top: -300,
          right: -200,
          borderRadius: '50%',
          background:
            'radial-gradient(circle, rgba(54,198,89,0.13) 0%, transparent 68%)',
        }}
      />

      {/* Glow 2 — lower-left */}
      <motion.div
        {...glow2Anim}
        style={{
          position: 'absolute',
          width: 700,
          height: 700,
          bottom: -250,
          left: -150,
          borderRadius: '50%',
          background:
            'radial-gradient(circle, rgba(54,198,89,0.08) 0%, transparent 68%)',
        }}
      />

      {/* Stadium field-line pattern — 4% opacity */}
      <svg
        className="absolute inset-0 w-full h-full"
        style={{ opacity: 0.04 }}
        xmlns="http://www.w3.org/2000/svg"
        preserveAspectRatio="xMidYMid slice"
      >
        <defs>
          <pattern
            id="field-lines"
            x="0"
            y="0"
            width="96"
            height="96"
            patternUnits="userSpaceOnUse"
          >
            {/* Yard line (vertical) */}
            <line x1="0" y1="0" x2="0" y2="96" stroke="#36C659" strokeWidth="1" />
            {/* Hash marks (horizontal, offset left & right like football field) */}
            <line x1="0"  y1="48" x2="18" y2="48" stroke="#36C659" strokeWidth="0.6" />
            <line x1="78" y1="48" x2="96" y2="48" stroke="#36C659" strokeWidth="0.6" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#field-lines)" />
      </svg>
    </div>
  )
}
