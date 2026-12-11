-- Didem Üngör Dörtkol web sitesi: randevu talepleri, blog yazıları, yönetici listesi.
--
-- Access model
--   * The site talks to the database only from the server, with the publishable
--     (anon) key. Nothing here needs the service key.
--   * Visitors can read published posts and nothing else.
--   * A request is stored through submit_appointment_request(), which works only
--     with a secret that the site server holds. Its hash lives in private.settings.
--   * Admins are signed-in users whose confirmed e-mail is in private.admin_emails.
--
-- After running this file, see the README for the two values to insert
-- (the gate hash and the admin e-mail).

create schema if not exists private;
revoke all on schema private from public;
grant usage on schema private to anon, authenticated;

-- ---------------------------------------------------------------------------
-- Private settings. No role other than the owner can read these tables.
-- ---------------------------------------------------------------------------

create table private.settings (
  id boolean primary key default true check (id),
  gate_hash text not null check (gate_hash ~ '^[0-9a-f]{64}$')
);

create table private.admin_emails (
  email text primary key check (email = lower(email))
);

revoke all on private.settings, private.admin_emails from public, anon, authenticated;

-- ---------------------------------------------------------------------------
-- Admin check, used by every policy below.
-- ---------------------------------------------------------------------------

create function private.is_admin()
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (
    select 1
    from auth.users as u
    join private.admin_emails as a on a.email = lower(u.email)
    where u.id = (select auth.uid())
      and u.email_confirmed_at is not null
  );
$$;

revoke all on function private.is_admin() from public, anon;
grant execute on function private.is_admin() to authenticated;

-- Callable from the site so the panel can tell an admin from any other login.
create function public.is_admin()
returns boolean
language sql
stable
security invoker
set search_path = ''
as $$
  select private.is_admin();
$$;

revoke all on function public.is_admin() from public, anon;
grant execute on function public.is_admin() to authenticated;

-- ---------------------------------------------------------------------------
-- Appointment requests
-- ---------------------------------------------------------------------------

create table public.appointment_requests (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  full_name text not null check (char_length(full_name) between 2 and 80),
  phone text not null check (char_length(phone) between 7 and 20),
  email text not null default '' check (char_length(email) <= 120),
  service text not null check (service in ('yetiskin', 'cift', 'belirsiz')),
  preferred_time text not null default '' check (char_length(preferred_time) <= 120),
  note text not null default '' check (char_length(note) <= 600),
  consent_at timestamptz not null default now(),
  status text not null default 'yeni' check (status in ('yeni', 'iletisime_gecildi', 'tamamlandi')),
  -- Keyed hash of the sender's address, kept for one day to limit repeats.
  source_hash text check (source_hash is null or source_hash ~ '^[0-9a-f]{64}$')
);

create index appointment_requests_created_at_idx on public.appointment_requests (created_at desc);
create index appointment_requests_source_idx on public.appointment_requests (source_hash, created_at)
  where source_hash is not null;

alter table public.appointment_requests enable row level security;

create policy "Admins read requests"
  on public.appointment_requests for select to authenticated
  using ((select private.is_admin()));

create policy "Admins update requests"
  on public.appointment_requests for update to authenticated
  using ((select private.is_admin()))
  with check ((select private.is_admin()));

create policy "Admins delete requests"
  on public.appointment_requests for delete to authenticated
  using ((select private.is_admin()));

-- No insert policy: rows are created only by the function below.
revoke all on public.appointment_requests from public, anon, authenticated;
grant select, delete on public.appointment_requests to authenticated;
grant update (status) on public.appointment_requests to authenticated;

create function private.submit_appointment_request(
  p_gate text,
  p_full_name text,
  p_phone text,
  p_email text,
  p_service text,
  p_preferred_time text,
  p_note text,
  p_source_hash text
)
returns void
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_expected text;
begin
  select s.gate_hash into v_expected from private.settings as s where s.id;

  if v_expected is null
     or p_gate is null
     or encode(sha256(convert_to(p_gate, 'UTF8')), 'hex') <> v_expected then
    raise exception 'forbidden' using errcode = '42501';
  end if;

  -- Address hashes are only needed for the hourly limit; drop older ones.
  update public.appointment_requests
     set source_hash = null
   where source_hash is not null
     and created_at < now() - interval '1 day';

  if p_source_hash is not null and (
       select count(*) from public.appointment_requests as r
        where r.source_hash = p_source_hash
          and r.created_at > now() - interval '1 hour'
     ) >= 3 then
    raise exception 'rate_limited' using errcode = 'P0001';
  end if;

  if (
       select count(*) from public.appointment_requests as r
        where r.created_at > now() - interval '1 hour'
     ) >= 40 then
    raise exception 'rate_limited' using errcode = 'P0001';
  end if;

  insert into public.appointment_requests
    (full_name, phone, email, service, preferred_time, note, source_hash)
  values
    (btrim(p_full_name), btrim(p_phone), btrim(coalesce(p_email, '')), p_service,
     btrim(coalesce(p_preferred_time, '')), btrim(coalesce(p_note, '')), p_source_hash);
end;
$$;

revoke all on function private.submit_appointment_request(text, text, text, text, text, text, text, text) from public;
grant execute on function private.submit_appointment_request(text, text, text, text, text, text, text, text) to anon, authenticated;

create function public.submit_appointment_request(
  p_gate text,
  p_full_name text,
  p_phone text,
  p_email text,
  p_service text,
  p_preferred_time text,
  p_note text,
  p_source_hash text
)
returns void
language sql
security invoker
set search_path = ''
as $$
  select private.submit_appointment_request(
    p_gate, p_full_name, p_phone, p_email, p_service, p_preferred_time, p_note, p_source_hash
  );
$$;

revoke all on function public.submit_appointment_request(text, text, text, text, text, text, text, text) from public;
grant execute on function public.submit_appointment_request(text, text, text, text, text, text, text, text) to anon, authenticated;

-- ---------------------------------------------------------------------------
-- Blog posts
-- ---------------------------------------------------------------------------

create table public.posts (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique check (slug ~ '^[a-z0-9]+(-[a-z0-9]+)*$' and char_length(slug) <= 96),
  title text not null check (char_length(title) between 3 and 140),
  excerpt text not null default '' check (char_length(excerpt) <= 320),
  content text not null default '' check (char_length(content) <= 60000),
  published boolean not null default false,
  published_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index posts_published_idx on public.posts (published_at desc) where published;

create function private.touch_post()
returns trigger
language plpgsql
set search_path = ''
as $$
begin
  new.updated_at := now();
  if new.published and new.published_at is null then
    new.published_at := now();
  end if;
  return new;
end;
$$;

revoke all on function private.touch_post() from public;

create trigger posts_touch
  before insert or update on public.posts
  for each row execute function private.touch_post();

alter table public.posts enable row level security;

create policy "Published posts are public"
  on public.posts for select to anon
  using (published);

create policy "Signed-in users read published posts, admins read all"
  on public.posts for select to authenticated
  using (published or (select private.is_admin()));

create policy "Admins add posts"
  on public.posts for insert to authenticated
  with check ((select private.is_admin()));

create policy "Admins edit posts"
  on public.posts for update to authenticated
  using ((select private.is_admin()))
  with check ((select private.is_admin()));

create policy "Admins delete posts"
  on public.posts for delete to authenticated
  using ((select private.is_admin()));

revoke all on public.posts from public, anon, authenticated;
grant select on public.posts to anon;
grant select, insert, delete on public.posts to authenticated;
grant update (slug, title, excerpt, content, published) on public.posts to authenticated;
