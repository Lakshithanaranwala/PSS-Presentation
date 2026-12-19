import { useState, useEffect } from 'react'
import { motion } from 'motion/react'
import { Eyebrow } from '../components/Eyebrow'
import { GlassCard } from '../components/GlassCard'
import { slide08 } from '../content/slides'
import type { SlideProps } from './types'

const ease = [0.22, 1, 0.36, 1] as const

// ── Headline: use sub text uppercased, split at last word ─────────────────────
const SUB_WORDS = slide08.sub.toUpperCase().split(' ')
const H1 = SUB_WORDS.slice(0, -1).join(' ')   // "TO FURTHER DEVELOPMENT AND"
const H2 = SUB_WORDS[SUB_WORDS.length - 1]    // "OPERATIONS."

// ── Layout constants ──────────────────────────────────────────────────────────
const ML = 92                                // left/right margin
const CARD_GAP = 14
const CARD_W = Math.floor((1920 - ML * 2 - CARD_GAP * 2) / 3)  // ≈ 569
const CARD_LEFTS = [ML, ML + CARD_W + CARD_GAP, ML + (CARD_W + CARD_GAP) * 2] as const
const TL_Y = 410
const TL_LEFT = ML
const TL_RIGHT = CARD_LEFTS[2] + CARD_W
const NODE_XS = CARD_LEFTS.map(l => l + 35) as unknown as [number, number, number]
const NODE_DELAYS = [0, 0.5, 0.97] as const
const CARD_TOP = 442
const CARD_H = 222

// ── Slide ─────────────────────────────────────────────────────────────────────
export default function Slide08Ask({ isActive }: SlideProps) {
  const [tlActive, setTlActive] = useState(false)

  useEffect(() => {
    if (!isActive) { setTlActive(false); return }
    const t = setTimeout(() => setTlActive(true), 950)
    return () => clearTimeout(t)
  }, [isActive])

  return (
    <div style={{ position: 'absolute', inset: 0 }}>

      {/* ── Eyebrow ───────────────────────────────────────────────────────── */}
      <motion.div
        style={{ position: 'absolute', left: ML, top: 100 }}
        initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, ease, delay: 0.75 }}>
        <Eyebrow>{slide08.eyebrow}</Eyebrow>
      </motion.div>

      {/* ── Big headline (sub text uppercased) ────────────────────────────── */}
      <motion.div
        style={{ position: 'absolute', left: ML, top: 142 }}
        initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.55, ease, delay: 0.82 }}>
        <h2 style={{
          fontFamily: '"inter", sans-serif',
          fontWeight: 600,
          fontSize: 64,
          textTransform: 'uppercase',
          letterSpacing: '0.01em',
          color: '#F8FAFC',
          margin: 0,
          lineHeight: 1.05,
        }}>
          <div>{H1}</div>
          <div>{H2}</div>
        </h2>
      </motion.div>

      {/* ── Sub text ──────────────────────────────────────────────────────── */}
      <motion.p
        style={{
          position: 'absolute', left: ML, top: 365,
          fontFamily: '"DM Sans", sans-serif',
          fontSize: 20, color: '#AAB8C8',
          margin: 0, lineHeight: 1.5,
        }}
        initial={{ opacity: 0 }} animate={{ opacity: 1 }}
        transition={{ duration: 0.4, ease, delay: 0.92 }}>
        {slide08.sub}
      </motion.p>

      {/* ── Timeline ──────────────────────────────────────────────────────── */}
      <motion.div
        style={{ position: 'absolute', left: 0, right: 0, top: TL_Y - 12 }}
        initial={{ opacity: 0 }} animate={{ opacity: 1 }}
        transition={{ duration: 0.2, delay: 0.95 }}>
        <svg
          viewBox={`0 0 1920 24`}
          style={{ position: 'absolute', top: 0, left: 0, width: '100%', overflow: 'visible', pointerEvents: 'none' }}>
          <defs>
            <linearGradient id="s08tlGrad" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%"   stopColor="#36C659" />
              <stop offset="100%" stopColor="#C9D944" />
            </linearGradient>
          </defs>

          {/* Track */}
          <line x1={TL_LEFT} y1={12} x2={TL_RIGHT} y2={12}
            stroke="#1F2A24" strokeWidth={2} />

          {/* Animated line */}
          <motion.path
            d={`M ${TL_LEFT} 12 L ${TL_RIGHT} 12`}
            stroke="url(#s08tlGrad)" strokeWidth={2} fill="none" strokeLinecap="round"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: tlActive ? 1 : 0 }}
            transition={{ duration: 1.4, ease, delay: 0 }}
          />

          {/* Nodes */}
          {NODE_XS.map((nx, i) => (
            <g key={i}>
              <motion.circle
                cx={nx} cy={12} r={12}
                fill="rgba(54,198,89,0.15)" stroke="#36C659" strokeWidth={1.5}
                initial={{ scale: 0, opacity: 0 }}
                animate={tlActive ? { scale: 1, opacity: 1 } : { scale: 0, opacity: 0 }}
                transition={{ type: 'spring', stiffness: 320, damping: 18, delay: NODE_DELAYS[i] }}
                style={{ transformOrigin: `${nx}px 12px` }}
              />
              <motion.circle
                cx={nx} cy={12} r={5}
                fill="#36C659"
                initial={{ scale: 0 }}
                animate={tlActive ? { scale: 1 } : { scale: 0 }}
                transition={{ type: 'spring', stiffness: 400, damping: 20, delay: NODE_DELAYS[i] + 0.06 }}
                style={{ transformOrigin: `${nx}px 12px` }}
              />
            </g>
          ))}
        </svg>
      </motion.div>

      {/* ── Milestone cards ───────────────────────────────────────────────── */}
      {slide08.milestones.map((m, i) => (
        <motion.div
          key={m.date}
          style={{
            position: 'absolute',
            left: CARD_LEFTS[i],
            top: CARD_TOP,
            width: CARD_W,
            height: CARD_H,
          }}
          initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease, delay: 1.0 + i * 0.1 }}>
          <GlassCard style={{ width: '100%', height: '100%' } as React.CSSProperties} className="p-10">
            <div style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
              {/* Date */}
              <div
                className="text-gradient"
                style={{
                  fontFamily: '"Anton", sans-serif',
                  fontSize: 54,
                  textTransform: 'uppercase',
                  letterSpacing: '0.01em',
                  lineHeight: 1.0,
                }}>
                {m.date}
              </div>

              {/* Spacer */}
              <div style={{ flex: 1 }} />

              {/* Description */}
              <p style={{
                fontFamily: '"DM Sans", sans-serif',
                fontSize: 20,
                color: '#F8FAFC',
                margin: 0,
                lineHeight: 1.5,
              }}>
                {m.description}
              </p>
            </div>
          </GlassCard>
        </motion.div>
      ))}

      {/* ── Tagline ───────────────────────────────────────────────────────── */}
      <motion.p
        style={{
          position: 'absolute', left: ML, top: 920,
          fontFamily: '"DM Sans", sans-serif',
          fontSize: 20, color: '#AAB8C8',
          margin: 0,
        }}
        initial={{ opacity: 0 }} animate={{ opacity: 1 }}
        transition={{ duration: 0.4, delay: 1.5 }}>
        {slide08.tagline}
      </motion.p>
    </div>
  )
}
