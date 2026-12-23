create table if not exists content_state (
  id integer primary key check (id = 1),
  content_json text not null,
  updated_at text not null,
  updated_by text not null
);

create table if not exists content_audit (
  id integer primary key autoincrement,
  action text not null,
  summary_json text not null,
  actor_email text not null,
  created_at text not null
);

create index if not exists content_audit_created_at_idx
on content_audit (created_at desc);
