# IPTV Libertadores

Site oficial da **IPTV Libertadores** (`https://iptvlibertadores.site`) — desenvolvido em TanStack Start, React 19, Tailwind CSS v4 e Nitro, pronto para deploy via Dockerfile / Easypanel.

## Recursos
- Tema exclusivo **Glória Eterna — Midnight Navy & Championship Trophy Gold**
- Cobertura editorial completa para Copa Libertadores, Sul-Americana e Recopa em 4K 60fps
- 10 páginas institucionais + 5 artigos técnicos em `/blog`
- SEO técnico completo: JSON-LD (`Organization`, `WebSite`, `WebPage` + `Speakable`, `Product`/`AggregateOffer` + `AggregateRating`, `FAQPage`, `BreadcrumbList`, `BlogPosting`, `ItemList`, `HowTo`, `ContactPage`), `sitemap.xml`, `rss.xml`, `robots.txt`, `llms.txt`, `llms-full.txt` e `site.webmanifest`
- Assets otimizados em WebP e pacote completo de favicons

## Desenvolvimento e Build

```sh
npm install
npm run dev
```

Build de produção (Node Server / Easypanel):

```sh
NITRO_PRESET=node-server npx vite build
```
