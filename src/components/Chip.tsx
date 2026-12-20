import { clsx } from 'clsx'

interface ChipProps {
  children: React.ReactNode
  className?: string
  /** Show a small dot before the label. */
  dot?: boolean
  /** Tailwind bg class for the dot. Defaults to 'bg-green'. */
  dotClassName?: string
}

/** Pill label — border, DM Sans, used for platforms, roles, and footnote chips. */
export function Chip({ children, className, dot = false, dotClassName = 'bg-green' }: ChipProps) {
  return (
    <span
      className={clsx(
        'inline-flex items-center gap-2 px-4 py-1.5 rounded-full',
        'border border-border',
        'font-body text-[14px] font-medium text-text-2',
        className,
      )}
    >
      {dot && (
        <span className={clsx('inline-block w-[6px] h-[6px] rounded-full flex-shrink-0', dotClassName)} />
      )}
      {children}
    </span>
  )
}
