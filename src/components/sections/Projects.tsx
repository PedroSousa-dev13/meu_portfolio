'use client'

import Link from 'next/link'
import { useLocale, useTranslations } from 'next-intl'
import { ArrowUpRight } from 'lucide-react'
import { projects, pick, type Project } from '@/lib/data'
import { Section } from '@/components/blueprint/Section'
import { Pill } from '@/components/blueprint/Pill'
import { Reveal } from '@/components/blueprint/Reveal'

const statusTone = { active: 'ok', wip: 'warn', archived: 'off' } as const

function ProjectCard({ project }: { project: Project }) {
  const locale = useLocale()
  const t = useTranslations('projects')

  return (
    <article className="group flex h-full flex-col border border-v2-border bg-v2-card p-5 transition-colors hover:border-v2-border-hover">
      <div className="flex items-start justify-between gap-3">
        <h3 className="font-serif text-xl font-medium tracking-tight text-content-primary">
          {project.title}
        </h3>
        {project.stars != null && (
          <span className="whitespace-nowrap font-mono text-[11px] text-v2-muted">
            ★ {project.stars.toLocaleString()}
          </span>
        )}
      </div>
      <p className="mt-1 font-mono text-[10px] uppercase tracking-[0.12em] text-v2-muted">
        {pick(project.category, locale)}
        {project.license && (
          <>
            <span className="mx-1.5 text-v2-muted2">·</span>
            {project.license}
          </>
        )}
      </p>
      <p className="mt-3 text-sm leading-relaxed text-content-secondary">
        {pick(project.description, locale)}
      </p>
      <div className="mt-4 flex flex-wrap gap-1.5">
        {project.tags.map((tag) => (
          <Pill key={tag}>{tag}</Pill>
        ))}
      </div>
      <div className="mt-auto flex items-center justify-between gap-3 pt-5">
        <div className="flex gap-4">
          {project.links.demo && (
            <a
              href={project.links.demo}
              target="_blank"
              rel="noopener noreferrer"
              className="elo font-mono text-[11px] uppercase tracking-[0.12em] text-content-primary"
            >
              {t('liveDemo')}
            </a>
          )}
          {project.links.github && (
            <a
              href={project.links.github}
              target="_blank"
              rel="noopener noreferrer"
              className="elo font-mono text-[11px] uppercase tracking-[0.12em] text-content-primary"
            >
              {t('sourceCode')}
            </a>
          )}
        </div>
        <Pill tone={statusTone[project.status]}>{t(`status.${project.status}`)}</Pill>
      </div>
    </article>
  )
}

export function Projects({ full = false, embedded = false }: { full?: boolean; embedded?: boolean }) {
  const locale = useLocale()
  const t = useTranslations()
  const featured = projects.filter((p) => p.featured)
  const others = projects.filter((p) => !p.featured)
  const list = full ? projects : featured

  const content = (
    <Reveal>
      <div className="grid gap-4 sm:grid-cols-2">
        {list.map((p) => (
          <ProjectCard key={p.id} project={p} />
        ))}
      </div>

      {!full && others.length > 0 && (
        <div className="mt-10">
          <p className="mb-2 font-mono text-[10px] uppercase tracking-[0.18em] text-v2-muted2">
            {t('sections.alsoBuilt')}
          </p>
          <ul>
            {others.map((p, i) => (
              <li key={p.id} className="flex items-center gap-4 border-t border-v2-border py-3">
                <span className="font-mono text-[11px] tabular-nums text-v2-muted2">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <span className="text-sm font-medium text-content-primary">{p.title}</span>
                <span className="hidden font-mono text-[10px] uppercase tracking-[0.12em] text-v2-muted sm:inline">
                  {pick(p.category, locale)}
                </span>
                <span className="hidden flex-1 truncate text-xs text-v2-muted md:block">
                  {pick(p.description, locale)}
                </span>
              </li>
            ))}
          </ul>
        </div>
      )}
    </Reveal>
  )

  if (embedded) return content

  return (
    <Section
      id="projetos"
      index="01"
      title={t('sections.projects')}
      action={
        <Link
          href={`/${locale}/projects`}
          className="group inline-flex items-center gap-1 font-mono text-[11px] uppercase tracking-[0.12em] text-v2-muted transition-colors hover:text-content-primary"
        >
          {t('sections.viewAll')}
          <ArrowUpRight className="h-3 w-3 transition-transform group-hover:-translate-y-px group-hover:translate-x-px" />
        </Link>
      }
    >
      {content}
    </Section>
  )
}
