import { Header } from '@/components/layout/Header'
import { Footer } from '@/components/layout/Footer'
import { SectionTree } from '@/components/layout/SectionTree'
import { CursorField } from './CursorField'

/**
 * Chassi blueprint: header fixo, árvore de seções à esquerda (xl+),
 * coluna central estreita com bordas verticais e footer.
 */
export function PageShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen">
      <CursorField />
      <Header />
      <SectionTree />
      <div className="relative z-10 mx-auto max-w-[860px] border-x border-v2-border pt-14">
        <main>{children}</main>
        <Footer />
      </div>
      <div className="noise" aria-hidden />
    </div>
  )
}
