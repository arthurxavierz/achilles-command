-- Achilles Command | propostas como início do fluxo
--
-- Motivo: o CRM de prospectados saiu. Quem recebeu proposta entra em
-- Propostas; proposta fechada vira cliente. A proposta passa a ter contato,
-- parcelas e mensalidade, e o cliente guarda de qual proposta veio.
--
-- Também carrega as propostas e os dados dos contratos encontrados na pasta
-- da agência (2026-12-02). Rodar de novo não duplica.

alter table public.proposals add column if not exists contact text;
alter table public.proposals add column if not exists phone text;
alter table public.proposals add column if not exists email text;
alter table public.proposals add column if not exists setup_installments integer not null default 1;
alter table public.proposals add column if not exists recurring_items jsonb not null default '[]'::jsonb;
alter table public.proposals add column if not exists monthly_value numeric(12,2) not null default 0;
alter table public.proposals add column if not exists sent_at date;
alter table public.proposals add column if not exists client_id text references public.clients(id) on delete set null;
alter table public.proposals add column if not exists notes text;
alter table public.clients add column if not exists proposal_id text references public.proposals(id) on delete set null;

-- Propostas encontradas (HTML/PDF em *-proposta/ e em Downloads).
insert into public.proposals (id, organization_id, client, service, value, setup_installments, recurring_items, monthly_value, status, sent_at, client_id, notes, content)
select v.id, o.id, v.client, v.service, v.value, 1, v.items::jsonb, v.monthly, v.status, v.sent_at::date, v.client_id, v.notes, '{}'::jsonb
  from public.organizations o,
  (values
    ('prop_grupoeficaz', 'Grupo Eficaz (Imobiliária Eficaz)', 'Vitrine de imóveis + sistema de gestão', 1400, '[{"label":"Locação, prospecção, banco e hospedagem","value":300}]', 300, 'accepted', '2026-11-12', 'cli_imobeficaz', 'Proposta atualizada após a contabilidade fechar. Fechou em contrato por R$ 1.300 + R$ 250/mês.'),
    ('prop_veredas', 'Grupo Veredas Café', 'Site + loja Nuvemshop + agente de IA', 3690, '[{"label":"Plataformas","value":350},{"label":"Social media","value":500}]', 850, 'accepted', '2026-11-28', 'cli_veredas', 'Plano completo com agente de IA. Opção sem agente: R$ 3.390 + R$ 300/mês. Fechou em contrato de R$ 6.000 pelas duas plataformas + Instagram.'),
    ('prop_sinum', 'Sinum Empreendimentos Imobiliários', 'Site + sistema imobiliário', 2000, '[{"label":"Banco de dados, hospedagem e suporte","value":250}]', 250, 'sent', '2026-11-03', null, 'R$ 2.000 à vista ou 12x de R$ 166,67 no cartão.'),
    ('prop_patricia', 'Patrícia Malagoli', 'Site + sistema imobiliário', 2000, '[{"label":"Banco de dados, hospedagem e suporte","value":250}]', 250, 'sent', '2026-11-03', null, 'Corretora parceira da Sinum. R$ 2.000 à vista ou 12x de R$ 166,67 no cartão.'),
    ('prop_campbell', 'Campbell Advocacia', 'Site institucional', 800, '[]', 0, 'sent', '2026-11-24', null, 'À vista ou até 8x no cartão. Sem mensalidade; domínio por conta do escritório. Substitui a proposta de junho (planos de R$ 1.497 a R$ 2.190).'),
    ('prop_melina', 'Dra. Melina Corradi', 'Site do consultório', 1000, '[]', 0, 'sent', '2026-11-25', null, 'Pagamento único, parcelado no cartão. Domínio R$ 50/ano.'),
    ('prop_drrodrigo', 'Dr. Rodrigo Mateus Barbosa', 'Site do consultório', 750, '[]', 0, 'sent', '2026-12-01', null, 'Pagamento único. Domínio R$ 50/ano.'),
    ('prop_eletrofit', 'Eletrofit Estúdio', 'Sistema de gestão + site', 2000, '[{"label":"Hospedagem, banco e suporte","value":250}]', 250, 'sent', '2026-09-30', null, 'De R$ 2.500 por R$ 2.000 (condição de parceira). Pix à vista R$ 1.900 ou 12x de R$ 166,67.'),
    ('prop_teampenning', 'JHM Team Penning', 'Licença do sistema de Team Penning', 6000, '[]', 0, 'draft', null, null, 'Rascunho de contrato de licença perpétua: R$ 3.000 na assinatura + R$ 3.000 na entrega. Valores ainda a confirmar.'),
    ('prop_roberto', 'Roberto Vida Nova', 'Site profissional', 1497, '[]', 0, 'expired', '2026-06-30', null, 'Planos de R$ 1.497, R$ 1.897 e R$ 2.190 + R$ 349/mês. Pausou o investimento.')
  ) as v(id, client, service, value, items, monthly, status, sent_at, client_id, notes)
 where o.slug = 'achilles-media'
on conflict (id) do nothing;

update public.clients set proposal_id = 'prop_grupoeficaz' where id = 'cli_imobeficaz' and proposal_id is null;
update public.clients set proposal_id = 'prop_veredas' where id = 'cli_veredas' and proposal_id is null;

-- Datas e parcelas tiradas dos contratos. Só preenche o que ainda está vazio
-- de baixa, para não apagar o que já foi marcado no app.
update public.clients set closed_at = '2026-11-13', setup_installments = 2,
  payments = '[{"kind":"setup","n":1,"due":"2026-11-13"},{"kind":"setup","n":2,"due":"2026-12-13"}]'::jsonb
 where id = 'cli_imobeficaz' and payments = '[]'::jsonb;

update public.clients set closed_at = '2026-11-06', setup_installments = 2,
  description = 'Site institucional do Escritório Eficaz.',
  payments = '[{"kind":"setup","n":1,"due":"2026-11-10"},{"kind":"setup","n":2,"due":"2026-12-10"}]'::jsonb
 where id = 'cli_eficazcont' and payments = '[]'::jsonb;

update public.clients set closed_at = '2026-11-22', setup_installments = 2,
  notes = 'Site R$ 700 em 2x de R$ 350 (até o 10º dia útil de janeiro e de fevereiro de 2027) + R$ 50 por mês, por assinatura.',
  payments = '[{"kind":"setup","n":1,"due":"2027-01-14"},{"kind":"setup","n":2,"due":"2027-02-12"}]'::jsonb
 where id = 'cli_inside' and payments = '[]'::jsonb;

update public.clients set closed_at = '2026-11-16', billing_day = 10,
  notes = 'Implantação de R$ 1.600 em até 4 pagamentos, quitada até 30/01/2027 (datas das parcelas estimadas: o contrato deixou em branco). Mensalidade de R$ 300 até o dia 10.',
  payments = '[{"kind":"setup","n":1,"due":"2026-12-10"},{"kind":"setup","n":2,"due":"2026-12-30"},{"kind":"setup","n":3,"due":"2027-01-15"},{"kind":"setup","n":4,"due":"2027-01-30"}]'::jsonb
 where id = 'cli_boost' and payments = '[]'::jsonb;

update public.clients set closed_at = '2026-11-30', setup_installments = 2, due = '2026-12-20',
  notes = 'Duas plataformas por R$ 6.000: R$ 3.000 de sinal e R$ 3.000 na entrega (20 dias corridos). Recorrência R$ 350/mês das plataformas + R$ 500/mês de Instagram (teste de 3 meses, reavaliar ao final).',
  payments = '[{"kind":"setup","n":1,"due":"2026-11-30"},{"kind":"setup","n":2,"due":"2026-12-20"}]'::jsonb
 where id = 'cli_veredas' and payments = '[]'::jsonb;

select o.id as org_id, (select count(*) from public.proposals) as propostas, (select count(*) from public.clients where payments <> '[]'::jsonb) as clientes_com_parcelas from public.organizations o where o.slug = 'achilles-media';
