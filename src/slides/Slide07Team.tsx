import { motion } from 'motion/react'
import { Eyebrow } from '../components/Eyebrow'
import { slide07 } from '../content/slides'
import type { SlideProps } from './types'

const ease = [0.22, 1, 0.36, 1] as const

// ── Single-person placeholder silhouette ──────────────────────────────────────
function AvatarSingle() {
  return (
    <svg width="160" height="190" viewBox="0 0 160 190" fill="none">
      {/* Head */}
      <circle cx="80" cy="68" r="38" stroke="#36C659" strokeWidth="2.5" />
      {/* Body */}
      <path
        d="M10 190 C10 148 42 124 80 124 C118 124 150 148 150 190"
        stroke="#36C659" strokeWidth="2.5" strokeLinecap="round"
      />
    </svg>
  )
}

// ── Two-person placeholder silhouette (for DawsonDan) ─────────────────────────
function AvatarDouble() {
  return (
    <svg width="210" height="190" viewBox="0 0 210 190" fill="none">
      {/* Person 2 (back-right) */}
      <circle cx="130" cy="62" r="34" stroke="#36C659" strokeWidth="2" strokeOpacity="0.55" />
      <path
        d="M68 190 C68 150 96 128 130 128 C164 128 192 150 192 190"
        stroke="#36C659" strokeWidth="2" strokeLinecap="round" strokeOpacity="0.55"
      />
      {/* Person 1 (front-left) */}
      <circle cx="82" cy="68" r="36" stroke="#36C659" strokeWidth="2.5" />
      <path
        d="M14 190 C14 149 44 126 82 126 C120 126 150 149 150 190"
        stroke="#36C659" strokeWidth="2.5" strokeLinecap="round"
      />
    </svg>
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
                {/* ── Photo / placeholder area ── */}
                <div style={{
                  height: 220,
                  position: 'relative',
                  display: 'flex', alignItems: 'flex-end', justifyContent: 'center',
                  overflow: 'hidden',
                  background: '#0D1610',
                }}>
                  {/* Radial green glow */}
                  <div style={{
                    position: 'absolute', inset: 0,
                    background: 'radial-gradient(ellipse at 50% 110%, rgba(54,198,89,0.28) 0%, rgba(54,198,89,0.08) 45%, transparent 70%)',
                    pointerEvents: 'none',
                  }} />
                  {/* Silhouette */}
                  <div style={{ position: 'relative', marginBottom: -4 }}>
                    {isDouble ? <AvatarDouble /> : <AvatarSingle />}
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
