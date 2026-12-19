import { motion } from 'motion/react'
import logoSrc from '../assets/logo.png'
import { slide09, brand } from '../content/slides'
import type { SlideProps } from './types'

const ease = [0.22, 1, 0.36, 1] as const

// ── Split headline at highlight ───────────────────────────────────────────────
const hl = slide09.headlineHighlight
const hlIdx = slide09.headline.toLowerCase().indexOf(hl.toLowerCase())
const BEFORE = slide09.headline.slice(0, hlIdx)
const HIGHLIGHT = slide09.headline.slice(hlIdx, hlIdx + hl.length)

// ── Navigate to a slide via hash (triggers useDeck's hashchange listener) ─────
function goToSlide(index: number) {
  window.location.hash = `#/${index + 1}`
}

// ── Stadium SVG background ────────────────────────────────────────────────────
function StadiumBg({ active }: { active: boolean }) {
  return (
    <svg
      viewBox="0 0 1920 420"
      style={{ position: 'absolute', bottom: 0, left: 0, width: '100%', height: 'auto', pointerEvents: 'none' }}
      aria-hidden="true"
    >
      <defs>
        <radialGradient id="s09glow" cx="50%" cy="100%" r="60%">
          <stop offset="0%" stopColor="#36C659" stopOpacity="0.18" />
          <stop offset="100%" stopColor="#36C659" stopOpacity="0" />
        </radialGradient>
        <filter id="s09blur">
          <feGaussianBlur stdDeviation="4" />
        </filter>
        <filter id="s09softglow">
          <feGaussianBlur stdDeviation="8" result="b" />
          <feMerge><feMergeNode in="b" /><feMergeNode in="SourceGraphic" /></feMerge>
        </filter>
      </defs>

      {/* Ground glow */}
      <ellipse cx="960" cy="420" rx="900" ry="180" fill="url(#s09glow)" />

      {/* Bleacher tiers — left */}
      <path d="M 0 420 L 0 300 L 120 300 L 160 320 L 200 340 L 300 340 L 340 360 L 460 360 L 500 380 L 700 380 L 720 400 L 820 400 L 840 420 Z"
        fill="#0D1810" stroke="#1F2A24" strokeWidth="1" />
      {/* Bleacher tiers — right */}
      <path d="M 1920 420 L 1920 300 L 1800 300 L 1760 320 L 1720 340 L 1620 340 L 1580 360 L 1460 360 L 1420 380 L 1220 380 L 1200 400 L 1100 400 L 1080 420 Z"
        fill="#0D1810" stroke="#1F2A24" strokeWidth="1" />

      {/* Field surface */}
      <ellipse cx="960" cy="420" rx="600" ry="60" fill="#061008" />
      <ellipse cx="960" cy="420" rx="400" ry="40" fill="#0A1A0C" />

      {/* Left floodlight tower */}
      <rect x="90" y="100" width="12" height="200" fill="#1A221D" rx="2" />
      <rect x="82" y="288" width="28" height="6" fill="#1F2A24" rx="2" />
      {/* Left light housing */}
      <rect x="70" y="92" width="52" height="18" fill="#1A221D" rx="3" />
      {/* Left floodlights — flicker on */}
      {[0, 1, 2, 3].map(j => (
        <motion.circle
          key={`ll${j}`}
          cx={76 + j * 12} cy={100} r={5}
          fill="#fff" filter="url(#s09softglow)"
          initial={{ opacity: 0 }}
          animate={active ? { opacity: [0, 0.9, 0.5, 1, 0.7, 1] } : { opacity: 0 }}
          transition={{ duration: 0.4, delay: 0.6 + j * 0.07, times: [0, 0.2, 0.4, 0.6, 0.8, 1] }}
        />
      ))}
      {/* Left beam */}
      <motion.path
        d="M 96 100 L 500 420 L 400 420 Z"
        fill="url(#s09glow)" opacity="0.06"
        initial={{ opacity: 0 }}
        animate={active ? { opacity: 0.08 } : { opacity: 0 }}
        transition={{ duration: 0.5, delay: 0.9 }}
      />

      {/* Right floodlight tower */}
      <rect x="1818" y="100" width="12" height="200" fill="#1A221D" rx="2" />
      <rect x="1810" y="288" width="28" height="6" fill="#1F2A24" rx="2" />
      {/* Right light housing */}
      <rect x="1798" y="92" width="52" height="18" fill="#1A221D" rx="3" />
      {/* Right floodlights — flicker on */}
      {[0, 1, 2, 3].map(j => (
        <motion.circle
          key={`rl${j}`}
          cx={1804 + j * 12} cy={100} r={5}
          fill="#fff" filter="url(#s09softglow)"
          initial={{ opacity: 0 }}
          animate={active ? { opacity: [0, 0.9, 0.5, 1, 0.7, 1] } : { opacity: 0 }}
          transition={{ duration: 0.4, delay: 0.65 + j * 0.07, times: [0, 0.2, 0.4, 0.6, 0.8, 1] }}
        />
      ))}
      {/* Right beam */}
      <motion.path
        d="M 1824 100 L 1420 420 L 1520 420 Z"
        fill="url(#s09glow)" opacity="0.06"
        initial={{ opacity: 0 }}
        animate={active ? { opacity: 0.08 } : { opacity: 0 }}
        transition={{ duration: 0.5, delay: 0.95 }}
      />
    </svg>
  )
}

// ── Slide ─────────────────────────────────────────────────────────────────────
export default function Slide09Closing({ isActive }: SlideProps) {
  return (
    <div style={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
      <style>{`
        @keyframes s09shimmer {
          0%   { background-position: -800px 0 }
          100% { background-position:  800px 0 }
        }
        .s09shimmer {
          background: linear-gradient(90deg,
            #36C659 0%, #36C659 30%,
            #C9D944 45%, #fff 50%, #C9D944 55%,
            #36C659 70%, #36C659 100%);
          background-size: 800px 100%;
          -webkit-background-clip: text;
          background-clip: text;
          -webkit-text-fill-color: transparent;
          animation: s09shimmer 3.5s linear infinite;
          animation-delay: 1.2s;
        }
      `}</style>

      {/* Stadium background */}
      <StadiumBg active={isActive} />

      {/* Radial glow */}
      <div aria-hidden="true" style={{
        position: 'absolute', inset: 0,
        background: 'radial-gradient(ellipse 70% 55% at 50% 50%, rgba(54,198,89,0.14) 0%, transparent 70%)',
        pointerEvents: 'none',
      }} />

      {/* ── Main content ──────────────────────────────────────────────────── */}
      <div style={{ position: 'relative', zIndex: 2, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 0 }}>

        {/* Logo */}
        <motion.div
          style={{ marginBottom: 36 }}
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, ease, delay: 0.5 }}>
          <img src={logoSrc} alt="PSS" style={{ width: 68, height: 68, objectFit: 'contain' }} />
        </motion.div>

        {/* Headline: line 1 */}
        <motion.div
          style={{ overflow: 'hidden', marginBottom: 4 }}
          initial={{ opacity: 0 }} animate={{ opacity: 1 }}
          transition={{ duration: 0.1, delay: 0.65 }}>
          <motion.h2
            style={{
              fontFamily: '"inter",sans-serif', fontSize: 100,fontWeight: 800,
              textTransform: 'uppercase', letterSpacing: '0.02em',
              color: '#F8FAFC', margin: 0, lineHeight: 1.0,
              textAlign: 'center',
            }}
            initial={{ scale: 1.15, filter: 'blur(8px)', opacity: 0 }}
            animate={{ scale: 1, filter: 'blur(0px)', opacity: 1 }}
            transition={{ duration: 0.7, ease, delay: 0.7 }}>
            {BEFORE.trim()}
          </motion.h2>
        </motion.div>

        {/* Headline: highlighted word with shimmer */}
        <motion.div
          style={{ overflow: 'hidden', marginBottom: 48 }}
          initial={{ opacity: 0 }} animate={{ opacity: 1 }}
          transition={{ duration: 0.1, delay: 0.75 }}>
          <motion.h2
            className="s09shimmer"
            style={{
              fontFamily: '"inter",sans-serif', fontSize: 100, fontWeight: 800,
              textTransform: 'uppercase', letterSpacing: '0.00em',
              margin: 0, lineHeight: 1.0, textAlign: 'center',
            }}
            initial={{ scale: 1.15, filter: 'blur(8px)', opacity: 0 }}
            animate={{ scale: 1, filter: 'blur(0px)', opacity: 1 }}
            transition={{ duration: 0.7, ease, delay: 0.8 }}>
            {HIGHLIGHT}
          </motion.h2>
        </motion.div>

        {/* CTA Buttons */}
        <motion.div
          style={{ display: 'flex', gap: 20, marginBottom: 44 }}
          initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease, delay: 1.1 }}>

          

          {/* Outline button: Watch the demo */}
          
        </motion.div>

        {/* Contact */}
        <motion.p
          style={{
            fontFamily: '"DM Sans",sans-serif', fontSize: 15, color: '#7F90A3',
            margin: 0, letterSpacing: '0.04em', textAlign: 'center',
          }}
          initial={{ opacity: 0 }} animate={{ opacity: 1 }}
          transition={{ duration: 0.4, delay: 1.3 }}>
          {brand.name} · {slide09.contact}
        </motion.p>

        {/* Back to start */}
        <motion.button
          style={{
            marginTop: 20, background: 'none', border: 'none', cursor: 'pointer',
            fontFamily: '"DM Sans",sans-serif', fontSize: 12, fontWeight: 600,
            textTransform: 'uppercase', letterSpacing: '0.16em', color: '#1F2A24',
            transition: 'color 0.2s',
          }}
          initial={{ opacity: 0 }} animate={{ opacity: 1 }}
          transition={{ duration: 0.4, delay: 1.45 }}
          onClick={() => goToSlide(0)}
          onMouseEnter={e => { (e.currentTarget as HTMLButtonElement).style.color = '#7F90A3' }}
          onMouseLeave={e => { (e.currentTarget as HTMLButtonElement).style.color = '#1F2A24' }}
        >
          Back to start
        </motion.button>
      </div>
    </div>
  )
}
