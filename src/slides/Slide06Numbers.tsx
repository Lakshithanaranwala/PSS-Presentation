import { useState, useEffect } from 'react'
import { motion } from 'motion/react'
import { Eyebrow } from '../components/Eyebrow'
import { Chip } from '../components/Chip'
import { CountUp } from '../components/CountUp'
import { slide06 } from '../content/slides'
import type { SlideProps } from './types'

const ease = [0.22, 1, 0.36, 1] as const

// ── Numeric targets matching slides.ts string values ─────────────────────
const ROW_VALUES = [
  // Minimum
  [
    { target: 817431, prefix: '$', suffix: '', decimals: 0, separator: true },
    { target: 4.5,    prefix: '$', suffix: 'M', decimals: 1, separator: false },
    { target: 10.3,   prefix: '$', suffix: 'M', decimals: 1, separator: false },
  ],
  // Average
  [
    { target: 2.0,  prefix: '$', suffix: 'M', decimals: 1, separator: false },
    { target: 10.2, prefix: '$', suffix: 'M', decimals: 1, separator: false },
    { target: 21.0, prefix: '$', suffix: 'M', decimals: 1, separator: false },
  ],
  // Target 20%
  [
    { target: 17.7,  prefix: '$', suffix: 'M', decimals: 1, separator: false },
    { target: 81.4,  prefix: '$', suffix: 'M', decimals: 1, separator: false },
    { target: 164.8, prefix: '$', suffix: 'M', decimals: 1, separator: false },
  ],
]

// ── Grid layout ───────────────────────────────────────────────────────────
const COLS = '290px repeat(3, 1fr)'
const ROW_H = 148

// ── Rotating gradient border for Target row ───────────────────────────────
// Delay: last row activates at 850+360ms, count-up lasts 1200ms → ~2410ms total
const SPIN_DELAY = 2410

function SpinBorder({ children }: { children: React.ReactNode }) {
  return (
    <div style={{ position: 'relative', borderRadius: 20, padding: 1.5, overflow: 'hidden' }}>
      <style>{`
        @keyframes s06rotate { from { transform: rotate(315deg); } to { transform: rotate(675deg); } }
        @keyframes s06appear { from { opacity: 0; } to { opacity: 1; } }
        .s06border {
          opacity: 0;
          animation:
            s06rotate 6s linear ${SPIN_DELAY}ms infinite,
            s06appear 0.6s ease-out ${SPIN_DELAY}ms forwards;
        }
      `}</style>
      {/* Spinning conic gradient — hidden until count-up finishes */}
      <div className="s06border" style={{
        position: 'absolute', inset: -100,
        background: 'conic-gradient(from 0deg,#36C659 0%,#C9D944 25%,#36C659 50%,#C9D944 75%,#36C659 100%)',
      }} />
      {/* Inner content on top */}
      <div style={{ position: 'relative', borderRadius: 19, background: '#111614' }}>
        {children}
      </div>
    </div>
  )
}

// ── Slide ─────────────────────────────────────────────────────────────────
export default function Slide06Numbers({ isActive }: SlideProps) {
  // Per-row count-up activation (staggered)
  const [rowActive, setRowActive] = useState([false, false, false])

  useEffect(() => {
    setRowActive([false, false, false])
    const BASE = 850
    const timers = ([0, 180, 360] as const).map((delay, i) =>
      setTimeout(() => setRowActive(r => { const n = [...r]; n[i] = true; return n }), BASE + delay),
    )
    return () => timers.forEach(clearTimeout)
  }, [isActive])  // re-trigger each time slide becomes active

  // Column highlight: hover OR press 1/2/3
  const [activeCol, setActiveCol] = useState<number | null>(null)

  useEffect(() => {
    if (!isActive) return
    const handler = (e: KeyboardEvent) => {
      const idx = ['1', '2', '3'].indexOf(e.key)
      if (idx !== -1) setActiveCol(c => (c === idx ? null : idx))
    }
    window.addEventListener('keydown', handler)
    return () => window.removeEventListener('keydown', handler)
  }, [isActive])

  // Reset highlight when leaving slide
  useEffect(() => { if (!isActive) setActiveCol(null) }, [isActive])

  return (
    <div style={{ position: 'absolute', inset: 0 }}>
      {/* Eyebrow + Headline */}
      <motion.div
        style={{ position: 'absolute', left: 160, top: 72 }}
        initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, ease, delay: 0.75 }}>
        <Eyebrow>{slide06.eyebrow}</Eyebrow>
      </motion.div>
      <motion.h2
        style={{
          position: 'absolute', left: 160, top: 114,
          fontFamily: '"inter",sans-serif', fontSize: 54, fontWeight: 600, lineHeight: 1.15,
          textTransform: 'uppercase', letterSpacing: '0.00em', color: '#F8FAFC', margin: 0,
        }}
        initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease, delay: 0.82 }}>
        {slide06.headline}
      </motion.h2>

      {/* ── Table ──────────────────────────────────────────────────────── */}
      <div style={{ position: 'absolute', left: 160, right: 160, top: 196 }}>

        {/* Column header */}
        <motion.div
          style={{ display: 'grid', gridTemplateColumns: COLS, paddingBottom: 10, marginBottom: 4 }}
          initial={{ opacity: 0 }} animate={{ opacity: 1 }}
          transition={{ duration: 0.4, delay: 0.88 }}>
          {/* Scenario label */}
          <div style={{
            fontFamily: '"DM Sans",sans-serif', fontSize: 16, fontWeight: 600,
            textTransform: 'uppercase', letterSpacing: '0.16em', color: '#7F90A3',
            display: 'flex', alignItems: 'flex-end',
          }}>
            Scenario
          </div>
          {/* Column headers */}
          {slide06.columns.map((col, ci) => {
            const isHl = activeCol === ci
            return (
              <div
                key={col}
                onMouseEnter={() => setActiveCol(ci)}
                onMouseLeave={() => setActiveCol(null)}
                style={{
                  textAlign: 'right', cursor: 'pointer', userSelect: 'none',
                  padding: '6px 12px 6px 0',
                  borderRadius: 10,
                  background: isHl ? 'rgba(54,198,89,0.08)' : 'transparent',
                  transition: 'background 0.2s',
                }}>
                <div style={{
                  fontFamily: '"Anton",sans-serif', fontSize: 20, textTransform: 'uppercase',
                  letterSpacing: '0.03em', color: isHl ? '#36C659' : '#AAB8C8',
                  transition: 'color 0.2s',
                }}>
                  {col}
                </div>
                <div style={{
                  fontFamily: '"DM Sans",sans-serif', fontSize: 10, fontWeight: 600,
                  textTransform: 'uppercase', letterSpacing: '0.12em',
                  color: isHl ? 'rgba(54,198,89,0.7)' : '#1F2A24',
                  marginTop: 2,
                  transition: 'color 0.2s',
                }}>
                  Press {ci + 1}
                </div>
              </div>
            )
          })}
        </motion.div>

        {/* Rows */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          {slide06.rows.map((row, ri) => {
            const isTarget = row.highlighted
            const vals = ROW_VALUES[ri]

            const rowContent = (
              <motion.div
                style={{
                  display: 'grid', gridTemplateColumns: COLS,
                  alignItems: 'center',
                  padding: '0 24px 0 28px',
                  height: ROW_H,
                  ...(!isTarget && {
                    background: '#111614',
                    border: '1px solid #1F2A24',
                    borderRadius: 20,
                    boxShadow: isTarget ? '0 0 40px rgba(54,198,89,0.15)' : 'none',
                  }),
                }}
                initial={{ opacity: 0, x: -40 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, ease, delay: 0.92 + ri * 0.14 }}
              >
                {/* Label + share chip */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                  <span style={{
                    fontFamily: '"Anton",sans-serif', fontSize: 24,
                    textTransform: 'uppercase', letterSpacing: '0.03em',
                    color: isTarget ? '#F8FAFC' : '#AAB8C8',
                  }}>
                    {row.label}
                  </span>
                  {row.share && (
                    <Chip className={isTarget ? undefined : 'bg-card'}>
                      {row.share} of orgs
                    </Chip>
                  )}
                  {isTarget && (
                    <span style={{ fontFamily: '"DM Sans",sans-serif', fontSize: 13, fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.12em', color: '#36C659' }}>
                      ★ 5-year target
                    </span>
                  )}
                </div>

                {/* Values */}
                {vals.map((v, ci) => {
                  const isColHl = activeCol === ci
                  return (
                    <div key={ci} style={{
                      textAlign: 'right',
                      transition: 'opacity 0.2s',
                      opacity: activeCol !== null && !isColHl ? 0.4 : 1,
                    }}>
                      <CountUp
                        target={v.target} prefix={v.prefix} suffix={v.suffix}
                        decimals={v.decimals} separator={v.separator}
                        active={rowActive[ri]} duration={1200}
                        className={isTarget ? 'text-gradient' : undefined}
                        style={{
                          fontFamily: '"Anton",sans-serif',
                          fontSize: isTarget ? 42 : 34,
                          letterSpacing: '-0.01em',
                          color: isTarget ? undefined : (isColHl ? '#F8FAFC' : '#AAB8C8'),
                        } as React.CSSProperties}
                      />
                    </div>
                  )
                })}
              </motion.div>
            )

            return isTarget ? (
              <SpinBorder key={row.label}>{rowContent}</SpinBorder>
            ) : (
              <div key={row.label}>{rowContent}</div>
            )
          })}
        </div>

        {/* Notes chips */}
        <motion.div
          style={{ display: 'flex', gap: 10, flexWrap: 'wrap', marginTop: 24 }}
          initial={{ opacity: 0 }} animate={{ opacity: 1 }}
          transition={{ duration: 0.4, delay: 1.5 }}>
          {slide06.notes.map(note => (
            <Chip key={note} className="bg-card text-[12px]">
              {note}
            </Chip>
          ))}
        </motion.div>

        {/* Footnote */}
        <motion.p
          style={{
            fontFamily: '"DM Sans",sans-serif', fontSize: 13, color: '#7F90A3',
            margin: '14px 0 0', lineHeight: 1.5,
          }}
          initial={{ opacity: 0 }} animate={{ opacity: 1 }}
          transition={{ duration: 0.4, delay: 1.65 }}>
          {slide06.footnote}
        </motion.p>
      </div>
    </div>
  )
}
