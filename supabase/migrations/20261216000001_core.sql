-- =====================================================================
-- HIGIASA ACADEMY · Migración 1: núcleo multiempresa, normativa, personas,
-- privacidad y auditoría. RLS habilitado en TODAS las tablas.
-- =====================================================================

create extension if not exists pgcrypto with schema extensions;

-- ---------------------------------------------------------------------
-- Utilidades de tiempo (Ecuador)
-- ---------------------------------------------------------------------
create or replace function public.ec_today() returns date
language sql stable set search_path = public as $$
  select (now() at time zone 'America/Guayaquil')::date
$$;

-- ---------------------------------------------------------------------
-- Configuración: políticas internas (NO son requisitos legales)
-- ---------------------------------------------------------------------
create table public.app_settings (
  id smallint primary key default 1 check (id = 1),
  passing_score numeric(5,2) not null default 80 check (passing_score between 0 and 100),
  max_attempts int not null default 3 check (max_attempts between 1 and 10),
  module_question_count int not null default 10 check (module_question_count between 1 and 50),
  final_question_count int not null default 25 check (final_question_count between 1 and 100),
  randomize_order boolean not null default true,
  inactivity_minutes int not null default 10 check (inactivity_minutes between 1 and 120),
  heartbeat_cap_seconds int not null default 60 check (heartbeat_cap_seconds between 10 and 300),
  require_admin_mfa boolean not null default true,
  allow_pending_course_access boolean not null default true,
  registration_period int null check (registration_period between 2025 and 2100),
  min_reflection_chars int not null default 80,
  updated_at timestamptz not null default now(),
  updated_by uuid null
);
comment on table public.app_settings is 'Políticas internas configurables (nota mínima, intentos, etc.). No constituyen requisitos legales.';

-- ---------------------------------------------------------------------
-- Temas del art. 3 (literales a-d) y complementario
-- ---------------------------------------------------------------------
create table public.topics (
  code text primary key check (code in ('a','b','c','d','complementario')),
  label text not null,
  is_mandatory boolean not null default true,
  position int not null
);

-- ---------------------------------------------------------------------
-- Configuración normativa por periodo
-- ---------------------------------------------------------------------
create table public.normative_rules (
  id uuid primary key default gen_random_uuid(),
  period_year int not null unique check (period_year between 2025 and 2100),
  min_hours numeric(5,2) not null check (min_hours > 0),
  max_hours numeric(5,2) null check (max_hours is null or max_hours >= min_hours),
  mandatory_topics text[] not null default array['a','b','c','d'],
  execution_start date not null,
  execution_end date not null,
  report_deadline date not null,
  legal_basis text not null,
  source text not null,
  effective_date date null,
  verification_status text not null default 'pendiente_validacion'
    check (verification_status in ('verificado','pendiente_validacion')),
  notes text null,
  updated_at timestamptz not null default now(),
  updated_by uuid null,
  check (execution_end >= execution_start),
  check (report_deadline >= execution_end)
);
comment on table public.normative_rules is 'Reglas normativas por periodo de ejecución. El plazo de reporte es distinto del periodo de ejecución.';

-- ---------------------------------------------------------------------
-- Empresas (multiempresa)
-- ---------------------------------------------------------------------
create table public.companies (
  id uuid primary key default gen_random_uuid(),
  legal_name text not null check (length(trim(legal_name)) between 3 and 200),
  ruc text not null unique check (ruc ~ '^[0-9]{13}$' and right(ruc,3) <> '000'),
  city text not null check (length(trim(city)) between 2 and 80),
  responsible_admin_name text not null check (length(trim(responsible_admin_name)) between 3 and 150),
  logo_path text null,
  status text not null default 'activa' check (status in ('activa','inactiva')),
  created_at timestamptz not null default now(),
  created_by uuid null
);

create table public.company_registration_codes (
  id uuid primary key default gen_random_uuid(),
  company_id uuid not null references public.companies(id) on delete cascade,
  code text not null unique check (code ~ '^[A-Z0-9-]{8,32}$'),
  active boolean not null default true,
  created_at timestamptz not null default now(),
  created_by uuid null,
  revoked_at timestamptz null,
  revoked_by uuid null,
  revoke_reason text null
);
create index on public.company_registration_codes(company_id);

create table public.company_period_plans (
  company_id uuid not null references public.companies(id) on delete cascade,
  period_year int not null,
  planned_hours numeric(5,2) not null check (planned_hours >= 10 and planned_hours <= 40),
  updated_at timestamptz not null default now(),
  updated_by uuid null,
  primary key (company_id, period_year)
);

-- ---------------------------------------------------------------------
-- Personas
-- ---------------------------------------------------------------------
create table public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  first_names text not null check (length(trim(first_names)) between 2 and 100),
  last_names text not null check (length(trim(last_names)) between 2 and 100),
  id_type text not null check (id_type in ('cedula','pasaporte')),
  id_number text not null check (
    (id_type = 'cedula' and id_number ~ '^[0-9]{10}$') or
    (id_type = 'pasaporte' and id_number ~ '^[A-Z0-9]{5,20}$')),
  email text not null,
  platform_role text not null default 'usuario' check (platform_role in ('superadmin','usuario')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (id_type, id_number),
  unique (email)
);

create table public.company_admins (
  company_id uuid not null references public.companies(id) on delete cascade,
  user_id uuid not null references public.profiles(id) on delete cascade,
  active boolean not null default true,
  created_at timestamptz not null default now(),
  created_by uuid null,
  primary key (company_id, user_id)
);

create table public.memberships (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  company_id uuid not null references public.companies(id) on delete restrict,
  period_year int not null check (period_year between 2025 and 2100),
  position text not null check (length(trim(position)) between 2 and 120),
  department text not null check (length(trim(department)) between 2 and 120),
  sex text null check (sex in ('mujer','hombre','otro','prefiero_no_decir')),
  condition text not null check (condition in ('trabajador','directorio','representante_legal','otro')),
  status text not null default 'pendiente' check (status in ('pendiente','aprobado','rechazado')),
  status_reason text null,
  reviewed_by uuid null,
  reviewed_at timestamptz null,
  registration_code_id uuid null references public.company_registration_codes(id),
  created_at timestamptz not null default now(),
  unique (user_id, company_id, period_year)
);
create index on public.memberships(company_id, period_year, status);
create index on public.memberships(user_id);

create table public.company_complaint_channels (
  id uuid primary key default gen_random_uuid(),
  company_id uuid not null references public.companies(id) on delete cascade,
  name text not null check (length(trim(name)) between 2 and 120),
  description text null,
  contact text null,
  url text null check (url is null or url ~* '^https?://'),
  position int not null default 1,
  active boolean not null default true,
  updated_at timestamptz not null default now()
);
create index on public.company_complaint_channels(company_id);

-- ---------------------------------------------------------------------
-- Privacidad y derechos del titular
-- ---------------------------------------------------------------------
create table public.privacy_notices (
  id uuid primary key default gen_random_uuid(),
  version text not null unique,
  title text not null,
  content_md text not null,
  controller_info text not null,
  processor_info text not null,
  is_current boolean not null default false,
  published_at timestamptz not null default now(),
  created_by uuid null
);
create unique index privacy_notices_one_current on public.privacy_notices(is_current) where is_current;

create table public.privacy_acceptances (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  notice_id uuid not null references public.privacy_notices(id),
  version text not null,
  accepted_at timestamptz not null default now()
);
create index on public.privacy_acceptances(user_id);

create table public.data_subject_requests (
  id uuid primary key default gen_random_uuid(),
  user_id uuid null references public.profiles(id) on delete set null,
  company_id uuid null references public.companies(id) on delete set null,
  full_name text not null check (length(trim(full_name)) between 3 and 200),
  email text not null check (email ~* '^[^@\s]+@[^@\s]+\.[^@\s]+$'),
  request_type text not null check (request_type in ('acceso','rectificacion','eliminacion','oposicion','portabilidad')),
  details text not null check (length(details) between 10 and 4000),
  status text not null default 'recibida' check (status in ('recibida','en_tramite','atendida','rechazada')),
  response text null,
  created_at timestamptz not null default now(),
  resolved_at timestamptz null,
  resolved_by uuid null
);

create table public.retention_policies (
  entity text primary key,
  description text not null,
  retention_months int not null check (retention_months between 1 and 600),
  legal_basis text null,
  status text not null default 'pendiente_validacion' check (status in ('verificado','pendiente_validacion')),
  updated_at timestamptz not null default now()
);

-- ---------------------------------------------------------------------
-- Auditoría (solo inserción)
-- ---------------------------------------------------------------------
create table public.audit_log (
  id bigint generated always as identity primary key,
  occurred_at timestamptz not null default now(),
  actor_id uuid null,
  actor_role text null,
  company_id uuid null,
  action text not null,
  entity text not null,
  entity_id text null,
  details jsonb null,
  reason text null
);
create index on public.audit_log(company_id, occurred_at desc);
create index on public.audit_log(entity, entity_id);

-- Cola de correo: integración preparada (no se envían correos reales).
create table public.email_outbox (
  id uuid primary key default gen_random_uuid(),
  to_email text not null,
  template text not null,
  subject text not null,
  payload jsonb not null default '{}'::jsonb,
  status text not null default 'pendiente' check (status in ('pendiente','enviado','error','descartado')),
  created_at timestamptz not null default now(),
  sent_at timestamptz null
);

-- =====================================================================
-- Funciones de autorización (usadas por RLS)
-- =====================================================================
create or replace function public.jwt_aal() returns text
language sql stable set search_path = public as $$
  select coalesce(nullif(current_setting('request.jwt.claims', true), '')::jsonb ->> 'aal', 'aal1')
$$;

create or replace function public.admin_mfa_ok() returns boolean
language sql stable security definer set search_path = public as $$
  select coalesce((select not require_admin_mfa from app_settings where id = 1), false)
         or public.jwt_aal() = 'aal2'
$$;

create or replace function public.is_superadmin() returns boolean
language sql stable security definer set search_path = public as $$
  select exists (select 1 from profiles where id = auth.uid() and platform_role = 'superadmin')
         and public.admin_mfa_ok()
$$;

create or replace function public.is_company_admin(cid uuid) returns boolean
language sql stable security definer set search_path = public as $$
  select public.is_superadmin() or (
    exists (select 1 from company_admins ca join companies c on c.id = ca.company_id
            where ca.company_id = cid and ca.user_id = auth.uid() and ca.active)
    and public.admin_mfa_ok())
$$;

-- ¿El usuario tiene un rol administrativo (sin importar MFA)? Útil para exigir MFA en la app.
create or replace function public.my_admin_roles() returns jsonb
language sql stable security definer set search_path = public as $$
  select jsonb_build_object(
    'superadmin', exists (select 1 from profiles where id = auth.uid() and platform_role = 'superadmin'),
    'company_ids', coalesce((select jsonb_agg(company_id) from company_admins where user_id = auth.uid() and active), '[]'::jsonb),
    'mfa_ok', public.admin_mfa_ok(),
    'require_mfa', coalesce((select require_admin_mfa from app_settings where id = 1), true)
  )
$$;

create or replace function public.owns_membership(mid uuid) returns boolean
language sql stable security definer set search_path = public as $$
  select exists (select 1 from memberships where id = mid and user_id = auth.uid())
$$;

create or replace function public.membership_company(mid uuid) returns uuid
language sql stable security definer set search_path = public as $$
  select company_id from memberships where id = mid
$$;

create or replace function public.can_view_membership(mid uuid) returns boolean
language sql stable security definer set search_path = public as $$
  select public.owns_membership(mid) or public.is_company_admin(public.membership_company(mid))
$$;

-- El administrador de empresa puede ver perfiles de personas con membresía en su empresa.
create or replace function public.admin_can_view_profile(pid uuid) returns boolean
language sql stable security definer set search_path = public as $$
  select public.is_superadmin() or exists (
    select 1 from memberships m where m.user_id = pid and public.is_company_admin(m.company_id))
  or exists (select 1 from company_admins ca where ca.user_id = pid and public.is_company_admin(ca.company_id))
$$;

create or replace function public.is_company_member(cid uuid) returns boolean
language sql stable security definer set search_path = public as $$
  select exists (select 1 from memberships where company_id = cid and user_id = auth.uid() and status <> 'rechazado')
$$;

create or replace function public.current_period() returns int
language sql stable security definer set search_path = public as $$
  select coalesce((select registration_period from app_settings where id = 1),
                  extract(year from (now() at time zone 'America/Guayaquil'))::int)
$$;

-- =====================================================================
-- Auditoría: función y disparadores genéricos
-- =====================================================================
create or replace function public.audit_write(p_action text, p_entity text, p_entity_id text,
  p_company uuid, p_details jsonb, p_reason text default null) returns void
language plpgsql security definer set search_path = public as $$
declare v_role text;
begin
  select case when platform_role = 'superadmin' then 'superadmin'
              when exists (select 1 from company_admins where user_id = auth.uid() and active) then 'admin_empresa'
              else 'participante' end
    into v_role from profiles where id = auth.uid();
  insert into audit_log(actor_id, actor_role, company_id, action, entity, entity_id, details, reason)
  values (auth.uid(), coalesce(v_role, case when auth.uid() is null then 'sistema' else 'usuario' end),
          p_company, p_action, p_entity, p_entity_id, p_details,
          coalesce(p_reason, nullif(current_setting('app.audit_reason', true), '')));
end $$;

create or replace function public.audit_trigger() returns trigger
language plpgsql security definer set search_path = public as $$
declare
  v_old jsonb := case when tg_op in ('UPDATE','DELETE') then to_jsonb(old) else null end;
  v_new jsonb := case when tg_op in ('INSERT','UPDATE') then to_jsonb(new) else null end;
  v_row jsonb := coalesce(v_new, v_old);
  v_diff jsonb := '{}'::jsonb;
  k text;
begin
  if tg_op = 'UPDATE' then
    for k in select jsonb_object_keys(v_new) loop
      if (v_new -> k) is distinct from (v_old -> k) and k not in ('content_md','updated_at','case_feedback') then
        v_diff := v_diff || jsonb_build_object(k, jsonb_build_object('antes', v_old -> k, 'despues', v_new -> k));
      elsif (v_new -> k) is distinct from (v_old -> k) and k = 'content_md' then
        v_diff := v_diff || jsonb_build_object(k, 'modificado');
      end if;
    end loop;
    if v_diff = '{}'::jsonb then return new; end if;
  end if;
  perform public.audit_write(lower(tg_op), tg_table_name, v_row ->> coalesce(tg_argv[0], 'id'),
    nullif(v_row ->> 'company_id', '')::uuid,
    case when tg_op = 'UPDATE' then v_diff when tg_op = 'INSERT' then v_new - 'content_md' else v_old - 'content_md' end);
  return coalesce(new, old);
end $$;

create or replace function public.touch_updated_at() returns trigger
language plpgsql as $$ begin new.updated_at := now(); return new; end $$;

-- Validación del plan de horas contra la regla normativa del periodo
create or replace function public.check_company_plan() returns trigger
language plpgsql security definer set search_path = public as $$
declare r normative_rules;
begin
  select * into r from normative_rules where period_year = new.period_year;
  if r.id is null then
    raise exception 'No existe configuración normativa para el periodo %', new.period_year using errcode = 'P0001';
  end if;
  if new.planned_hours < r.min_hours or (r.max_hours is not null and new.planned_hours > r.max_hours) then
    raise exception 'Las horas planificadas (%) deben estar entre % y % para el periodo %',
      new.planned_hours, r.min_hours, coalesce(r.max_hours::text, 'sin máximo'), new.period_year using errcode = 'P0001';
  end if;
  return new;
end $$;
create trigger company_plan_check before insert or update on public.company_period_plans
  for each row execute function public.check_company_plan();

create trigger t_app_settings_upd before update on public.app_settings for each row execute function public.touch_updated_at();
create trigger t_rules_upd before update on public.normative_rules for each row execute function public.touch_updated_at();
create trigger t_profiles_upd before update on public.profiles for each row execute function public.touch_updated_at();
create trigger t_plans_upd before update on public.company_period_plans for each row execute function public.touch_updated_at();

create trigger audit_app_settings after insert or update or delete on public.app_settings for each row execute function public.audit_trigger();
create trigger audit_normative after insert or update or delete on public.normative_rules for each row execute function public.audit_trigger();
create trigger audit_companies after insert or update or delete on public.companies for each row execute function public.audit_trigger();
create trigger audit_codes after insert or update or delete on public.company_registration_codes for each row execute function public.audit_trigger();
create trigger audit_plans after insert or update or delete on public.company_period_plans for each row execute function public.audit_trigger('company_id');
create trigger audit_admins after insert or update or delete on public.company_admins for each row execute function public.audit_trigger('user_id');
create trigger audit_memberships after insert or update or delete on public.memberships for each row execute function public.audit_trigger();
create trigger audit_profiles after update or delete on public.profiles for each row execute function public.audit_trigger();
create trigger audit_privacy after insert or update or delete on public.privacy_notices for each row execute function public.audit_trigger();
create trigger audit_channels after insert or update or delete on public.company_complaint_channels for each row execute function public.audit_trigger();
create trigger audit_dsr after insert or update on public.data_subject_requests for each row execute function public.audit_trigger();
create trigger audit_retention after insert or update or delete on public.retention_policies for each row execute function public.audit_trigger('entity');

-- =====================================================================
-- RLS
-- =====================================================================
alter table public.app_settings enable row level security;
alter table public.topics enable row level security;
alter table public.normative_rules enable row level security;
alter table public.companies enable row level security;
alter table public.company_registration_codes enable row level security;
alter table public.company_period_plans enable row level security;
alter table public.profiles enable row level security;
alter table public.company_admins enable row level security;
alter table public.memberships enable row level security;
alter table public.company_complaint_channels enable row level security;
alter table public.privacy_notices enable row level security;
alter table public.privacy_acceptances enable row level security;
alter table public.data_subject_requests enable row level security;
alter table public.retention_policies enable row level security;
alter table public.audit_log enable row level security;
alter table public.email_outbox enable row level security;

-- Privilegios base: se otorgan explícitamente (no se depende de privilegios por defecto)
revoke all on all tables in schema public from anon, authenticated;
grant select on public.topics, public.normative_rules, public.privacy_notices to anon, authenticated;
grant select, update on public.app_settings to authenticated;
grant select, insert, update on public.companies to authenticated;
grant select, insert, update on public.company_registration_codes to authenticated;
grant select, insert, update, delete on public.company_period_plans to authenticated;
grant select on public.profiles to authenticated;
grant update (first_names, last_names) on public.profiles to authenticated;
grant select, insert, update, delete on public.company_admins to authenticated;
grant select on public.memberships to authenticated;
grant select, insert, update, delete on public.company_complaint_channels to authenticated;
grant insert, update, delete on public.normative_rules, public.privacy_notices, public.topics to authenticated;
grant select on public.privacy_acceptances to authenticated;
grant select, update on public.data_subject_requests to authenticated;
grant select, insert, update, delete on public.retention_policies to authenticated;
grant select on public.audit_log to authenticated;
grant select on public.email_outbox to authenticated;

-- app_settings
create policy app_settings_read on public.app_settings for select to authenticated using (true);
create policy app_settings_write on public.app_settings for update to authenticated using (public.is_superadmin()) with check (public.is_superadmin());
-- topics / normas / aviso de privacidad: lectura pública; escritura superadmin
create policy topics_read on public.topics for select to anon, authenticated using (true);
create policy topics_write on public.topics for all to authenticated using (public.is_superadmin()) with check (public.is_superadmin());
create policy rules_read on public.normative_rules for select to anon, authenticated using (true);
create policy rules_insert on public.normative_rules for insert to authenticated with check (public.is_superadmin());
create policy rules_update on public.normative_rules for update to authenticated using (public.is_superadmin()) with check (public.is_superadmin());
create policy rules_delete on public.normative_rules for delete to authenticated using (public.is_superadmin());
create policy privacy_read on public.privacy_notices for select to anon, authenticated using (true);
create policy privacy_write on public.privacy_notices for all to authenticated using (public.is_superadmin()) with check (public.is_superadmin());
-- empresas
create policy companies_read on public.companies for select to authenticated
  using (public.is_company_admin(id) or public.is_company_member(id));
create policy companies_insert on public.companies for insert to authenticated with check (public.is_superadmin());
create policy companies_update on public.companies for update to authenticated using (public.is_superadmin()) with check (public.is_superadmin());
-- códigos de registro: solo administradores
create policy codes_read on public.company_registration_codes for select to authenticated using (public.is_company_admin(company_id));
create policy codes_insert on public.company_registration_codes for insert to authenticated with check (public.is_superadmin());
create policy codes_update on public.company_registration_codes for update to authenticated using (public.is_superadmin()) with check (public.is_superadmin());
-- planes de horas
create policy plans_read on public.company_period_plans for select to authenticated
  using (public.is_company_admin(company_id) or public.is_company_member(company_id));
create policy plans_write on public.company_period_plans for all to authenticated using (public.is_superadmin()) with check (public.is_superadmin());
-- perfiles
create policy profiles_read on public.profiles for select to authenticated using (id = auth.uid() or public.admin_can_view_profile(id));
create policy profiles_update_self on public.profiles for update to authenticated using (id = auth.uid()) with check (id = auth.uid());
-- administradores de empresa
create policy admins_read on public.company_admins for select to authenticated using (user_id = auth.uid() or public.is_company_admin(company_id));
create policy admins_write on public.company_admins for all to authenticated using (public.is_superadmin()) with check (public.is_superadmin());
-- membresías (escritura solo mediante funciones)
create policy memberships_read on public.memberships for select to authenticated using (user_id = auth.uid() or public.is_company_admin(company_id));
-- canales de denuncia (configurados por cada empresa)
create policy channels_read on public.company_complaint_channels for select to authenticated
  using (public.is_company_admin(company_id) or public.is_company_member(company_id));
create policy channels_write on public.company_complaint_channels for all to authenticated
  using (public.is_company_admin(company_id)) with check (public.is_company_admin(company_id));
-- privacidad
create policy acceptances_read on public.privacy_acceptances for select to authenticated using (user_id = auth.uid() or public.is_superadmin());
create policy dsr_read on public.data_subject_requests for select to authenticated
  using (user_id = auth.uid() or public.is_superadmin() or (company_id is not null and public.is_company_admin(company_id)));
create policy dsr_update on public.data_subject_requests for update to authenticated
  using (public.is_superadmin() or (company_id is not null and public.is_company_admin(company_id)))
  with check (public.is_superadmin() or (company_id is not null and public.is_company_admin(company_id)));
create policy retention_read on public.retention_policies for select to authenticated using (true);
create policy retention_write on public.retention_policies for all to authenticated using (public.is_superadmin()) with check (public.is_superadmin());
-- auditoría: lectura superadmin / admin de la empresa. Sin políticas de escritura (solo funciones).
create policy audit_read on public.audit_log for select to authenticated
  using (public.is_superadmin() or (company_id is not null and public.is_company_admin(company_id)));
create policy outbox_read on public.email_outbox for select to authenticated using (public.is_superadmin());
