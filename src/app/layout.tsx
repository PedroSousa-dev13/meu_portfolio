import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Meu Portfolio',
  description: 'Portfolio pessoal - Desenvolvedor Fullstack',
}

// O <html>/<body> é renderizado pelo layout de [locale],
// que conhece o idioma atual (padrão recomendado do next-intl).
export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return children
}