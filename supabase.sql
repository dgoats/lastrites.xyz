-- Last Rites urn gallery. Paste into Supabase > SQL Editor and press Run.
-- Stores only an urn's shape, ash count and month. No names, no accounts.
-- The public key can read urns (without owner_hash) and write only through the two functions below.
-- Safe to run again.

create extension if not exists pgcrypto with schema extensions;

create table if not exists public.urns (
  id uuid primary key default gen_random_uuid(),
  owner_hash text not null unique,          -- sha256 of a random key kept on the person's device
  p jsonb not null check (jsonb_typeof(p) = 'object' and octet_length(p::text) <= 2000),
  n int not null check (n >= 0 and n <= t),
  t int not null check (t between 1 and 500),
  at text not null check (at ~ '^\d{4}-\d{2}$'),
  created timestamptz not null default now()
);
alter table public.urns enable row level security;
revoke all on public.urns from anon, authenticated;
-- Anyone may read urns, but never owner_hash. Nobody may write the table directly.
grant select (id, p, n, t, at, created) on public.urns to anon, authenticated;
drop policy if exists "anyone can read urns" on public.urns;
create policy "anyone can read urns" on public.urns for select to anon, authenticated using (true);

-- What everyone sees. security_invoker means the view obeys the rules above.
create or replace view public.gallery with (security_invoker = on) as
  select id, p, n, t, at, created from public.urns;
revoke all on public.gallery from anon, authenticated;
grant select on public.gallery to anon, authenticated;

-- Place or update your urn. Returns its public id.
create or replace function public.place_urn(secret text, p jsonb, n int, t int, at text)
returns uuid language plpgsql security definer set search_path = public, extensions as $$
declare h text; rid uuid;
begin
  if secret is null or length(secret) < 32 then raise exception 'bad key'; end if;
  if (select count(*) from public.urns where created > now() - interval '1 minute') > 30 then
    raise exception 'slow down';
  end if;
  h := encode(digest(secret, 'sha256'), 'hex');
  insert into public.urns (owner_hash, p, n, t, at) values (h, p, n, t, at)
  on conflict (owner_hash) do update set p = excluded.p, n = excluded.n, t = excluded.t, at = excluded.at
  returning id into rid;
  return rid;
end $$;

-- Take your urn out (also used by "Delete my data and reset").
create or replace function public.remove_urn(secret text)
returns void language sql security definer set search_path = public, extensions as $$
  delete from public.urns where owner_hash = encode(digest(secret, 'sha256'), 'hex');
$$;

revoke all on function public.place_urn(text, jsonb, int, int, text) from public;
revoke all on function public.remove_urn(text) from public;
grant execute on function public.place_urn(text, jsonb, int, int, text) to anon, authenticated;
grant execute on function public.remove_urn(text) to anon, authenticated;
