import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { SLIDE_COUNT } from '../content/slides'
import { Background } from '../components/Background'
import Slide01Title from '../slides/Slide01Title'
import Slide02Problem from '../slides/Slide02Problem'
import Slide03WhatWeDo from '../slides/Slide03WhatWeDo'
import Slide04WhereWeAre from '../slides/Slide04WhereWeAre'
import Slide05Market from '../slides/Slide05Market'
import Slide06Numbers from '../slides/Slide06Numbers'
import Slide07Team from '../slides/Slide07Team'
import Slide08Ask from '../slides/Slide08Ask'
import Slide09Closing from '../slides/Slide09Closing'
import type { SlideProps } from '../slides/types'
import { DeckContext } from './DeckContext'
import { NavDots } from './NavDots'
import { NavHint } from './NavHint'
import { ProgressBar } from './ProgressBar'
import { TopBar } from './TopBar'
import { useDeck } from './useDeck'
import { useStageScale } from './useStageScale'
import { reducedVariants, slideVariants } from './slideVariants'

type SlideComponent = React.ComponentType<SlideProps>

const SLIDES: SlideComponent[] = [
  Slide01Title,
  Slide02Problem,
  Slide03WhatWeDo,
  Slide04WhereWeAre,
  Slide05Market,
  Slide06Numbers,
  Slide07Team,
  Slide08Ask,
  Slide09Closing,
]

// ── Light sweep ───────────────────────────────────────────────────────────────
// A vertical gradient band that sweeps left-to-right across the stage.
// Re-mounted on each navigation via `key` to replay the animation.
function LightSweep({ sweepKey }: { sweepKey: number }) {
  return (
    <motion.div
      key={sweepKey}
      aria-hidden="true"
      style={{
        position: 'absolute',
        top: 0,
        bottom: 0,
        // Start 100px off the left edge
        left: -100,
        width: 100,
        background:
          'linear-gradient(to right, transparent 0%, rgba(54,198,89,0.4) 40%, rgba(201,217,68,0.35) 60%, transparent 100%)',
        pointerEvents: 'none',
        zIndex: 55,
      }}
      initial={{ x: 0 }}
      animate={{ x: 2120 }} // 1920 + 100 (exit past right edge)
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
    />
  )
}

// ── Deck ─────────────────────────────────────────────────────────────────────
export function Deck() {
  const deck = useDeck()
  const scale = useStageScale()
  const reduced = useReducedMotion()

  const { current, direction, isTransitioning, hasNavigated, bumpDir, goTo, endTransition } = deck
  const variants = reduced ? reducedVariants : slideVariants
  const CurrentSlide = SLIDES[current]

  return (
    <DeckContext.Provider value={{ current, direction, total: SLIDE_COUNT, isTransitioning }}>
      {/*
       * Full-viewport frame — the letterbox background lives here so it fills
       * the entire screen even when the stage is narrower than the viewport.
       */}
      <div
        style={{
          position: 'fixed',
          inset: 0,
          overflow: 'hidden',
          background: '#0A0D0B',
        }}
      >
        <Background />

        {/*
         * Centering anchor: left/top 50% places us at the viewport center.
         * We then use negative margins on the child to offset by half the
         * stage size, centering the 1920×1080 canvas without using transform
         * on this element (which would conflict with motion's bump animation).
         */}
        <div style={{ position: 'absolute', left: '50%', top: '50%', zIndex: 1 }}>
          {/* Bump spring wrapper — nudges stage ±14px on edge attempts */}
          <motion.div
            animate={{ y: bumpDir !== 0 ? bumpDir * 14 : 0 }}
            transition={{ type: 'spring', stiffness: 480, damping: 22 }}
            style={{ marginLeft: -960, marginTop: -540 }}
          >
            {/* 1920×1080 stage — scaled to fit viewport */}
            <div
              style={{
                width: 1920,
                height: 1080,
                transform: `scale(${scale})`,
                transformOrigin: 'center center',
                position: 'relative',
                overflow: 'hidden',
              }}
            >
              {/* ── Animated slides ─────────────────────────────────────── */}
              <AnimatePresence
                custom={direction}
                mode="popLayout"
                onExitComplete={endTransition}
              >
                <motion.div
                  key={current}
                  custom={direction}
                  variants={variants}
                  initial="initial"
                  animate="animate"
                  exit="exit"
                  style={{ position: 'absolute', inset: 0 }}
                >
                  <CurrentSlide isActive={true} />
                </motion.div>
              </AnimatePresence>

              {/* ── Light sweep (skipped for reduced-motion) ─────────── */}
              {!reduced && <LightSweep sweepKey={current} />}

              {/* ── Persistent chrome ───────────────────────────────────
               *  These elements sit outside AnimatePresence so they never
               *  participate in slide transitions — they stay put.
               */}
              <TopBar current={current} total={SLIDE_COUNT} direction={direction} />
              <NavDots current={current} total={SLIDE_COUNT} goTo={goTo} />
              <NavHint hasNavigated={hasNavigated} />
              <ProgressBar current={current} total={SLIDE_COUNT} />
            </div>
          </motion.div>
        </div>
      </div>
    </DeckContext.Provider>
  )
}
