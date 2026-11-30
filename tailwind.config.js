/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: 'class',
  content: [
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        // Design tokens do tema "blueprint" (kc1t-inspired)
        v2: {
          bg: 'var(--ds-v2-bg)',
          card: 'var(--ds-v2-card)',
          card2: 'var(--ds-v2-card2)',
          border: 'var(--ds-v2-border)',
          'border-hover': 'var(--ds-v2-border-hover)',
          'nav-bg': 'var(--ds-v2-nav-bg)',
          'pill-bg': 'var(--ds-v2-pill-bg)',
          'cta-bg': 'var(--ds-v2-cta-bg)',
          'cta-txt': 'var(--ds-v2-cta-txt)',
          muted: 'var(--ds-v2-muted)',
          muted2: 'var(--ds-v2-muted2)',
        },
        content: {
          primary: 'var(--ds-content-primary)',
          secondary: 'var(--ds-content-secondary)',
        },
      },
      fontFamily: {
        sans: ['var(--font-outfit)', 'system-ui', 'sans-serif'],
        serif: ['var(--font-playfair)', 'Georgia', 'serif'],
        mono: ['var(--font-dm-mono)', 'ui-monospace', 'monospace'],
      },
    },
  },
  plugins: [],
}
