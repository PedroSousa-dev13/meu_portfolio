import { cn } from '@/lib/utils'

/**
 * Marcas "+" nos cruzamentos da coluna com as linhas full-bleed.
 * Ficam nos cantos superiores da seção (a linha inferior é a line-top da próxima).
 */
export function Corners({ className }: { className?: string }) {
  const mark =
    'pointer-events-none select-none absolute -top-[8px] font-mono text-sm leading-none text-v2-muted2'
  return (
    <>
      <span aria-hidden className={cn(mark, '-left-[5px]', className)}>
        +
      </span>
      <span aria-hidden className={cn(mark, '-right-[5px]', className)}>
        +
      </span>
    </>
  )
}
