-- =========================================
-- M1 SQL (REVISADO E CONSISTENTE)
-- Auth + Profiles + Clientes + App Config
-- + Trigger profile auto + RLS seguro
-- =========================================

-- 0) Extensões úteis (uuid)
create extension if not exists "uuid-ossp";

-- 1) Tabela de perfis (role do usuário)
create table if not exists public.profiles (
  user_id uuid primary key references auth.users(id) on delete cascade,
  role text not null check (role in ('admin','maquiadora','secretaria','cliente')) default 'cliente',
  nome text,
  telefone text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- 2) Clientes (dados do cliente; pode existir sem login no começo)
create table if not exists public.clientes (
  id uuid primary key default uuid_generate_v4(),
  user_id uuid unique references auth.users(id) on delete set null, -- quando a cliente tem login
  nome text not null,
  telefone text,
  email text,
  data_nascimento date,
  status text not null default 'ativo' check (status in ('ativo','bloqueado','anonimizado')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- Bolt: Otimiza listagem por data de criação (usado em listClientes)
create index if not exists idx_clientes_created_at_desc
on public.clientes(created_at desc);

-- 3) Config do app (1 maquiadora apenas)
create table if not exists public.app_config (
  id int primary key default 1,
  maquiadora_user_id uuid references auth.users(id) on delete set null,
  nome_studio text,
  telefone text,
  whatsapp text,
  endereco text,
  created_at timestamptz not null default now()
);

insert into public.app_config (id)
values (1)
on conflict (id) do nothing;

-- 4) Atualiza updated_at automaticamente
create or replace function public.set_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

drop trigger if exists trg_profiles_updated_at on public.profiles;
create trigger trg_profiles_updated_at
before update on public.profiles
for each row execute function public.set_updated_at();

drop trigger if exists trg_clientes_updated_at on public.clientes;
create trigger trg_clientes_updated_at
before update on public.clientes
for each row execute function public.set_updated_at();

-- 5) Trigger: ao criar user no Auth, cria profile automaticamente como "cliente"
-- (boa prática: travar search_path)
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  insert into public.profiles (user_id, role, nome)
  values (new.id, 'cliente', coalesce(new.raw_user_meta_data->>'nome', null))
  on conflict (user_id) do nothing;
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
after insert on auth.users
for each row execute function public.handle_new_user();

-- 6) Funções de autorização (evita depender de profiles com RLS dentro da policy)
create or replace function public.current_role()
returns text
language sql
security definer
set search_path = public
as $$
  select role from public.profiles where user_id = auth.uid();
$$;

create or replace function public.is_staff()
returns boolean
language sql
security definer
set search_path = public
as $$
  select coalesce(public.current_role() in ('admin','maquiadora','secretaria'), false);
$$;

create or replace function public.is_admin_or_maquiadora()
returns boolean
language sql
security definer
set search_path = public
as $$
  select coalesce(public.current_role() in ('admin','maquiadora'), false);
$$;

-- 7) RLS
alter table public.profiles enable row level security;
alter table public.clientes enable row level security;
alter table public.app_config enable row level security;

-- 7.1) PROFILES policies
drop policy if exists "profiles_select_own" on public.profiles;
create policy "profiles_select_own"
on public.profiles for select
using (auth.uid() = user_id);

drop policy if exists "profiles_update_own" on public.profiles;
create policy "profiles_update_own"
on public.profiles for update
using (auth.uid() = user_id)
with check (auth.uid() = user_id);

-- (opcional útil) staff pode ler profiles
drop policy if exists "profiles_select_staff" on public.profiles;
create policy "profiles_select_staff"
on public.profiles for select
using (public.is_staff());

-- 7.2) CLIENTES policies
-- Cliente (logada) pode ver/editar só seu registro (via user_id)
drop policy if exists "clientes_select_own" on public.clientes;
create policy "clientes_select_own"
on public.clientes for select
using (auth.uid() = user_id);

drop policy if exists "clientes_update_own" on public.clientes;
create policy "clientes_update_own"
on public.clientes for update
using (auth.uid() = user_id)
with check (auth.uid() = user_id);

-- Staff: pode ver/cadastrar/editar clientes (M1)
drop policy if exists "clientes_select_staff" on public.clientes;
create policy "clientes_select_staff"
on public.clientes for select
using (public.is_staff());

drop policy if exists "clientes_insert_staff" on public.clientes;
create policy "clientes_insert_staff"
on public.clientes for insert
with check (public.is_staff());

drop policy if exists "clientes_update_staff" on public.clientes;
create policy "clientes_update_staff"
on public.clientes for update
using (public.is_staff())
with check (public.is_staff());

-- 7.3) APP_CONFIG policies
drop policy if exists "app_config_select_staff" on public.app_config;
create policy "app_config_select_staff"
on public.app_config for select
using (public.is_staff());

drop policy if exists "app_config_update_admin_or_maquiadora" on public.app_config;
create policy "app_config_update_admin_or_maquiadora"
on public.app_config for update
using (public.is_admin_or_maquiadora())
with check (public.is_admin_or_maquiadora());
