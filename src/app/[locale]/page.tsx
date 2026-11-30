import { locales } from '@/i18n'

/** Export estático: gerar as páginas para pt e en. */
export function generateStaticParams() {
  return locales.map((locale) => ({ locale }))
}

import { PageShell } from '@/components/blueprint/PageShell'
import { Hero } from '@/components/sections/Hero'
import { Projects } from '@/components/sections/Projects'
import { Certifications } from '@/components/sections/Certifications'
import { StackMarquee } from '@/components/sections/StackMarquee'
import { DevLogs } from '@/components/sections/DevLogs'
import { Journey } from '@/components/sections/Journey'
import { Offers } from '@/components/sections/Offers'

export default function HomePage() {
  return (
    <PageShell>
      <Hero />
      <div className="stripe-band h-6" aria-hidden />
      <Projects />
      <Certifications />
      <StackMarquee />
      <DevLogs />
      <Journey />
      <div className="stripe-band h-6" aria-hidden />
      <Offers />
    </PageShell>
  )
}
