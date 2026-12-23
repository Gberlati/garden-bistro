# Garden Bistro Vegano - Worklog

Bitacora viva del trabajo realizado. Mantener este archivo actualizado con avances, fuentes consultadas, decisiones, pendientes y proximo foco.

## 2026-07-05 - Auditoria inicial y base documental

### Objetivo

Construir una base profesional para la futura plataforma de Garden Bistro Vegano: analisis de marca, contenido, colores, sistema de diseno, assets y arquitectura funcional.

### Fuentes revisadas

- Linktree: https://linktr.ee/garden.bistro.vegano
- Instagram: https://www.instagram.com/garden.bistro.sitio
- Google Business/Search: ficha publica de Garden bistro vegano
- HappyCow: https://www.happycow.net/reviews/garden-bistro-vegano-ibiraquera-santa-catarina-493114

### Trabajo realizado

- Se audito Linktree como entry point.
- Se identificaron canales principales: Instagram, WhatsApp, ubicacion, lista de transmision, congelados y eventos con chef.
- Se reviso Instagram para extraer tono, pilares, highlights, tipos de contenido y ofertas.
- Se consulto Google para validar ficha publica, direccion, telefono, horarios y servicios.
- Se reviso HappyCow como referencia externa para publico vegano/turistico.
- Se extrajeron tokens visuales del Linktree.
- Se inventariaron assets publicos detectados.
- Se creo una primera arquitectura de producto para microsite, admin y operaciones futuras.

### Documentos creados

- `README.md`
- `docs/brand-audit.md`
- `docs/design-system.md`
- `docs/platform-blueprint.md`
- `docs/asset-inventory.md`
- `docs/worklog.md`

### Hallazgos clave

- La marca tiene una propuesta fuerte: bistro vegano, naturaleza, encuentro, chef, eco delivery, congelados y experiencias.
- La frase "Além de bistrô, um espaço de encontro" funciona como idea madre de posicionamiento.
- Hay inconsistencias a resolver entre plataformas: nombre, handle, ubicacion y horarios.
- La conversion actual depende de WhatsApp; la plataforma debe ordenar y potenciar ese flujo antes de reemplazarlo.
- El contenido ya sugiere modulos claros: menu diario, congelados, eventos, local, sobre el chef y experiencia Garden.

### Tokens detectados

- Background Linktree: `#976802`
- Button Linktree: `#e29c03`
- Accent/shadow: `#fcbd36`
- Text/social: `#ffffff`
- Tipografias observadas en Linktree: Link Sans Product e Inter.

### Decisiones iniciales

- Documentar todo avance relevante en Markdown dentro de `docs/`.
- Mantener `docs/worklog.md` como bitacora principal.
- Usar `docs/brand-audit.md` para estrategia de marca y contenido.
- Usar `docs/design-system.md` para tokens, UI y direccion visual.
- Usar `docs/platform-blueprint.md` para arquitectura funcional.
- Usar `docs/asset-inventory.md` para assets, fuentes y pendientes visuales.

### Pendientes de validacion

- Confirmar nombre oficial: Garden Bistro Vegano vs Garden Bistrô Vegano.
- Mantener handle oficial confirmado: `garden.bistro.sitio`.
- Confirmar direccion actual: Balneario Picarras vs Ibiraquera.
- Confirmar horarios oficiales.
- Confirmar si se pueden usar fotos de Instagram, HappyCow o terceros en la web.
- Conseguir logo fuente en SVG/PNG alta resolucion.
- Conseguir fotos propias de comida, local, chef, congelados y eco delivery.

### Proximo foco recomendado

Crear una primera version del microsite operativo con:

- Home clara.
- Menu de hoje.
- Congelados.
- Eventos com o Chef.
- Localizacao.
- CTAs de WhatsApp con mensajes prellenados.

## 2026-07-05 - Primer micrositio operativo

### Objetivo

Construir un producto final mostrable para validar direccion visual, contenido, arquitectura de conversion y experiencia mobile.

### Trabajo realizado

- Se creo el micrositio estatico en `site/`.
- Se descargaron assets publicos desde Linktree y HappyCow a `site/assets/images/`.
- Se implemento una home completa con hero, menu, congelados, eventos, localizacion, footer y WhatsApp flotante.
- Se agregaron mensajes prellenados de WhatsApp para contacto general, menu, eventos y congelados.
- Se implemento seleccion interactiva de congelados para armar un mensaje de pedido.
- Se agrego estado de atencion segun dia de la semana y fecha en PT-BR.
- Se documento la entrega en `docs/microsite-build.md`.

### Archivos creados

- `site/index.html`
- `site/styles.css`
- `site/script.js`
- `site/assets/images/garden-logo.jpg`
- `site/assets/images/garden-og.jpg`
- `docs/microsite-build.md`

### Decisiones

- Se mantiene WhatsApp como canal principal de conversion.
- Se evita inventar precios hasta recibir informacion real.
- Se usa PT-BR como idioma base del producto.
- Se usa `Garden Bistrô Vegano` como nombre provisional visible.
- Se usa la direccion y horario mas consistentes con Instagram/Google, pendiente de confirmacion.

### Pendientes

- Verificar visualmente en navegador desktop y mobile.
- Ajustar contenido cuando el cliente confirme nombre, direccion, horarios, menu, congelados y eventos.

### Ajuste por contexto del usuario

El usuario aclaro que los mediodias se comunican como almuerzo de horario estable y precio fijo. Algunos dias no trabajan y avisan por stories de Instagram; queda pendiente confirmar si tambien lo hacen por lista de WhatsApp. Se ajusto el micrositio para reflejar:

- "Almoco do dia" en vez de una carta con precio variable.
- Horario visible de 12h a 14h30.
- "Valor fixo" sin monto hasta confirmacion.
- Bloque "Aviso do dia" para cierres o cambios operativos.

### Verificacion

- Se abrio `site/index.html` en Safari desde archivo local.
- Se verifico desktop: hero, CTAs, atajos, secciones y barra de WhatsApp.
- Se corrigio un bug donde la barra de pedido de congelados aparecia con `0 itens selecionados`.
- Se probo seleccion de congelado: el sitio muestra la barra de pedido y arma el mensaje de WhatsApp.
- Se verifico mobile redimensionando Safari: header compacto, menu colapsado y contenido sin overflow visible en el tramo revisado.
- Se ejecuto `node --check site/script.js` sin errores.
- Playwright/Chrome headless no estan disponibles localmente, por eso no se generaron capturas automaticas.

## 2026-07-05 - Revision de utilidad y foco comercial

### Contexto recibido

El usuario confirmo:

- Almuerzo: R$40.
- Almuerzo con limonada: R$43.
- Avisos operativos salen hoy por Instagram Stories.
- Handle oficial: `garden.bistro.sitio`.
- No hay lista de congelados disponible aun.
- La web debe servir para presentar el producto al cliente.

### Ajustes aplicados

- Hero reposicionado con precio y reserva de almuerzo.
- Menu convertido en "Prato do dia" con precio y promocion visibles.
- CTA principal cambiado a "Reservar almoco".
- Se agrego CTA "Consultar entrega".
- Avisos operativos ajustados a Instagram Stories.
- Congelados dejo de ser catalogo falso y paso a "consultar lista".
- Se agrego `docs/utility-review.md`.

### Decision de producto

El valor principal de la web es convertir la comunicacion diaria de Instagram en reservas de almuerzo. Congelados y eventos quedan como ofertas secundarias hasta tener informacion operativa real.

### Ajuste de mapa

- Se reemplazo el link corto `share.google/...` por una URL explicita de Google Maps Search con el place id `ChIJzZnu7W_V2JQRBJ3x8InMZ_w`.
- Objetivo: asegurar que el boton `Abrir mapa` lleve a una ubicacion/mapa aunque el link corto cambie o expire.
- Se integro el iframe oficial de Google Maps provisto por el usuario en la seccion `Localizacao`.
- Se verifico por GET que el iframe responde `200` y contiene la ficha `Garden bistrô vegano`.

## 2026-07-05 - Ajuste de presentacion al cliente

### Contexto recibido

- La landing debe ser de cara al cliente final.
- No debe mostrar proximos pasos ni conceptos internos.
- `Catalogo editavel` es una capacidad nuestra, no texto comercial.
- Se recibio una foto nocturna del espacio para usar en la web.
- Se pidio una forma de cambiar la web a ingles.

### Ajustes aplicados

- Se agrego `site/assets/images/garden-night-bar.png`.
- El hero ahora usa la foto nocturna del espacio.
- Se elimino de la landing el card interno `Catalogo editavel`.
- La seccion de encomendas quedo con textos comerciales: congelados, sandubas y pedidos especiales.
- Se agrego switch PT/EN en la navegacion.
- Se tradujeron los textos visibles principales y los mensajes de WhatsApp por idioma.

### Pedido de assets

Para mejorar la presentacion visual faltan fotos de platos reales:

- Prato do dia servido en mesa.
- Primer plano de ensalada/acompanhamentos.
- Plato con limonada.
- Sandubas veganos.
- Congelados o empaques reales, si existen.

### Verificacion

- Se abrio `site/index.html` en Safari.
- La foto nocturna aparece como hero principal.
- El switch PT/EN cambio navegacion, hero, menu, CTAs y mensajes de WhatsApp.
- Se volvio a dejar la vista en portugues para la presentacion base al cliente.

## 2026-07-05 - Foto del chef

### Contexto recibido

- El usuario envio una foto horizontal del chef en el jardin del restaurante.
- La indicacion fue usarla si convenia y hacer que quedara bien.

### Ajustes aplicados

- Se optimizo la imagen como `site/assets/images/garden-chef.jpg`.
- Se integro en la franja `Experiencia Garden`, donde refuerza autoría, ambiente y confianza sin competir con el hero ni tapar la venta del almuerzo.
- Se agrego traduccion PT/EN para el atributo `alt` de la imagen.

### Verificacion

- La franja del chef se reviso visualmente en Safari.
- El selector EN/PT mantiene los textos, mensajes de WhatsApp y alt de la foto localizados.
- La vista quedo nuevamente en portugues para presentacion al cliente.

## 2026-07-05 - Plan de backoffice

### Contexto recibido

- El cliente debe poder gestionar el sitio sin tocar codigo.
- Necesitamos definir una herramienta de trabajo interna para operar contenido, fotos, avisos, menu, eventos y ofertas.

### Documento creado

- `docs/backoffice-plan.md`

### Decision de producto

El backoffice debe empezar como consola diaria del restaurante, no como CMS generico. La primera pantalla importante es `Hoje`: prato do dia, estado de atencion, aviso, foto, precio y WhatsApp.

### Decisiones recibidas

- Chef Jose actualiza todo desde el celular.
- El prato do dia se gestiona solo en portugues por ahora.
- Las fotos desde celular son opcionales.
- El estado abierto/cerrado lo marca el restaurante manualmente.

## 2026-07-05 - Backoffice funcional local

### Construido

- `content/garden-content.json` como contrato editable.
- `server.mjs` para servir sitio, admin, API local y subida de imagenes.
- `admin/index.html`, `admin/styles.css`, `admin/app.js` como backoffice mobile-first.
- Conexion del sitio publico al contenido editable.

### Funciones disponibles

- Login local con PIN.
- Dashboard `Hoje`.
- Estado manual: aberto, fechado, consultar.
- Editor de prato do dia en PT-BR.
- Foto opcional con optimizacion previa en el navegador.
- Aviso operativo.
- Ajustes basicos.
- Preview y mensaje de WhatsApp.
- Guardar rascunho o publicar.

### Verificacion

- `npm run check` correcto.
- API local verificada por `curl`.
- Login visual revisado en Safari.
- El entorno no permitio tipear el PIN en Safari desde Computer Use, por lo que el dashboard autenticado se valido por API y revision de codigo.

## 2026-07-05 - Plan de entrega al cliente

### Contexto recibido

- El usuario quiere entregar el proyecto a su amigo cliente.
- Preferencia: el cliente gestiona billing.
- Necesidad: nosotros podemos contribuir sin ser dueños de facturacion.

### Documento creado

- `docs/client-handoff-deploy.md`

### Decision recomendada

El cliente debe ser owner de GitHub, Vercel, Supabase y dominio desde el inicio. Nosotros contribuimos como colaboradores. Para produccion, el backoffice debe migrar de JSON local a DB/storage persistente.

## 2026-07-05 - Migracion production-ready

### Contexto

- El usuario pidio avanzar con la entrega al cliente.
- Preferencia: billing, hosting y datos bajo cuenta del cliente.
- Necesidad: seguir contribuyendo tecnicamente sin ser owner financiero.

### Construido

- App Next.js en `src/app`.
- Sitio publico en `/`.
- Login preparado en `/login`.
- Backoffice preparado en `/admin`.
- Lectura de contenido desde Supabase con fallback local.
- Server actions para guardar contenido, estado operativo, aviso y foto opcional.
- Migracion inicial de Supabase con RLS, grants y storage.
- Seed de contenido Garden.
- `.env.example` con variables de deploy.
- `.gitignore`.
- Documentacion `docs/production-build.md`.

### Decisiones

- EN no se soporta por ahora en platos ni backoffice.
- El estado abierto/cerrado lo marca el restaurante manualmente.
- La foto del plato es opcional.
- El mapa queda embebido y tambien con link directo a Google Maps.
- El prototipo JSON anterior se mantiene con `npm run dev:prototype`.

### Verificacion

- `npm run check` correcto.
- `npm run build` correcto.
- Home revisada en Safari desktop.
- Home revisada en Safari angosto/mobile.
- `/admin` sin credenciales Supabase revisado con pantalla de configuracion pendiente.

## 2026-07-05 - Design review y polish pass

### Alcance

- Revisión aplicada sobre la app Next.js actual: home pública, login y admin.
- El prototipo estático anterior queda sin cambios.

### Ajustes aplicados

- Skip link global y landmarks `main` consistentes.
- Estados hover, active, disabled, focus-visible y reduced motion en controles compartidos.
- Botones de submit con estado loading en login y admin.
- Links de texto subrayados para no depender solo del color.
- Ritmo de espaciado y targets táctiles ajustados en el CSS compartido.
- Validación de entorno Supabase más estricta para que placeholders muestren pantallas de configuración en vez de romper `/login` y `/admin`.

### Verificacion

- `npm run check` correcto.
- `npm run build` correcto.
- `curl` local: `/`, `/login` y `/admin` devuelven 200.
- Contraste principal verificado por ratios: texto, CTAs, avisos y estados pasan WCAG AA.
- Browser plugin solicitado, pero no había target disponible en la sesión para revisión visual automatizada.

## 2026-07-09 - Refresh de experiencia pública

### Objetivo

- Hacer que la web se sienta más natural, clara y confiable para clientes.
- Reforzar el camino desde el menú del día hasta la reserva por WhatsApp.
- Elevar la marca sin perder su calidez artesanal y botánica.

### Ajustes aplicados

- Hero editorial con fotografía real, estado operativo, horario, ubicación y CTA principal.
- Barra de confianza con cocina vegetal, autoría, reserva directa y producto fresco.
- Menú del día reorganizado con fecha legible, precios, modalidades y mensaje de reserva contextual.
- Bloque de experiencia con protagonismo del chef y pilares de hospitalidad.
- Encomendas ampliadas a tres ofertas y eventos presentados con jerarquía propia.
- Localización, mapa, CTA final y footer rediseñados.
- Iconografía SVG de Lucide integrada como lenguaje visual funcional.
- Diseño responsivo renovado con CTA flotante también en móvil.
- Nueva tarjeta social 1200 × 630 alineada con el refresh en `public/og.png`.
- Metadatos Open Graph y X actualizados.

### Verificación

- `npm run check` correcto.
- `npm run build` correcto.
- Home prerenderizada correctamente; `/admin` y `/login` conservan su render dinámico.

## 2026-07-09 - Refinamiento de posicionamiento y conversión

### Decisiones confirmadas

- La acción principal es reservar el almuerzo del día para comer hoy.
- La marca debe sentirse comunitaria, artesanal, hecha a mano y con amor.
- La audiencia prioritaria son residentes locales, personas veganas y quienes buscan comida saludable y natural.
- Portugués será el idioma principal y se proyecta una versión en inglés.
- Dirección, días de atención, WhatsApp y precios actuales están confirmados.
- Los precios continúan gestionándose desde el backoffice.
- Se pedirán más fotografías reales del espacio, platos y comunidad.

### Ajustes aplicados

- Reserva del almuerzo promovida a CTA primario en hero, cierre y acción flotante.
- Copy principal reescrito alrededor de comida hecha a mano y comunidad.
- Señales de confianza ajustadas a producto vegetal, preparación diaria, comunidad y atención directa.
- Bloque de experiencia orientado a recetas manuales, ingredientes reales y encuentros.
- Acceso destacado a la ficha de Google para consultar fotos, opiniones e información pública sin mostrar métricas no verificadas.

## 2026-07-09 - Detalle botánico y nueva fotografía

### Ajustes aplicados

- Nueva fotografía real del plato integrada como imagen predeterminada del menú diario.
- Las imágenes publicadas desde el backoffice conservan prioridad sobre la foto predeterminada.
- Motivo SVG de hojas aplicado con baja opacidad en fondos claros y verde oscuro.
- Hovers y sombras reducidos para una respuesta visual más calmada.
- Radios de botones y CTA reducidos para un acabado menos redondeado.
- Acentos degradados de secciones oscuras suavizados.

## 2026-07-25 - Entrega gratuita en Cloudflare

### Decision

- Produccion pasa a una sola cuenta Cloudflare.
- Sitio y panel se sirven como Static Assets.
- Worker pequeno para lectura, publicacion y fotos.
- D1 para contenido y auditoria.
- R2 para fotos.
- Cloudflare Access con OTP por email para proteger `/admin*`.
- Next.js + Supabase queda como referencia, no como runtime de produccion.

### Ajustes aplicados

- Build especifico `npm run build:cloudflare`.
- Worker compatible con el plan gratuito y bundle pequeno.
- Panel sin PIN propio; la identidad se verifica con el JWT de Access.
- Foto comprimida en el telefono y subida como binario a R2.
- Precio, horario y entrega movidos a ajustes desplegables.
- Menu del formulario preparado automaticamente con la fecha de hoy.
- Proteccion contra plato desactualizado en el sitio publico.
- Lucide queda empaquetado localmente y ya no depende de un CDN externo.
- Guia de propiedad, configuracion y deploy en `docs/cloudflare-production.md`.

### Verificacion

- `npm run check` correcto.
- `npm run build:cloudflare` correcto.
- Migracion D1 local aplicada.
- Dry-run de Wrangler: Worker 56.10 KiB, 13.32 KiB comprimido.
- Sitio y panel devolvieron HTTP 200.
- Publicacion local en D1 verificada.
- Subida y lectura de foto R2 verificadas.
- `npm audit --omit=dev`: cero vulnerabilidades de produccion.

### Bloqueo externo

- Wrangler no tiene una sesion Cloudflare iniciada.
- Falta elegir la cuenta propietaria, iniciar sesion y configurar dominio/Access
  para obtener la URL publica final.
