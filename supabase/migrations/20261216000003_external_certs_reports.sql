-- =====================================================================
-- Migración 3: capacitaciones externas, sensibilización, certificados y reportes.
-- =====================================================================

create table public.external_trainings (
  id uuid primary key default gen_random_uuid(),
  membership_id uuid not null references public.memberships(id) on delete cascade,
  company_id uuid not null references public.companies(id),
  period_year int not null,
  group_id uuid null,               -- registro conjunto hecho por el administrador para varias personas
  name text not null check (length(trim(name)) between 3 and 200),
  provider text not null check (length(trim(provider)) between 2 and 200),
  execution_date date not null,
  duration_hours numeric(5,2) not null check (duration_hours > 0 and duration_hours <= 40),
  modality text not null check (modality in ('presencial','virtual','hibrida')),
  source_type text not null check (source_type in ('plataforma_mdt','plan_igualdad','protocolo_acoso','presencial_empresa','otra')),
  topics text[] not null check (array_length(topics, 1) >= 1 and topics <@ array['a','b','c','d','complementario']),
  evidence_path text not null,
  evidence_name text not null,
  evidence_mime text not null check (evidence_mime in ('application/pdf','image/jpeg','image/png')),
  evidence_size int not null check (evidence_size > 0 and evidence_size <= 5242880),
  status text not null default 'enviada' check (status in ('enviada','validada','rechazada')),
  rejection_reason text null,
  dedupe_key text generated always as (lower(regexp_replace(trim(name), '\s+', ' ', 'g')) || '|' || (execution_date - date '2000-01-01')::text) stored,
  created_by uuid not null,
  created_at timestamptz not null default now(),   -- fecha de carga (distinta de la fecha de ejecución)
  validated_by uuid null,
  validated_at timestamptz null,
  check (extract(year from execution_date)::int = period_year),
  check (status <> 'rechazada' or (rejection_reason is not null and length(trim(rejection_reason)) >= 5))
);
-- Una misma actividad no se registra (ni cuenta) dos veces para la misma persona y periodo
create unique index external_trainings_no_dup on public.external_trainings(membership_id, dedupe_key) where status <> 'rechazada';
create index on public.external_trainings(company_id, period_year, status);

create table public.awareness_actions (
  id uuid primary key default gen_random_uuid(),
  company_id uuid not null references public.companies(id) on delete cascade,
  period_year int not null,
  name text not null check (length(trim(name)) between 3 and 200),
  action_date date not null,
  channel text not null check (length(trim(channel)) between 2 and 120),
  audience text not null check (length(trim(audience)) between 2 and 200),
  description text null,
  evidence_path text null,
  evidence_name text null,
  created_by uuid not null,
  created_at timestamptz not null default now(),
  check (extract(year from action_date)::int = period_year)
);
create table public.awareness_participants (
  action_id uuid not null references public.awareness_actions(id) on delete cascade,
  membership_id uuid not null references public.memberships(id) on delete cascade,
  confirmed_at timestamptz not null default now(),
  primary key (action_id, membership_id)
);

create table public.certificate_settings (
  id smallint primary key default 1 check (id = 1),
  issuer_name text not null,
  issuer_ruc text null check (issuer_ruc is null or issuer_ruc ~ '^[0-9]{13}$'),
  issuer_logo_path text null,
  signer_name text null,
  signer_title text null,
  legend text not null default 'Este certificado acredita la participación en una capacitación del empleador. No constituye certificación del Ministerio de Trabajo y Desarrollo Humano.',
  show_company_logo boolean not null default true,
  template_version int not null default 1,
  updated_at timestamptz not null default now()
);

create table public.certificates (
  id uuid primary key default gen_random_uuid(),
  code text not null unique,
  membership_id uuid not null references public.memberships(id) on delete restrict,
  user_id uuid not null references public.profiles(id) on delete restrict,
  company_id uuid not null references public.companies(id),
  period_year int not null,
  full_name text not null,
  id_masked text not null,
  course_title text not null,
  modality text not null,
  hours numeric(5,2) not null,
  start_date date not null,
  end_date date not null,
  score numeric(5,2) not null,
  topics text[] not null,
  company_name text not null,
  company_ruc text not null,
  issuer jsonb not null,
  status text not null default 'valido' check (status in ('valido','revocado')),
  issued_at timestamptz not null default now(),
  issued_by uuid null,
  revoked_at timestamptz null,
  revoked_by uuid null,
  revoke_reason text null,
  replaces_certificate_id uuid null references public.certificates(id),
  check (status <> 'revocado' or (revoked_at is not null and revoke_reason is not null))
);
create unique index one_valid_certificate on public.certificates(membership_id) where status = 'valido';

create table public.verification_rate_limits (
  ip_hash text not null,
  window_start timestamptz not null,
  hits int not null default 0,
  primary key (ip_hash, window_start)
);

create table public.sut_column_mappings (
  id uuid primary key default gen_random_uuid(),
  export_key text not null default 'matriz_participantes',
  position int not null,
  field_key text not null,
  column_label text not null,
  enabled boolean not null default true,
  unique (export_key, field_key)
);

create table public.sut_reports (
  id uuid primary key default gen_random_uuid(),
  company_id uuid not null references public.companies(id) on delete cascade,
  period_year int not null,
  status text not null default 'borrador' check (status in ('borrador','presentado','observado')),
  submitted_on date null,
  responsible_name text null,
  procedure_number text null,
  receipt_path text null,
  receipt_name text null,
  notes text null,
  created_by uuid not null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (company_id, period_year),
  -- No se puede marcar "presentado" sin comprobante, fecha, responsable y número de trámite
  check (status = 'borrador' or (receipt_path is not null and submitted_on is not null
         and responsible_name is not null and procedure_number is not null))
);

create trigger t_sut_upd before update on public.sut_reports for each row execute function public.touch_updated_at();
create trigger t_cert_settings_upd before update on public.certificate_settings for each row execute function public.touch_updated_at();
create trigger audit_external after insert or update or delete on public.external_trainings for each row execute function public.audit_trigger();
create trigger audit_awareness after insert or update or delete on public.awareness_actions for each row execute function public.audit_trigger();
create trigger audit_certificates after insert or update on public.certificates for each row execute function public.audit_trigger();
create trigger audit_cert_settings after update on public.certificate_settings for each row execute function public.audit_trigger();
create trigger audit_sut after insert or update or delete on public.sut_reports for each row execute function public.audit_trigger();
create trigger audit_sut_map after insert or update or delete on public.sut_column_mappings for each row execute function public.audit_trigger();

alter table public.external_trainings enable row level security;
alter table public.awareness_actions enable row level security;
alter table public.awareness_participants enable row level security;
alter table public.certificate_settings enable row level security;
alter table public.certificates enable row level security;
alter table public.verification_rate_limits enable row level security;
alter table public.sut_column_mappings enable row level security;
alter table public.sut_reports enable row level security;

revoke all on public.external_trainings, public.awareness_actions, public.awareness_participants,
  public.certificate_settings, public.certificates, public.verification_rate_limits,
  public.sut_column_mappings, public.sut_reports from anon, authenticated;

grant select on public.external_trainings to authenticated;
grant select, insert, update, delete on public.awareness_actions, public.awareness_participants to authenticated;
grant select, update on public.certificate_settings to authenticated;
grant select on public.certificates to authenticated;
grant select, insert, update, delete on public.sut_column_mappings to authenticated;
grant select on public.sut_reports to authenticated;

create policy ext_read on public.external_trainings for select to authenticated using (public.can_view_membership(membership_id));
create policy aw_read on public.awareness_actions for select to authenticated using (public.is_company_admin(company_id));
create policy aw_write on public.awareness_actions for all to authenticated using (public.is_company_admin(company_id)) with check (public.is_company_admin(company_id) and created_by = auth.uid());
create policy awp_read on public.awareness_participants for select to authenticated
  using (public.can_view_membership(membership_id));
create policy awp_write on public.awareness_participants for all to authenticated
  using (exists (select 1 from awareness_actions a where a.id = action_id and public.is_company_admin(a.company_id)))
  with check (exists (select 1 from awareness_actions a join memberships m on m.id = membership_id
                      where a.id = action_id and m.company_id = a.company_id and public.is_company_admin(a.company_id)));
create policy cs_read on public.certificate_settings for select to authenticated using (true);
create policy cs_write on public.certificate_settings for update to authenticated using (public.is_superadmin()) with check (public.is_superadmin());
create policy cert_read on public.certificates for select to authenticated using (user_id = auth.uid() or public.is_company_admin(company_id));
create policy map_read on public.sut_column_mappings for select to authenticated using (true);
create policy map_write on public.sut_column_mappings for all to authenticated using (public.is_superadmin()) with check (public.is_superadmin());
create policy sut_read on public.sut_reports for select to authenticated using (public.is_company_admin(company_id));
-- verification_rate_limits: sin políticas (solo funciones del servidor)
