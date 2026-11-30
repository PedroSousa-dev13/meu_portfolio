import { cn } from '@/lib/utils'

type Tone = 'default' | 'ok' | 'warn' | 'off'

const dot: Record<Tone, string | null> = {
  default: null,
  ok: 'bg-emerald-400',
  warn: 'bg-amber-400',
  off: 'bg-v2-muted2',
}

/** Pill mono para tags, status e metadados. */
export function Pill({
  children,
  tone = 'default',
  className,
}: {
  children: React.ReactNode
  tone?: Tone
  className?: string
}) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 whitespace-nowrap border border-v2-border bg-v2-pill-bg px-2 py-0.5 font-mono text-[10px] uppercase tracking-[0.12em] text-content-secondary',
        className
      )}
    >
      {dot[tone] && <span aria-hidden className={cn('h-1.5 w-1.5 rounded-full', dot[tone])} />}
      {children}
    </span>
  )
}
