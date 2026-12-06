-- AqlPlus student accounts and purchase records
-- Run this migration in Supabase SQL Editor as the project owner.

create sequence if not exists public.aqlplus_student_number_seq start with 100001;

create or replace function public.aqlplus_is_admin()
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1
    from public.profiles
    where id = auth.uid()
      and role = 'admin'
      and account_status = 'active'
  );
$$;

revoke all on function public.aqlplus_is_admin() from public;
grant execute on function public.aqlplus_is_admin() to authenticated;

create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  public_id text not null unique default (
    'AQL-' || lpad(nextval('public.aqlplus_student_number_seq')::text, 6, '0')
  ),
  email text,
  display_name text not null default '',
  role text not null default 'student' check (role in ('student', 'admin')),
  account_status text not null default 'active' check (account_status in ('active', 'blocked')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists profiles_created_at_idx on public.profiles (created_at desc);
create index if not exists profiles_public_id_idx on public.profiles (public_id);

create or replace function public.aqlplus_create_profile()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  insert into public.profiles (id, email, display_name)
  values (
    new.id,
    new.email,
    coalesce(new.raw_user_meta_data ->> 'display_name', '')
  )
  on conflict (id) do update
    set email = excluded.email;
  return new;
end;
$$;

drop trigger if exists aqlplus_auth_user_created on auth.users;
create trigger aqlplus_auth_user_created
  after insert on auth.users
  for each row execute procedure public.aqlplus_create_profile();

create table if not exists public.purchases (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  book_id text not null,
  book_title text not null default '',
  amount numeric(12, 2) not null check (amount >= 0),
  currency text not null default 'TJS' check (currency = 'TJS'),
  status text not null default 'pending' check (status in ('pending', 'paid', 'failed', 'refunded')),
  created_at timestamptz not null default now(),
  paid_at timestamptz
);

create index if not exists purchases_user_created_idx on public.purchases (user_id, created_at desc);
create index if not exists purchases_book_id_idx on public.purchases (book_id);

alter table public.profiles enable row level security;
alter table public.purchases enable row level security;

grant select, update on public.profiles to authenticated;
grant select, insert on public.purchases to authenticated;

drop policy if exists "Students can read own profile" on public.profiles;
create policy "Students can read own profile"
  on public.profiles for select to authenticated
  using (id = auth.uid() or public.aqlplus_is_admin());

drop policy if exists "Admins can update profiles" on public.profiles;
create policy "Admins can update profiles"
  on public.profiles for update to authenticated
  using (public.aqlplus_is_admin())
  with check (public.aqlplus_is_admin());

drop policy if exists "Students can read own purchases" on public.purchases;
create policy "Students can read own purchases"
  on public.purchases for select to authenticated
  using (user_id = auth.uid() or public.aqlplus_is_admin());

drop policy if exists "Students can create pending purchases" on public.purchases;
create policy "Students can create pending purchases"
  on public.purchases for insert to authenticated
  with check (
    user_id = auth.uid()
    and status = 'pending'
    and paid_at is null
  );

-- Deliberately no student UPDATE policy on purchases:
-- a browser must never be able to mark an order as paid.
