import { motion } from 'motion/react'
import { Eyebrow } from '../components/Eyebrow'
import { Chip } from '../components/Chip'
import { GlassCard } from '../components/GlassCard'
import { slide02 } from '../content/slides'
import type { SlideProps } from './types'

const ease = [0.22, 1, 0.36, 1] as const

// ── Chip scatter layout (1920×1080 stage coords) ─────────────────────────
// Roughly 3-column, 4-row grid with organic offsets.
const CHIP_POSITIONS: [number, number][] = [
  [110, 390],   // Schedules
  [370, 374],   // Payments
  [630, 408],   // Fundraising
  [210, 490],   // Video        — dim
  [450, 500],   // Team chat
  [710, 515],   // Events
  [120, 615],   // Recruiting   — dim
  [370, 625],   // Roster Management
  [660, 638],   // Team Store
  [160, 745],   // Task Management
  [480, 758],   // More…
]

// Fly-in: each chip comes from a different off-screen direction
const FLY_OFFSETS: [number, number][] = [
  [-900,  -80],
  [-300, -650],
  [ 220, -700],
  [-600,  200],
  [-850, -150],
  [ 100, -750],
  [-400,  520],
  [-950,   50],
  [ 160,  660],
  [-450, -380],
  [-660,  520],
]

// Visual weight per chip — Video and Recruiting appear dimmer in the design
const CHIP_OPACITY = [1, 1, 1, 0.55, 1, 1, 0.55, 1, 1, 1, 1]

// Subtle rotations — keep very small to match the reference
const ROTATIONS = [1, -2, 1, -1, 2, -1, 1, -2, 1, -1, 2]

// Oscillation amplitude (px) and period (s)
const OSC_AMPS = [7, 9, 6, 8, 8, 10, 7, 9, 8, 9, 7]
const OSC_DURS = [3.0, 2.7, 3.4, 2.5, 3.1, 2.8, 3.6, 2.6, 3.3, 2.9, 3.2]

// Stagger entry delays
const ENTRY_DELAYS = slide02.chips.map((_, i) => 0.75 + i * 0.07)

export default function Slide02Problem(_: SlideProps) {
  return (
    <div style={{ position: 'absolute', inset: 0 }}>

      {/* ── Eyebrow ──────────────────────────────────────────────────────── */}
      <motion.div
        style={{ position: 'absolute', left: 100, top: 95 }}
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, ease, delay: 0.75 }}
      >
        <Eyebrow>{slide02.eyebrow}</Eyebrow>
      </motion.div>

      {/* ── Headline (massive) ───────────────────────────────────────────── */}
      <motion.h2
        style={{
          position: 'absolute',
          left: 100,
          top: 140,
          fontFamily: '"inter", sans-serif',
          fontWeight: 600,
          fontSize: 48,
          textTransform: 'uppercase',
          letterSpacing: '0.01em',
          color: '#F8FAFC',
          margin: 0,
          lineHeight: 1.0,
          whiteSpace: 'nowrap',
        }}
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.55, ease, delay: 0.82 }}
      >
        {slide02.headline}
      </motion.h2>

      {/* ── Sub ─────────────────────────────────────────────────────────── */}
      <motion.p
        style={{
          position: 'absolute',
          left: 100,
          top: 220,
          fontFamily: '"DM Sans", sans-serif',
          fontSize: 24,
          color: '#7F90A3',
          margin: 0,
        }}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.4, delay: 1.0 }}
      >
        {slide02.sub}
      </motion.p>

      {/* ── Scattered chips ──────────────────────────────────────────────── */}
      {slide02.chips.map((chip, i) => {
        const [posX, posY] = CHIP_POSITIONS[i]
        const [flyX, flyY] = FLY_OFFSETS[i]
        const rotation = ROTATIONS[i]
        const oscAmp   = OSC_AMPS[i]
        const oscDur   = OSC_DURS[i]
        const delay    = ENTRY_DELAYS[i]
        const opacity  = CHIP_OPACITY[i]

        return (
          // Outer: infinite y-oscillation
          <motion.div
            key={chip}
            style={{ position: 'absolute', left: posX, top: posY, opacity }}
            animate={{ y: [0, oscAmp, 0, -oscAmp, 0] }}
            transition={{
              duration: oscDur,
              repeat: Infinity,
              ease: 'easeInOut',
              delay: delay + 0.55,
            }}
          >
            {/* Inner: spring fly-in + hover shake */}
            <motion.div
              initial={{ x: flyX, y: flyY, opacity: 0, rotate: rotation }}
              animate={{ x: 0, y: 0, opacity: 1, rotate: rotation }}
              transition={{ type: 'spring', stiffness: 90, damping: 18, delay }}
              whileHover={{
                rotate: [rotation, rotation + 7, rotation - 6, rotation + 4, rotation],
                transition: { duration: 0.38, ease: 'easeInOut', type: 'tween' },
              }}
            >
              <div style={{ transform: 'scale(1.5)', transformOrigin: 'top left' }}>
                <Chip dot dotClassName="bg-red-500" className="bg-card">{chip}</Chip>
              </div>
            </motion.div>
          </motion.div>
        )
      })}

      {/* ── Stat card (right panel) ───────────────────────────────────────  */}
      <motion.div
        style={{ position: 'absolute', left: 1130, top: 395, width: 666, height: 420 }}
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.55, ease, delay: 1.1 }}
      >
        <GlassCard className="w-full h-full p-9">
          <div style={{ display: 'flex', flexDirection: 'column', gap: 20, height: '100%', justifyContent: 'center' }}>
            {/* Green accent line */}
            <div
              style={{
                width: 56,
                height: 3,
                borderRadius: 2,
                background: 'linear-gradient(to right, #36C659, #C9D944)',
              }}
            />

            {/* Stat value — gradient Anton */}
            <div
              className="text-gradient"
              style={{
                fontFamily: '"inter", sans-serif',
                fontWeight: 600,
                fontSize: 64,
                lineHeight: 1.0,
                whiteSpace: 'nowrap',
              }}
            >
              {slide02.stat}
            </div>

            {/* Caption */}
            <p
              style={{
                fontFamily: '"DM Sans", sans-serif',
                fontSize: 22,
                color: '#AAB8C8',
                margin: 0,
                lineHeight: 1.45,
                maxWidth: 480,
              }}
            >
              {slide02.statCaption}
            </p>
          </div>
        </GlassCard>
      </motion.div>
    </div>
  )
}
