import { clsx } from 'clsx'

interface EyebrowProps {
  children: React.ReactNode
  className?: string
}

/** Small green uppercase label above headlines. DM Sans, 14px, 0.2em tracking. */
export function Eyebrow({ children, className }: EyebrowProps) {
  return (
    <p
      className={clsx(
        'font-body text-[14px] font-medium uppercase tracking-[0.2em] text-green',
        className,
      )}
    >
      {children}
    </p>
  )
}
