-- Page texts that the admin can change from the panel.
--
-- One row per section of the site (the home page opening, the about page, the
-- areas of work, the questions, the contact details, the opening hours). A
-- section without a row is shown with the text written in the code
-- (lib/content-schema.ts), so an empty table changes nothing on the site.
--
-- Everything stored here is shown to visitors, so anyone may read it. Only
-- admins may write, and the site checks every value again before showing it.

create table public.site_content (
  section text primary key check (section in ('home', 'about', 'areas', 'faq', 'contact', 'hours')),
  value jsonb not null check (jsonb_typeof(value) = 'object' and octet_length(value::text) <= 60000),
  updated_at timestamptz not null default now()
);

create function private.touch_site_content()
returns trigger
language plpgsql
set search_path = ''
as $$
begin
  new.updated_at := now();
  return new;
end;
$$;

revoke all on function private.touch_site_content() from public;

create trigger site_content_touch
  before insert or update on public.site_content
  for each row execute function private.touch_site_content();

alter table public.site_content enable row level security;

create policy "Page texts are public"
  on public.site_content for select to anon, authenticated
  using (true);

create policy "Admins add page texts"
  on public.site_content for insert to authenticated
  with check ((select private.is_admin()));

create policy "Admins edit page texts"
  on public.site_content for update to authenticated
  using ((select private.is_admin()))
  with check ((select private.is_admin()));

create policy "Admins reset page texts"
  on public.site_content for delete to authenticated
  using ((select private.is_admin()));

revoke all on public.site_content from public, anon, authenticated;
grant select on public.site_content to anon, authenticated;
grant insert (section, value), delete on public.site_content to authenticated;
grant update (section, value) on public.site_content to authenticated;
