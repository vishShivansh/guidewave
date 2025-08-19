-- organizations
create table organizations (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  plan text default 'free',
  admin_user_id uuid,
  created_at timestamptz default now()
);

-- users
create table users (
  id uuid primary key default gen_random_uuid(),
  org_id uuid references organizations(id),
  email text,
  role text,
  created_at timestamptz default now()
);

create table steps (
  id uuid primary key default gen_random_uuid(),
  flow_id uuid references flows(id),
  "order" int,
  selector_candidates jsonb,
  action jsonb,
  copy jsonb,
  metadata jsonb,
  confidence_score float,
  created_at timestamptz default now()
);

create table if not exists flows (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  org_id uuid,
  domain_pattern text,
  data jsonb default '{}'::jsonb,
  created_at timestamptz default now()
);

create table if not exists events (
  id uuid primary key default gen_random_uuid(),
  flow_id uuid,
  user_hash text,
  event_type text,
  meta jsonb,
  created_at timestamptz default now()
);

-- create table events (
--   id uuid primary key default gen_random_uuid(),
--   flow_id uuid references flows(id),
--   step_id uuid,
--   user_hash text,
--   event_type text,
--   meta jsonb,
--   created_at timestamptz default now()
-- );

-- flows & steps & events simplified
-- create table flows (
--   id uuid primary key default gen_random_uuid(),
--   org_id uuid references organizations(id),
--   name text,
--   domain_pattern text,
--   targeting_rules jsonb,
--   locale text,
--   created_at timestamptz default now()
-- );
