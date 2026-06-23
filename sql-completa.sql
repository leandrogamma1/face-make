-- =========================================
-- EXTENSÕES
-- =========================================

create extension if not exists "pgcrypto";
create extension if not exists "citext";

-- =========================================
-- PROFILES
-- =========================================

create table if not exists public.profiles (

user_id uuid primary key
references auth.users(id) on delete cascade,

role text not null
check (role in ('admin','maquiadora','secretaria','cliente'))
default 'cliente',

nome text,
telefone varchar(20),

created_at timestamptz not null default now(),
updated_at timestamptz not null default now()

);

create index idx_profiles_role
on public.profiles(role);

-- =========================================
-- CLIENTES
-- =========================================

create table if not exists public.clientes (

id uuid primary key default gen_random_uuid(),

user_id uuid unique
references auth.users(id) on delete set null,

nome text not null,
telefone varchar(20),
email citext,

data_nascimento date,

status text not null
check (status in ('ativo','bloqueado','anonimizado'))
default 'ativo',

created_at timestamptz not null default now(),
updated_at timestamptz not null default now()

);

create index idx_clientes_email
on public.clientes(email);

create index idx_clientes_status
on public.clientes(status);

-- Bolt: Otimiza listagem por data de criação (usado em listClientes)
create index idx_clientes_created_at_desc
on public.clientes(created_at desc);

-- =========================================
-- ANALISES
-- =========================================

create table if not exists public.analises (

id uuid primary key default gen_random_uuid(),

cliente_id uuid not null
references public.clientes(id)
on delete cascade,

tipo_pele text,
subtom text,
formato_rosto text,
oleosidade text,
linhas_expressao text,

nivel_confianca numeric(4,3)
check (nivel_confianca >= 0 and nivel_confianca <= 1),

cores_base text,
cores_blush text,
cores_batom text,
destaque text,

modelo_ia text,

created_at timestamptz not null default now(),
updated_at timestamptz default now()

);

create index idx_analises_cliente
on public.analises(cliente_id);

create index idx_analises_cliente_data
on public.analises(cliente_id, created_at desc);

-- =========================================
-- IMAGENS DAS ANALISES
-- =========================================

create table if not exists public.analise_imagens (

id uuid primary key default gen_random_uuid(),

analise_id uuid not null
references public.analises(id)
on delete cascade,

tipo text not null
check (tipo in ('frontal','esquerda','direita','antes','depois')),

imagem_url text not null,

created_at timestamptz default now()

);

create index idx_imagens_analise
on public.analise_imagens(analise_id);

create index idx_imagens_tipo
on public.analise_imagens(tipo);

-- =========================================
-- LGPD
-- =========================================

create table if not exists public.consentimentos_lgpd (

id uuid primary key default gen_random_uuid(),

cliente_id uuid not null
references public.clientes(id)
on delete cascade,

aceito boolean not null,
texto_aceite text,

created_at timestamptz default now()

);

create index idx_lgpd_cliente
on public.consentimentos_lgpd(cliente_id);

-- =========================================
-- CONFIGURAÇÃO
-- =========================================

create table if not exists public.app_config (

id int primary key default 1,

maquiadora_user_id uuid
references auth.users(id)
on delete set null,

nome_studio text,
telefone varchar(20),
whatsapp varchar(20),
endereco text,

created_at timestamptz default now()

);

insert into public.app_config(id)
values (1)
on conflict(id) do nothing;