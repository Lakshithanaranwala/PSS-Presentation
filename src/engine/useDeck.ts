import { useCallback, useEffect, useRef, useState } from 'react'
import { SLIDE_COUNT } from '../content/slides'

export type Direction = 1 | -1

export interface DeckState {
  current: number
  direction: Direction
  isTransitioning: boolean
  hasNavigated: boolean
  /** ±1 while a bump spring is active, 0 otherwise */
  bumpDir: 0 | 1 | -1
  goTo: (index: number) => void
  /** Call from AnimatePresence onExitComplete to unlock navigation */
  endTransition: () => void
}

function hashToIndex(hash: string): number {
  const m = hash.match(/#\/(\d+)/)
  if (!m) return 0
  return Math.min(Math.max(Number(m[1]) - 1, 0), SLIDE_COUNT - 1)
}

export function useDeck(): DeckState {
  const [current, setCurrent] = useState(() => hashToIndex(window.location.hash))
  const [direction, setDirection] = useState<Direction>(1)
  const [isTransitioning, setIsTransitioning] = useState(false)
  const [hasNavigated, setHasNavigated] = useState(false)
  const [bumpDir, setBumpDir] = useState<0 | 1 | -1>(0)

  // Refs so event-handler closures always see the latest values.
  const transRef = useRef(false)
  const currentRef = useRef(current)
  const bumpTimer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined)

  useEffect(() => { transRef.current = isTransitioning }, [isTransitioning])
  useEffect(() => { currentRef.current = current }, [current])

  const endTransition = useCallback(() => {
    setIsTransitioning(false)
    transRef.current = false
  }, [])

  const goTo = useCallback((newIndex: number) => {
    if (transRef.current) return
    const cur = currentRef.current

    // Edge: trigger a spring bump instead of navigating
    if (newIndex < 0) {
      setBumpDir(-1)
      clearTimeout(bumpTimer.current)
      bumpTimer.current = setTimeout(() => setBumpDir(0), 220)
      return
    }
    if (newIndex >= SLIDE_COUNT) {
      setBumpDir(1)
      clearTimeout(bumpTimer.current)
      bumpTimer.current = setTimeout(() => setBumpDir(0), 220)
      return
    }
    if (newIndex === cur) return

    setIsTransitioning(true)
    transRef.current = true
    setDirection(newIndex > cur ? 1 : -1)
    setCurrent(newIndex)
    setHasNavigated(true)
    window.history.pushState(null, '', `#/${newIndex + 1}`)
  }, [])

  const next = useCallback(() => goTo(currentRef.current + 1), [goTo])
  const prev = useCallback(() => goTo(currentRef.current - 1), [goTo])

  // ── Keyboard ──────────────────────────────────────────────────────────────
  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return
      switch (e.key) {
        case 'ArrowDown': case 'ArrowRight': case 'PageDown':
          e.preventDefault(); next(); break
        case ' ':
          e.preventDefault(); next(); break
        case 'ArrowUp': case 'ArrowLeft': case 'PageUp':
          e.preventDefault(); prev(); break
        case 'Home':
          e.preventDefault(); goTo(0); break
        case 'End':
          e.preventDefault(); goTo(SLIDE_COUNT - 1); break
        case 'f': case 'F':
          if (!document.fullscreenElement) void document.documentElement.requestFullscreen()
          else void document.exitFullscreen()
          break
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [next, prev, goTo])

  // ── Mouse wheel / trackpad ─────────────────────────────────────────────────
  // Accumulate deltaY; trigger at ±50; reset accumulator when transitioning
  // or after 200ms of inactivity (gesture end).
  useEffect(() => {
    let accum = 0
    let resetTimer: ReturnType<typeof setTimeout>

    function onWheel(e: WheelEvent) {
      e.preventDefault()
      if (transRef.current) {
        accum = 0
        return
      }
      accum += e.deltaY
      clearTimeout(resetTimer)
      resetTimer = setTimeout(() => { accum = 0 }, 200)

      if (accum > 50) {
        accum = 0
        next()
      } else if (accum < -50) {
        accum = 0
        prev()
      }
    }

    window.addEventListener('wheel', onWheel, { passive: false })
    return () => {
      window.removeEventListener('wheel', onWheel)
      clearTimeout(resetTimer)
    }
  }, [next, prev])

  // ── Touch swipe ───────────────────────────────────────────────────────────
  useEffect(() => {
    let startY = 0

    function onTouchStart(e: TouchEvent) {
      startY = e.touches[0].clientY
    }

    function onTouchEnd(e: TouchEvent) {
      if (transRef.current) return
      const delta = startY - e.changedTouches[0].clientY
      if (delta > 50) next()
      else if (delta < -50) prev()
    }

    window.addEventListener('touchstart', onTouchStart, { passive: true })
    window.addEventListener('touchend', onTouchEnd, { passive: true })
    return () => {
      window.removeEventListener('touchstart', onTouchStart)
      window.removeEventListener('touchend', onTouchEnd)
    }
  }, [next, prev])

  // ── URL hash → browser back / forward ────────────────────────────────────
  useEffect(() => {
    function onHashChange() {
      const idx = hashToIndex(window.location.hash)
      if (idx !== currentRef.current && !transRef.current) {
        setDirection(idx > currentRef.current ? 1 : -1)
        setCurrent(idx)
        setHasNavigated(true)
      }
    }
    window.addEventListener('hashchange', onHashChange)
    return () => window.removeEventListener('hashchange', onHashChange)
  }, [])

  return { current, direction, isTransitioning, hasNavigated, bumpDir, goTo, endTransition }
}
