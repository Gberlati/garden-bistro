# Garden Bistro Vegano - Design System Inicial

Este sistema parte de los assets y colores publicos observados en Linktree e Instagram. Es una base inicial; debe validarse con archivos originales del logo, fotos del local y menus reales.

## Direccion Visual

La marca se percibe calida, natural y artesanal. La base actual usa amarillo/ocre como senal dominante, blanco para texto y verde como acento vegetal. Instagram suma fotografia de madera, plantas, comida casera, luz natural y piezas con escritura manual.

Objetivo visual:
- Profesionalizar sin perder calidez.
- Mantener la energia solar del logo, pero equilibrarla con verdes, neutros y fotografias reales.
- Evitar que todo sea amarillo. El amarillo debe ser acento de marca y CTA, no unico lenguaje.

## Tokens de Color

Tokens extraidos del Linktree:

```css
:root {
  --garden-linktree-bg: #976802;
  --garden-linktree-button: #e29c03;
  --garden-linktree-button-shadow: #fcbd36;
  --garden-linktree-text: #ffffff;
}
```

Paleta recomendada para producto:

```css
:root {
  --color-sun-500: #e29c03;
  --color-sun-600: #b77a00;
  --color-earth-700: #5f4215;
  --color-earth-900: #2f2618;
  --color-leaf-500: #6f9f2f;
  --color-leaf-700: #365f24;
  --color-herb-100: #edf5dd;
  --color-rice-50: #fbfaf4;
  --color-paper-100: #f4efe4;
  --color-charcoal-900: #1f241d;
  --color-white: #ffffff;
}
```

Uso:
- CTA principal: `--color-sun-500`.
- Texto principal: `--color-charcoal-900`.
- Fondos: `--color-rice-50` y `--color-paper-100`.
- Secciones naturaleza/eventos: `--color-leaf-700`.
- Microacento: `--color-leaf-500`.
- Fondos oscuros puntuales: `--color-earth-900`.

## Accesibilidad de Color

El combo actual de Linktree `#e29c03` con texto blanco puede ser justo para lectura pequena. En la plataforma:
- Botones amarillos deben usar texto oscuro (`#1f241d`) si el tamano es pequeno.
- Texto blanco sobre amarillo solo para titulares grandes o overlays controlados.
- Usar verde oscuro o tierra para CTAs secundarios con texto blanco.

## Tipografia

Observado en Linktree:
- Primaria: Link Sans Product.
- Secundaria: Inter.

Recomendacion web:
- UI y cuerpo: Inter, system-ui, sans-serif.
- Titulares: una serif humana o una sans calida si se consigue licencia apropiada.
- Logo/script: mantener solo en el asset del logo o frases cortas, no usar script para UI.

Stack inicial:

```css
--font-ui: Inter, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
--font-display: Inter, system-ui, sans-serif;
```

## Logo

Estado observado:
- Logo circular amarillo/naranja.
- Wordmark "Garden" en escritura manual blanca.
- Brote verde sobre la palabra.
- "Bistro" pequeno como complemento.

Necesidades:
- Conseguir logo fuente en SVG o PNG alta resolucion.
- Version horizontal para header.
- Version circular para avatar/favicon.
- Version monocromatica para fondos oscuros.
- Definir si el nombre oficial lleva acento: Bistro o Bistrô.

## Fotografia

Estilo recomendado:
- Comida real, cerca, sin exceso de filtros.
- Luz natural.
- Espacio abierto: madera, plantas, mesas, gente compartiendo.
- Chef Jose como figura de confianza.
- Envases de vidrio para eco delivery.
- Congelados fotografiados con empaque/porcion/contexto.

Evitar:
- Fotos muy oscuras.
- Overlays con mucho texto sobre comida.
- Stock photos.
- Composiciones demasiado genericas de "healthy food".

## Componentes Base

### Header

Elementos:
- Logo.
- Navegacion: Menu, Congelados, Eventos, Local, Sobre.
- CTA: WhatsApp o "Ver menu de hoje".

### Hero

Debe responder en 5 segundos:
- Que es.
- Donde esta.
- Que puedo hacer ahora.

Estructura:
- Imagen real del espacio/comida.
- H1 directo: "Garden Bistro Vegano".
- Subcopy: "Almoco diario, sandubas, congelados e experiencias com chef em Balneario Picarras."
- CTA principal: "Ver menu de hoje".
- CTA secundario: "Como chegar".

### Menu de Hoje

Campos:
- Fecha.
- Plato principal.
- Ingredientes.
- Acompaniamientos.
- Precio.
- Disponibilidad.
- Foto.
- Retiro / entrega / eco delivery.
- CTA WhatsApp con mensaje prellenado.

### Card de Producto Congelado

Campos:
- Nombre.
- Foto.
- Categoria.
- Ingredientes.
- Porciones.
- Peso.
- Precio.
- Alérgenos.
- Conservacion.
- Estado disponible/agotado.

### Card de Evento

Campos:
- Titulo.
- Fecha y hora.
- Lugar.
- Descripcion corta.
- Menu o experiencia.
- Cupos.
- Precio/reserva.
- CTA "Reservar".

### Bloque Local

Elementos:
- Direccion confirmada.
- Horarios confirmados.
- Google Maps embed.
- Fotos del espacio.
- Info de estacionamiento/acceso si aplica.

### WhatsApp CTA

Variantes:
- Menu diario.
- Congelados.
- Eventos.
- Consulta general.

Cada CTA debe usar mensaje prellenado especifico.

## Iconografia

Usar iconos simples y funcionales:
- Leaf: vegano/natural.
- MapPin: ubicacion.
- Clock: horarios.
- MessageCircle: WhatsApp.
- Calendar: eventos.
- Package: congelados.
- Utensils: menu.
- Recycle: eco delivery.

## UI Guidelines

Radio:
- 8px para cards y paneles.
- 999px solo para pills o botones compactos, no para toda la interfaz.

Sombras:
- Suaves, muy limitadas.
- Priorizar separacion por color/fondo y borde.

Layout:
- Mobile-first.
- CTA sticky en mobile para "Ver menu" o WhatsApp.
- Secciones completas, no cards anidadas.
- Cards solo para items repetidos: platos, productos, eventos.

## Idioma

La marca opera en portugues brasileño. La plataforma principal deberia estar en PT-BR. Para publico turistico se puede sumar EN/ES luego, pero no mezclar idiomas dentro del primer flujo.

Decision recomendada:
- PT-BR como idioma base.
- SEO local en portugues.
- Version EN/ES futura si hay demanda turistica.

