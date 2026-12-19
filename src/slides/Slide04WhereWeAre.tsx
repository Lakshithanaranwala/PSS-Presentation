import { useState, useEffect } from 'react'
import { createPortal } from 'react-dom'
import { motion, AnimatePresence, useReducedMotion } from 'motion/react'
import { Eyebrow } from '../components/Eyebrow'
import { Chip } from '../components/Chip'
import { GlassCard } from '../components/GlassCard'
import { slide04 } from '../content/slides'
import type { SlideProps } from './types'

const ease = [0.22, 1, 0.36, 1] as const

const PLACEHOLDER_BG = 'linear-gradient(145deg,#061008 0%,#0D2210 50%,#061008 100%)'

// ── Play button ───────────────────────────────────────────────────────────
function PlayBtn({ size, onClick }: { size: number; onClick: () => void }) {
  return (
    <motion.button
      onClick={onClick}
      animate={{ scale: [1, 1.07, 1] }}
      transition={{ duration: 2.6, repeat: Infinity, ease: 'easeInOut', delay: 0.6 }}
      whileHover={{ scale: 1.14 }}
      whileTap={{ scale: 0.94 }}
      style={{
        position: 'absolute', inset: 0, margin: 'auto',
        width: size, height: size, borderRadius: '50%',
        background: 'rgba(10,13,11,0.82)',
        border: '2px solid rgba(54,198,89,0.55)',
        backdropFilter: 'blur(8px)',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        cursor: 'pointer', color: '#36C659', zIndex: 2,
      }}
    >
      <svg viewBox="0 0 24 24" width={size * 0.38} height={size * 0.38} fill="currentColor">
        <path d="M8 5v14l11-7z" />
      </svg>
    </motion.button>
  )
}

// ── Video modal (portal, outside scaled stage) ────────────────────────────
function VideoModal({ src, label, onClose }: { src: string; label: string; onClose: () => void }) {
  const [err, setErr] = useState(false)
  const noFile = !src || err

  return createPortal(
    <motion.div
      key="s04-modal"
      style={{
        position: 'fixed', inset: 0, zIndex: 9999,
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        flexDirection: 'column', gap: 20,
        background: 'rgba(6,10,8,0.95)',
      }}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.22 }}
      onClick={onClose}
    >
      <motion.div
        initial={{ scale: 0.92, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.28, ease }}
        onClick={e => e.stopPropagation()}
        style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 14 }}
      >
        <span style={{
          fontFamily: '"DM Sans",sans-serif', fontSize: 13, fontWeight: 600,
          textTransform: 'uppercase', letterSpacing: '0.14em', color: '#7F90A3',
        }}>
          {label}
        </span>

        {noFile ? (
          <div style={{
            width: 800, height: 450, borderRadius: 20,
            background: '#111614', border: '1px solid #1F2A24',
            display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 14,
          }}>
            <span style={{ fontFamily: '"Anton",sans-serif', fontSize: 36, color: '#36C659', textTransform: 'uppercase', letterSpacing: '0.04em' }}>
              Demo coming soon
            </span>
            <span style={{ fontFamily: '"DM Sans",sans-serif', fontSize: 16, color: '#7F90A3' }}>
              Video file not yet available
            </span>
          </div>
        ) : (
          <video
            src={src} autoPlay controls
            style={{ width: 800, height: 450, borderRadius: 20, background: '#000' }}
            onError={() => setErr(true)}
          />
        )}

        <span style={{ fontFamily: '"DM Sans",sans-serif', fontSize: 12, color: '#7F90A3' }}>
          Click outside or press Esc to close
        </span>
      </motion.div>
    </motion.div>,
    document.body,
  )
}

// ── Slide ─────────────────────────────────────────────────────────────────
export default function Slide04WhereWeAre({ isActive }: SlideProps) {
  const shouldReduce = useReducedMotion()
  const [modal, setModal] = useState<{ src: string; label: string } | null>(null)

  // Close modal when navigating away
  useEffect(() => { if (!isActive) setModal(null) }, [isActive])

  // Pause deck keyboard + wheel while modal is open
  useEffect(() => {
    if (!modal) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setModal(null)
      else e.stopImmediatePropagation()
    }
    const onWheel = (e: WheelEvent) => { e.preventDefault(); e.stopImmediatePropagation() }
    window.addEventListener('keydown', onKey, { capture: true })
    window.addEventListener('wheel', onWheel, { capture: true, passive: false } as AddEventListenerOptions)
    return () => {
      window.removeEventListener('keydown', onKey, true)
      window.removeEventListener('wheel', onWheel, true)
    }
  }, [modal])

  return (
    <div style={{ position: 'absolute', inset: 0 }}>
      <style>{`
        @keyframes s04dot{0%,100%{opacity:1}50%{opacity:.3}}
        .s04dot{animation:s04dot 1.6s ease-in-out infinite}
      `}</style>

      {/* Modal */}
      <AnimatePresence>
        {modal && <VideoModal src={modal.src} label={modal.label} onClose={() => setModal(null)} />}
      </AnimatePresence>

      {/* ── Eyebrow + Headline ──────────────────────────────────────────── */}
      <motion.div style={{ position: 'absolute', left: 100, top: 82 }}
        initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, ease, delay: 0.75 }}>
        <Eyebrow>{slide04.eyebrow}</Eyebrow>
      </motion.div>

      <motion.h2
        style={{
          position: 'absolute', left: 100, top: 126,
          fontFamily: '"inter",sans-serif', fontSize: 64, fontWeight: 600,
          lineHeight: 1.15,
          textTransform: 'uppercase', letterSpacing: '0.01em',
          color: '#F8FAFC', margin: 0,
        }}
        initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease, delay: 0.82 }}
      >
        {slide04.headline}
      </motion.h2>

      {/* ── Laptop frame ───────────────────────────────────────────────── */}
      <motion.div
        style={{
          position: 'absolute', left: 80, top: 235, width: 820,
          transformPerspective: 1400, transformOrigin: 'bottom center',
        }}
        initial={shouldReduce ? { opacity: 0 } : { rotateX: 12, y: 60, opacity: 0 }}
        animate={{ rotateX: 0, y: 0, opacity: 1 }}
        transition={{ type: 'spring', stiffness: 110, damping: 20, delay: 0.80 }}
      >
        {/* Outer bezel */}
        <div style={{
          background: '#0E1612', border: '1.5px solid #1F2A24',
          borderRadius: 20, padding: '10px 10px 38px',
          boxShadow: '0 24px 70px rgba(0,0,0,0.65)',
        }}>
          {/* 16:9 screen */}
          <div style={{
            background: '#000', borderRadius: 10, overflow: 'hidden',
            aspectRatio: '16/9', position: 'relative',
          }}>
            {/* Placeholder */}
            <div style={{ position: 'absolute', inset: 0, background: PLACEHOLDER_BG }}>
              <svg style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', opacity: 0.05 }}>
                <defs>
                  <pattern id="s04g" width="60" height="60" patternUnits="userSpaceOnUse">
                    <path d="M60 0L0 0 0 60" fill="none" stroke="#36C659" strokeWidth="0.5" />
                  </pattern>
                </defs>
                <rect width="100%" height="100%" fill="url(#s04g)" />
                <ellipse cx="50%" cy="50%" rx="38%" ry="40%" fill="none" stroke="#36C659" strokeWidth="0.5" />
              </svg>
            </div>
            {/* Demo label */}
            <span style={{
              position: 'absolute', top: 14, left: 14,
              fontFamily: '"DM Sans",sans-serif', fontSize: 11, fontWeight: 600,
              textTransform: 'uppercase', letterSpacing: '0.12em', color: 'rgba(54,198,89,0.65)',
            }}>
              {slide04.webDemo.label}
            </span>
            <PlayBtn size={80} onClick={() => setModal({ src: slide04.webDemo.src, label: slide04.webDemo.label })} />
          </div>
        </div>
        {/* Keyboard base strip */}
        <div style={{ width: '55%', margin: '0 auto', height: 5, background: '#1A221D', borderRadius: '0 0 8px 8px' }} />
      </motion.div>

      {/* ── Phone frame ────────────────────────────────────────────────── */}
      <motion.div
        style={{ position: 'absolute', left: 862, top: 328, width: 190, zIndex: 2 }}
        initial={shouldReduce ? { opacity: 0 } : { x: 110, rotate: 6, opacity: 0 }}
        animate={{ x: 0, rotate: 0, opacity: 1 }}
        transition={{ type: 'spring', stiffness: 130, damping: 22, delay: 1.0 }}
      >
        <div style={{
          background: '#0E1612', border: '1.5px solid #1F2A24',
          borderRadius: 36, padding: '14px 10px',
          boxShadow: '0 24px 70px rgba(0,0,0,0.75), inset 0 1px 0 rgba(54,198,89,0.08)',
        }}>
          {/* Top notch */}
          <div style={{ width: 55, height: 7, background: '#1A221D', borderRadius: 4, margin: '0 auto 10px' }} />
          {/* Screen */}
          <div style={{
            background: '#000', borderRadius: 20, overflow: 'hidden',
            aspectRatio: '9/19.5', position: 'relative',
          }}>
            <div style={{ position: 'absolute', inset: 0, background: PLACEHOLDER_BG }} />
            <span style={{
              position: 'absolute', top: 10, left: 10,
              fontFamily: '"DM Sans",sans-serif', fontSize: 8, fontWeight: 600,
              textTransform: 'uppercase', letterSpacing: '0.1em', color: 'rgba(54,198,89,0.65)',
            }}>
              {slide04.mobileDemo.label}
            </span>
            <PlayBtn size={48} onClick={() => setModal({ src: slide04.mobileDemo.src, label: slide04.mobileDemo.label })} />
          </div>
          {/* Home indicator */}
          <div style={{ width: 48, height: 4, background: '#1A221D', borderRadius: 2, margin: '10px auto 0' }} />
        </div>
      </motion.div>

      {/* ── Right: Date card ────────────────────────────────────────────── */}
      <motion.div
        style={{
          position: 'absolute', left: 1100, right: 80,
          top: 215, bottom: 90,
          display: 'flex', alignItems: 'center',
        }}
        initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.5, ease, delay: 1.05 }}
      >
        <GlassCard className="w-full p-14">
          <div style={{ display: 'flex', flexDirection: 'column', gap: 22 }}>
            {/* Pulsing indicator */}
            <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
              <span className="s04dot" style={{ width: 12, height: 12, borderRadius: '50%', background: '#36C659', display: 'inline-block', flexShrink: 0 }} />
              <span style={{ fontFamily: '"DM Sans",sans-serif', fontSize: 13, fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.16em', color: '#36C659' }}>
                Launch Date
              </span>
            </div>

            {/* Date */}
            <div style={{ fontFamily: '"Anton",sans-serif', fontSize: 68, textTransform: 'uppercase', color: '#F8FAFC', lineHeight: 1.0, letterSpacing: '0.01em' }}>
              {slide04.launchDate.toUpperCase()}
            </div>

            {/* Description */}
            <p style={{ fontFamily: '"DM Sans",sans-serif', fontSize: 20, color: '#AAB8C8', margin: 0, lineHeight: 1.5 }}>
              {slide04.launchText}
            </p>

            {/* Platform chips */}
            <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
              {(['Web', 'iOS', 'Android'] as const).map(p => (
                <Chip key={p} dot className="bg-card">{p}</Chip>
              ))}
            </div>
          </div>
        </GlassCard>
      </motion.div>
    </div>
  )
}
