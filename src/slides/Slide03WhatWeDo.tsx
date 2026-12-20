import {
  Activity, Calendar, Clipboard, CreditCard,
  DollarSign, MessageSquare, Music2,
  Search, Shield, Star, User, Users, Video,
} from 'lucide-react'
import { motion } from 'motion/react'
import logoSrc from '../assets/logo v2.png'
import { Eyebrow } from '../components/Eyebrow'
import { slide03 } from '../content/slides'
import type { SlideProps } from './types'
import {
  BRACKET_X, CAPTION_X, CAPTION_Y,
  CIRCLE, COL_X,
  FEATURE_CHIPS, HEADER,
  JUNCTION,
  MORE_H, MORE_TOP,
  ORG, PATH_ORG_TO_CIRCLE,
  PATHS_CIRCLE_TO_SPORTS,
  PATHS_JUNCTION_TO_ROLES,
  PATHS_SPORTS_TO_JUNCTION,
  RL, RL_TOPS,
  ROLES,
  SP, SP_TOPS,
  SPORTS,
  STEP_Y,
} from './slide3/layout'

// ── Icon map ──────────────────────────────────────────────────────────────────
const ICON_MAP: Record<string, React.ComponentType<{ size?: number }>> = {
  Activity, Calendar, Clipboard, CreditCard,
  DollarSign, MessageSquare, Music2,
  Search, Shield, Star, User, Users, Video,
}

// ── Animation constants ───────────────────────────────────────────────────────
const ease = [0.22, 1, 0.36, 1] as const
const LINE_EASE = [0.4, 0, 0.2, 1] as const

// ── Shared style helpers ──────────────────────────────────────────────────────
const ICON_TILE: React.CSSProperties = {
  width: 32, height: 32, borderRadius: 8, flexShrink: 0,
  background: 'rgba(54,198,89,0.1)',
  border: '1px solid rgba(54,198,89,0.25)',
  display: 'flex', alignItems: 'center', justifyContent: 'center',
  color: '#36C659',
}

const STEP_LABELS = [
  'Your Organization',
  'One Account',
  'Every Sport, Its Own Space',
  'Everyone Connected',
]

export default function Slide03WhatWeDo(_: SlideProps) {
  return (
    <div style={{ position: 'absolute', inset: 0, overflow: 'hidden' }}>
      <style>{`
        @keyframes s03flow {
          0%   { stroke-dashoffset: 48; }
          100% { stroke-dashoffset: 0; }
        }
        @keyframes s03float {
          0%, 100% { transform: translateY(0px); }
          50%       { transform: translateY(-5px); }
        }
        @keyframes s03pulse {
          0%, 100% { box-shadow: 0 0 60px rgba(54,198,89,0.5), 0 0 120px rgba(54,198,89,0.25); }
          50%       { box-shadow: 0 0 90px rgba(54,198,89,0.75), 0 0 180px rgba(54,198,89,0.4); }
        }
        .s03-flow-line {
          stroke-dasharray: 8 10;
          animation: s03flow 1.2s linear infinite;
        }
        .s03-chip-float { animation: s03float 3s ease-in-out infinite; }
        .s03-circle-pulse { animation: s03pulse 3s ease-in-out infinite; }
      `}</style>

      {/* ── Dot grid background ──────────────────────────────────────────── */}
      <div
        aria-hidden
        style={{
          position: 'absolute', inset: 0, pointerEvents: 'none',
          backgroundImage: 'radial-gradient(circle, #1F2A24 1px, transparent 1px)',
          backgroundSize: '32px 32px',
          opacity: 0.7,
        }}
      />

      {/* ── Soft green glow bottom-right ─────────────────────────────────── */}
      <div
        aria-hidden
        style={{
          position: 'absolute', right: -200, bottom: -200,
          width: 700, height: 700, borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(54,198,89,0.06) 0%, transparent 65%)',
          pointerEvents: 'none',
        }}
      />

      {/* ══════════════════════════════════════════════════════════════════
          HEADER
      ══════════════════════════════════════════════════════════════════ */}
      <motion.div
        style={{ position: 'absolute', left: HEADER.eyebrowX, top: HEADER.eyebrowY }}
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, ease, delay: 0.5 }}
      >
        <Eyebrow>{slide03.eyebrow}</Eyebrow>
      </motion.div>

      <motion.div
        style={{ position: 'absolute', left: HEADER.headlineX, top: HEADER.headlineY }}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.55, ease, delay: 0.6 }}
      >
        <div style={{
          fontFamily: '"inter", sans-serif',
          fontSize: 48,
          fontWeight: 600,
          lineHeight: 1.08,
          textTransform: 'uppercase',
          letterSpacing: '0.00em',
          color: '#F8FAFC',
        }}>
          <div>One Organization.&nbsp; One Account.&nbsp; Unlimited Connectivity.</div>
          
        </div>
      </motion.div>

      {/* ══════════════════════════════════════════════════════════════════
          STEP COLUMN HEADERS  (01 / 02 / 03 / 04)
      ══════════════════════════════════════════════════════════════════ */}
      {STEP_LABELS.map((label, i) => (
        <motion.div
          key={label}
          style={{ position: 'absolute', left: COL_X[i], top: STEP_Y }}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, ease, delay: 0.75 + i * 0.08 }}
        >
          {/* Outlined step number */}
          <div style={{
            fontFamily: '"Anton", "inter", sans-serif',
            fontSize: 54,
            fontWeight: 900,
            lineHeight: 1,
            color: 'transparent',
            WebkitTextStroke: '1.5px #36C659',
            letterSpacing: '-0.01em',
            userSelect: 'none',
          }}>
            {String(i + 1).padStart(2, '0')}
          </div>
          {/* Label */}
          <div style={{
            marginTop: 10,
            fontFamily: '"DM Sans", sans-serif',
            fontSize: 12,
            fontWeight: 600,
            textTransform: 'uppercase',
            letterSpacing: '0.2em',
            color: '#7F90A3',
            whiteSpace: 'nowrap',
          }}>
            {label}
          </div>
        </motion.div>
      ))}

      {/* ══════════════════════════════════════════════════════════════════
          SVG — connector lines (drawn first so they sit below cards)
      ══════════════════════════════════════════════════════════════════ */}
      <svg
        viewBox="0 0 1920 1080"
        style={{
          position: 'absolute', inset: 0,
          width: '100%', height: '100%',
          pointerEvents: 'none', overflow: 'visible',
        }}
      >
        {/* ── Arrowhead marker ── */}
        <defs>
          <marker id="arrow" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto">
            <path d="M0,0 L0,6 L6,3 Z" fill="#36C659" />
          </marker>
          <marker id="arrow-dim" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto">
            <path d="M0,0 L0,6 L6,3 Z" fill="#2A3A30" />
          </marker>
        </defs>

        {/* ── Org → Circle (green active line) ── */}
        <motion.path
          d={PATH_ORG_TO_CIRCLE}
          fill="none" stroke="#36C659" strokeWidth={2}
          markerEnd="url(#arrow)"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: 1 }}
          transition={{ duration: 0.6, ease: LINE_EASE, delay: 1.2 }}
        />
        {/* Animated flow dots on that line */}
        <motion.path
          d={PATH_ORG_TO_CIRCLE}
          fill="none" stroke="rgba(201,217,68,0.6)" strokeWidth={1.5}
          className="s03-flow-line"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.8 }}
        />

        {/* ── Circle → sport cards ── */}
        {PATHS_CIRCLE_TO_SPORTS.map((d, i) => (
          <g key={`cs${i}`}>
            <motion.path
              d={d} fill="none" stroke="#36C659" strokeWidth={2}
              initial={{ pathLength: 0, opacity: 0 }}
              animate={{ pathLength: 1, opacity: 1 }}
              transition={{ duration: 0.5, ease: LINE_EASE, delay: 1.6 + i * 0.1 }}
            />
            <motion.path
              d={d} fill="none" stroke="rgba(201,217,68,0.5)" strokeWidth={1.5}
              className="s03-flow-line"
              style={{ animationDelay: `${i * 0.4}s` } as React.CSSProperties}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 2.2 + i * 0.1 }}
            />
          </g>
        ))}

        {/* ── Sport cards → junction ── */}
        {PATHS_SPORTS_TO_JUNCTION.map((d, i) => (
          <motion.path
            key={`sj${i}`}
            d={d} fill="none" stroke="#2A3A30" strokeWidth={2}
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{ pathLength: 1, opacity: 1 }}
            transition={{ duration: 0.4, ease: LINE_EASE, delay: 2.0 + i * 0.08 }}
          />
        ))}

        {/* ── Junction → role rows ── */}
        {PATHS_JUNCTION_TO_ROLES.map((d, i) => (
          <motion.path
            key={`jr${i}`}
            d={d} fill="none" stroke="#2A3A30" strokeWidth={2}
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{ pathLength: 1, opacity: 1 }}
            transition={{ duration: 0.35, ease: LINE_EASE, delay: 2.3 + i * 0.07 }}
          />
        ))}

        {/* ── Junction dot ── */}
        <motion.circle
          cx={JUNCTION.x} cy={JUNCTION.y} r={4}
          fill="#36C659"
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 2.0, type: 'spring', stiffness: 300, damping: 20 }}
        />

        {/* ── Bracket for roles ── */}
        <motion.path
          d={`M ${BRACKET_X},${RL_TOPS[0] + 4} L ${BRACKET_X - 10},${RL_TOPS[0] + 4} L ${BRACKET_X - 10},${RL_TOPS[RL_TOPS.length - 1] + RL.h - 4} L ${BRACKET_X},${RL_TOPS[RL_TOPS.length - 1] + RL.h - 4}`}
          fill="none" stroke="#2A3A30" strokeWidth={1.5}
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: 1 }}
          transition={{ duration: 0.5, ease: LINE_EASE, delay: 2.7 }}
        />
      </svg>

      {/* ══════════════════════════════════════════════════════════════════
          01 — ORG CARD
      ══════════════════════════════════════════════════════════════════ */}
      <motion.div
        style={{
          position: 'absolute',
          left: ORG.left, top: ORG.top,
          width: ORG.w, height: ORG.h,
          background: '#111614',
          border: '1px solid #1F2A24',
          borderRadius: 14,
          padding: 20,
          display: 'flex', flexDirection: 'column', gap: 12,
        }}
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.5, ease, delay: 0.9 }}
      >
        <div style={ICON_TILE}>
          {/* Building / home icon drawn inline */}
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#36C659" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>
            <polyline points="9,22 9,12 15,12 15,22"/>
          </svg>
        </div>
        <div style={{
          fontFamily: '"DM Sans", sans-serif',
          fontSize: 18, fontWeight: 600,
          color: '#F8FAFC',
        }}>
          User
        </div>
      </motion.div>

      {/* Org caption below card */}
      <motion.div
        style={{
          position: 'absolute', left: ORG.left, top: ORG.top + ORG.h + 14,
          fontFamily: '"DM Sans", sans-serif',
          fontSize: 14, color: '#7F90A3',
        }}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.4, delay: 1.1 }}
      >
        
      </motion.div>

      {/* ══════════════════════════════════════════════════════════════════
          02 — PSS ACCOUNT CIRCLE
      ══════════════════════════════════════════════════════════════════ */}
      <motion.div
        style={{
          position: 'absolute',
          left: CIRCLE.cx - CIRCLE.r,
          top: CIRCLE.cy - CIRCLE.r,
          width: CIRCLE.r * 2,
          height: CIRCLE.r * 2,
        }}
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ type: 'spring', stiffness: 180, damping: 18, delay: 1.1 }}
      >
        <div
          className="s03-circle-pulse"
          style={{
            width: '100%', height: '100%', borderRadius: '50%',
            background: 'radial-gradient(circle at 38% 36%, #C9D944 0%, #36C659 45%, #1E8C3A 100%)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
          }}
        >
          <img
            src={logoSrc}
            alt="PSS"
            style={{
              width: 88, height: 88, objectFit: 'contain',
              filter: 'brightness(0)',
              opacity: 0.85,
            }}
          />
        </div>
      </motion.div>

      {/* "One account" label below circle */}
      <motion.div
        style={{
          position: 'absolute',
          left: CIRCLE.cx - 60,
          top: CIRCLE.cy + CIRCLE.r + 12,
          fontFamily: '"DM Sans", sans-serif',
          fontSize: 14, color: '#AAB8C8',
          textAlign: 'center', width: 120,
        }}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.4, delay: 1.5 }}
      >
        
      </motion.div>

      {/* ── Feature chips orbiting the circle ── */}
      {FEATURE_CHIPS.map((chip, i) => {
        const Icon = ICON_MAP[chip.icon]
        return (
          <motion.div
            key={chip.label}
            style={{
              position: 'absolute', left: chip.x, top: chip.y,
              display: 'inline-flex', alignItems: 'center', gap: 7,
              padding: '7px 13px', borderRadius: 999,
              background: '#111614', border: '1px solid #1F2A24',
              fontFamily: '"DM Sans", sans-serif',
              fontSize: 13, color: '#AAB8C8',
              whiteSpace: 'nowrap',
              animationDelay: `${i * 0.5}s`,
            }}
            className="s03-chip-float"
            initial={{ opacity: 0, scale: 0.7 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{
              type: 'spring', stiffness: 260, damping: 20,
              delay: 1.4 + i * 0.1,
            }}
          >
            {Icon && <span style={{ color: '#36C659', display: 'flex' }}><Icon size={13} /></span>}
            {chip.label}
          </motion.div>
        )
      })}

      {/* ══════════════════════════════════════════════════════════════════
          03 — SPORT CARDS
      ══════════════════════════════════════════════════════════════════ */}
      {SPORTS.map((sport, i) => {
        const Icon = ICON_MAP[sport.icon]
        return (
          <motion.div
            key={sport.label}
            style={{
              position: 'absolute',
              left: SP.left, top: SP_TOPS[i],
              width: SP.w, height: SP.h,
              background: '#111614',
              border: '1px solid #1F2A24',
              borderRadius: 14,
              display: 'flex', alignItems: 'center',
              padding: '0 20px', gap: 16,
            }}
            initial={{ opacity: 0, x: -16 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.45, ease, delay: 1.7 + i * 0.12 }}
          >
            {/* Icon tile */}
            <div style={ICON_TILE}>
              {Icon && <Icon size={15} />}
            </div>

            {/* Text */}
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{
                fontFamily: '"DM Sans", sans-serif',
                fontSize: 16, fontWeight: 600,
                color: '#F8FAFC',
              }}>
                {sport.label}
              </div>
              <div style={{
                fontFamily: '"DM Sans", sans-serif',
                fontSize: 13, color: '#7F90A3',
                marginTop: 2,
              }}>
                {sport.desc}
              </div>
            </div>

            {/* "Dedicated space" tag */}
            <div style={{
              flexShrink: 0,
              padding: '4px 10px', borderRadius: 999,
              background: 'rgba(54,198,89,0.1)',
              border: '1px solid rgba(54,198,89,0.3)',
              fontFamily: '"DM Sans", sans-serif',
              fontSize: 12, fontWeight: 500,
              color: '#36C659', whiteSpace: 'nowrap',
            }}>
              Dedicated space
            </div>
          </motion.div>
        )
      })}

      {/* "+ More sports & teams" dashed card */}
      <motion.div
        style={{
          position: 'absolute',
          left: SP.left, top: MORE_TOP,
          width: SP.w, height: MORE_H,
          borderRadius: 14,
          border: '1px dashed rgba(54,198,89,0.3)',
          background: 'rgba(54,198,89,0.03)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          fontFamily: '"DM Sans", sans-serif',
          fontSize: 14, color: '#7F90A3',
        }}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.4, delay: 2.1 }}
      >
        + More sports &amp; teams
      </motion.div>

      {/* ══════════════════════════════════════════════════════════════════
          04 — ROLE ROWS
      ══════════════════════════════════════════════════════════════════ */}
      {ROLES.map((role, i) => {
        const Icon = ICON_MAP[role.icon]
        return (
          <motion.div
            key={role.label}
            style={{
              position: 'absolute',
              left: RL.left, top: RL_TOPS[i],
              width: RL.w, height: RL.h,
              background: '#111614',
              border: '1px solid #1F2A24',
              borderRadius: 14,
              display: 'flex', alignItems: 'center',
              padding: '0 16px', gap: 12,
            }}
            initial={{ opacity: 0, x: 16 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.4, ease, delay: 2.4 + i * 0.08 }}
          >
            <div style={ICON_TILE}>
              {Icon && <Icon size={14} />}
            </div>
            <span style={{
              fontFamily: '"DM Sans", sans-serif',
              fontSize: 15, fontWeight: 500,
              color: '#F8FAFC',
            }}>
              {role.label}
            </span>
          </motion.div>
        )
      })}

      {/* ── Bracket caption ── */}
      <motion.div
        style={{
          position: 'absolute',
          left: CAPTION_X, top: CAPTION_Y - 30,
          width: 150,
          fontFamily: '"DM Sans", sans-serif',
          fontSize: 13, color: '#7F90A3',
          lineHeight: 1.5,
        }}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.4, delay: 2.9 }}
      >
        Each sees what's relevant to them
      </motion.div>
    </div>
  )
}
