# Garden Bistro Vegano - Platform Blueprint

Objetivo: construir una plataforma profesional que organice marca, contenido, pedidos y operaciones sin perder el canal natural de conversion actual: WhatsApp.

## Producto Digital Recomendado

Fase 1: microsite operativo propio.
- Home.
- Menu de hoje.
- Congelados.
- Eventos com o Chef.
- Local / Como chegar.
- Sobre o Garden.
- Links inteligentes a WhatsApp.

Fase 2: gestor simple de contenido.
- Crear/editar menu diario.
- Activar/desactivar productos congelados.
- Crear eventos.
- Subir fotos.
- Cambiar horarios/avisos.
- Generar mensajes de WhatsApp.

Detalle actualizado: ver `docs/backoffice-plan.md`.

Fase 3: operacion avanzada.
- Pedidos internos.
- Estado de pedido.
- Reservas.
- Lista de transmision/CRM.
- Stock de congelados.
- Reportes simples.

## Arquitectura de Informacion

```
/
  Hero
  Menu de hoje
  Congelados destacados
  Proximos eventos
  Experiencia Garden
  Localizacao
  Footer

/menu
  Menu de hoje
  Historico opcional
  Eco delivery

/congelados
  Catalogo
  Filtros
  Pedido por WhatsApp

/eventos
  Proximos eventos
  Eventos privados
  Chef em retiros
  Reservas

/local
  Direccion
  Horarios
  Mapa
  Fotos

/sobre
  Historia
  Chef Jose Urdapilleta
  Sitio Tudo e Arte
  Pilares

/admin
  Login
  Dashboard
  Menu diario
  Productos
  Eventos
  Ajustes
```

## Modelo de Datos Inicial

### Settings

- brand_name
- official_handle
- phone_whatsapp
- address
- google_maps_url
- opening_hours
- seo_description
- active_notice

### DailyMenu

- id
- date
- title
- description
- ingredients
- price
- image_url
- availability_status
- delivery_enabled
- glass_jar_return_enabled
- whatsapp_message_template
- published_at

### FrozenProduct

- id
- name
- description
- ingredients
- allergens
- portion_size
- weight
- price
- image_url
- category
- stock_status
- order_position

### Event

- id
- title
- date
- time
- location
- description
- menu_description
- price
- capacity
- reservation_status
- image_url
- whatsapp_message_template

### ContentBlock

- id
- key
- title
- body
- image_url
- status

## Flujos de Usuario

### Cliente quiere almorzar hoy

1. Entra desde Instagram/Google.
2. Ve "Menu de hoje" arriba.
3. Lee plato, horario, precio y disponibilidad.
4. Toca WhatsApp con mensaje prellenado.
5. Recibe confirmacion manual.

### Cliente quiere congelados

1. Entra a "Congelados".
2. Filtra o escanea catalogo.
3. Selecciona productos.
4. El sitio arma mensaje de WhatsApp.
5. El equipo confirma stock y entrega.

### Cliente quiere evento

1. Entra a "Eventos com o Chef".
2. Ve eventos publicos y opcion de evento privado.
3. Completa interes o abre WhatsApp con contexto.
4. El equipo responde con propuesta.

### Turista busca restaurante vegano

1. Llega desde Google/HappyCow.
2. Valida direccion, horarios y fotos.
3. Toca "Como chegar" o "Ver menu de hoje".
4. Convierte en visita o WhatsApp.

## Admin MVP

Pantallas:
- Dashboard: hoy, estado del menu, pedidos por WhatsApp, eventos proximos.
- Menu de hoje: editor rapido.
- Congelados: CRUD simple.
- Eventos: CRUD simple.
- Ajustes: telefono, direccion, horarios, links.

Principios:
- Mobile-first para que Chef Jose pueda operar desde el celular.
- Guardado rapido.
- Publicar/despublicar.
- No requerir checkout al inicio.
- WhatsApp sigue siendo backend humano.
- Prato do dia en PT-BR solamente en el MVP.
- Estado abierto/cerrado marcado manualmente por el restaurante.

## Integraciones

Inicial:
- WhatsApp links con mensajes prellenados.
- Google Maps.
- Instagram.
- SEO local.

Posterior:
- Google Analytics / Plausible.
- Meta Pixel si hay campañas.
- CRM/lista de clientes.
- Email/SMS si el restaurante quiere salir de la dependencia de WhatsApp.
- Pagos online solo cuando el flujo operativo este maduro.

## Prioridades Tecnicas

1. Sitio estatico o semi-estatico con CMS ligero.
2. Performance mobile excelente.
3. SEO local.
4. Admin simple.
5. Assets optimizados.
6. Mensajes WhatsApp parametrizados.

Stack posible:
- Next.js para web + admin.
- Supabase para datos/auth/storage si se necesita backend rapido.
- Vercel para deploy.

Tambien es viable empezar con una web estatica y un archivo JSON/Markdown administrado manualmente, si la prioridad es salir rapido.

## Roadmap

### Sprint 1 - Fundacion

- Confirmar nombre oficial, ubicacion y horarios.
- Conseguir logo fuente y 10-20 fotos.
- Definir contenido base.
- Crear landing con menu de hoje, congelados, eventos y local.

### Sprint 2 - Conversion

- WhatsApp prellenado por flujo.
- SEO local.
- Google Business alineado.
- HappyCow actualizado.
- Linktree reemplazado o simplificado.

### Sprint 3 - Gestion

- Admin para menu diario.
- Admin para congelados.
- Admin para eventos.
- Subida de fotos.

### Sprint 4 - Operacion

- Stock.
- Pedidos.
- Reservas.
- CRM/lista.
- Reportes.

## Riesgos

- Inconsistencia de datos publicos reduce confianza.
- Fotos sin calidad suficiente pueden bajar percepcion de profesionalismo.
- Si el admin es demasiado complejo, no se usara en operacion diaria.
- Si la web no mantiene WhatsApp como canal, puede frenar ventas actuales.

## Decision Recomendada

Construir primero una web operativa con CMS/admin minimo y WhatsApp como conversion principal. El valor no esta en reemplazar el trato humano, sino en ordenar el contenido, precalificar pedidos y facilitar que la gente sepa que hacer ahora.
