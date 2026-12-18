import { clsx } from 'clsx'

interface ChipProps {
  children: React.ReactNode
  className?: string
  /** Show a small green dot before the label. */
  dot?: boolean
}

/** Pill label — border, DM Sans, used for platforms, roles, and footnote chips. */
export function Chip({ children, className, dot = false }: ChipProps) {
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
        <span className="inline-block w-[6px] h-[6px] rounded-full bg-green flex-shrink-0" />
      )}
      {children}
    </span>
  )
}
