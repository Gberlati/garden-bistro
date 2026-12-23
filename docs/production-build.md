# Garden Bistro Vegano - Production Build

Fecha: 2026-07-05

> Documento historico. La entrega recomendada desde 2026-07-25 es Cloudflare
> Worker + D1 + R2 + Access. Ver `docs/cloudflare-production.md`.

## Estado

Se migro la plataforma a una base lista para entregar:

- sitio publico en Next.js;
- backoffice en `/admin`;
- login preparado con Supabase Auth;
- contenido persistente preparado en Supabase Postgres;
- fotos preparadas para Supabase Storage;
- fallback local desde `content/garden-content.json` cuando no hay credenciales;
- deploy preparado para Vercel.

El prototipo local anterior se mantiene como respaldo con `npm run dev:prototype`.

## URLs locales

Con Next:

```bash
npm run dev
```

Next usa el primer puerto libre. En esta verificacion quedo en:

- sitio publico: `http://localhost:3001`
- backoffice: `http://localhost:3001/admin`
- login: `http://localhost:3001/login`

Con prototipo JSON anterior:

```bash
npm run dev:prototype
```

- sitio publico: `http://localhost:4173/site/index.html`
- backoffice local: `http://localhost:4173/admin/`

## Archivos principales

### App Next

- `src/app/page.tsx`: sitio publico.
- `src/app/admin/page.tsx`: backoffice mobile-first.
- `src/app/admin/actions.ts`: server action para guardar contenido.
- `src/app/login/page.tsx`: login.
- `src/app/login/actions.ts`: login/logout con Supabase Auth.
- `src/app/globals.css`: sistema visual compartido.
- `src/lib/content.ts`: lectura desde Supabase con fallback JSON.
- `src/lib/supabase/*`: clientes SSR/browser/proxy.
- `proxy.ts`: proteccion de `/admin` cuando Supabase esta configurado.

### Supabase

- `supabase/migrations/20260705000000_garden_initial_schema.sql`
- `supabase/seed.sql`

Incluye:

- `profiles`;
- `site_settings`;
- `daily_menus`;
- `operation_state`;
- `operation_notices`;
- `offerings`;
- `events`;
- `media_assets`;
- `audit_log`;
- bucket publico `garden-media`;
- RLS y grants explicitos para Data API.

## Variables de entorno

Archivo ejemplo:

- `.env.example`

Variables:

```bash
NEXT_PUBLIC_SITE_URL=
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=
```

Sin Supabase, el sitio publico funciona con contenido fallback y `/admin` muestra una pantalla de configuracion pendiente.

## Flujo del backoffice

Pensado para Jose desde celular:

- marcar `Aberto`, `Fechado` o `Consultar`;
- editar prato do dia en portugues;
- publicar, dejar borrador o marcar agotado;
- cambiar precio de almuerzo y combo con limonada;
- ajustar horario;
- consultar estado de entrega;
- publicar aviso operativo;
- subir foto opcional desde el celular;
- actualizar WhatsApp, Instagram, direccion y horario regular.

El contenido operativo no soporta EN por ahora.

## Handoff recomendado

La recomendacion sigue siendo que el cliente sea owner desde el dia uno:

1. Cliente crea repo GitHub o una organizacion propia.
2. Cliente crea cuenta/equipo Vercel.
3. Cliente crea proyecto Supabase.
4. Cliente conecta GitHub con Vercel.
5. Cliente configura billing y dominio.
6. Nosotros entramos como colaboradores tecnicos o trabajamos solo por PR.

Para minimizar costo de seats, la opcion mas limpia es:

- cliente como unico miembro de Vercel;
- nosotros como colaboradores del repo GitHub;
- hacemos ramas y PRs;
- cliente mergea o nos da permisos en GitHub;
- Vercel deploya automaticamente.

## Setup de Supabase

1. Crear proyecto Supabase dentro de la organizacion del cliente.
2. Ejecutar la migracion SQL.
3. Ejecutar `supabase/seed.sql`.
4. Crear usuario de Jose en Supabase Auth.
5. Darle rol admin/editor en `profiles`.

SQL de ejemplo para vincular el usuario creado en Auth:

```sql
insert into public.profiles (id, email, display_name, role)
select id, email, 'Jose', 'admin'
from auth.users
where email = 'email-de-jose@example.com'
on conflict (id) do update set
  email = excluded.email,
  display_name = excluded.display_name,
  role = excluded.role;
```

## Verificacion ejecutada

Comandos:

```bash
npm run check
npm run build
```

Resultado:

- typecheck correcto;
- build correcto;
- rutas generadas: `/`, `/admin`, `/login`;
- home verificada visualmente en Safari desktop;
- home verificada visualmente en Safari angosto/mobile;
- `/admin` sin Supabase verificado visualmente con estado "Pronto para conectar".

Nota: Safari pidio `/service-worker` por estado previo del navegador y recibio 404. La app no registra ni necesita service worker.

## Riesgo tecnico abierto

`npm audit --omit=dev` reporta un advisory moderado de `postcss` transitivo via `next`.

No se aplico `npm audit fix --force` porque la solucion propuesta instala `next@9.3.3`, un downgrade mayor que romperia la app moderna. Revisar y actualizar cuando Next publique una version compatible con el parche.
