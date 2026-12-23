insert into public.site_settings (
  id,
  brand_name,
  short_name,
  whatsapp_phone,
  instagram_handle,
  address,
  regular_hours,
  lunch_price,
  lemonade_price,
  maps_url,
  google_maps_embed,
  seo_title_pt,
  seo_description_pt,
  english_enabled
) values (
  true,
  'Garden Bistrô Vegano',
  'Garden Bistrô',
  '5548991647142',
  'garden.bistro.sitio',
  'R. 2150, 332 - Centro, Balneário Piçarras - SC, 88380-000',
  'Terça a sábado · 12h às 14h30',
  40,
  43,
  'https://www.google.com/maps/search/?api=1&query=Garden%20bistr%C3%B4%20vegano&query_place_id=ChIJzZnu7W_V2JQRBJ3x8InMZ_w',
  'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3562.7848105099765!2d-48.68390352402288!3d-26.751242286477545!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x94d8d56fedee99cd%3A0xfc67cc89f0f19d04!2sGarden%20bistr%C3%B4%20vegano!5e0!3m2!1ses!2sar!4v1783220042883!5m2!1ses!2sar',
  'Garden Bistrô Vegano | Balneário Piçarras',
  'Bistrô vegano com prato do dia no almoço: R$40, ou R$43 com limonada. Reservas pelo WhatsApp em Balneário Piçarras.',
  false
) on conflict (id) do update set
  brand_name = excluded.brand_name,
  short_name = excluded.short_name,
  whatsapp_phone = excluded.whatsapp_phone,
  instagram_handle = excluded.instagram_handle,
  address = excluded.address,
  regular_hours = excluded.regular_hours,
  lunch_price = excluded.lunch_price,
  lemonade_price = excluded.lemonade_price,
  maps_url = excluded.maps_url,
  google_maps_embed = excluded.google_maps_embed,
  seo_title_pt = excluded.seo_title_pt,
  seo_description_pt = excluded.seo_description_pt,
  english_enabled = excluded.english_enabled;

insert into public.daily_menus (
  service_date,
  title_pt,
  description_pt,
  price,
  lemonade_price,
  delivery_status,
  publication_status,
  whatsapp_message_pt,
  published_at
) values (
  current_date,
  'Prato do dia',
  'Bife de proteína de soja e lentilha germinada grelhado, finalizado com chimichurri caseiro. Arroz salteado com legumes, feijão carioca com especiarias, farofa caseira e saladinha com gergelim tostado.',
  40,
  43,
  'consult',
  'published',
  'Olá, Garden! Quero reservar o almoço de hoje.',
  now()
) on conflict (service_date) do update set
  title_pt = excluded.title_pt,
  description_pt = excluded.description_pt,
  price = excluded.price,
  lemonade_price = excluded.lemonade_price,
  delivery_status = excluded.delivery_status,
  publication_status = excluded.publication_status,
  whatsapp_message_pt = excluded.whatsapp_message_pt,
  published_at = excluded.published_at;

insert into public.operation_notices (notice_type, body_pt, is_public, priority)
values (
  'normal',
  'Quando a cozinha não abre ou muda a operação, o aviso sai hoje pelos stories do Instagram.',
  true,
  10
)
on conflict do nothing;

insert into public.operation_state (id, status)
values (true, 'consult')
on conflict (id) do update set status = excluded.status;

insert into public.offerings (id, type, enabled, availability_status, title_pt, body_pt, whatsapp_message_pt, order_position)
values
  ('frozen', 'frozen', true, 'consult', 'Congelados veganos', 'Opções para ter comida vegetal pronta em casa, conforme disponibilidade da cozinha.', 'Olá, Garden! Quero consultar a lista de congelados veganos disponíveis.', 10),
  ('sandwiches', 'sandwiches', true, 'events', 'Sandubas veganos', 'Pães, hambúrgueres e recheios autorais para experiências especiais.', 'Olá, Garden! Vim pelo site e gostaria de falar com vocês.', 20),
  ('special', 'special', true, 'order', 'Pedidos especiais', 'Fale com a cozinha para combinar produções, eventos pequenos ou refeições para grupos.', 'Olá, Garden! Vim pelo site e gostaria de falar com vocês.', 30)
on conflict (id) do update set
  enabled = excluded.enabled,
  availability_status = excluded.availability_status,
  title_pt = excluded.title_pt,
  body_pt = excluded.body_pt,
  whatsapp_message_pt = excluded.whatsapp_message_pt,
  order_position = excluded.order_position;

insert into public.events (slug, enabled, kicker_pt, title_pt, description_pt, publication_status, whatsapp_message_pt)
values
  ('chef-dinners', true, 'Experiência Garden', 'Jantar degustação em passos', 'Menu vegetal autoral para noites especiais, encontros privados e celebrações.', 'published', 'Olá, Garden! Quero saber mais sobre eventos com o chef.'),
  ('retreats', true, 'Parcerias', 'Retiros, práticas e vivências', 'Gastronomia como parte de experiências de bem-estar, arte, música e natureza.', 'published', 'Olá, Garden! Quero saber mais sobre eventos com o chef.')
on conflict (slug) do update set
  enabled = excluded.enabled,
  kicker_pt = excluded.kicker_pt,
  title_pt = excluded.title_pt,
  description_pt = excluded.description_pt,
  publication_status = excluded.publication_status,
  whatsapp_message_pt = excluded.whatsapp_message_pt;
