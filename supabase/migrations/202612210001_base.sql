begin;
create table public.perfis (
  id uuid primary key references auth.users(id),
  papel text not null check (papel in ('direcao','recepcao','profissional')),
  ativo boolean not null default true
);
create table public.pendencias (
  id uuid primary key default gen_random_uuid(),
  codigo text not null unique check (codigo ~ '^FICT-[0-9]{2,5}$'),
  pedido text not null check (length(trim(pedido)) between 1 and 1500),
  responsavel uuid not null default auth.uid() references public.perfis,
  proxima text not null check (length(trim(proxima)) between 1 and 300),
  prazo timestamptz not null,
  criado_em timestamptz not null default now(),
  encerrado boolean not null default false
);
create table public.mensagens (
  id uuid primary key default gen_random_uuid(),
  pendencia uuid not null references public.pendencias,
  autor uuid not null default auth.uid() references public.perfis,
  texto text not null check (length(trim(texto)) between 1 and 1500),
  criado_em timestamptz not null default now()
);
create table public.informacoes (
  id uuid primary key default gen_random_uuid(),
  assunto text not null check (length(trim(assunto)) between 1 and 100),
  texto text not null check (length(trim(texto)) between 1 and 1500),
  aprovado_por uuid not null default auth.uid() references public.perfis,
  validade date not null
);
create index fila on public.pendencias(encerrado,prazo);
create index historico on public.mensagens(pendencia,criado_em);

alter table public.perfis enable row level security;
alter table public.pendencias enable row level security;
alter table public.mensagens enable row level security;
alter table public.informacoes enable row level security;
revoke all on public.perfis, public.pendencias, public.mensagens, public.informacoes from anon, authenticated, public;
grant select on public.perfis, public.pendencias, public.mensagens, public.informacoes to authenticated;
grant insert(codigo,pedido,proxima,prazo), update(proxima,prazo,encerrado) on public.pendencias to authenticated;
grant insert(pendencia,texto) on public.mensagens to authenticated;
grant insert(assunto,texto,validade) on public.informacoes to authenticated;

create policy perfil_proprio on public.perfis for select to authenticated
  using (ativo and id = (select auth.uid()));
-- Somente o perfil ativo do usuário é visível ao consultar perfis.
create policy ver_fila on public.pendencias for select to authenticated
  using (exists (select 1 from public.perfis where papel in ('direcao','recepcao') or id = responsavel));
create policy abrir on public.pendencias for insert to authenticated
  with check (responsavel = (select auth.uid()) and exists (select 1 from public.perfis where papel in ('direcao','recepcao')));
create policy atualizar on public.pendencias for update to authenticated
  using (exists (select 1 from public.perfis where papel in ('direcao','recepcao')));
create policy ver_mensagens on public.mensagens for select to authenticated
  using (exists (select 1 from public.pendencias where id = pendencia));
create policy responder on public.mensagens for insert to authenticated
  with check (autor = (select auth.uid()) and exists (select 1 from public.perfis where papel in ('direcao','recepcao'))
    and exists (select 1 from public.pendencias where id = pendencia and not encerrado));
create policy ver_vigentes on public.informacoes for select to authenticated
  using (validade >= (now() at time zone 'America/Porto_Velho')::date and exists (select 1 from public.perfis));
create policy aprovar on public.informacoes for insert to authenticated
  with check (aprovado_por = (select auth.uid()) and exists (select 1 from public.perfis where papel = 'direcao'));
commit;
