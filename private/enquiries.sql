create table if not exists public.enquiries (
 id uuid primary key default gen_random_uuid(),
 received_at timestamptz not null default now(),
 payload jsonb not null
);
alter table public.enquiries enable row level security;
revoke all on public.enquiries from anon, authenticated;
grant insert on public.enquiries to service_role;
