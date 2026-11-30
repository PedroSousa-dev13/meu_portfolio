import { Corners } from './Corners'

/** Cabeçalho das páginas internas: trilha mono + título serif + subtítulo. */
export function PageHeader({
  path,
  title,
  subtitle,
}: {
  path: string
  title: string
  subtitle?: string
}) {
  return (
    <div className="relative line-bottom px-6 pt-12 pb-10 sm:px-10">
      <Corners />
      <p className="mb-4 font-mono text-[11px] text-v2-muted">~/{path}</p>
      <h1 className="font-serif text-4xl font-medium tracking-tight text-content-primary sm:text-5xl">
        {title}
      </h1>
      {subtitle && (
        <p className="mt-4 max-w-prose text-sm leading-relaxed text-content-secondary">
          {subtitle}
        </p>
      )}
    </div>
  )
}
