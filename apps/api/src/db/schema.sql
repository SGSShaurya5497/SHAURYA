-- ============================================================
-- Tessella — PostgreSQL schema (Prisma-compatible reference)
-- Source of truth: apps/api/prisma/schema.prisma
-- ============================================================

create extension if not exists "pgcrypto";

do $$ begin
  create type plan_type as enum ('starter', 'growth', 'enterprise');
exception
  when duplicate_object then null;
end $$;

do $$ begin
  create type category_type as enum ('marble', 'granite', 'tile', 'quartz');
exception
  when duplicate_object then null;
end $$;

do $$ begin
  create type event_type as enum ('open', 'visualize', 'download', 'share');
exception
  when duplicate_object then null;
end $$;

create table if not exists brands (
  id                     uuid        primary key default gen_random_uuid(),
  name                   text        not null,
  email                  text        not null unique,
  password_hash          text        not null,
  plan                   plan_type   not null default 'starter',
  stripe_customer_id     text,
  stripe_subscription_id text,
  auth_user_id           uuid        not null default gen_random_uuid(),
  created_at             timestamptz not null default now(),
  updated_at             timestamptz not null default now()
);

create or replace function update_updated_at()
returns trigger language plpgsql as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

drop trigger if exists brands_updated_at on brands;
create trigger brands_updated_at
  before update on brands
  for each row execute procedure update_updated_at();

create table if not exists api_keys (
  id            uuid         primary key default gen_random_uuid(),
  brand_id      uuid         not null references brands(id) on delete cascade,
  key           varchar(64)  not null unique,
  usage_count   int          not null default 0,
  monthly_limit int          not null default 50,
  last_used     timestamptz,
  created_at    timestamptz  not null default now()
);

create table if not exists slabs (
  id                    uuid          primary key default gen_random_uuid(),
  brand_id              uuid          not null references brands(id) on delete cascade,
  name                  text          not null,
  category              category_type not null,
  sku                   text          not null,
  image_url             text          not null,
  cloudinary_public_id  text,
  active                boolean       not null default true,
  created_at            timestamptz   not null default now()
);

create table if not exists visualizations (
  id                 uuid        primary key default gen_random_uuid(),
  brand_id           uuid        not null references brands(id) on delete cascade,
  slab_id            uuid        references slabs(id) on delete set null,
  output_url         text,
  processing_time_ms int,
  widget_session_id  text,
  created_at         timestamptz not null default now()
);

create table if not exists widget_events (
  id         uuid        primary key default gen_random_uuid(),
  brand_id   uuid        not null references brands(id) on delete cascade,
  event      event_type  not null,
  session_id text,
  timestamp  timestamptz not null default now(),
  metadata   jsonb,
  created_at timestamptz not null default now()
);

create index if not exists idx_api_keys_brand_id     on api_keys(brand_id);
create index if not exists idx_api_keys_key          on api_keys(key);
create index if not exists idx_slabs_brand_id        on slabs(brand_id);
create index if not exists idx_slabs_brand_active    on slabs(brand_id, active);
create index if not exists idx_visualizations_brand  on visualizations(brand_id);
create index if not exists idx_visualizations_time   on visualizations(created_at desc);
create index if not exists idx_widget_events_brand   on widget_events(brand_id);
create index if not exists idx_widget_events_session on widget_events(session_id);
