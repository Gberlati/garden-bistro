# Garden Bistro Vegano - Microsite Build

Fecha: 2026-07-05

## Objetivo

Construir un primer micrositio operativo y mostrable para Garden Bistro Vegano, basado en la auditoria de marca, el sistema de diseno inicial y el blueprint de plataforma.

## Tipo de entrega

Micrositio estatico en:

- `site/index.html`
- `site/styles.css`
- `site/script.js`
- `site/assets/images/`

Se eligio una implementacion estatica para validar marca, contenido y conversion rapidamente antes de sumar CMS/admin.

## Contenido incluido

- Hero con imagen real del local y posicionamiento.
- CTAs principales: menu de hoje y WhatsApp.
- Atajos a almoco, congelados, eventos y localizacion.
- Seccion "Prato do dia" con foco en reserva de almuerzo.
- Seccion de almuerzo ajustada a comunicacion real: mediodia, horario estable, valor fijo y aviso cuando no abren.
- Seccion "Experiencia Garden" con frase madre de marca.
- Congelados como consulta secundaria hasta tener lista real.
- Seccion de eventos con chef.
- Seccion de localizacion con direccion, horarios, telefono e Instagram.
- Footer y boton flotante de WhatsApp.

## Assets usados

- `site/assets/images/garden-logo.jpg`: avatar/logo publico de Linktree.
- `site/assets/images/garden-og.jpg`: imagen OG publica de Linktree.
- `site/assets/images/garden-night-bar.png`: foto enviada por el usuario para hero principal.
- `site/assets/images/garden-chef.jpg`: foto actual del chef en el jardin.

## Decisiones de contenido

- Idioma del micrositio: PT-BR.
- Nombre usado: Garden Bistrô Vegano.
- Handle oficial visible: `@garden.bistro.sitio`.
- Direccion usada: R. 2150, 332 - Centro, Balneario Picarras - SC, 88380-000.
- URL de mapa: Google Maps Search con `query_place_id=ChIJzZnu7W_V2JQRBJ3x8InMZ_w`, evitando depender del link corto de Google.
- Mapa embebido: iframe oficial de Google Maps provisto por el usuario para `Garden bistrô vegano`.
- Telefono usado: +55 48 99164-7142.
- Horario usado: terca a sabado, 12h a 14h30.
- Valor del almuerzo: R$40.
- Promocion almuerzo + limonada: R$43.
- WhatsApp queda como conversion principal.
- Cuando no trabajan, el aviso sale hoy por Instagram Stories.
- La landing no muestra roadmap, proximos pasos ni conceptos internos como catalogo editable.
- Se agrego selector PT/EN para presentar la web tambien a visitantes internacionales.

## Funcionalidad

- Links de WhatsApp con mensajes prellenados para:
  - contacto general;
  - reservar almuerzo;
  - consultar entrega;
  - consultar congelados;
  - eventos;
- Selector de idioma PT/EN con textos visibles y mensajes de WhatsApp localizados.
- Fecha actual en PT-BR.
- Estado de atencion segun dia de la semana.
- Navegacion mobile.

## Verificacion

- `node --check site/script.js` correcto.
- Cobertura de traduccion: 70 claves `data-i18n`, sin faltantes detectados.
- Revisión visual en Safari: hero cargado, layout superior estable, selector EN/PT funcional.
- Boton de mapa: URL externa a Google Maps con place id confirmado.

## Preguntas pendientes para el cliente

1. Nombre oficial escrito: Garden Bistro Vegano o Garden Bistrô Vegano?
2. Direccion oficial actual: Balneario Picarras o Ibiraquera?
3. Dias exactos de atencion normal.
4. Menu real de hoy o menu base para mostrar.
5. Lista real de congelados con precios, pesos, ingredientes y alergenos.
6. Proximos eventos con fechas, precio/cupos y descripcion.
7. Confirmar derechos de uso de fotos publicas o enviar fotos propias.
8. Hay entrega activa? En que radio y condiciones?
9. Cual es el mensaje de marca preferido: mas gastronomico, mas bienestar o mas turistico?
