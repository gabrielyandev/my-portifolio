# Gabriel Yan — Engenharia de Software & Desenvolvimento Web

Portfólio profissional e plataforma de serviços de desenvolvimento de software sob medida, PWAs multiplataforma e landing pages de alta conversão.

## Tecnologias & Arquitetura

- **Framework**: Next.js 15 (App Router + Server Components + ISR `revalidate`) com SEO técnico (`sitemap.xml`, `robots.txt`, `manifest.webmanifest`, JSON-LD) e otimização de imagens (`AVIF` / `WebP`)
- **Biblioteca**: React 19 + TypeScript (`strict`)
- **Design System**: CSS modular orientado a Design Engineering (tokens neutros + acento violeta sutil, tipografia com *tracking* óptico, Dark/Light mode sem flash, suporte a `prefers-reduced-motion`, `prefers-reduced-transparency` e `prefers-contrast`)
- **Interações & Mobile-Native**:
  - `vaul` para bottom sheets nativos com gestos 1:1 no mobile
  - `motion` (`motion/react`) para transições direcionais com springs criticamente amortecidos e modal interruptível
  - `sonner` para notificações táteis sincronizadas ao tema ativo
  - Baseline mobile-native (`viewport-fit=cover`, `100svh`, `env(safe-area-inset-*)`, `touch-action: manipulation`, inputs ≥ 16px, hover protegido por `@media (hover: hover) and (pointer: fine)`)
- **Integração GitHub**: Cache server-side em `lib/github.ts`, heatmap multi-ano (2022–2026), atividades sincronizadas por ano e Modo Confidencial (NDA) coerente em toda a vitrine
- **Ícones**: 100% SVG (`lucide-react`)

## Como Executar Localmente

```bash
npm install
npm run dev
```

Scripts disponíveis:
- `npm run dev` — servidor de desenvolvimento em [http://localhost:3000](http://localhost:3000)
- `npm run typecheck` — verificação estrita de tipos (`tsc --noEmit`)
- `npm run lint` — verificação ESLint (`next lint`)
- `npm run build` — build otimizado de produção
- `npm run start` — executa o build de produção
