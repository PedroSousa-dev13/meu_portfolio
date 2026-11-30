import { locales } from '@/i18n'

/** Export estático: gerar as páginas para pt e en. */
export function generateStaticParams() {
  return locales.map((locale) => ({ locale }))
}

import { getTranslations } from 'next-intl/server'
import { PageShell } from '@/components/blueprint/PageShell'
import { PageHeader } from '@/components/blueprint/PageHeader'
import { Projects } from '@/components/sections/Projects'

export default async function ProjectsPage({
  params,
}: {
  params: Promise<{ locale: string }>
}) {
  const { locale } = await params
  const t = await getTranslations({ locale, namespace: 'projects' })

  return (
    <PageShell>
      <PageHeader path="projects" title={t('title')} subtitle={t('subtitle')} />
      <div className="px-6 py-10 sm:px-10">
        <Projects full embedded />
      </div>
    </PageShell>
  )
}
