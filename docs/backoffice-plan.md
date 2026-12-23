# Garden Bistro Vegano - Backoffice Plan

Fecha: 2026-07-05

## Objetivo

Dar al cliente una herramienta simple para gestionar el sitio publico sin tocar codigo.

El backoffice debe resolver primero la operacion diaria del almuerzo:

- publicar o actualizar el prato do dia;
- marcar si hoy atienden o no;
- mantener precio, horario y promo con limonada;
- subir fotos reales desde el celular cuando las tengan;
- mantener links y mensajes de WhatsApp;
- actualizar eventos y ofertas secundarias cuando existan datos reales.

## Principio de producto

No necesitamos un CMS generico. Necesitamos una consola de operacion diaria para un bistro chico.

La pregunta central del admin es:

> Que tiene que saber el cliente final hoy para decidir y reservar rapido?

## Usuarios del backoffice

### Chef Jose

- Actualiza todo desde el celular.
- Carga plato del dia en portugues.
- Sube foto cuando tiene una buena imagen disponible.
- Publica eventos o cenas.
- Ajusta textos importantes.

### Equipo operativo

- Marca abierto/cerrado.
- Publica aviso del dia.
- Actualiza disponibilidad de congelados o sandubas.

### Admin tecnico

- Ajusta SEO, mapa, telefono, integraciones, permisos y estructura.

## Backoffice MVP

### 1. Login

- Acceso protegido.
- Roles iniciales: `admin`, `editor`, `viewer`.
- Mobile-first: Jose debe poder operar todo desde el celular.

### 2. Dashboard de hoy

Vista principal al entrar:

- estado de hoy: abierto, cerrado, consultar;
- horario visible;
- prato do dia publicado;
- precio del almuerzo: R$40;
- promo almuerzo + limonada: R$43;
- foto publicada, si existe;
- aviso operativo;
- botones rapidos:
  - publicar plato de hoy;
  - duplicar plato anterior;
  - marcar abierto hoy;
  - marcar cerrado hoy;
  - actualizar aviso;
  - ver sitio publico;
  - abrir WhatsApp.

### 3. Editor de prato do dia

Campos:

- fecha;
- titulo;
- descripcion corta;
- descripcion completa;
- ingredientes o acompanamientos;
- foto opcional desde el celular;
- precio base;
- precio con limonada;
- horario;
- delivery disponible: si/no/consultar;
- estado: borrador, publicado, cerrado, agotado;
- mensaje de WhatsApp generado automaticamente.

Reglas:

- si el plato no fue actualizado hoy, el sitio debe evitar parecer desactualizado;
- mostrar fecha de actualizacion;
- permitir publicar sin foto, pero recomendar foto;
- permitir duplicar el ultimo plato para editar rapido.
- no editar traduccion EN en el MVP: el prato do dia se gestiona solo en PT-BR.

### 4. Avisos operativos

Sirve para dias sin atencion o cambios de ultimo momento.

Campos:

- tipo: normal, cerrado, horario especial, entrega limitada, evento;
- texto corto;
- fecha de inicio y fin;
- mostrar en sitio: si/no;
- link a Instagram Stories o perfil.

Nota: hoy los avisos salen por Instagram Stories, pero el sitio puede repetir el aviso importante para no perder conversion.

### 5. Encomendas y congelados

MVP sin catalogo falso.

Campos:

- seccion activa: si/no;
- texto comercial;
- disponibilidad: sob consulta, disponible, pausado;
- lista simple opcional;
- foto o PDF opcional;
- mensaje de WhatsApp.

Cuando el cliente tenga lista real, evolucionar a catalogo con productos, precios y stock.

### 6. Eventos con el chef

Campos:

- titulo;
- fecha;
- horario;
- descripcion;
- imagen;
- cupos;
- precio opcional;
- estado: borrador, publicado, agotado, finalizado;
- CTA y mensaje de WhatsApp.

### 7. Biblioteca de imagenes

- Subir imagen.
- Definir alt text.
- Elegir uso: hero, chef, plato, evento, local, producto.
- Recortar/focal point simple para desktop/mobile.
- Comprimir automaticamente.

### 8. Ajustes del sitio

- nombre publico;
- telefono de WhatsApp;
- Instagram;
- direccion;
- iframe/mapa;
- horarios regulares;
- precios fijos;
- textos base;
- SEO title/description;
- idioma base PT-BR.

## Idioma del MVP

El backoffice MVP no soporta contenido EN.

- El prato do dia se carga solo en portugues.
- Los avisos operativos se cargan solo en portugues.
- Los mensajes de WhatsApp generados desde el admin salen en portugues.
- Si el sitio publico mantiene un selector EN para textos fijos, el contenido operativo del dia no se traduce desde el backoffice en esta etapa.
- La traduccion de platos puede entrar despues como mejora, cuando el flujo diario ya este validado.

## Lo que no entra en el MVP

- checkout online;
- pagos;
- stock detallado;
- delivery con zonas y tarifas;
- CRM/lista de clientes;
- reportes avanzados;
- multiples sucursales;
- automatizacion de Instagram Stories;
- reservas con calendario cerrado.

Esas cosas son buenas, pero no son necesarias para validar el valor.

## Modelo de datos recomendado

### `profiles`

- id;
- email;
- display_name;
- role;
- created_at.

### `site_settings`

- id;
- brand_name;
- whatsapp_phone;
- instagram_handle;
- address;
- google_maps_url;
- google_maps_embed;
- regular_hours;
- lunch_price;
- lunch_lemonade_price;
- seo_title_pt;
- seo_description_pt;
- public_language;
- english_enabled;
- updated_at.

### `daily_menus`

- id;
- service_date;
- title_pt;
- description_pt;
- accompaniments_pt;
- image_id;
- price;
- lemonade_price;
- service_start;
- service_end;
- delivery_status;
- publication_status;
- whatsapp_message_pt;
- published_at;
- updated_by;
- updated_at.

### `operation_notices`

- id;
- notice_type;
- body_pt;
- starts_at;
- ends_at;
- is_public;
- priority;
- updated_by.

### `offerings`

- id;
- type;
- title_pt;
- body_pt;
- availability_status;
- image_id;
- whatsapp_message_pt;
- order_position.

### `events`

- id;
- title_pt;
- description_pt;
- event_date;
- event_time;
- location;
- price;
- capacity;
- reservation_status;
- image_id;
- whatsapp_message_pt;
- publication_status.

### `media_assets`

- id;
- file_url;
- alt_pt;
- usage;
- focal_point_x;
- focal_point_y;
- uploaded_by;
- created_at.

### `audit_log`

- id;
- actor_id;
- action;
- entity_type;
- entity_id;
- before;
- after;
- created_at.

## Arquitectura recomendada

### Recomendacion principal

Una app Next.js con:

- sitio publico;
- `/admin` protegido;
- base de datos;
- auth;
- storage de imagenes;
- deploy en Vercel.

Backend recomendado: Supabase o equivalente con Postgres, Auth y Storage.

Si se usa Supabase:

- RLS desde el dia uno;
- nada de `service_role` en cliente;
- politicas separadas para lectura publica y escritura autenticada;
- storage con permisos por rol;
- auditoria basica de cambios.

### Alternativa mas rapida

Antes del admin completo, convertir el micrositio actual a contenido editable por archivos:

- `content/site.json`;
- `content/daily-menu.json`;
- `content/events.json`;
- `content/offerings.json`.

Esto permite validar el modelo de contenido y despues conectar esos mismos campos a base de datos.

### Alternativa ultra simple

Usar Google Sheets o Airtable como backoffice temporal.

Ventaja: rapido para el cliente.

Riesgo: se vuelve fragil cuando entren fotos, roles, preview, historial y estados de publicacion.

## Flujo editorial ideal

1. El cliente entra a `/admin`.
2. Ve `Hoje` como pantalla principal.
3. Marca abierto/cerrado.
4. Carga plato, foto opcional y aviso si hace falta.
5. Revisa preview.
6. Publica.
7. El sitio publico cambia.
8. Los botones de WhatsApp ya salen con mensaje actualizado.

## Safeguards importantes

- Si no hay plato publicado para hoy, mostrar `consultar prato do dia` en vez de un plato viejo.
- El estado abierto/cerrado lo marca el restaurante manualmente.
- Si el estado es cerrado, el CTA principal cambia a Instagram/WhatsApp de consulta.
- Si falta foto, usar una imagen de ambiente y no un placeholder generico.
- Si el precio cambia, debe actualizarse en un solo lugar.
- Guardar historial de cambios para poder revertir contenido.
- Mostrar ultima actualizacion visible en admin.

## Plan de implementacion

### Sprint 1 - Content contract

- Extraer contenido hardcodeado del micrositio a archivos JSON.
- Definir schemas y validaciones.
- Mantener el sitio visualmente igual.
- Confirmar con el cliente que esos campos alcanzan.
- Definir el contrato inicial solo en PT-BR para contenido operativo.

### Sprint 2 - Base tecnica del admin

- Migrar a una app con rutas publicas y `/admin`.
- Agregar auth.
- Crear layout del dashboard.
- Crear tablas iniciales.
- Crear storage de imagenes.

### Sprint 3 - Operacion diaria

- Dashboard de hoy.
- Editor de prato do dia.
- Avisos operativos.
- Toggle manual abierto/cerrado.
- Preview antes de publicar.
- WhatsApp preview.

### Sprint 4 - Contenido secundario

- Encomendas/congelados.
- Eventos.
- Ajustes del sitio.
- Biblioteca de imagenes.

### Sprint 5 - Pulido cliente

- Roles.
- Auditoria.
- Estados de publicacion.
- Mobile QA.
- Guia corta de uso para el cliente.

## Decisiones cerradas

- Chef Jose actualiza todo desde el celular.
- El prato do dia se gestiona solo en portugues por ahora.
- Fotos desde celular son opcionales, no obligatorias para publicar.
- El estado abierto/cerrado lo marca el restaurante manualmente.

## Preguntas abiertas

1. Hay dominio/deploy decidido o seguimos primero local para presentacion?
2. Eventos y congelados necesitan publicacion ahora o quedan como consulta por WhatsApp?
3. Quien mas, ademas de Jose, necesita acceso editor?

## Decision recomendada

Construir primero el backoffice como una consola diaria:

- Hoy;
- Prato do dia;
- Avisos;
- Fotos;
- WhatsApp;
- Ajustes basicos.

Despues expandir a catalogo, eventos, stock y CRM cuando haya operacion real para sostenerlo.
