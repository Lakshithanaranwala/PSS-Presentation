import { useState, useEffect } from 'react'
import { motion } from 'motion/react'
import { Eyebrow } from '../components/Eyebrow'
import { GlassCard } from '../components/GlassCard'
import { CountUp } from '../components/CountUp'
import { slide05 } from '../content/slides'
import type { SlideProps } from './types'

const ease = [0.22, 1, 0.36, 1] as const

// ── Area chart data ($11.3B → $19.2B, 2026-2031 at ~11%/yr) ─────────────
const CHART_W = 420, CHART_H = 140
const CHART_PTS: [number, number][] = [
  [11.3, 2026], [12.54, 2027], [13.92, 2028],
  [15.46, 2029], [17.16, 2030], [19.05, 2031],
]
const MIN_V = 11.3, MAX_V = 19.2
function toChartXY(v: number, i: number): [number, number] {
  const x = (i / (CHART_PTS.length - 1)) * CHART_W
  const y = CHART_H - ((v - MIN_V) / (MAX_V - MIN_V)) * (CHART_H - 20) - 10
  return [x, y]
}
// Smooth cubic bezier path
const chartPoints = CHART_PTS.map(([v], i) => toChartXY(v, i))
function buildPath(pts: [number, number][]): string {
  let d = `M ${pts[0][0]} ${pts[0][1]}`
  for (let i = 1; i < pts.length; i++) {
    const [px, py] = pts[i - 1]
    const [cx, cy] = pts[i]
    const cpx = px + (cx - px) / 3
    d += ` C ${cpx} ${py} ${cx - (cx - px) / 3} ${cy} ${cx} ${cy}`
  }
  return d
}
const LINE_D = buildPath(chartPoints)
const last = chartPoints[chartPoints.length - 1]
const AREA_D = `${LINE_D} L ${last[0]} ${CHART_H} L 0 ${CHART_H} Z`

// ── Donut ring ────────────────────────────────────────────────────────────
const DONUT_R = 68
const DONUT_C = 2 * Math.PI * DONUT_R   // ≈ 427
const DONUT_FILL_PCT = 0.09              // 9%
const DONUT_DASH = DONUT_C * DONUT_FILL_PCT  // filled arc length


// ── Slide ─────────────────────────────────────────────────────────────────
export default function Slide05Market(_: SlideProps) {
  // Trigger once after transition ends (~850ms after mount)
  const [active, setActive] = useState(false)
  useEffect(() => {
    const t = setTimeout(() => setActive(true), 850)
    return () => clearTimeout(t)
  }, [])

  const stats = slide05.stats

  return (
    <div style={{ position: 'absolute', inset: 0 }}>
      {/* Eyebrow + Headline */}
      <motion.div style={{ position: 'absolute', left: 0, right: 0, top: 72, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 10 }}
        initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, ease, delay: 0.75 }}>
        <Eyebrow className="text-center">{slide05.eyebrow}</Eyebrow>
        <h2 style={{
          fontFamily: '"Anton",sans-serif', fontSize: 56, textTransform: 'uppercase',
          letterSpacing: '0.02em', color: '#F8FAFC', margin: 0, lineHeight: 1.0,
        }}>
          {slide05.headline}
        </h2>
      </motion.div>

      {/* ── Three cards ────────────────────────────────────────────────── */}
      <div style={{
        position: 'absolute', left: 80, right: 80, top: 200,
        display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 24,
      }}>
        {/* ── Card 1: Market size + area chart ────────────────────────── */}
        <motion.div
          initial={{ opacity: 0, y: 32 }} animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease, delay: 0.88 }}>
          <GlassCard className="p-9" style={{ height: 640 } as React.CSSProperties}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10, height: '100%' }}>
              <CountUp
                target={stats[0].value} prefix={stats[0].prefix} suffix={stats[0].suffix}
                decimals={stats[0].decimals} active={active}
                className="text-gradient"
                style={{ fontFamily: '"Anton",sans-serif', fontSize: 100, lineHeight: 1, letterSpacing: '-0.01em' } as React.CSSProperties}
              />
              <p style={{ fontFamily: '"DM Sans",sans-serif', fontSize: 17, color: '#AAB8C8', margin: 0, lineHeight: 1.5 }}>
                {stats[0].text}
              </p>

              {/* Area chart */}
              <div style={{ marginTop: 'auto', paddingTop: 16 }}>
                <svg viewBox={`0 0 ${CHART_W} ${CHART_H}`} style={{ width: '100%', height: 'auto', overflow: 'visible' }}>
                  <defs>
                    <linearGradient id="areaGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#36C659" stopOpacity="0.35" />
                      <stop offset="100%" stopColor="#36C659" stopOpacity="0" />
                    </linearGradient>
                  </defs>
                  {/* Area fill — appears after line */}
                  <motion.path
                    d={AREA_D} fill="url(#areaGrad)"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: active ? 1 : 0 }}
                    transition={{ duration: 0.7, delay: active ? 0.9 : 0 }}
                  />
                  {/* Line */}
                  <motion.path
                    d={LINE_D} fill="none" stroke="#36C659" strokeWidth={2.5} strokeLinecap="round"
                    initial={{ pathLength: 0, opacity: 0 }}
                    animate={{ pathLength: active ? 1 : 0, opacity: active ? 1 : 0 }}
                    transition={{ duration: 0.85, ease, delay: active ? 0 : 0 }}
                  />
                  {/* Year labels */}
                  <text x={0} y={CHART_H + 18} fontSize={11} fill="#7F90A3" fontFamily='"DM Sans",sans-serif'>2026</text>
                  <text x={CHART_W} y={CHART_H + 18} fontSize={11} fill="#7F90A3" fontFamily='"DM Sans",sans-serif' textAnchor="end">2031</text>
                  {/* Value labels at endpoints */}
                  <text x={0} y={chartPoints[0][1] - 6} fontSize={11} fill="#36C659" fontFamily='"DM Sans",sans-serif'>$11.3B</text>
                  <text x={CHART_W} y={chartPoints[chartPoints.length - 1][1] - 6} fontSize={11} fill="#C9D944" fontFamily='"DM Sans",sans-serif' textAnchor="end">$19.2B</text>
                </svg>
              </div>
            </div>
          </GlassCard>
        </motion.div>

        {/* ── Card 2: Growth % + donut ─────────────────────────────────── */}
        <motion.div
          initial={{ opacity: 0, y: 32 }} animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease, delay: 1.0 }}>
          <GlassCard className="p-9" style={{ height: 640 } as React.CSSProperties}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10, height: '100%' }}>
              <CountUp
                target={stats[1].value} suffix={stats[1].suffix}
                decimals={stats[1].decimals} active={active}
                className="text-gradient"
                style={{ fontFamily: '"Anton",sans-serif', fontSize: 100, lineHeight: 1 } as React.CSSProperties}
              />
              <p style={{ fontFamily: '"DM Sans",sans-serif', fontSize: 17, color: '#AAB8C8', margin: 0, lineHeight: 1.5 }}>
                {stats[1].text}
              </p>

              {/* Donut ring */}
              <div style={{ marginTop: 'auto', display: 'flex', alignItems: 'center', justifyContent: 'center', paddingTop: 16 }}>
                <svg width={280} height={280} viewBox="0 0 180 180">
                  <defs>
                    <linearGradient id="donutGrad" x1="0" y1="0" x2="1" y2="1">
                      <stop offset="0%" stopColor="#36C659" />
                      <stop offset="100%" stopColor="#C9D944" />
                    </linearGradient>
                  </defs>
                  {/* Track */}
                  <circle cx={90} cy={90} r={DONUT_R} fill="none" stroke="#1F2A24" strokeWidth={14} />
                  {/* Arc fill */}
                  <motion.circle
                    cx={90} cy={90} r={DONUT_R} fill="none"
                    stroke="url(#donutGrad)" strokeWidth={14}
                    strokeLinecap="round"
                    strokeDasharray={DONUT_C}
                    transform="rotate(-90 90 90)"
                    initial={{ strokeDashoffset: DONUT_C }}
                    animate={{ strokeDashoffset: active ? DONUT_C - DONUT_DASH : DONUT_C }}
                    transition={{ duration: 1.0, ease, delay: active ? 0.1 : 0 }}
                  />
                  {/* Center label */}
                  <text x={90} y={94} textAnchor="middle" dominantBaseline="middle"
                    fontFamily='"Anton",sans-serif' fontSize={28} fill="#F8FAFC">
                    9%
                  </text>
                  <text x={90} y={116} textAnchor="middle"
                    fontFamily='"DM Sans",sans-serif' fontSize={11} fill="#7F90A3">
                    annual growth
                  </text>
                </svg>
              </div>
            </div>
          </GlassCard>
        </motion.div>

        {/* ── Card 3: Schools + US map ─────────────────────────────────── */}
        <motion.div
          initial={{ opacity: 0, y: 32 }} animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease, delay: 1.12 }}>
          <GlassCard className="p-9" style={{ height: 640 } as React.CSSProperties}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10, height: '100%' }}>
              <CountUp
                target={stats[2].value} separator={stats[2].separator}
                decimals={stats[2].decimals} active={active}
                className="text-gradient"
                style={{ fontFamily: '"Anton",sans-serif', fontSize: 100, lineHeight: 1 } as React.CSSProperties}
              />
              <p style={{ fontFamily: '"DM Sans",sans-serif', fontSize: 17, color: '#AAB8C8', margin: 0, lineHeight: 1.5 }}>
                {stats[2].text}
              </p>

              {/* US map */}
              <div style={{ marginTop: 'auto', paddingTop: 16 }}>
                <svg viewBox="0 0 312 168" style={{ width: '100%', height: 'auto' }}>
                  {/* Real USA SVG — inverted to white at low opacity on dark bg */}
                  <image
                    href="/usa-map.svg"
                    width="312" height="168"
                    style={{  opacity: 0.5 }}
                  />
                  {/* USA label */}
                  <text x={135} y={96} fontSize={11} fill="#7F90A3" fontFamily='"DM Sans",sans-serif' textAnchor="middle">United States</text>
                </svg>
              </div>
            </div>
          </GlassCard>
        </motion.div>
      </div>

      {/* ── Sources ──────────────────────────────────────────────────────── */}
      <motion.p
        style={{
          position: 'absolute', left: 0, right: 0, bottom: 48,
          textAlign: 'center',
          fontFamily: '"DM Sans",sans-serif', fontSize: 14, color: '#7F90A3', margin: 0,
        }}
        initial={{ opacity: 0 }} animate={{ opacity: 1 }}
        transition={{ duration: 0.4, delay: 1.4 }}
      >
        Sources: {slide05.sources}
      </motion.p>
    </div>
  )
}
