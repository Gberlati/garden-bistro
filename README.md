# Garden Bistro Platform

Para publicar mudanças e voltar a uma versão anterior, leia o [guia de entrega](docs/guia-da-equipe.md).

Base de trabajo para convertir la presencia publica de Garden Bistro Vegano en una plataforma profesional: marca, contenido, sistema de diseno, assets, operaciones y producto digital.

## Documentos iniciales

- [Brand Audit](docs/brand-audit.md): diagnostico de marca, contenido, canales, posicionamiento y oportunidades.
- [Design System](docs/design-system.md): tokens iniciales, colores, tipografia, UI, componentes y direccion visual.
- [Platform Blueprint](docs/platform-blueprint.md): arquitectura funcional para web, menu diario, pedidos, eventos, congelados y operacion.
- [Asset Inventory](docs/asset-inventory.md): inventario de assets publicos, fuentes y pendientes de produccion.
- [Worklog](docs/worklog.md): bitacora organizada del trabajo, decisiones y proximos pasos.
- [Microsite Build](docs/microsite-build.md): documentacion del primer micrositio construido.
- [Utility Review](docs/utility-review.md): revision de valor, utilidad y foco del producto.
- [Backoffice Plan](docs/backoffice-plan.md): plan para que el cliente gestione contenido y operacion.
- [Backoffice Build](docs/backoffice-build.md): documentacion de la primera version funcional del backoffice.
- [Client Handoff & Deploy](docs/client-handoff-deploy.md): plan para entregar con billing y propiedad del cliente.
- [Production Build](docs/production-build.md): version Next.js + Supabase preparada para deploy.
- [Cloudflare Production](docs/cloudflare-production.md): entrega gratuita recomendada con Worker, D1, R2 y panel movil.

## Producto de produccion

- Sitio publico estatico: `site/index.html`.
- Backoffice movil: `admin/index.html`.
- API y almacenamiento Cloudflare: `worker/index.ts`.
- Migracion D1: `cloudflare/migrations/0001_content.sql`.
- Build de deploy: `scripts/build-cloudflare.mjs`.

La variante Next.js + Supabase permanece en `src/` como referencia, pero no es
la ruta recomendada para la entrega gratuita.

## Ejecutar local

```bash
npm run dev:prototype
```

- Sitio: http://localhost:4173/
- Admin: http://localhost:4173/admin/
- El entorno local permite entrar sin Cloudflare Access.

Para probar exactamente el runtime de Cloudflare:

```bash
npm run cf:db:local
npm run preview:cloudflare
```

## Verificar y preparar

```bash
npm run check
npm run build:cloudflare
```

## Produccion

El camino recomendado es una sola cuenta Cloudflare bajo control del negocio:

- Worker + Static Assets para sitio y API.
- D1 para el contenido editable.
- R2 para fotos.
- Cloudflare Access con codigo por email para `/admin*`.
- Dominio propio como unico costo inevitable si todavia no existe.

Guia completa: [Cloudflare Production](docs/cloudflare-production.md).

## Fuentes revisadas

- Linktree: https://linktr.ee/garden.bistro.vegano
- Instagram: https://www.instagram.com/garden.bistro.sitio
- Google Business/Search: ficha publica de Garden bistro vegano
- HappyCow: https://www.happycow.net/reviews/garden-bistro-vegano-ibiraquera-santa-catarina-493114

## Convencion de documentacion

Todo avance relevante del proyecto debe quedar documentado en Markdown dentro de `docs/`. La bitacora principal vive en `docs/worklog.md`; los documentos especializados se actualizan cuando haya nuevas decisiones de marca, diseno, producto, contenido o assets.
