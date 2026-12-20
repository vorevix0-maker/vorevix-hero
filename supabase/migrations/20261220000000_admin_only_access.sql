-- Restrict lead data and blog publishing to named admins.
--
-- Before this migration any signed-in Supabase user could read every contact
-- message and newsletter subscriber. With public sign-ups enabled, that means
-- anyone could create an account and read the leads.
--
-- BEFORE RUNNING: replace REPLACE_WITH_ADMIN_EMAIL below with the email you
-- use to sign in to /dashboard. The migration aborts if you forget.
-- Also turn off public sign-ups: Authentication > Sign In / Providers >
-- "Allow new users to sign up" = off.

create table if not exists public.admins (
  email text primary key
);

alter table public.admins enable row level security;
-- No policies on purpose: only the service role (Supabase dashboard) can
-- read or change the admin list.

insert into public.admins (email)
values (lower('REPLACE_WITH_ADMIN_EMAIL'))
on conflict (email) do nothing;

do $$
begin
  if exists (select 1 from public.admins where email like 'replace_with_%') then
    raise exception 'Set your admin email in this migration before running it.';
  end if;
end
$$;

create or replace function public.is_admin()
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1
    from public.admins
    where email = lower(auth.jwt() ->> 'email')
  );
$$;

revoke all on function public.is_admin() from public;
grant execute on function public.is_admin() to authenticated;

-- Contact messages: anyone may submit, only admins may read.
drop policy if exists "Authenticated users can read contact messages" on public.contact_messages;
drop policy if exists "Admins can read contact messages" on public.contact_messages;
create policy "Admins can read contact messages"
  on public.contact_messages
  for select
  to authenticated
  using (public.is_admin());

-- Newsletter subscribers: anyone may subscribe, only admins may read.
drop policy if exists "Authenticated users can read newsletter subscribers" on public.newsletter_subscribers;
drop policy if exists "Admins can read newsletter subscribers" on public.newsletter_subscribers;
create policy "Admins can read newsletter subscribers"
  on public.newsletter_subscribers
  for select
  to authenticated
  using (public.is_admin());

-- Blogs: the table was created in the dashboard, so its write policies are
-- not in this repo. Replace every INSERT/UPDATE/DELETE/ALL policy with
-- admin-only ones. Public read policies are left untouched.
do $$
declare
  existing record;
begin
  if to_regclass('public.blogs') is null then
    return;
  end if;

  alter table public.blogs enable row level security;

  for existing in
    select policyname
    from pg_policies
    where schemaname = 'public'
      and tablename = 'blogs'
      and cmd in ('INSERT', 'UPDATE', 'DELETE', 'ALL')
  loop
    execute format('drop policy %I on public.blogs', existing.policyname);
  end loop;

  create policy "Admins can insert blogs"
    on public.blogs for insert to authenticated
    with check (public.is_admin());

  create policy "Admins can update blogs"
    on public.blogs for update to authenticated
    using (public.is_admin())
    with check (public.is_admin());

  create policy "Admins can delete blogs"
    on public.blogs for delete to authenticated
    using (public.is_admin());

  if not exists (
    select 1 from pg_policies
    where schemaname = 'public' and tablename = 'blogs' and cmd = 'SELECT'
  ) then
    create policy "Anyone can read blogs"
      on public.blogs for select to anon, authenticated
      using (true);
  end if;
end
$$;

-- Not covered here: the "blog-images" storage bucket. Check its policies in
-- Storage > Policies and limit uploads/deletes to public.is_admin() as well.
