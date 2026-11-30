import { cn } from '@/lib/utils'
import { Corners } from './Corners'

interface SectionProps {
  id: string
  index?: string
  title: string
  action?: React.ReactNode
  children: React.ReactNode
  className?: string
}

/** Seção da coluna central: linha full-bleed no topo, marcas "+", cabeçalho mono. */
export function Section({ id, index, title, action, children, className }: SectionProps) {
  return (
    <section id={id} className={cn('relative line-top scroll-mt-20', className)}>
      <Corners />
      <header className="flex items-baseline justify-between gap-4 px-6 pt-10 pb-6 sm:px-10">
        <div className="flex items-baseline gap-3">
          {index && (
            <span className="font-mono text-[11px] text-v2-muted2">{index}</span>
          )}
          <h2 className="font-mono text-[11px] uppercase tracking-[0.18em] text-content-secondary">
            {title}
          </h2>
        </div>
        {action}
      </header>
      <div className="px-6 pb-12 sm:px-10">{children}</div>
    </section>
  )
}
