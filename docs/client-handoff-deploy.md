# Garden Bistro Vegano - Client Handoff & Deploy

Fecha: 2026-07-05

> Documento historico. La entrega gratuita recomendada desde 2026-07-25 usa
> una sola cuenta Cloudflare. Ver `docs/cloudflare-production.md`.

## Objetivo

Entregar el proyecto de forma que el cliente sea dueño de:

- billing;
- dominio;
- hosting;
- base de datos;
- imagenes;
- accesos.

Y que nosotros podamos contribuir sin quedar como dueños operativos ni financieros.

## Decision recomendada

No deployar primero bajo nuestra cuenta si el objetivo es que el cliente maneje billing.

Recomendado:

1. El cliente crea o usa una cuenta de GitHub.
2. El cliente crea una organizacion o repo propio para Garden.
3. El cliente crea cuenta/equipo de Vercel.
4. El cliente crea organizacion/proyecto de Supabase.
5. Nosotros somos invitados como colaboradores.
6. El deploy sale desde el repo del cliente.

Asi el cliente controla billing e invoices desde el dia uno.

## Estado actual del proyecto

Ya existe una base production-ready para este camino:

- Next.js para sitio publico y backoffice;
- Supabase Auth para login;
- Supabase Postgres para contenido;
- Supabase Storage para fotos;
- migracion y seed en `supabase/`;
- fallback local cuando faltan credenciales.

Ver detalles en `docs/production-build.md`.

## Por que no alcanza el build actual tal cual

El backoffice local guarda en:

- `content/garden-content.json`;
- `site/assets/uploads/`.

Eso sirve para prototipo y validacion local.

En hosting serverless, escribir archivos locales no es un almacenamiento persistente confiable. Para produccion necesitamos mover contenido e imagenes a storage real.

Opciones:

- Supabase Postgres + Supabase Storage;
- Vercel Blob + una DB;
- otro CMS/backend administrado.

## Camino recomendado de produccion

### Propiedad

Cliente:

- owner del repo GitHub;
- owner del proyecto Vercel;
- owner del proyecto Supabase;
- owner del dominio;
- billing owner.

Nosotros:

- collaborator en GitHub;
- member temporal en Vercel/Supabase si necesitamos configurar;
- sin acceso a billing salvo que el cliente quiera.

### Stack recomendado

- Frontend/admin: Next.js.
- Hosting: Vercel.
- Base de datos: Supabase Postgres.
- Imagenes: Supabase Storage.
- Auth: Supabase Auth.
- Deploy: GitHub integration en Vercel.

## Opcion A - Mas profesional

Cliente crea equipo/organizacion y nos invita.

Ventajas:

- propiedad clara;
- billing desde el cliente;
- acceso tecnico para deploy/debug;
- facil de mantener.

Riesgo:

- invitar miembros de desarrollo puede sumar costo de seats segun plan.

## Opcion B - Mas barata para empezar

Cliente es el unico miembro de Vercel.

Nosotros trabajamos via GitHub:

- hacemos ramas y PRs;
- cliente mergea;
- Vercel deploya automaticamente desde GitHub.

Ventajas:

- billing del cliente;
- menos seats pagos;
- control claro.

Riesgo:

- menos acceso nuestro a logs, env vars y debugging;
- requiere que el cliente o nosotros en llamada hagamos configuracion inicial.

## Opcion C - Transferir despues

Nosotros deployamos primero y luego transferimos a un equipo del cliente.

No es la recomendada para este caso.

Solo conviene si necesitamos mostrar algo rapido y no hay cuenta del cliente todavia.

Riesgos:

- transferencia requiere permisos correctos en ambos equipos;
- billing queda mezclado durante la etapa inicial;
- puede generar dependencia innecesaria.

## Plan tecnico para pasar de prototipo a produccion

Estado: iniciado y con primera version construida.

### 1. Crear propiedad del cliente

- GitHub repo bajo cuenta/organizacion del cliente.
- Vercel project bajo cuenta/equipo del cliente.
- Supabase project bajo organizacion del cliente.

### 2. Migrar almacenamiento

De:

- JSON local;
- uploads locales.

A:

- tablas `site_settings`, `daily_menus`, `operation_notices`, `offerings`, `events`, `media_assets`;
- bucket de imagenes.

### 3. Migrar API

De:

- `server.mjs` local.

A:

- rutas server-side/Route Handlers;
- auth real;
- permisos por usuario;
- storage persistente.

### 4. Migrar admin

Mantener UX actual:

- `Hoje`;
- aberto/fechado;
- prato do dia;
- foto opcional;
- aviso;
- preview;
- WhatsApp.

Cambiar backend:

- guardar en DB;
- subir imagen a storage;
- login real para Jose.

### 5. Deploy y dominio

- conectar repo a Vercel;
- configurar env vars;
- deploy preview;
- production deploy;
- conectar dominio.

## Checklist para el cliente

El cliente debe preparar:

- email para GitHub;
- email para Vercel;
- email para Supabase;
- tarjeta/billing;
- dominio o decision de comprar dominio;
- quien tendra acceso editor ademas de Jose.

## Recomendacion practica

Para este proyecto:

1. Hacer que el cliente cree GitHub + Vercel + Supabase.
2. Que nos invite.
3. Migrar el prototipo actual a Next.js + Supabase.
4. Deployar en Vercel dentro de su cuenta.
5. Una vez estable, nosotros quedamos como colaborador GitHub y el cliente mantiene billing.

## Fuentes oficiales revisadas

- Vercel project transfer: https://vercel.com/docs/projects/transferring-projects
- Vercel account/team billing: https://vercel.com/docs/accounts
- Vercel Pro seats: https://vercel.com/docs/plans/pro-plan
- Vercel filesystem writes: https://vercel.com/kb/guide/how-can-i-use-files-in-serverless-functions
- Supabase organization billing: https://supabase.com/docs/guides/platform/billing-on-supabase
- Supabase access control: https://supabase.com/docs/guides/platform/access-control
