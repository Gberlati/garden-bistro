# Garden Bistro Vegano - Backoffice Build

Fecha: 2026-07-05

## Estado

Primera version funcional del backoffice local.

La implementacion valida el flujo de gestion antes de migrar a una base de datos o CMS externo.

Actualizacion: la version production-ready ya existe en Next.js + Supabase. Ver `docs/production-build.md`.

## Como correr

```bash
npm run dev:prototype
```

URLs:

- Sitio publico: `http://localhost:4173/site/index.html`
- Backoffice: `http://localhost:4173/admin/`

PIN local:

- `garden`

Para cambiarlo:

```bash
GARDEN_ADMIN_PIN="otro-pin" npm run dev
```

## Que se construyo

### Servidor local

Archivo:

- `server.mjs`

Responsabilidades:

- servir el sitio publico;
- servir el backoffice;
- exponer API local de contenido;
- proteger escritura con PIN y cookie de sesion;
- guardar cambios en `content/garden-content.json`;
- recibir imagenes en base64 y guardarlas en `site/assets/uploads/`.

Endpoints:

- `GET /api/session`
- `POST /api/login`
- `POST /api/logout`
- `GET /api/content`
- `PUT /api/content`
- `POST /api/upload-image`

### Contrato de contenido

Archivo:

- `content/garden-content.json`

Contiene:

- ajustes del sitio;
- estado operativo: abierto, cerrado o consultar;
- prato do dia;
- aviso operativo;
- encomendas/congelados;
- eventos.

El contenido operativo del MVP es solo PT-BR.

### Backoffice

Archivos:

- `admin/index.html`
- `admin/styles.css`
- `admin/app.js`

Flujos disponibles:

- login con PIN;
- dashboard `Hoje`;
- toggle manual: aberto, fechado, consultar;
- editor de prato do dia;
- foto opcional desde archivo/celular, convertida a JPG optimizado antes de subir;
- estado del plato: publicado, rascunho, esgotado;
- aviso operativo;
- ajustes basicos: WhatsApp, Instagram, direccion y horario regular;
- preview de contenido;
- preview/copia de mensaje de WhatsApp;
- guardar rascunho;
- salvar e publicar.

### Sitio publico conectado

Archivos modificados:

- `site/index.html`
- `site/styles.css`
- `site/script.js`

El sitio publico ahora intenta leer contenido editable desde:

1. `/api/content` cuando corre con el servidor local;
2. `../content/garden-content.json` como fallback.

Si no puede leer contenido editable, mantiene el contenido estatico actual.

## Decisiones aplicadas

- Chef Jose opera desde celular.
- Platos y avisos del backoffice son solo PT-BR.
- La foto del prato do dia es opcional.
- El estado abierto/cerrado lo marca manualmente el restaurante.
- WhatsApp sigue siendo el backend humano.

## Verificacion

Comandos ejecutados:

```bash
npm run check
```

Resultado:

- `server.mjs` valido.
- `site/script.js` valido.
- `admin/app.js` valido.

API verificada:

- `GET /api/session`
- `POST /api/login`
- `GET /api/content`
- `GET /admin/`
- `GET /site/index.html`

Visual:

- Login del backoffice revisado en Safari.

Limitacion de verificacion:

- El entorno actual no permitio enviar teclas a Safari para completar el PIN desde Computer Use, por eso el dashboard autenticado se verifico por API y codigo.

## Proxima mejora tecnica

Cuando el flujo se valide con el cliente, migrar de JSON local a backend persistente:

- Next.js app;
- Auth real;
- Postgres/Supabase;
- Storage de imagenes;
- roles;
- auditoria.
