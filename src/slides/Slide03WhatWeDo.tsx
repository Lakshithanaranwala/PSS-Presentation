import { Activity, Music2, Megaphone } from 'lucide-react'
import { motion } from 'motion/react'
import logoSrc from '../assets/logo v2.png'
import { Eyebrow } from '../components/Eyebrow'
import { Chip } from '../components/Chip'
import { GlassCard } from '../components/GlassCard'
import { slide03 } from '../content/slides'
import type { SlideProps } from './types'

const ease = [0.22, 1, 0.36, 1] as const

// ── Layout constants (1920 × 1080 stage) ─────────────────────────────────────
const HUB_SIZE = 136
const HUB_LEFT = 960 - HUB_SIZE / 2   // 892
const HUB_TOP  = 328
const HUB_CX   = 960
const HUB_BOT  = HUB_TOP + HUB_SIZE   // 464

const CARD_TOP    = 540
const CARD_HEIGHT = 380
const CARD_WIDTH  = 445

const CARDS = [
  { left: 255,  cx: 477,  sport: slide03.cards[0].sport, icon: Activity  },
  { left: 739,  cx: 960,  sport: slide03.cards[1].sport, icon: Music2    },
  { left: 1221, cx: 1445, sport: slide03.cards[2].sport, icon: Megaphone },
] as const

// Feature tags per card — hard-coded to match the reference design
const CARD_TAGS = [
  ['ROSTERS', 'SCHEDULES', 'GAME-DAY CHAT', 'FILM ROOM', 'PLAYBOOK', 'ACCOUNTING'],
  ['ROSTERS', 'SCHEDULES', 'DRILL', 'COMPETITIONS', 'LOGISTICS', 'ACCOUNTING'],
  ['SQUADS', 'ROUTINES', 'CAMPS', 'COMPETITIONS', 'LOGISTICS', 'ACCOUNTING'],
]

// SVG connections: arch from Football → hub apex → Cheer; vertical drop to Band
const ARCH_D = `M 477 ${CARD_TOP} Q ${HUB_CX} 376 1445 ${CARD_TOP}`
const VERT_D = `M ${HUB_CX} ${HUB_BOT} L ${HUB_CX} ${CARD_TOP}`

// Headline split: last word on its own line
const HEADLINE_WORDS = slide03.headline.toUpperCase().split(' ')
const LINE1 = HEADLINE_WORDS.slice(0, -1).join(' ')
const LINE2 = HEADLINE_WORDS[HEADLINE_WORDS.length - 1]

export default function Slide03WhatWeDo(_: SlideProps) {
  return (
    <div style={{ position: 'absolute', inset: 0 }}>

      {/* ── Eyebrow ───────────────────────────────────────────────────────── */}
      <motion.div
        style={{ position: 'absolute', left: 0, right: 0, top: 82, display: 'flex', justifyContent: 'center' }}
        initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, ease, delay: 0.75 }}>
        <Eyebrow className="text-center">{slide03.eyebrow}</Eyebrow>
      </motion.div>

      {/* ── Headline: 2 lines, centered ───────────────────────────────────── */}
      <motion.div
        style={{ position: 'absolute', left: 0, right: 0, top: 124, textAlign: 'center' }}
        initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.55, ease, delay: 0.82 }}>
        <div style={{
          fontFamily: '"inter", sans-serif',
          fontSize: 64,
          fontWeight: 600,
          lineHeight: 1.15,
          textTransform: 'uppercase',
          letterSpacing: '0.01em',
          color: '#F8FAFC',
        }}>
          <div>{LINE1}</div>
          <div>{LINE2}</div>
        </div>
      </motion.div>

      {/* ── SVG: arch + vertical drop ─────────────────────────────────────── */}
      <svg
        viewBox="0 0 1920 1080"
        style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', pointerEvents: 'none', overflow: 'visible' }}>
        <defs>
          <linearGradient id="archGrad" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%"   stopColor="#36C659" stopOpacity="0.5" />
            <stop offset="50%"  stopColor="#C9D944" stopOpacity="0.8" />
            <stop offset="100%" stopColor="#36C659" stopOpacity="0.5" />
          </linearGradient>
        </defs>
        <motion.path
          d={ARCH_D} fill="none" stroke="url(#archGrad)" strokeWidth={1.5}
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: 1 }}
          transition={{ duration: 0.9, ease, delay: 1.1 }}
        />
        <motion.path
          d={VERT_D} fill="none" stroke="#36C659" strokeWidth={1.5} strokeOpacity={0.6}
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: 1 }}
          transition={{ duration: 0.4, ease, delay: 1.15 }}
        />
      </svg>

      {/* ── Hub card ──────────────────────────────────────────────────────── */}
      <motion.div
        style={{
          position: 'absolute', left: HUB_LEFT, top: HUB_TOP,
          width: HUB_SIZE, height: HUB_SIZE, borderRadius: 24,
          background: '#111614', border: '1px solid rgba(54,198,89,0.4)',
          boxShadow: '0 0 40px 0 rgba(54,198,89,0.18)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
        }}
        initial={{ scale: 0, opacity: 0 }} animate={{ scale: 1, opacity: 1 }}
        transition={{ type: 'spring', stiffness: 240, damping: 22, delay: 0.95 }}>
        <div aria-hidden style={{
          position: 'absolute', inset: -30, borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(54,198,89,0.18) 0%, transparent 70%)',
          pointerEvents: 'none',
        }} />
        <img src={logoSrc} alt="PSS"
          style={{ width: 72, height: 72, objectFit: 'contain', position: 'relative' }} />
      </motion.div>

      {/* ── Sport cards ───────────────────────────────────────────────────── */}
      {CARDS.map((card, i) => {
        const Icon = card.icon
        const tags = CARD_TAGS[i]
        return (
          <motion.div
            key={card.sport}
            style={{ position: 'absolute', left: card.left, top: CARD_TOP, width: CARD_WIDTH, height: CARD_HEIGHT }}
            initial={{ opacity: 0, y: 28 }} animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease, delay: 1.25 + i * 0.15 }}
            whileHover={{ y: -8, transition: { duration: 0.2 } }}>
            <GlassCard glow className="w-full h-full p-8">
              <div style={{ display: 'flex', flexDirection: 'column', height: '100%', gap: 14 }}>

                {/* Icon */}
                <div style={{
                  width: 52, height: 52, borderRadius: 14,
                  background: 'rgba(54,198,89,0.1)', border: '1px solid rgba(54,198,89,0.3)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  color: '#36C659', flexShrink: 0,
                }}>
                  <Icon size={24} />
                </div>

                {/* Sport name */}
                <p style={{
                  fontFamily: '"inter", sans-serif', fontSize: 36,
                  textTransform: 'uppercase', letterSpacing: '0.00em',
                  fontWeight: 600,
                  color: '#F8FAFC', margin: 0, lineHeight: 1.0,
                }}>
                  {card.sport}
                </p>

                {/* Feature tags */}
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, flex: 1, alignContent: 'flex-start' }}>
                  {tags.map(tag => (
                    <span key={tag} style={{
                      display: 'inline-flex',
                      padding: '5px 13px',
                      borderRadius: 999,
                      border: '1px solid #1F2A24',
                      fontFamily: '"DM Sans", sans-serif',
                      fontSize: 16, fontWeight: 600,
                      letterSpacing: '0.08em',
                      textTransform: 'uppercase',
                      color: '#7F90A3',
                      whiteSpace: 'nowrap',
                    }}>
                      {tag}
                    </span>
                  ))}
                </div>

                {/* + MORE */}
                <div style={{
                  display: 'inline-flex', alignItems: 'center', gap: 5,
                  padding: '7px 16px', borderRadius: 999,
                  border: '1px solid rgba(54,198,89,0.5)',
                  color: '#36C659', fontFamily: '"DM Sans", sans-serif',
                  fontSize: 13, fontWeight: 600, letterSpacing: '0.06em',
                  alignSelf: 'flex-start',
                }}>
                  + MORE
                </div>
              </div>
            </GlassCard>
          </motion.div>
        )
      })}

      {/* ── Role chips ────────────────────────────────────────────────────── */}
      <div style={{
        position: 'absolute', left: 0, right: 0, top: 970,
        display: 'flex', justifyContent: 'center', gap: 12,
      }}>
        {slide03.roles.map((role, i) => (
          <motion.div
            key={role}
            initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, ease, delay: 1.5 + i * 0.08 }}>
            <Chip dot className="bg-card">{role}</Chip>
          </motion.div>
        ))}
      </div>
    </div>
  )
}
