import { motion } from 'motion/react'
import { Eyebrow } from '../components/Eyebrow'
import { GlassCard } from '../components/GlassCard'
import { slide07 } from '../content/slides'
import type { SlideProps } from './types'

const ease = [0.22, 1, 0.36, 1] as const

// ── Slide ─────────────────────────────────────────────────────────────────────
export default function Slide07Team(_: SlideProps) {
  return (
    <div style={{ position: 'absolute', inset: 0 }}>

      {/* Eyebrow + Headline */}
      <motion.div
        style={{ position: 'absolute', left: 160, top: 72 }}
        initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, ease, delay: 0.75 }}>
        <Eyebrow>{slide07.eyebrow}</Eyebrow>
      </motion.div>
      <motion.h2
        style={{
          position: 'absolute', left: 160, top: 114,
          fontFamily: '"inter",sans-serif', fontSize: 48, fontWeight: 600, lineHeight: 1.15,
          textTransform: 'uppercase', letterSpacing: '0.02em', color: '#F8FAFC', margin: 0,
          
        }}
        initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease, delay: 0.82 }}>
        {slide07.headline}
      </motion.h2>

      {/* ── Team cards ────────────────────────────────────────────────────── */}
      <div style={{
        position: 'absolute', left: 160, right: 160, top: 226,
        display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 24,
        height: 530,
      }}>
        {slide07.members.map((member, i) => (
          <motion.div
            key={member.name}
            style={{ transformPerspective: 1200, height: '100%' }}
            initial={{ rotateX: -70, opacity: 0, y: 50 }}
            animate={{ rotateX: 0, opacity: 1, y: 0 }}
            transition={{ type: 'spring', stiffness: 100, damping: 18, delay: 0.9 + i * 0.12 }}
          >
            <GlassCard
              glow
              style={{ height: '100%', display: 'flex', flexDirection: 'column', gap: 0, position: 'relative' } as React.CSSProperties}
              className="p-10"
            >
              {/* Green rim-light top bar */}
              <div style={{
                position: 'absolute', top: 0, left: 0, right: 0, height: 3,
                borderRadius: '20px 20px 0 0',
                background: 'linear-gradient(90deg, transparent 0%, #36C659 40%, #C9D944 60%, transparent 100%)',
                opacity: 0.6,
              }} />

              {/* Avatar */}
              <div style={{
                width: 96, height: 96, borderRadius: '50%',
                background: 'linear-gradient(135deg, #36C659 0%, #C9D944 100%)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                flexShrink: 0, marginBottom: 24,
                boxShadow: '0 0 32px rgba(54,198,89,0.35)',
              }}>
                <span style={{
                  fontFamily: '"Anton",sans-serif', fontSize: 30,
                  color: '#0A0D0B', letterSpacing: '0.03em',
                }}>
                  {member.initials}
                </span>
              </div>

              {/* Info */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: 8, flex: 1 }}>
                <span style={{
                  fontFamily: '"inter",sans-serif', fontSize: 26, fontWeight: 600,
                  textTransform: 'uppercase', letterSpacing: '0.00em', color: '#F8FAFC', lineHeight: 1.1,
                }}>
                  {member.name}
                </span>
                <span style={{
                  fontFamily: '"DM Sans",sans-serif', fontSize: 16, fontWeight: 600,
                  textTransform: 'uppercase', letterSpacing: '0.16em', color: '#36C659',
                  marginBottom: 8,
                }}>
                  {member.role}
                </span>
                <p style={{
                  fontFamily: '"DM Sans",sans-serif', fontSize: 24, color: '#b6bbc1ff',
                  margin: 0, lineHeight: 1.55,
                }}>
                  {member.bio}
                </p>
              </div>
            </GlassCard>
          </motion.div>
        ))}
      </div>

      {/* ── Quote bar ─────────────────────────────────────────────────────── */}
      <motion.div
        style={{
          position: 'absolute', left: 160, right: 160, bottom: 48,
          borderTop: '1px solid #1F2A24', paddingTop: 18,
          display: 'flex', alignItems: 'flex-start', gap: 24,
        }}
        initial={{ opacity: 0 }} animate={{ opacity: 1 }}
        transition={{ duration: 0.4, delay: 1.3 }}>
        <span style={{
          fontFamily: '"DM Sans",sans-serif', fontSize: 11, fontWeight: 600,
          textTransform: 'uppercase', letterSpacing: '0.18em', color: '#36C659',
          flexShrink: 0, paddingTop: 1,
        }}>
          {slide07.quoteLabel}
        </span>
      </motion.div>
    </div>
  )
}
