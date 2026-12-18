import { clsx } from 'clsx'
import { motion } from 'motion/react'

interface GlassCardProps {
  children: React.ReactNode
  className?: string
  style?: React.CSSProperties
  /** Show a green glow on hover. */
  glow?: boolean
}

/** Dark glass card — card bg, border, 24px radius, backdrop blur. */
export function GlassCard({ children, className, style, glow = false }: GlassCardProps) {
  return (
    <motion.div
      whileHover={
        glow
          ? { boxShadow: '0 0 48px 0 rgba(54, 198, 89, 0.18)' }
          : undefined
      }
      transition={{ duration: 0.25 }}
      style={style}
      className={clsx(
        'bg-card border border-border rounded-[24px] backdrop-blur-sm',
        className,
      )}
    >
      {children}
    </motion.div>
  )
}
