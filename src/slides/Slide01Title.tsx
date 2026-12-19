import { useEffect } from 'react'
import { motion, useMotionValue, useSpring, useReducedMotion } from 'motion/react'
import logoSrc from '../assets/logo v2.png'
import { slide01, brand } from '../content/slides'
import type { SlideProps } from './types'

const ease = [0.22, 1, 0.36, 1] as const

// Split headline into words once (outside component to avoid re-computation)
const WORDS = slide01.headline.split(' ')

export default function Slide01Title(_: SlideProps) {
  const shouldReduce = useReducedMotion()

  // Spring-smoothed mouse parallax for logo + halo
  const rawX = useMotionValue(0)
  const rawY = useMotionValue(0)
  const springX = useSpring(rawX, { stiffness: 80, damping: 30 })
  const springY = useSpring(rawY, { stiffness: 80, damping: 30 })

  useEffect(() => {
    if (shouldReduce) return
    const handler = (e: MouseEvent) => {
      rawX.set((e.clientX / window.innerWidth - 0.5) * 24)
      rawY.set((e.clientY / window.innerHeight - 0.5) * 24)
    }
    window.addEventListener('mousemove', handler)
    return () => window.removeEventListener('mousemove', handler)
  }, [shouldReduce, rawX, rawY])

  return (
    <div style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center' }}>
      {/* CSS keyframes for shimmer + halo pulse + dot blink */}
      <style>{`
        @keyframes pss01-shimmer {
          0%   { background-position: 0% 50%; }
          100% { background-position: 200% 50%; }
        }
        .pss01-shimmer {
          background: linear-gradient(90deg, #36C659, #C9D944, #36C659, #C9D944);
          background-size: 300% 100%;
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
          animation: pss01-shimmer 3s linear infinite;
        }
        @keyframes pss01-halo {
          0%, 100% { opacity: 0.55; transform: scale(1); }
          50%       { opacity: 1;    transform: scale(1.07); }
        }
        .pss01-halo { animation: pss01-halo 3.5s ease-in-out infinite; }
        @keyframes pss01-dot {
          0%, 100% { opacity: 1; }
          50%       { opacity: 0.25; }
        }
        .pss01-dot { animation: pss01-dot 1.4s ease-in-out infinite; }
      `}</style>

      {/* ── Left column ──────────────────────────────────────────────────── */}
      <div style={{
        flex: '0 0 55%',
        paddingLeft: 120,
        display: 'flex',
        flexDirection: 'column',
        gap: 36,
      }}>
        {/* Headline: per-word clip-path reveal */}
        <h1 style={{
          fontFamily: '"inter", sans-serif',
          fontWeight: 800,
          fontSize: 90,
          lineHeight: 1.0,
          textTransform: 'uppercase',
          letterSpacing: '0.02em',
          margin: 0,
          color: '#F8FAFC',
        }}>
          {WORDS.map((word, i) => {
            const isHighlight = word === slide01.headlineHighlight
            const delay = 0.75 + i * 0.08
            return (
              <span
                key={i}
                style={{
                  display: 'inline-block',
                  overflow: 'hidden',
                  marginRight: '0.28em',
                  verticalAlign: 'bottom',
                }}
              >
                <motion.span
                  style={{ display: 'inline-block' }}
                  initial={shouldReduce ? { opacity: 0 } : { y: '110%', opacity: 0 }}
                  animate={shouldReduce ? { opacity: 1 } : { y: 0, opacity: 1 }}
                  transition={{ duration: 0.6, ease, delay }}
                  className={isHighlight ? 'pss01-shimmer' : undefined}
                >
                  {word}
                </motion.span>
              </span>
            )
          })}
        </h1>

        {/* Sub */}
        <motion.p
          style={{
            fontFamily: '"DM Sans", sans-serif',
            fontSize: 26,
            color: '#AAB8C8',
            lineHeight: 1.5,
            margin: 0,
            maxWidth: 620,
          }}
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease, delay: 1.4 }}
        >
          {slide01.sub}
        </motion.p>

        {/* Launch badge */}
        <motion.div
          initial={{ opacity: 0, scale: 0.88, y: 8 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ type: 'spring', stiffness: 280, damping: 22, delay: 1.55 }}
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: 10,
            padding: '12px 24px',
            borderRadius: 999,
            border: '1px solid #1F2A24',
            background: 'rgba(54,198,89,0.08)',
            alignSelf: 'flex-start',
          }}
        >
          <span
            className="pss01-dot"
            style={{
              width: 8,
              height: 8,
              borderRadius: '50%',
              background: '#36C659',
              display: 'inline-block',
              flexShrink: 0,
            }}
          />
          <span style={{
            fontFamily: '"DM Sans", sans-serif',
            fontSize: 15,
            color: '#AAB8C8',
            letterSpacing: '0.03em',
          }}>
            {slide01.badge}
          </span>
        </motion.div>
      </div>

      {/* ── Right column: logo ───────────────────────────────────────────── */}
      <div style={{
        flex: '0 0 45%',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        position: 'relative',
      }}>
        {/* Pulsing halo — Framer Motion handles entry, CSS animation handles pulse */}
        <motion.div
          aria-hidden
          initial={{ scale: 0.3, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.8, ease, delay: 0.80 }}
          style={{ position: 'absolute', x: springX, y: springY }}
        >
          <div
            className="pss01-halo"
            style={{
              width: 520,
              height: 520,
              borderRadius: '50%',
              background:
                'radial-gradient(circle, rgba(54,198,89,0.24) 0%, rgba(54,198,89,0.08) 42%, transparent 68%)',
            }}
          />
        </motion.div>

        {/* Light streaks — sweep once then gone */}
        {([0, 1, 2] as const).map((i) => (
          <motion.div
            key={i}
            aria-hidden
            style={{
              position: 'absolute',
              width: 1.5,
              height: 260,
              background:
                'linear-gradient(to bottom, transparent 0%, rgba(201,217,68,0.5) 50%, transparent 100%)',
              rotate: 42 + i * 14,
              x: -55 + i * 55,
              pointerEvents: 'none',
            }}
            initial={{ y: -440, opacity: 0 }}
            animate={{ y: 440, opacity: [0, 0.65, 0] }}
            transition={{ duration: 0.7, ease: 'easeOut', delay: 0.80 + i * 0.1 }}
          />
        ))}

        {/* Logo with spring parallax */}
        <motion.div
          style={{ position: 'relative', x: springX, y: springY }}
          initial={{ scale: 0.6, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.75, ease, delay: 0.75 }}
        >
          <img
            src={logoSrc}
            alt={brand.name}
            style={{ width: 450, height: 450, objectFit: 'contain', display: 'block' }}
          />
          {/* White flash overlay — blinks in and out once */}
          <motion.div
            aria-hidden
            style={{
              position: 'absolute',
              inset: -40,
              borderRadius: '50%',
              background:
                'radial-gradient(circle, rgba(255,255,255,0.78) 0%, transparent 65%)',
              pointerEvents: 'none',
            }}
            initial={{ opacity: 0 }}
            animate={{ opacity: [0, 0.9, 0] }}
            transition={{ duration: 0.32, delay: 1.0, ease: 'easeOut' }}
          />
        </motion.div>
      </div>
    </div>
  )
}
