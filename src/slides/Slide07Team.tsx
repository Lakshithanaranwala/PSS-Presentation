import { motion } from 'motion/react'
import { Eyebrow } from '../components/Eyebrow'
import { slide07 } from '../content/slides'
import type { SlideProps } from './types'

const ease = [0.22, 1, 0.36, 1] as const

// ── Slide ─────────────────────────────────────────────────────────────────────
export default function Slide07Team(_: SlideProps) {
  return (
    <div style={{ position: 'absolute', inset: 0 }}>

      {/* Eyebrow */}
      <motion.div
        style={{ position: 'absolute', left: 90, top: 72 }}
        initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, ease, delay: 0.6 }}>
        <Eyebrow>{slide07.eyebrow}</Eyebrow>
      </motion.div>

      {/* Headline */}
      <motion.h2
        style={{
          position: 'absolute', left: 90, right: 90, top: 108,
          fontFamily: '"inter", sans-serif', fontSize: 48, fontWeight: 600,
          lineHeight: 1.0, textTransform: 'uppercase', letterSpacing: '0.02em',
          color: '#F8FAFC', margin: 0,
        }}
        initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.55, ease, delay: 0.7 }}>
        {slide07.headline}
      </motion.h2>

      {/* ── 3-column layout ───────────────────────────────────────────────── */}
      <div style={{
        position: 'absolute', left: 90, right: 90, top: 300,
        display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 0,
      }}>
        {slide07.members.map((member, i) => {
          const isDouble = member.initials === 'DD'
          return (
            <motion.div
              key={member.name}
              style={{ display: 'flex', flexDirection: 'column' }}
              initial={{ opacity: 0, y: 32 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ type: 'spring', stiffness: 80, damping: 18, delay: 0.85 + i * 0.15 }}
            >
              {/* Photo */}
              <div style={{ marginBottom: 36 }}>
                {isDouble ? (
                  /* Pre-composed two-circle image */
                  <div style={{
                    width: 260, height: 170,
                    filter: 'drop-shadow(0 0 16px rgba(54,198,89,0.3))',
                  }}>
                    <img
                      src={member.photo!} alt={member.name}
                      style={{ width: '100%', height: '100%', objectFit: 'contain' }}
                    />
                  </div>
                ) : (
                  /* Single circular photo */
                  <div style={{
                    width: 170, height: 170, borderRadius: '50%',
                    overflow: 'hidden',
                    
                    boxShadow: '0 0 32px rgba(54,198,89,0.25)',
                  }}>
                    <img
                      src={member.photo!} alt={member.name}
                      style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                    />
                  </div>
                )}
              </div>

              {/* Role */}
              <div style={{
                fontFamily: '"DM Sans", sans-serif',
                fontSize: 15, fontWeight: 700,
                textTransform: 'uppercase', letterSpacing: '0.16em',
                color: '#36C659', marginBottom: 8,
              }}>
                {member.role}
              </div>

              {/* Name */}
              <div style={{
                fontFamily: '"inter", sans-serif',
                fontSize: 24, fontWeight: 900,
                textTransform: 'uppercase', letterSpacing: '0.01em',
                color: '#F8FAFC', lineHeight: 1.0, marginBottom: 12,
              }}>
                {member.name}
              </div>

              {/* Subtitle for DawsonDan */}
              {isDouble && (
                <div style={{
                  fontFamily: '"inter", sans-serif',
                  fontSize: 20, fontWeight: 700,
                  textTransform: 'uppercase', letterSpacing: '0.06em',
                  color: '#F8FAFC', marginBottom: 12,
                }}>
                  Shan Dawson | Dan Perera
                </div>
              )}

              {/* Bio */}
              <p style={{
                fontFamily: '"DM Sans", sans-serif',
                fontSize: 20, color: '#AAB8C8',
                margin: 0, lineHeight: 1.55, maxWidth: 480,
              }}>
                {member.bio}
              </p>
            </motion.div>
          )
        })}
      </div>
    </div>
  )
}
