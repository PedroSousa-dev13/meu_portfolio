import { clsx, type ClassValue } from 'clsx'
import { twMerge } from 'tailwind-merge'

/** Combina classes Tailwind com resolução de conflitos. */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

/** Remove o basePath do pathname quando o Next o inclui (deploy em subpath). */
export function stripBasePath(pathname: string) {
  const base = process.env.NEXT_PUBLIC_BASE_PATH || ''
  if (!base || !pathname.startsWith(base)) return pathname
  return pathname.slice(base.length) || '/'
}
