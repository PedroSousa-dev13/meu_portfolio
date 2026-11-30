'use client'

import { useLocale, useTranslations } from 'next-intl'
import { experience, education, pick } from '@/lib/data'
import { Section } from '@/components/blueprint/Section'
import { Pill } from '@/components/blueprint/Pill'
import { Reveal } from '@/components/blueprint/Reveal'

export function Journey({ embedded = false }: { embedded?: boolean }) {
  const locale = useLocale()
  const t = useTranslations()

  const content = (
    <Reveal>
      <div className="grid gap-10 md:grid-cols-2">
        {/* Experiência */}
        <div>
          <p className="mb-5 font-mono text-[10px] uppercase tracking-[0.18em] text-v2-muted2">
            {t('sections.experience')}
          </p>
          <div className="space-y-8">
            {experience.map((exp) => (
              <div key={exp.id}>
                <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                  <h3 className="font-serif text-xl font-medium tracking-tight text-content-primary">
                    {exp.company}
                  </h3>
                  <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-v2-muted">
                    {pick(exp.location, locale)}
                  </span>
                  {exp.current && <Pill tone="ok">{t('journey.current')}</Pill>}
                </div>
                <ul className="ml-1 mt-3 space-y-4 border-l border-v2-border pl-4">
                  {exp.roles.map((role) => (
                    <li key={role.id}>
                      <p className="text-sm font-medium text-content-primary">{pick(role.title, locale)}</p>
                      <p className="mt-0.5 font-mono text-[10px] text-v2-muted">
                        {pick(role.type, locale)}
                        <span className="mx-1.5 text-v2-muted2">|</span>
                        {role.period}
                        <span className="mx-1.5 text-v2-muted2">·</span>
                        {pick(role.duration, locale)}
                      </p>
                      <div className="mt-2 flex flex-wrap gap-1.5">
                        {role.tags.map((tag) => (
                          <Pill key={tag}>{tag}</Pill>
                        ))}
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Formação */}
        <div>
          <p className="mb-5 font-mono text-[10px] uppercase tracking-[0.18em] text-v2-muted2">
            {t('sections.education')}
          </p>
          <ul className="border-b border-v2-border">
            {education.map((ed) => (
              <li key={ed.id} className="border-t border-v2-border py-4">
                <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                  <h3 className="font-serif text-lg font-medium tracking-tight text-content-primary">
                    {ed.institution}
                  </h3>
                  <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-v2-muted">
                    {pick(ed.location, locale)}
                  </span>
                </div>
                <p className="mt-1 text-sm text-content-primary">{pick(ed.degree, locale)}</p>
                <p className="mt-0.5 font-mono text-[10px] text-v2-muted">
                  {pick(ed.type, locale)}
                  <span className="mx-1.5 text-v2-muted2">|</span>
                  {ed.period}
                  <span className="mx-1.5 text-v2-muted2">·</span>
                  {pick(ed.duration, locale)}
                </p>
                <div className="mt-2 flex flex-wrap gap-1.5">
                  {ed.tags.map((tag) => (
                    <Pill key={tag}>{tag}</Pill>
                  ))}
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Reveal>
  )

  if (embedded) return content

  return (
    <Section id="trajetoria" index="05" title={t('sections.journey')}>
      {content}
    </Section>
  )
}
