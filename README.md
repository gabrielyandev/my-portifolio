# Gabriel Yan — Engenharia de Software & Desenvolvimento Web

Portfólio profissional e plataforma de serviços de desenvolvimento de software sob medida, PWAs multiplataforma e landing pages de alta conversão.

## Tecnologias & Recursos

- **Framework**: Next.js 15 (App Router) com SEO técnico (`sitemap.xml`, `robots.txt`, `manifest.webmanifest` e JSON-LD)
- **Biblioteca**: React 19 + TypeScript (strict)
- **Estilização**: CSS Vanilla com Design System Purple / Violeta, Glassmorphism, suporte completo a **Modo Escuro e Modo Claro** (sem flash de tema ao carregar) e respeito a `prefers-reduced-motion`
- **Efeitos 3D**: Canvas 3D HiDPI de alta performance com icosaedro guiado pela rolagem (`ScrollObject3D`) e pausa automática em abas inativas
- **Integração GitHub**: Showcase interativo com heatmap multi-ano determinístico (2022–2026), modo confidencial (NDA), sincronização com API do GitHub e filtro dedicado para repositórios corporativos
- **Ícones**: 100% SVG (Lucide React)

## Projetos em Destaque

1. **Portal Ourobras** — Sistema Web Full-Stack, PWA e empacotamento nativo via Capacitor (APK Android) para gestão de chamados corporativos.
2. **TaskHub** — Plataforma de Gestão de Projetos e Tarefas com Quadro Kanban, KPIs em tempo real e relatórios dinâmicos.
3. **Landing Page Ton** — Página de vendas e conversão de maquininhas com cronômetro regressivo dinâmico e comparativo de planos.

## Como Executar Localmente

```bash
npm install
npm run dev
```

Scripts disponíveis:
- `npm run dev` — inicia o servidor de desenvolvimento em [http://localhost:3000](http://localhost:3000)
- `npm run typecheck` — verifica os tipos TypeScript (`tsc --noEmit`)
- `npm run build` — gera o build otimizado de produção
- `npm run start` — inicia o build de produção
