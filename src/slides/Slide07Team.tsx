import { motion } from 'motion/react'
import { Eyebrow } from '../components/Eyebrow'
import { slide07 } from '../content/slides'
import type { SlideProps } from './types'

const ease = [0.22, 1, 0.36, 1] as const

// ── Single circular photo ──────────────────────────────────────────────────────
function PhotoCircle({ src, size = 170 }: { src: string; size?: number }) {
  return (
    <div style={{
      width: size, height: size, borderRadius: '50%',
      border: '3px solid #36C659',
      overflow: 'hidden', flexShrink: 0,
      boxShadow: '0 0 24px rgba(54,198,89,0.35)',
    }}>
      <img src={src} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
    </div>
  )
}

// ── Dual circular photo (DawsonDan — image is already pre-composed circles) ────
function PhotoDouble({ src }: { src: string }) {
  return (
    <div style={{
      width: 260, height: 170,
      overflow: 'hidden', flexShrink: 0,
      filter: 'drop-shadow(0 0 12px rgba(54,198,89,0.4))',
    }}>
      <img src={src} alt="" style={{ width: '100%', height: '100%', objectFit: 'contain' }} />
    </div>
  )
}

// ── Slide ─────────────────────────────────────────────────────────────────────
export default function Slide07Team(_: SlideProps) {
  return (
    <div style={{ position: 'absolute', inset: 0 }}>

      {/* Eyebrow */}
      <motion.div
        style={{ position: 'absolute', left: 90, top: 96 }}
        initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, ease, delay: 0.75 }}>
        <Eyebrow>{slide07.eyebrow}</Eyebrow>
      </motion.div>

      {/* Headline */}
      <motion.h2
        style={{
          position: 'absolute', left: 90, top: 132,
          fontFamily: '"inter", sans-serif', fontSize: 48, fontWeight: 600,
          lineHeight: 1.0, textTransform: 'uppercase', letterSpacing: '0.01em',
          color: '#F8FAFC', margin: 0,
        }}
        initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.55, ease, delay: 0.82 }}>
        {slide07.headline}
      </motion.h2>

      {/* ── Team cards ─────────────────────────────────────────────────────── */}
      <div style={{
        position: 'absolute', left: 90, right: 90, top: 248,
        display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 24,
        alignItems: 'stretch',
      }}>
        {slide07.members.map((member, i) => {
          const isDouble = member.initials === 'DD'
          return (
            <motion.div
              key={member.name}
              style={{ transformPerspective: 1400, display: 'flex' }}
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ type: 'spring', stiffness: 90, damping: 18, delay: 0.9 + i * 0.14 }}
            >
              <div style={{
                borderRadius: 20,
                border: '1px solid #1F2A24',
                overflow: 'hidden',
                background: '#111614',
                display: 'flex', flexDirection: 'column', width: '100%',
              }}>
                {/* ── Photo area ── */}
                <div style={{
                  height: 240,
                  position: 'relative',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  overflow: 'hidden',
                  background: '#0D1610',
                }}>
                  {/* Radial green glow */}
                  <div style={{
                    position: 'absolute', inset: 0,
                    background: 'radial-gradient(ellipse at 50% 110%, rgba(54,198,89,0.22) 0%, rgba(54,198,89,0.06) 55%, transparent 75%)',
                    pointerEvents: 'none',
                  }} />
                  {/* Photo */}
                  <div style={{ position: 'relative' }}>
                    {isDouble
                      ? <PhotoDouble src={member.photo!} />
                      : <PhotoCircle src={member.photo!} />
                    }
                  </div>
                </div>

                {/* ── Info area ── */}
                <div style={{ padding: '24px 28px 32px', flex: 1 }}>
                  {/* Role */}
                  <div style={{
                    fontFamily: '"DM Sans", sans-serif',
                    fontSize: 13, fontWeight: 700,
                    textTransform: 'uppercase', letterSpacing: '0.18em',
                    color: '#36C659', marginBottom: 10,
                  }}>
                    {member.role}
                  </div>

                  {/* Name */}
                  <div style={{
                    fontFamily: '"inter", sans-serif',
                    fontSize: 32, fontWeight: 800,
                    textTransform: 'uppercase', letterSpacing: '0.01em',
                    color: '#F8FAFC', lineHeight: 1.05, marginBottom: 10,
                  }}>
                    {member.name}
                  </div>

                  {/* Subtitle for DawsonDan */}
                  {isDouble && (
                    <div style={{
                      fontFamily: '"inter", sans-serif',
                      fontSize: 16, fontWeight: 700,
                      textTransform: 'uppercase', letterSpacing: '0.08em',
                      color: '#AAB8C8', marginBottom: 10,
                    }}>
                      Shan Dawson | Dan Perera
                    </div>
                  )}

                  {/* Bio */}
                  <p style={{
                    fontFamily: '"DM Sans", sans-serif',
                    fontSize: 18, color: '#AAB8C8',
                    margin: 0, lineHeight: 1.55,
                  }}>
                    {member.bio}
                  </p>
                </div>
              </div>
            </motion.div>
          )
        })}
      </div>
    </div>
  )
}
