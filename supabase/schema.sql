begin;

create table if not exists public.portfolio_content (
  id text primary key default 'main' check (id = 'main'),
  content jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now()
);

create table if not exists public.portfolio_admins (
  user_id uuid primary key references auth.users(id) on delete cascade,
  created_at timestamptz not null default now()
);

alter table public.portfolio_content enable row level security;
alter table public.portfolio_admins enable row level security;

grant usage on schema public to anon, authenticated;

revoke all on table public.portfolio_content from public, anon, authenticated;
grant select on table public.portfolio_content to anon, authenticated;
grant insert, update on table public.portfolio_content to authenticated;

revoke all on table public.portfolio_admins from public, anon, authenticated;
grant select on table public.portfolio_admins to authenticated;

drop policy if exists "portfolio content is publicly readable"
  on public.portfolio_content;
create policy "portfolio content is publicly readable"
  on public.portfolio_content
  for select
  to anon, authenticated
  using (true);

drop policy if exists "portfolio admins can insert content"
  on public.portfolio_content;
create policy "portfolio admins can insert content"
  on public.portfolio_content
  for insert
  to authenticated
  with check (
    exists (
      select 1
      from public.portfolio_admins
      where user_id = (select auth.uid())
    )
  );

drop policy if exists "portfolio admins can update content"
  on public.portfolio_content;
create policy "portfolio admins can update content"
  on public.portfolio_content
  for update
  to authenticated
  using (
    exists (
      select 1
      from public.portfolio_admins
      where user_id = (select auth.uid())
    )
  )
  with check (
    exists (
      select 1
      from public.portfolio_admins
      where user_id = (select auth.uid())
    )
  );

drop policy if exists "admins can read their own admin record"
  on public.portfolio_admins;
create policy "admins can read their own admin record"
  on public.portfolio_admins
  for select
  to authenticated
  using (user_id = (select auth.uid()));

insert into public.portfolio_content (id, content)
values ('main', '{}'::jsonb)
on conflict (id) do nothing;

commit;
