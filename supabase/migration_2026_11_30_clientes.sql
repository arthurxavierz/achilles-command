-- Achilles Command | carteira de clientes fechados e rastreabilidade
--
-- Motivo: a captação controla quem recebeu mensagem; faltava controlar quem
-- JÁ FECHOU, do fechamento até a entrega e a recorrência. Cliente fechado não
-- é lead: tem valor de implantação, mensalidade, prazo e etapas de entrega.
--
-- Com mais de uma pessoa usando o sistema, todo cadastro e toda atividade
-- passam a guardar quem fez. O autor é preenchido pelo banco (auth.uid()),
-- não pelo navegador, para não depender de quem escreveu o front.
--
-- Rode este arquivo inteiro no SQL Editor do Supabase. Pode rodar de novo.

-- 1. Equipe: nome e e-mail no vínculo, e cada membro enxerga os colegas da
--    mesma organização (antes só enxergava a própria linha).
alter table public.organization_members add column if not exists email text;
alter table public.organization_members add column if not exists display_name text;

drop policy if exists "members read memberships" on public.organization_members;
create policy "members read memberships" on public.organization_members
  for select using (public.is_org_member(organization_id));

update public.organization_members m
   set email = u.email
  from auth.users u
 where u.id = m.user_id and m.email is null;

-- 2. Clientes fechados
create table if not exists public.clients (
  id text primary key,
  organization_id uuid not null default public.current_organization_id() references public.organizations(id) on delete cascade,
  company text not null,
  contact text,
  phone text,
  email text,
  document text,
  city text,
  service text,
  description text,
  stage text not null default 'closed' check (stage in ('closed','production','waiting','review','delivered','cancelled')),
  setup_value numeric(12,2) not null default 0,
  setup_status text not null default 'pending' check (setup_status in ('pending','partial','paid')),
  setup_paid numeric(12,2) not null default 0,
  setup_installments integer not null default 1 check (setup_installments between 1 and 48),
  -- Mensalidade pode ter mais de um item (ex.: manutenção do site + social
  -- media). monthly_value é a soma, guardada para ordenar e somar rápido.
  recurring_items jsonb not null default '[]'::jsonb,
  monthly_value numeric(12,2) not null default 0,
  billing_day integer check (billing_day between 1 and 31),
  recurring_start date,
  closed_at date,
  due date,
  delivered_at date,
  site_url text,
  -- Campo livre de acessos (senhas, logins, painéis) e anotações. Texto
  -- solto de propósito, para escrever do jeito que for mais rápido.
  vault text,
  -- Parcelas da implantação e mensalidades pagas, com quem deu baixa.
  payments jsonb not null default '[]'::jsonb,
  owner uuid references auth.users(id) on delete set null,
  lead_id text references public.leads(id) on delete set null,
  notes text,
  created_by uuid default auth.uid() references auth.users(id) on delete set null,
  updated_by uuid default auth.uid() references auth.users(id) on delete set null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists clients_org_stage_idx on public.clients(organization_id, stage);

-- 3. Autor em atividades e nas tabelas de cadastro
alter table public.activities add column if not exists actor_id uuid default auth.uid() references auth.users(id) on delete set null;
alter table public.activities add column if not exists actor_name text;
alter table public.activities add column if not exists entity text;
alter table public.activities add column if not exists entity_id text;
create index if not exists activities_org_created_idx on public.activities(organization_id, created_at desc);
create index if not exists activities_entity_idx on public.activities(organization_id, entity, entity_id);

DO $$
DECLARE t text;
BEGIN
  FOREACH t IN ARRAY ARRAY['leads','projects','proposals','tasks','clients']
  LOOP
    EXECUTE format('alter table public.%I add column if not exists created_by uuid default auth.uid() references auth.users(id) on delete set null', t);
    EXECUTE format('alter table public.%I add column if not exists updated_by uuid default auth.uid() references auth.users(id) on delete set null', t);
  END LOOP;
END $$;

-- Quem alterou por último é sempre quem está logado, e quem criou não muda.
create or replace function public.stamp_author()
returns trigger language plpgsql as $$
begin
  if tg_op = 'INSERT' then
    new.created_by = coalesce(auth.uid(), new.created_by);
  else
    new.created_by = old.created_by;
  end if;
  new.updated_by = coalesce(auth.uid(), new.updated_by);
  return new;
end;
$$;

-- Atividade: o autor é quem está logado, nunca o que o navegador mandar.
create or replace function public.stamp_activity_actor()
returns trigger language plpgsql as $$
begin
  if auth.uid() is not null then
    new.actor_id = auth.uid();
  end if;
  return new;
end;
$$;

DO $$
DECLARE t text;
BEGIN
  FOREACH t IN ARRAY ARRAY['leads','projects','proposals','tasks','clients']
  LOOP
    EXECUTE format('drop trigger if exists %I_stamp_author on public.%I', t, t);
    EXECUTE format('create trigger %I_stamp_author before insert or update on public.%I for each row execute function public.stamp_author()', t, t);
  END LOOP;
END $$;

drop trigger if exists activities_stamp_actor on public.activities;
create trigger activities_stamp_actor before insert or update on public.activities
  for each row execute function public.stamp_activity_actor();

drop trigger if exists clients_touch_updated_at on public.clients;
create trigger clients_touch_updated_at before update on public.clients
  for each row execute function public.touch_updated_at();

-- 4. RLS dos clientes, igual às demais tabelas da organização
alter table public.clients enable row level security;
drop policy if exists "org select" on public.clients;
drop policy if exists "org insert" on public.clients;
drop policy if exists "org update" on public.clients;
drop policy if exists "org delete" on public.clients;
create policy "org select" on public.clients for select using (public.is_org_member(organization_id));
create policy "org insert" on public.clients for insert with check (public.is_org_member(organization_id));
create policy "org update" on public.clients for update using (public.is_org_member(organization_id)) with check (public.is_org_member(organization_id));
create policy "org delete" on public.clients for delete using (public.is_org_member(organization_id));

-- Histórico não se apaga nem se reescreve pelo app: só entra.
drop policy if exists "org update" on public.activities;
drop policy if exists "org delete" on public.activities;

-- 4b. Anexos (contratos etc.) num bucket privado. Caminho:
--     <organization_id>/<client_id>/<arquivo>; só membros da organização leem.
insert into storage.buckets (id, name, public)
values ('client-files', 'client-files', false)
on conflict (id) do nothing;

drop policy if exists "client files select" on storage.objects;
drop policy if exists "client files insert" on storage.objects;
drop policy if exists "client files delete" on storage.objects;
create policy "client files select" on storage.objects for select to authenticated
  using (bucket_id = 'client-files' and public.is_org_member(((storage.foldername(name))[1])::uuid));
create policy "client files insert" on storage.objects for insert to authenticated
  with check (bucket_id = 'client-files' and public.is_org_member(((storage.foldername(name))[1])::uuid));
create policy "client files delete" on storage.objects for delete to authenticated
  using (bucket_id = 'client-files' and public.is_org_member(((storage.foldername(name))[1])::uuid));

-- 5. Vitor como administrador. Convide o e-mail em Authentication > Users
--    antes; se o usuário ainda não existir, este bloco não faz nada.
insert into public.organization_members(organization_id, user_id, role, email, display_name)
select o.id, u.id, 'admin', u.email, 'Vitor'
  from public.organizations o, auth.users u
 where o.slug = 'achilles-media' and u.email = 'vitor@achillesmedia.com.br'
on conflict (organization_id, user_id) do update set role = 'admin', email = excluded.email, display_name = excluded.display_name;

update public.organization_members set display_name = 'Arthur'
 where email = 'arthur@achillesmedia.com.br' and display_name is null;

-- 6. Carteira atual (2026-11-30). Etapa e pagamento recebido são o ponto de
--    partida; ajuste no app. Rodar de novo não duplica.
insert into public.clients (id, organization_id, company, service, description, stage, setup_value, setup_installments, setup_status, setup_paid, recurring_items, monthly_value, recurring_start, closed_at, site_url, notes)
select v.id, o.id, v.company, v.service, v.description, v.stage, v.setup_value, v.setup_installments, 'pending', 0, v.items::jsonb, v.monthly_value, v.recurring_start::date, v.closed_at::date, v.site_url, v.notes
  from public.organizations o,
  (values
    ('cli_imobeficaz', 'Imobiliária Eficaz', 'Site + sistema imobiliário', 'Vitrine de imóveis e painel de gestão.', 'delivered', 1300, 2, '[{"label":"Manutenção e sistema","value":250}]', 250, '2026-11-01', '2026-11-01', 'https://imobiliariaeficaz.com.br', 'Implantação de R$ 1.300 em 2x. Recorrência de R$ 250 todo mês, de novembro em diante.'),
    ('cli_eficazcont', 'Eficaz Contabilidade', 'Site institucional', 'Site do escritório de contabilidade.', 'delivered', 1200, 2, '[]', 0, null, '2026-11-01', 'https://escritorioeficaz.com.br', 'Só o site: R$ 1.200 em 2x de R$ 600. Sem recorrência.'),
    ('cli_inside', 'Gate English', 'Site', 'Escola de inglês.', 'delivered', 700, 1, '[{"label":"Manutenção do site","value":50}]', 50, null, '2026-11-01', null, 'Site R$ 700 + R$ 50 por mês.'),
    ('cli_boost', 'Boost Imóveis', 'Site imobiliário', 'Plataforma imobiliária.', 'production', 1600, 4, '[{"label":"Manutenção e sistema","value":300}]', 300, null, '2026-10-01', null, 'Implantação de R$ 1.600 em 4x, quitada até o fim de janeiro/2027. Recorrência de R$ 300.'),
    ('cli_veredas', 'Veredas Café', '2 projetos + social media', 'Dois projetos de site/loja e gestão de redes sociais.', 'production', 6000, 1, '[{"label":"Manutenção dos projetos","value":350},{"label":"Social media","value":500}]', 850, null, '2026-11-28', 'https://veredascafe.achillesmedia.com.br', 'Dois projetos por R$ 6.000. Recorrência de R$ 350 (projetos) + R$ 500 (social media) por mês.')
  ) as v(id, company, service, description, stage, setup_value, setup_installments, items, monthly_value, recurring_start, closed_at, site_url, notes)
 where o.slug = 'achilles-media'
on conflict (id) do nothing;
