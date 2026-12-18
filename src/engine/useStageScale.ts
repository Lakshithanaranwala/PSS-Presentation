import { useEffect, useState } from 'react'

export const STAGE_W = 1920
export const STAGE_H = 1080

/** Returns the uniform scale factor that fits a 1920×1080 stage inside the viewport. */
export function useStageScale(): number {
  const [scale, setScale] = useState(() =>
    Math.min(window.innerWidth / STAGE_W, window.innerHeight / STAGE_H),
  )

  useEffect(() => {
    function update() {
      setScale(Math.min(window.innerWidth / STAGE_W, window.innerHeight / STAGE_H))
    }
    window.addEventListener('resize', update)
    return () => window.removeEventListener('resize', update)
  }, [])

  return scale
}
