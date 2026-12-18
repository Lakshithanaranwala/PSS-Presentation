import { useEffect, useRef, useState } from 'react'
import { useReducedMotion } from 'motion/react'

interface CountUpProps {
  /** Final value to count to. */
  target: number
  /** e.g. "$" */
  prefix?: string
  /** e.g. "B", "M", "%" */
  suffix?: string
  decimals?: number
  /** Add thousands separators (commas). */
  separator?: boolean
  /** Start the animation when true. Lets parent control timing per slide. */
  active?: boolean
  className?: string
  style?: React.CSSProperties
  /** Animation duration in ms. */
  duration?: number
}

function formatNumber(n: number, decimals: number, separator: boolean): string {
  const fixed = n.toFixed(decimals)
  if (!separator) return fixed
  const [int, dec] = fixed.split('.')
  const withCommas = int.replace(/\B(?=(\d{3})+(?!\d))/g, ',')
  return dec !== undefined ? `${withCommas}.${dec}` : withCommas
}

/** Counts from 0 to `target` using a cubic ease-out when `active` becomes true. */
export function CountUp({
  target,
  prefix = '',
  suffix = '',
  decimals = 0,
  separator = false,
  active = true,
  className,
  style,
  duration = 1400,
}: CountUpProps) {
  const [displayed, setDisplayed] = useState(0)
  const rafRef = useRef<number>(0)
  const startRef = useRef<number | undefined>(undefined)
  const shouldReduce = useReducedMotion()

  useEffect(() => {
    if (!active) return

    if (shouldReduce) {
      setDisplayed(target)
      return
    }

    startRef.current = undefined
    setDisplayed(0)

    function tick(ts: number) {
      if (startRef.current === undefined) startRef.current = ts
      const elapsed = ts - startRef.current
      const t = Math.min(elapsed / duration, 1)
      // Cubic ease-out
      const eased = 1 - Math.pow(1 - t, 3)
      setDisplayed(target * eased)
      if (t < 1) rafRef.current = requestAnimationFrame(tick)
    }

    rafRef.current = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(rafRef.current)
  }, [active, target, duration, shouldReduce])

  return (
    <span className={className} style={style}>
      {prefix}
      {formatNumber(displayed, decimals, separator)}
      {suffix}
    </span>
  )
}
