'use client'

import { useLocale, useTranslations } from 'next-intl'
import { Cloud, GraduationCap, Languages } from 'lucide-react'
import { certifications, pick, type Certification } from '@/lib/data'
import { Section } from '@/components/blueprint/Section'
import { Pill } from '@/components/blueprint/Pill'
import { Reveal } from '@/components/blueprint/Reveal'

const glyphs = {
  aws: Cloud,
  azure: Cloud,
  english: Languages,
  grad: GraduationCap,
} as const

function CertRow({ cert, full }: { cert: Certification; full: boolean }) {
  const locale = useLocale()
  const t = useTranslations('certifications')
  const Glyph = glyphs[cert.glyph]

  return (
    <li className="flex items-center gap-4 border-t border-v2-border py-4">
      <span className="flex h-10 w-10 shrink-0 items-center justify-center border border-v2-border bg-v2-card text-content-secondary">
        <Glyph className="h-4 w-4" />
      </span>
      <div className="min-w-0 flex-1">
        <p className="truncate text-sm font-medium text-content-primary">{pick(cert.name, locale)}</p>
        <p className="mt-0.5 font-mono text-[10px] uppercase tracking-[0.12em] text-v2-muted">
          {cert.issuer}
          {full && cert.credentialId && (
            <>
              <span className="mx-1.5 text-v2-muted2">·</span>
              {t('credential')} {cert.credentialId}
            </>
          )}
        </p>
      </div>
      <span className="font-mono text-[11px] tabular-nums text-v2-muted">{cert.year}</span>
      <Pill tone={cert.status === 'active' ? 'ok' : 'warn'}>
        {cert.status === 'active' ? t('active') : t('progress')}
      </Pill>
    </li>
  )
}

export function Certifications({ full = false, embedded = false }: { full?: boolean; embedded?: boolean }) {
  const t = useTranslations()

  const content = (
    <Reveal>
      <ul className="border-b border-v2-border">
        {certifications.map((c) => (
          <CertRow key={c.id} cert={c} full={full} />
        ))}
      </ul>
    </Reveal>
  )

  if (embedded) return content

  return (
    <Section id="certs" index="02" title={t('sections.certifications')}>
      {content}
    </Section>
  )
}
