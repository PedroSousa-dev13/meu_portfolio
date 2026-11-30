# Meu Portfolio

Portfolio pessoal de Pedro Sousa (`@PedroSousa-dev13`), com identidade visual *blueprint*, temas claro/escuro, conteúdo PT/EN e uma faixa de logos de bandas com player de música.

## Stack

- **Next.js 14** (App Router, export estático)
- **TypeScript** (strict), **Tailwind CSS 3**
- **next-intl** (PT / EN), **next-themes** (dark por omissão)
- **lucide-react** (ícones), **clsx** + **tailwind-merge**

## Estrutura

```
src/
├── app/
│   ├── [locale]/           # rotas localizadas (pt / en)
│   │   ├── page.tsx        # home
│   │   ├── projects/       # projetos
│   │   ├── certifications/
│   │   ├── dev-logs/       # lista + artigos markdown ([slug])
│   │   ├── journey/
│   │   ├── contact/
│   │   ├── playlist/       # playlist de metal
│   │   ├── layout.tsx      # html/body, fontes, providers, som
│   │   └── globals.css     # tema blueprint
│   ├── page.tsx            # redirect estático para /pt/
│   └── layout.tsx          # root layout
├── components/
│   ├── blueprint/          # PageShell, Section, Pill, Reveal, etc.
│   ├── layout/             # Header, Footer, SectionTree, BandCarousel
│   ├── providers/          # tema + i18n
│   ├── sections/           # Hero, Projects, Certifications, etc.
│   └── sound/              # SoundDock, SoundFlame
├── lib/
│   ├── data.ts             # TODO o conteúdo editorial (fonte de verdade)
│   ├── soundEngine.ts      # estado partilhado do som
│   └── utils.ts            # cn()
├── messages/               # pt.json / en.json (textos de UI)
├── i18n.ts
public/logos/carousel/      # logos das bandas (dark/light)
```

## Desenvolvimento

```bash
npm ci
npm run dev        # http://localhost:3000/pt
npm run lint
npm run build      # gera out/ (export estático)
```

Para testar o build com o mesmo caminho do GitHub Pages:

```bash
NEXT_PUBLIC_BASE_PATH=/meu_portfolio npm run build
```

## Deploy (GitHub Pages)

O deploy é automático por `.github/workflows/deploy.yml` em cada push para `main`. A build usa `output: 'export'`, `trailingSlash: true` e `basePath=/meu_portfolio`; o `public/.nojekyll` impede que o Jekyll ignore `out/_next/`.

URL: **https://pedrosousa-dev13.github.io/meu_portfolio/**

No GitHub: **Settings → Pages → Source: GitHub Actions**.

## Personalização

- **Conteúdo** (nome, projetos, certificações, dev logs, experiência, playlist): editar `src/lib/data.ts`. Os campos bilíngues usam `{ pt, en }`.
- **Textos de interface**: editar `src/messages/pt.json` **e** `en.json` (mesmas chaves).
- **Cores/tipografia**: tokens em `src/app/[locale]/globals.css` e `tailwind.config.js`.
- **Logos das bandas**: `public/logos/carousel/*.png` (dark = vermelha, light = preta), mapeadas em `src/components/layout/BandLogo.tsx`.

## Notas

- O formulário de contacto é uma demonstração de UI (não envia email).
- O player usa a API de IFrame do YouTube; requer ligação externa em tempo de execução.
- Logotipos de bandas são marcas registadas — usados aqui apenas para identificação.

## Licença

MIT.
