import { clsx } from 'clsx'

interface HeadlineProps {
  children: string
  /** Word (or phrase) inside children to render with the green→lime gradient. */
  highlight?: string
  className?: string
  as?: 'h1' | 'h2' | 'h3'
}

/**
 * Anton uppercase headline. Pass `highlight` to gradient-fill that word.
 * Sizing is intentionally left to className so each slide can tune it.
 * Default: text-[90px] leading-none (fits a 1920×1080 stage).
 */
export function Headline({
  children,
  highlight,
  className,
  as: Tag = 'h2',
}: HeadlineProps) {
  const base = clsx(
    'font-display uppercase leading-none text-text',
    'text-[72px]',   // default; override per slide
    className,
  )

  if (!highlight) {
    return <Tag className={base}>{children}</Tag>
  }

  // Split on the highlight word so we can inject the gradient span.
  const parts = children.split(highlight)

  return (
    <Tag className={base}>
      {parts.map((part, i) => (
        <span key={i}>
          {part}
          {i < parts.length - 1 && (
            <span className="text-gradient">{highlight}</span>
          )}
        </span>
      ))}
    </Tag>
  )
}
