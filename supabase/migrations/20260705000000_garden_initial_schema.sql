-- Garden Bistrô Vegano production schema.
-- Supabase 2026 note: tables exposed through the Data API need explicit GRANTs
-- in addition to RLS policies.

create extension if not exists pgcrypto;

create type public.profile_role as enum ('admin', 'editor', 'viewer');
create type public.operation_status as enum ('open', 'closed', 'consult');
create type public.publication_status as enum ('draft', 'published', 'soldout', 'archived');
create type public.delivery_status as enum ('consult', 'available', 'unavailable');

create table public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  email text not null,
  display_name text,
  role public.profile_role not null default 'viewer',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.site_settings (
  id boolean primary key default true,
  brand_name text not null default 'Garden Bistrô Vegano',
  short_name text not null default 'Garden Bistrô',
  whatsapp_phone text not null,
  instagram_handle text not null,
  address text not null,
  regular_hours text not null,
  lunch_price integer not null default 40,
  lemonade_price integer not null default 43,
  maps_url text not null,
  google_maps_embed text,
  seo_title_pt text not null,
  seo_description_pt text not null,
  public_language text not null default 'pt-BR',
  english_enabled boolean not null default false,
  updated_at timestamptz not null default now(),
  constraint site_settings_singleton check (id)
);

create table public.daily_menus (
  id uuid primary key default gen_random_uuid(),
  service_date date not null unique,
  title_pt text not null,
  description_pt text not null,
  image_url text,
  image_alt_pt text,
  price integer not null default 40,
  lemonade_price integer not null default 43,
  service_start time not null default '12:00',
  service_end time not null default '14:30',
  delivery_status public.delivery_status not null default 'consult',
  publication_status public.publication_status not null default 'draft',
  whatsapp_message_pt text,
  created_by uuid references public.profiles(id),
  updated_by uuid references public.profiles(id),
  published_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index daily_menus_public_idx on public.daily_menus (service_date desc, published_at desc)
where publication_status in ('published', 'soldout');

create table public.operation_notices (
  id uuid primary key default gen_random_uuid(),
  notice_type text not null default 'normal',
  body_pt text not null,
  starts_at timestamptz,
  ends_at timestamptz,
  is_public boolean not null default true,
  priority integer not null default 0,
  created_by uuid references public.profiles(id),
  updated_by uuid references public.profiles(id),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.operation_state (
  id boolean primary key default true,
  status public.operation_status not null default 'consult',
  notice_id uuid references public.operation_notices(id) on delete set null,
  updated_by uuid references public.profiles(id),
  updated_at timestamptz not null default now(),
  constraint operation_state_singleton check (id)
);

create table public.offerings (
  id text primary key,
  type text not null,
  enabled boolean not null default true,
  availability_status text not null default 'consult',
  title_pt text not null,
  body_pt text not null,
  image_url text,
  whatsapp_message_pt text,
  order_position integer not null default 0,
  updated_by uuid references public.profiles(id),
  updated_at timestamptz not null default now()
);

create table public.events (
  id uuid primary key default gen_random_uuid(),
  slug text unique,
  enabled boolean not null default true,
  kicker_pt text,
  title_pt text not null,
  description_pt text not null,
  event_date date,
  event_time time,
  location text,
  price integer,
  capacity integer,
  reservation_status text not null default 'consult',
  image_url text,
  whatsapp_message_pt text,
  publication_status public.publication_status not null default 'draft',
  updated_by uuid references public.profiles(id),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.media_assets (
  id uuid primary key default gen_random_uuid(),
  file_url text not null,
  storage_path text not null,
  alt_pt text,
  usage text,
  focal_point_x numeric(4, 3),
  focal_point_y numeric(4, 3),
  uploaded_by uuid references public.profiles(id),
  created_at timestamptz not null default now()
);

create table public.audit_log (
  id bigint generated always as identity primary key,
  actor_id uuid references public.profiles(id),
  action text not null,
  entity_type text not null,
  entity_id text not null,
  before jsonb,
  after jsonb,
  created_at timestamptz not null default now()
);

create or replace function public.touch_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

create trigger profiles_touch_updated_at
before update on public.profiles
for each row execute function public.touch_updated_at();

create trigger site_settings_touch_updated_at
before update on public.site_settings
for each row execute function public.touch_updated_at();

create trigger daily_menus_touch_updated_at
before update on public.daily_menus
for each row execute function public.touch_updated_at();

create trigger operation_notices_touch_updated_at
before update on public.operation_notices
for each row execute function public.touch_updated_at();

create trigger operation_state_touch_updated_at
before update on public.operation_state
for each row execute function public.touch_updated_at();

create trigger offerings_touch_updated_at
before update on public.offerings
for each row execute function public.touch_updated_at();

create trigger events_touch_updated_at
before update on public.events
for each row execute function public.touch_updated_at();

alter table public.profiles enable row level security;
alter table public.site_settings enable row level security;
alter table public.daily_menus enable row level security;
alter table public.operation_notices enable row level security;
alter table public.operation_state enable row level security;
alter table public.offerings enable row level security;
alter table public.events enable row level security;
alter table public.media_assets enable row level security;
alter table public.audit_log enable row level security;

grant select on public.site_settings to anon, authenticated;
grant select on public.operation_state to anon, authenticated;
grant select on public.operation_notices to anon, authenticated;
grant select on public.daily_menus to anon, authenticated;
grant select on public.offerings to anon, authenticated;
grant select on public.events to anon, authenticated;
grant select on public.media_assets to anon, authenticated;

grant select on public.profiles to authenticated;
grant insert, update, delete on public.site_settings to authenticated;
grant insert, update, delete on public.operation_state to authenticated;
grant insert, update, delete on public.operation_notices to authenticated;
grant insert, update, delete on public.daily_menus to authenticated;
grant insert, update, delete on public.offerings to authenticated;
grant insert, update, delete on public.events to authenticated;
grant insert, update, delete on public.media_assets to authenticated;
grant insert on public.audit_log to authenticated;
grant usage, select on sequence public.audit_log_id_seq to authenticated;

create policy "profiles can read self"
on public.profiles
for select
to authenticated
using ((select auth.uid()) = id);

create policy "public can read settings"
on public.site_settings
for select
to anon, authenticated
using (true);

create policy "public can read operation state"
on public.operation_state
for select
to anon, authenticated
using (true);

create policy "public can read active notices"
on public.operation_notices
for select
to anon, authenticated
using (
  is_public
  and (starts_at is null or starts_at <= now())
  and (ends_at is null or ends_at >= now())
);

create policy "public can read published menus"
on public.daily_menus
for select
to anon, authenticated
using (publication_status in ('published', 'soldout'));

create policy "public can read enabled offerings"
on public.offerings
for select
to anon, authenticated
using (enabled);

create policy "public can read published events"
on public.events
for select
to anon, authenticated
using (enabled and publication_status = 'published');

create policy "public can read media"
on public.media_assets
for select
to anon, authenticated
using (true);

create policy "editors can read all profiles"
on public.profiles
for select
to authenticated
using (
  exists (
    select 1 from public.profiles p
    where p.id = (select auth.uid())
    and p.role in ('admin', 'editor')
  )
);

create policy "editors can read all menus"
on public.daily_menus
for select
to authenticated
using (
  exists (
    select 1 from public.profiles p
    where p.id = (select auth.uid())
    and p.role in ('admin', 'editor')
  )
);

create policy "editors can write settings"
on public.site_settings
for all
to authenticated
using (
  exists (
    select 1 from public.profiles p
    where p.id = (select auth.uid())
    and p.role in ('admin', 'editor')
  )
)
with check (
  exists (
    select 1 from public.profiles p
    where p.id = (select auth.uid())
    and p.role in ('admin', 'editor')
  )
);

create policy "editors can write operation state"
on public.operation_state
for all
to authenticated
using (
  exists (
    select 1 from public.profiles p
    where p.id = (select auth.uid())
    and p.role in ('admin', 'editor')
  )
)
with check (
  exists (
    select 1 from public.profiles p
    where p.id = (select auth.uid())
    and p.role in ('admin', 'editor')
  )
);

create policy "editors can write notices"
on public.operation_notices
for all
to authenticated
using (
  exists (
    select 1 from public.profiles p
    where p.id = (select auth.uid())
    and p.role in ('admin', 'editor')
  )
)
with check (
  exists (
    select 1 from public.profiles p
    where p.id = (select auth.uid())
    and p.role in ('admin', 'editor')
  )
);

create policy "editors can write menus"
on public.daily_menus
for all
to authenticated
using (
  exists (
    select 1 from public.profiles p
    where p.id = (select auth.uid())
    and p.role in ('admin', 'editor')
  )
)
with check (
  exists (
    select 1 from public.profiles p
    where p.id = (select auth.uid())
    and p.role in ('admin', 'editor')
  )
);

create policy "editors can write offerings"
on public.offerings
for all
to authenticated
using (
  exists (
    select 1 from public.profiles p
    where p.id = (select auth.uid())
    and p.role in ('admin', 'editor')
  )
)
with check (
  exists (
    select 1 from public.profiles p
    where p.id = (select auth.uid())
    and p.role in ('admin', 'editor')
  )
);

create policy "editors can write events"
on public.events
for all
to authenticated
using (
  exists (
    select 1 from public.profiles p
    where p.id = (select auth.uid())
    and p.role in ('admin', 'editor')
  )
)
with check (
  exists (
    select 1 from public.profiles p
    where p.id = (select auth.uid())
    and p.role in ('admin', 'editor')
  )
);

create policy "editors can write media"
on public.media_assets
for all
to authenticated
using (
  exists (
    select 1 from public.profiles p
    where p.id = (select auth.uid())
    and p.role in ('admin', 'editor')
  )
)
with check (
  exists (
    select 1 from public.profiles p
    where p.id = (select auth.uid())
    and p.role in ('admin', 'editor')
  )
);

create policy "editors can insert audit log"
on public.audit_log
for insert
to authenticated
with check (
  exists (
    select 1 from public.profiles p
    where p.id = (select auth.uid())
    and p.role in ('admin', 'editor')
  )
);

insert into storage.buckets (id, name, public)
values ('garden-media', 'garden-media', true)
on conflict (id) do nothing;

create policy "public can read garden media"
on storage.objects
for select
to anon, authenticated
using (bucket_id = 'garden-media');

create policy "editors can upload garden media"
on storage.objects
for insert
to authenticated
with check (
  bucket_id = 'garden-media'
  and exists (
    select 1 from public.profiles p
    where p.id = (select auth.uid())
    and p.role in ('admin', 'editor')
  )
);

create policy "editors can update garden media"
on storage.objects
for update
to authenticated
using (
  bucket_id = 'garden-media'
  and exists (
    select 1 from public.profiles p
    where p.id = (select auth.uid())
    and p.role in ('admin', 'editor')
  )
)
with check (
  bucket_id = 'garden-media'
  and exists (
    select 1 from public.profiles p
    where p.id = (select auth.uid())
    and p.role in ('admin', 'editor')
  )
);

create policy "editors can delete garden media"
on storage.objects
for delete
to authenticated
using (
  bucket_id = 'garden-media'
  and exists (
    select 1 from public.profiles p
    where p.id = (select auth.uid())
    and p.role in ('admin', 'editor')
  )
);
