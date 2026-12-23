# Garden Bistro — produccion simple en Cloudflare

Fecha: 2026-07-25

## Decision

La entrega recomendada usa una sola cuenta Cloudflare:

- Static Assets para el sitio y el panel;
- un Worker pequeno para la API;
- D1 para el contenido;
- R2 para las fotos;
- Cloudflare Access con codigo por email para proteger `/admin*`.

No se usa Vercel ni Supabase en produccion.

## Por que

El sitio es comercial, por lo que Vercel Hobby no corresponde a sus terminos de
uso. Supabase Free puede pausar proyectos con poca actividad. Para un restaurante
chico conviene evitar servicios que el dueno tenga que despertar o mantener.

Cloudflare sirve los archivos estaticos sin consumir las solicitudes del Worker.
El plan gratuito del Worker alcanza ampliamente para leer y actualizar un unico
menu, y D1/R2 dejan los datos y las fotos en la misma cuenta.

Referencias oficiales:

- https://developers.cloudflare.com/workers/platform/pricing/
- https://developers.cloudflare.com/d1/reference/time-travel/
- https://developers.cloudflare.com/cloudflare-one/integrations/identity-providers/one-time-pin/
- https://vercel.com/docs/plans/hobby
- https://supabase.com/docs/guides/platform/free-project-pausing

## Experiencia diaria

Jose solo necesita un telefono:

1. Abre el acceso directo `Garden Admin`.
2. Cloudflare envia un codigo a su email cuando la sesion vence.
3. Marca `Aberto`, `Fechado` o `Consultar`.
4. Escribe titulo y descripcion del plato.
5. Opcionalmente elige una foto desde la camara.
6. Toca `Publicar agora`.

Precio, horario, entrega y datos del negocio quedan dentro de secciones
desplegables porque no cambian todos los dias.

Si el menu no fue publicado con la fecha de hoy, el sitio no reutiliza el plato
viejo como si fuera actual. Muestra `Consultar atendimento` y prepara un mensaje
de WhatsApp neutral.

## Propiedad recomendada

La cuenta Cloudflare debe quedar asociada a un email que controle el negocio,
aunque la configuracion inicial se haga desde la computadora del desarrollador.
Jose no necesita entrar al panel tecnico de Cloudflare para operar el menu.

Conviene registrar como minimo:

- email propietario y metodo de recuperacion;
- dominio;
- email autorizado para Garden Admin;
- una segunda persona de recuperacion.

## Publicacion inicial

Requisitos:

- sesion iniciada con `npx wrangler login`;
- dominio agregado a la misma cuenta Cloudflare;
- Cloudflare Zero Trust habilitado.

Crear recursos:

```bash
npx wrangler d1 create garden-bistro
npx wrangler r2 bucket create garden-bistro-media
```

El primer comando devuelve el `database_id`. Reemplazar el placeholder
`replace-with-cloudflare-d1-database-id` en `wrangler.jsonc`.

Aplicar la base:

```bash
npm run cf:db:remote
```

En Zero Trust:

1. Agregar `One-time PIN` como metodo de identidad.
2. Crear una aplicacion self-hosted para `dominio-del-garden/admin*`.
3. Permitir solamente los emails del restaurante y de recuperacion.
4. Copiar el Team Domain y el Application Audience (AUD).
5. Reemplazar ambos placeholders en `wrangler.jsonc`.

Publicar:

```bash
npm run deploy
```

Despues se conecta el dominio al Worker desde `Workers & Pages > garden-bistro
> Settings > Domains & Routes`.

## Respaldo y recuperacion

D1 Free incluye Time Travel de siete dias. La tabla `content_audit` registra
quien publico, cuando y un resumen del cambio. Para una recuperacion de mas
largo plazo se puede exportar D1 periodicamente, pero no hace falta para el
primer lanzamiento.

## Agente o chat

No se recomienda poner un agente en el primer lanzamiento. Para cambiar
`abierto/cerrado` y un plato, un formulario determinista es mas confiable y no
puede interpretar mal un precio o publicar texto inventado.

Si Jose rechaza el panel despues de usarlo unos dias, la segunda etapa mas
simple es un bot de Telegram con botones y foto. Automatizar WhatsApp requiere
configuracion y operacion adicional de Meta, por lo que no cumple el objetivo
de "dejarlo y no preocuparse".

Mientras tanto, el plan de respaldo humano sigue siendo valido: Jose envia el
texto y la foto por WhatsApp al responsable tecnico, que los publica desde el
mismo panel movil.
