-- =====================================================================
-- Migración 7: protección de datos personales (LOPDP)
-- - Separación de bases de legitimación: información obligatoria (art. 7) y consentimiento opcional
--   para el dato de sexo (art. 8).
-- - Registro probatorio de consentimientos (solo inserción).
-- - Aviso versión 1.1 administrable, con datos por completar y hash del texto mostrado.
-- - Derechos del titular: nuevos tipos, código de empresa, confirmación por correo, número y plazos.
-- =====================================================================

-- ---------------------------------------------------------------------
-- 1. Dato de sexo: solo Mujer, Hombre, Prefiero no informar. Opcional y con consentimiento.
--    No existe evidencia de consentimiento para los datos previos: se eliminan.
-- ---------------------------------------------------------------------
alter table public.memberships drop constraint if exists memberships_sex_check;
update public.memberships set sex = null where sex is not null;
alter table public.memberships add constraint memberships_sex_check check (sex in ('mujer','hombre','prefiero_no_informar'));

-- ---------------------------------------------------------------------
-- 2. Datos de contacto de protección de datos de cada empresa (responsable)
-- ---------------------------------------------------------------------
alter table public.companies add column if not exists address text null check (address is null or length(trim(address)) between 5 and 300);
alter table public.companies add column if not exists privacy_email text null check (privacy_email is null or privacy_email ~* '^[^@\s]+@[^@\s]+\.[^@\s]+$');

-- ---------------------------------------------------------------------
-- 3. Configuración del aviso (datos [POR COMPLETAR] editables por la superadministración)
-- ---------------------------------------------------------------------
create table public.privacy_settings (
  id smallint primary key default 1 check (id = 1),
  processor_ruc text null check (processor_ruc is null or processor_ruc ~ '^[0-9]{13}$'),
  processor_address text null check (processor_address is null or length(trim(processor_address)) between 5 and 300),
  processor_email text null check (processor_email is null or processor_email ~* '^[^@\s]+@[^@\s]+\.[^@\s]+$'),
  dpo_info text null check (dpo_info is null or length(trim(dpo_info)) between 3 and 500),
  retention_years int null check (retention_years between 1 and 50),
  hosting_region text null check (hosting_region is null or length(trim(hosting_region)) between 3 and 500),
  transfer_mechanism text null check (transfer_mechanism is null or length(trim(transfer_mechanism)) between 3 and 1000),
  dsr_response_days int null check (dsr_response_days between 1 and 120),
  updated_at timestamptz not null default now(),
  updated_by uuid null
);
comment on table public.privacy_settings is 'Datos del aviso de protección de datos que deben completarse y validarse jurídicamente. NULL = [POR COMPLETAR].';
insert into public.privacy_settings(id, hosting_region) values (1,
  'Estados Unidos de América (Supabase: región us-west-2, Oregón; Vercel: funciones en la región pdx1, Portland, Oregón, y red de distribución de contenido global)')
on conflict do nothing;
create trigger privacy_settings_touch before update on public.privacy_settings for each row execute function public.touch_updated_at();
create trigger audit_privacy_settings after insert or update on public.privacy_settings for each row execute function public.audit_trigger();
alter table public.privacy_settings enable row level security;
grant select on public.privacy_settings to anon, authenticated;
grant update on public.privacy_settings to authenticated;
create policy privacy_settings_read on public.privacy_settings for select to anon, authenticated using (true);
create policy privacy_settings_write on public.privacy_settings for update to authenticated using (public.is_superadmin()) with check (public.is_superadmin());

-- ---------------------------------------------------------------------
-- 4. Versiones del aviso: fecha de vigencia y textos renderizados (evidencia del texto exacto mostrado)
-- ---------------------------------------------------------------------
alter table public.privacy_notices add column if not exists effective_date date null;

create table public.privacy_notice_renders (
  notice_hash text primary key check (notice_hash ~ '^[0-9a-f]{64}$'),
  notice_id uuid not null references public.privacy_notices(id),
  rendered_text text not null,
  created_at timestamptz not null default now()
);
alter table public.privacy_notice_renders enable row level security;
grant select on public.privacy_notice_renders to authenticated;
create policy renders_read on public.privacy_notice_renders for select to authenticated using (public.is_superadmin());

-- Texto completo del aviso con los datos configurados. Lo no configurado se muestra como [POR COMPLETAR].
create or replace function public.render_privacy_notice(p_notice uuid) returns text
language plpgsql stable security definer set search_path = public as $$
declare n privacy_notices; s privacy_settings; t text; pc constant text := '[POR COMPLETAR]';
begin
  select * into n from privacy_notices where id = p_notice;
  if n.id is null then return null; end if;
  select * into s from privacy_settings where id = 1;
  t := n.content_md;
  t := replace(t, '{{encargado_ruc}}', coalesce(s.processor_ruc, pc));
  t := replace(t, '{{encargado_direccion}}', coalesce(s.processor_address, '[POR COMPLETAR: dirección]'));
  t := replace(t, '{{encargado_correo}}', coalesce(s.processor_email, '[POR COMPLETAR: correo de HIGIASA S.A.]'));
  t := replace(t, '{{delegado}}', coalesce(s.dpo_info, '[POR COMPLETAR: nombre y correo del delegado, si fue designado. Si no existe, indicarlo.]'));
  t := replace(t, '{{conservacion_anios}}', coalesce(s.retention_years::text, pc));
  t := replace(t, '{{region_servidores}}', coalesce(s.hosting_region, '[POR COMPLETAR: país o región]'));
  t := replace(t, '{{mecanismo_transferencia}}', coalesce(s.transfer_mechanism, '[POR COMPLETAR: mecanismo aplicado]'));
  return upper(n.title) || E'\n' || 'HIGIASA ACADEMY – Capacitación en Igualdad Salarial' || E'\n'
      || 'Versión ' || n.version || ' – Vigente desde ' || coalesce(to_char(n.effective_date, 'DD/MM/YYYY'), '[POR COMPLETAR: fecha]')
      || E'\n\n' || t;
end $$;

create or replace function public.privacy_notice_hash(p_notice uuid) returns text
language sql stable security definer set search_path = public as $$
  select encode(sha256(convert_to(public.render_privacy_notice(p_notice), 'UTF8')), 'hex')
$$;

-- Aviso vigente con su texto y hash (lectura pública)
create or replace function public.current_privacy_notice() returns jsonb
language sql stable security definer set search_path = public as $$
  select jsonb_build_object('id', n.id, 'version', n.version, 'title', n.title, 'effective_date', n.effective_date,
    'published_at', n.published_at, 'text', public.render_privacy_notice(n.id), 'hash', public.privacy_notice_hash(n.id))
    from privacy_notices n where n.is_current
$$;

-- ---------------------------------------------------------------------
-- 5. Registro probatorio de consentimientos (solo inserción)
-- ---------------------------------------------------------------------
create table public.privacy_consents (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null,              -- sin FK: la evidencia se conserva aunque se elimine la cuenta
  company_id uuid null,
  notice_id uuid null references public.privacy_notices(id),
  notice_version text not null,
  notice_hash text not null check (notice_hash ~ '^[0-9a-f]{64}$'),
  scope text not null check (scope in ('informacion_obligatoria','dato_sexo')),
  granted boolean not null,
  granted_at timestamptz null,
  revoked_at timestamptz null,
  ip_hash text null check (ip_hash is null or ip_hash ~ '^[0-9a-f]{64}$'),
  user_agent text null check (user_agent is null or length(user_agent) <= 120),
  source text not null check (source in ('registro','reaceptacion','perfil')),
  created_at timestamptz not null default now(),
  check ((granted and granted_at is not null and revoked_at is null) or (not granted and revoked_at is not null and granted_at is null)),
  check (scope <> 'informacion_obligatoria' or granted)
);
create index on public.privacy_consents(user_id, scope, created_at desc);
create index on public.privacy_consents(company_id, scope);
comment on table public.privacy_consents is 'Evidencia de información (art. 12) y consentimiento (art. 8 LOPDP). Solo inserción: la revocación es un registro nuevo.';

create or replace function public.privacy_consents_immutable() returns trigger
language plpgsql as $$ begin raise exception 'Los registros de consentimiento no se modifican ni se eliminan' using errcode = 'P0001'; end $$;
create trigger privacy_consents_no_update before update or delete on public.privacy_consents
  for each row execute function public.privacy_consents_immutable();
create trigger privacy_consents_no_truncate before truncate on public.privacy_consents
  for each statement execute function public.privacy_consents_immutable();

alter table public.privacy_consents enable row level security;
grant select on public.privacy_consents to authenticated;
-- Solo la persona titular y la superadministración leen registros individuales. La empresa solo ve agregados.
create policy consents_read on public.privacy_consents for select to authenticated using (user_id = auth.uid() or public.is_superadmin());

create or replace function public.has_sex_consent(p_user uuid, p_company uuid) returns boolean
language sql stable security definer set search_path = public as $$
  select coalesce((select granted from privacy_consents
                    where user_id = p_user and company_id is not distinct from p_company and scope = 'dato_sexo'
                    order by created_at desc, id desc limit 1), false)
$$;

-- El dato de sexo solo se guarda con un consentimiento vigente para esa empresa
create or replace function public.memberships_sex_guard() returns trigger
language plpgsql security definer set search_path = public as $$
begin
  if new.sex is not null and not public.has_sex_consent(new.user_id, new.company_id) then
    raise exception 'El dato de sexo requiere una autorización vigente' using errcode = 'P0001';
  end if;
  return new;
end $$;
create trigger memberships_sex_guard before insert or update of sex on public.memberships
  for each row execute function public.memberships_sex_guard();

-- Inserción interna de un registro de consentimiento (verifica la versión y el hash vigentes)
create or replace function public._insert_consent(p_user uuid, p_company uuid, p_notice privacy_notices, p_hash text,
  p_scope text, p_granted boolean, p_ip_hash text, p_ua text, p_source text) returns uuid
language plpgsql security definer set search_path = public as $$
declare v_id uuid;
begin
  insert into privacy_notice_renders(notice_hash, notice_id, rendered_text)
  values (p_hash, p_notice.id, public.render_privacy_notice(p_notice.id)) on conflict do nothing;
  insert into privacy_consents(user_id, company_id, notice_id, notice_version, notice_hash, scope, granted, granted_at, revoked_at, ip_hash, user_agent, source)
  values (p_user, p_company, p_notice.id, p_notice.version, p_hash, p_scope, p_granted,
          case when p_granted then now() end, case when not p_granted then now() end,
          nullif(p_ip_hash, ''), left(nullif(p_ua, ''), 120), p_source)
  returning id into v_id;
  perform public.audit_write('consentimiento', 'privacy_consents', v_id::text, p_company,
    jsonb_build_object('alcance', p_scope, 'otorgado', p_granted, 'version', p_notice.version, 'origen', p_source));
  return v_id;
end $$;
revoke all on function public._insert_consent(uuid, uuid, privacy_notices, text, text, boolean, text, text, text) from public, anon, authenticated;

create or replace function public._current_notice_checked(p_version text, p_hash text) returns privacy_notices
language plpgsql stable security definer set search_path = public as $$
declare n privacy_notices;
begin
  select * into n from privacy_notices where is_current;
  if n.id is null or n.version <> p_version or public.privacy_notice_hash(n.id) <> coalesce(p_hash, '') then
    perform public._raise('El aviso de protección de datos cambió. Recargue la página y revíselo nuevamente.');
  end if;
  return n;
end $$;
revoke all on function public._current_notice_checked(text, text) from public, anon, authenticated;

-- ¿Debe la persona revisar el aviso vigente? (bloquea el acceso al curso hasta revisarlo)
create or replace function public.privacy_review_needed() returns boolean
language sql stable security definer set search_path = public as $$
  select auth.uid() is not null and exists (select 1 from privacy_notices n where n.is_current)
     and not exists (select 1 from privacy_consents c join privacy_notices n on n.id = c.notice_id and n.is_current
                      where c.user_id = auth.uid() and c.scope = 'informacion_obligatoria')
$$;

-- Reaceptación de una nueva versión (servidor con clave de servicio; el usuario se toma de la sesión validada)
create or replace function public.review_privacy_notice(p_user uuid, p_version text, p_hash text, p_sex_consent boolean,
  p_sex text, p_ip_hash text, p_ua text) returns void
language plpgsql security definer set search_path = public as $$
declare n privacy_notices; v_companies uuid[]; c uuid;
begin
  if not public.is_service_role() then perform public._raise('No autorizado'); end if;
  if not exists (select 1 from profiles where id = p_user) then perform public._raise('No autorizado'); end if;
  n := public._current_notice_checked(p_version, p_hash);
  select coalesce(array_agg(distinct company_id), '{}') into v_companies
    from memberships where user_id = p_user and period_year = public.current_period() and status <> 'rechazado';
  if cardinality(v_companies) = 0 then
    perform public._insert_consent(p_user, null, n, p_hash, 'informacion_obligatoria', true, p_ip_hash, p_ua, 'reaceptacion');
    return;
  end if;
  foreach c in array v_companies loop
    perform public._insert_consent(p_user, c, n, p_hash, 'informacion_obligatoria', true, p_ip_hash, p_ua, 'reaceptacion');
    if coalesce(p_sex_consent, false) and not public.has_sex_consent(p_user, c) then
      if p_sex is null or p_sex not in ('mujer','hombre','prefiero_no_informar') then perform public._raise('Seleccione una opción del dato de sexo'); end if;
      perform public._insert_consent(p_user, c, n, p_hash, 'dato_sexo', true, p_ip_hash, p_ua, 'reaceptacion');
      update memberships set sex = p_sex where user_id = p_user and company_id = c and period_year = public.current_period();
    end if;
  end loop;
end $$;

-- Otorgar o revocar el consentimiento del dato de sexo desde "Mi perfil"
create or replace function public.set_sex_consent(p_user uuid, p_company uuid, p_grant boolean, p_sex text, p_ip_hash text, p_ua text) returns void
language plpgsql security definer set search_path = public as $$
declare n privacy_notices;
begin
  if not public.is_service_role() then perform public._raise('No autorizado'); end if;
  if not exists (select 1 from memberships where user_id = p_user and company_id = p_company) then perform public._raise('No autorizado'); end if;
  select * into n from privacy_notices where is_current;
  if n.id is null then perform public._raise('No hay un aviso vigente'); end if;
  if p_grant then
    if p_sex is null or p_sex not in ('mujer','hombre','prefiero_no_informar') then perform public._raise('Seleccione una opción del dato de sexo'); end if;
    perform public._insert_consent(p_user, p_company, n, public.privacy_notice_hash(n.id), 'dato_sexo', true, p_ip_hash, p_ua, 'perfil');
    update memberships set sex = p_sex where user_id = p_user and company_id = p_company and period_year = public.current_period();
  else
    if not public.has_sex_consent(p_user, p_company) then perform public._raise('No hay una autorización vigente que revocar'); end if;
    perform public._insert_consent(p_user, p_company, n, public.privacy_notice_hash(n.id), 'dato_sexo', false, p_ip_hash, p_ua, 'perfil');
    -- Al revocar se elimina el dato de todos los periodos de esa empresa y queda fuera de las estadísticas futuras
    update memberships set sex = null where user_id = p_user and company_id = p_company;
  end if;
end $$;

-- Indicador agregado para la empresa: nunca qué marcó cada persona
create or replace function public.company_consent_stats(p_company uuid, p_period int) returns jsonb
language plpgsql stable security definer set search_path = public as $$
declare v jsonb;
begin
  if not public.is_company_admin(p_company) then perform public._raise('No autorizado'); end if;
  select jsonb_build_object(
    'participantes', count(*),
    'autorizaron', count(*) filter (where public.has_sex_consent(m.user_id, m.company_id)),
    'mujer', count(*) filter (where m.sex = 'mujer'),
    'hombre', count(*) filter (where m.sex = 'hombre'),
    'prefiero_no_informar', count(*) filter (where m.sex = 'prefiero_no_informar'))
    into v from memberships m where m.company_id = p_company and m.period_year = p_period and m.status = 'aprobado';
  return v;
end $$;

-- Evidencia de un titular (superadministración), con registro en auditoría
create or replace function public.consent_evidence(p_query text) returns jsonb
language plpgsql security definer set search_path = public as $$
declare p profiles; v jsonb;
begin
  if not public.is_superadmin() then perform public._raise('No autorizado'); end if;
  select * into p from profiles where lower(email) = lower(trim(p_query)) or id_number = upper(trim(p_query)) limit 1;
  if p.id is null then return null; end if;
  select jsonb_build_object(
    'titular', jsonb_build_object('id', p.id, 'nombres', p.first_names, 'apellidos', p.last_names, 'identificacion', p.id_number, 'correo', p.email),
    'generado', now(),
    'registros', coalesce((select jsonb_agg(jsonb_build_object('id', c.id, 'empresa', co.legal_name, 'ruc', co.ruc, 'alcance', c.scope,
        'otorgado', c.granted, 'otorgado_en', c.granted_at, 'revocado_en', c.revoked_at, 'version', c.notice_version, 'hash', c.notice_hash,
        'ip_hash', c.ip_hash, 'navegador', c.user_agent, 'origen', c.source, 'creado', c.created_at) order by c.created_at)
      from privacy_consents c left join companies co on co.id = c.company_id where c.user_id = p.id), '[]'::jsonb),
    'textos', coalesce((select jsonb_object_agg(r.notice_hash, r.rendered_text) from privacy_notice_renders r
      where r.notice_hash in (select notice_hash from privacy_consents where user_id = p.id)), '{}'::jsonb)) into v;
  perform public.audit_write('exportacion', 'privacy_consents', p.id::text, null, jsonb_build_object('motivo', 'evidencia de consentimiento del titular'));
  return v;
end $$;

-- ---------------------------------------------------------------------
-- 6. Registro de participantes: información obligatoria + consentimiento opcional del dato de sexo
-- ---------------------------------------------------------------------
drop function if exists public.complete_registration(uuid, text, text, text, text, text, text, text, text, text, text, text, text);
create or replace function public.complete_registration(
  p_user uuid, p_first text, p_last text, p_id_type text, p_id_number text, p_email text,
  p_code text, p_ruc text, p_position text, p_department text, p_sex text, p_condition text,
  p_notice_version text, p_notice_hash text, p_sex_consent boolean, p_ip_hash text, p_ua text)
returns jsonb language plpgsql security definer set search_path = public as $$
declare v_company uuid; v_code uuid; n privacy_notices; v_mid uuid; v_period int := public.current_period(); v_sex text;
begin
  if not public.is_service_role() then perform public._raise('No autorizado'); end if;
  select company_id, code_id into v_company, v_code from public._resolve_code(p_code, p_ruc);
  if v_company is null then perform public._raise('Código de registro inválido o revocado'); end if;
  n := public._current_notice_checked(p_notice_version, p_notice_hash);
  -- Sin autorización expresa el dato de sexo no se guarda
  v_sex := case when coalesce(p_sex_consent, false) then nullif(p_sex, '') end;
  if v_sex is not null and v_sex not in ('mujer','hombre','prefiero_no_informar') then perform public._raise('Opción del dato de sexo no válida'); end if;
  insert into profiles(id, first_names, last_names, id_type, id_number, email)
  values (p_user, trim(p_first), trim(p_last), p_id_type, upper(trim(p_id_number)), lower(trim(p_email)));
  perform public._insert_consent(p_user, v_company, n, p_notice_hash, 'informacion_obligatoria', true, p_ip_hash, p_ua, 'registro');
  if coalesce(p_sex_consent, false) then
    perform public._insert_consent(p_user, v_company, n, p_notice_hash, 'dato_sexo', true, p_ip_hash, p_ua, 'registro');
  end if;
  insert into memberships(user_id, company_id, period_year, position, department, sex, condition, registration_code_id)
  values (p_user, v_company, v_period, trim(p_position), trim(p_department), v_sex, p_condition, v_code)
  returning id into v_mid;
  insert into privacy_acceptances(user_id, notice_id, version) values (p_user, n.id, n.version);
  insert into email_outbox(to_email, template, subject, payload)
  select ca_p.email, 'registro_pendiente', 'Nuevo registro pendiente de aprobación', jsonb_build_object('membership_id', v_mid)
    from company_admins ca join profiles ca_p on ca_p.id = ca.user_id where ca.company_id = v_company and ca.active;
  return jsonb_build_object('membership_id', v_mid, 'company_id', v_company, 'period_year', v_period);
end $$;

-- Unirse a otra empresa o periodo: también declara la información y, opcionalmente, autoriza el dato de sexo
drop function if exists public.join_company(text, text, text, text, text, text);
create or replace function public.join_company(p_user uuid, p_code text, p_ruc text, p_position text, p_department text, p_sex text,
  p_condition text, p_notice_version text, p_notice_hash text, p_sex_consent boolean, p_ip_hash text, p_ua text)
returns jsonb language plpgsql security definer set search_path = public as $$
declare v_company uuid; v_code uuid; v_mid uuid; v_period int := public.current_period(); n privacy_notices; v_sex text;
begin
  if not public.is_service_role() then perform public._raise('No autorizado'); end if;
  if p_user is null or not exists (select 1 from profiles where id = p_user) then perform public._raise('No autorizado'); end if;
  select company_id, code_id into v_company, v_code from public._resolve_code(p_code, p_ruc);
  if v_company is null then perform public._raise('Código de registro inválido o revocado'); end if;
  if exists (select 1 from memberships where user_id = p_user and company_id = v_company and period_year = v_period) then
    perform public._raise('Ya existe un registro suyo en esta empresa para el periodo ' || v_period);
  end if;
  if p_condition not in ('trabajador','directorio','representante_legal','otro') then perform public._raise('Condición inválida'); end if;
  n := public._current_notice_checked(p_notice_version, p_notice_hash);
  v_sex := case when coalesce(p_sex_consent, false) then nullif(p_sex, '') end;
  if v_sex is not null and v_sex not in ('mujer','hombre','prefiero_no_informar') then perform public._raise('Opción del dato de sexo no válida'); end if;
  perform public._insert_consent(p_user, v_company, n, p_notice_hash, 'informacion_obligatoria', true, p_ip_hash, p_ua, 'perfil');
  if coalesce(p_sex_consent, false) and not public.has_sex_consent(p_user, v_company) then
    perform public._insert_consent(p_user, v_company, n, p_notice_hash, 'dato_sexo', true, p_ip_hash, p_ua, 'perfil');
  end if;
  if not coalesce(p_sex_consent, false) then v_sex := null; end if;
  insert into memberships(user_id, company_id, period_year, position, department, sex, condition, registration_code_id)
  values (p_user, v_company, v_period, trim(p_position), trim(p_department), v_sex, p_condition, v_code)
  returning id into v_mid;
  return jsonb_build_object('membership_id', v_mid, 'period_year', v_period);
end $$;

-- La aceptación simple anterior queda reemplazada por review_privacy_notice
drop function if exists public.accept_privacy(text);

-- La matriz para la empresa ya no incluye el dato de sexo individual (solo agregados)
drop function if exists public.company_matrix(uuid, int);
create or replace function public.company_matrix(p_company uuid, p_period int) returns table (
  membership_id uuid, id_type text, id_number text, first_names text, last_names text, email text,
  job_position text, department text, member_condition text, membership_status text, registered_at timestamptz, summary jsonb)
language plpgsql stable security definer set search_path = public as $$
begin
  if not public.is_company_admin(p_company) then perform public._raise('No autorizado'); end if;
  return query
    select m.id, p.id_type, p.id_number, p.first_names, p.last_names, p.email, m.position, m.department, m.condition,
           m.status, m.created_at, public._period_summary(m.id)
      from memberships m join profiles p on p.id = m.user_id
     where m.company_id = p_company and m.period_year = p_period
     order by p.last_names, p.first_names;
end $$;
delete from public.sut_column_mappings where field_key = 'sex';

-- La columna sexo de memberships deja de ser legible por la empresa (grants de columna)
revoke select on public.memberships from authenticated;
grant select (id, user_id, company_id, period_year, position, department, condition, status, status_reason,
  reviewed_by, reviewed_at, registration_code_id, created_at) on public.memberships to authenticated;
-- La persona titular lee su propio dato de sexo mediante esta función
create or replace function public.my_sex_data() returns table (membership_id uuid, company_id uuid, period_year int, sex text, consent boolean)
language sql stable security definer set search_path = public as $$
  select m.id, m.company_id, m.period_year, m.sex, public.has_sex_consent(m.user_id, m.company_id)
    from memberships m where m.user_id = auth.uid()
$$;

-- Contacto de protección de datos de la empresa (administración de la empresa o superadministración)
create or replace function public.set_company_privacy_contact(p_company uuid, p_address text, p_email text) returns void
language plpgsql security definer set search_path = public as $$
begin
  if not public.is_company_admin(p_company) then perform public._raise('No autorizado'); end if;
  update companies set address = nullif(trim(p_address), ''), privacy_email = nullif(lower(trim(p_email)), '') where id = p_company;
end $$;

-- Responsables (empresas) de la persona con sesión iniciada, para el numeral 1 del aviso
create or replace function public.my_privacy_controllers() returns table (legal_name text, ruc text, address text, privacy_email text)
language sql stable security definer set search_path = public as $$
  select distinct c.legal_name, c.ruc, c.address, c.privacy_email from companies c join memberships m on m.company_id = c.id
   where m.user_id = auth.uid()
$$;

-- ---------------------------------------------------------------------
-- 7. Derechos del titular
-- ---------------------------------------------------------------------
create sequence if not exists public.dsr_number_seq;
alter table public.data_subject_requests drop constraint if exists data_subject_requests_request_type_check;
alter table public.data_subject_requests drop constraint if exists data_subject_requests_status_check;
update public.data_subject_requests set status = 'respondida' where status = 'atendida';
alter table public.data_subject_requests
  add column if not exists request_number text null unique,
  add column if not exists confirmation_hash text null,
  add column if not exists confirmation_expires_at timestamptz null,
  add column if not exists confirmed_at timestamptz null,
  add column if not exists due_date date null,
  add constraint data_subject_requests_request_type_check check (request_type in ('acceso','rectificacion','actualizacion','eliminacion',
    'oposicion','portabilidad','suspension','no_automatizadas','revocar_sexo')),
  add constraint data_subject_requests_status_check check (status in ('pendiente_confirmacion','recibida','en_tramite','respondida','rechazada'));
update public.data_subject_requests set request_number = 'SOL-' || to_char(created_at at time zone 'America/Guayaquil', 'YYYY') || '-' || lpad(nextval('public.dsr_number_seq')::text, 6, '0'),
  confirmed_at = coalesce(confirmed_at, created_at) where request_number is null;
alter table public.data_subject_requests alter column request_number set not null;

-- Las actualizaciones de estado pasan por respond_data_request (no por UPDATE directo)
drop policy if exists dsr_update on public.data_subject_requests;
revoke update on public.data_subject_requests from authenticated;
revoke select on public.data_subject_requests from authenticated;
grant select (id, user_id, company_id, full_name, email, request_type, details, status, response, created_at, resolved_at,
  resolved_by, request_number, confirmed_at, due_date) on public.data_subject_requests to authenticated;
drop policy if exists dsr_read on public.data_subject_requests;
create policy dsr_read on public.data_subject_requests for select to authenticated
  using (user_id = auth.uid() or public.is_superadmin()
         or (company_id is not null and status <> 'pendiente_confirmacion' and public.is_company_admin(company_id)));

create or replace function public._dsr_notify(r data_subject_requests) returns void
language plpgsql security definer set search_path = public as $$
begin
  -- Enrutamiento: administración de la empresa responsable, con copia a la superadministración (bandeja; sin envío real)
  insert into email_outbox(to_email, template, subject, payload)
  select distinct p.email, 'dsr_nueva', 'Nueva solicitud de derechos del titular ' || r.request_number,
         jsonb_build_object('request_id', r.id, 'request_number', r.request_number, 'copia', false)
    from company_admins ca join profiles p on p.id = ca.user_id where ca.company_id = r.company_id and ca.active;
  insert into email_outbox(to_email, template, subject, payload)
  select p.email, 'dsr_nueva', 'Copia: nueva solicitud de derechos del titular ' || r.request_number,
         jsonb_build_object('request_id', r.id, 'request_number', r.request_number, 'copia', true)
    from profiles p where p.platform_role = 'superadmin';
end $$;
revoke all on function public._dsr_notify(data_subject_requests) from public, anon, authenticated;

drop function if exists public.submit_data_request(text, text, text, text);
create or replace function public.submit_data_request(p_full_name text, p_email text, p_type text, p_details text,
  p_company_code text, p_company uuid, p_site_url text) returns jsonb
language plpgsql security definer set search_path = public as $$
declare v_company uuid; v_number text; v_token text; r data_subject_requests; v_days int; v_email text := lower(trim(p_email));
begin
  if (select count(*) from data_subject_requests where lower(email) = v_email and created_at > now() - interval '1 day') >= 5 then
    perform public._raise('Ha alcanzado el máximo de solicitudes diarias');
  end if;
  if p_type not in ('acceso','rectificacion','actualizacion','eliminacion','oposicion','portabilidad','suspension','no_automatizadas','revocar_sexo') then
    perform public._raise('Tipo de solicitud inválido');
  end if;
  if auth.uid() is not null then
    -- Con sesión: empresa preseleccionada entre las del titular
    select m.company_id into v_company from memberships m where m.user_id = auth.uid() and m.company_id = p_company limit 1;
    if v_company is null then select company_id into v_company from public._resolve_code(p_company_code, null); end if;
  else
    select company_id into v_company from public._resolve_code(p_company_code, null);
  end if;
  if v_company is null then perform public._raise('El código de empresa no es válido'); end if;
  select dsr_response_days into v_days from privacy_settings where id = 1;
  v_number := 'SOL-' || to_char(now() at time zone 'America/Guayaquil', 'YYYY') || '-' || lpad(nextval('dsr_number_seq')::text, 6, '0');
  if auth.uid() is not null then
    -- Identidad verificada por la sesión: se tramita de inmediato
    insert into data_subject_requests(user_id, company_id, full_name, email, request_type, details, status, request_number, confirmed_at, due_date)
    values (auth.uid(), v_company, trim(p_full_name), v_email, p_type, trim(p_details), 'recibida', v_number, now(),
            case when v_days is not null then public.ec_today() + v_days end)
    returning * into r;
    perform public._dsr_notify(r);
  else
    -- Sin sesión: se envía un enlace de confirmación al correo; solo se tramita al confirmarse
    v_token := encode(extensions.gen_random_bytes(24), 'hex');
    insert into data_subject_requests(user_id, company_id, full_name, email, request_type, details, status, request_number,
      confirmation_hash, confirmation_expires_at)
    values (null, v_company, trim(p_full_name), v_email, p_type, trim(p_details), 'pendiente_confirmacion', v_number,
            encode(sha256(convert_to(v_token, 'UTF8')), 'hex'), now() + interval '48 hours')
    returning * into r;
    insert into email_outbox(to_email, template, subject, payload)
    values (v_email, 'dsr_confirmacion', 'Confirme su solicitud ' || v_number || ' - HIGIASA ACADEMY',
            jsonb_build_object('request_number', v_number, 'link', rtrim(coalesce(p_site_url, ''), '/') || '/derechos/confirmar?token=' || v_token));
  end if;
  return jsonb_build_object('request_number', r.request_number, 'status', r.status);
end $$;

create or replace function public.confirm_data_request(p_token text) returns jsonb
language plpgsql security definer set search_path = public as $$
declare r data_subject_requests; v_days int;
begin
  select * into r from data_subject_requests
   where confirmation_hash = encode(sha256(convert_to(coalesce(p_token, ''), 'UTF8')), 'hex') and status = 'pendiente_confirmacion';
  if r.id is null then perform public._raise('El enlace no es válido o ya fue usado'); end if;
  if r.confirmation_expires_at < now() then perform public._raise('El enlace venció. Presente la solicitud nuevamente.'); end if;
  select dsr_response_days into v_days from privacy_settings where id = 1;
  update data_subject_requests set status = 'recibida', confirmed_at = now(), confirmation_hash = null,
    due_date = case when v_days is not null then public.ec_today() + v_days end
   where id = r.id returning * into r;
  perform public._dsr_notify(r);
  return jsonb_build_object('request_number', r.request_number, 'status', r.status);
end $$;

create or replace function public.data_request_status(p_number text, p_email text) returns jsonb
language sql stable security definer set search_path = public as $$
  select jsonb_build_object('request_number', request_number, 'status', status, 'request_type', request_type,
                            'created_at', created_at, 'due_date', due_date, 'response', case when status in ('respondida','rechazada') then response end)
    from data_subject_requests where request_number = upper(trim(p_number)) and lower(email) = lower(trim(p_email))
$$;

create or replace function public.respond_data_request(p_id uuid, p_status text, p_response text) returns void
language plpgsql security definer set search_path = public as $$
declare r data_subject_requests;
begin
  select * into r from data_subject_requests where id = p_id;
  if r.id is null or not (public.is_superadmin() or (r.company_id is not null and public.is_company_admin(r.company_id))) then
    perform public._raise('No autorizado');
  end if;
  if r.status = 'pendiente_confirmacion' then perform public._raise('La solicitud aún no fue confirmada por el titular'); end if;
  if p_status not in ('recibida','en_tramite','respondida','rechazada') then perform public._raise('Estado inválido'); end if;
  if p_status in ('respondida','rechazada') and length(trim(coalesce(p_response, ''))) < 5 then perform public._raise('Escriba la respuesta o el motivo'); end if;
  update data_subject_requests set status = p_status, response = nullif(trim(p_response), ''),
    resolved_at = case when p_status in ('respondida','rechazada') then now() end, resolved_by = auth.uid()
   where id = p_id;
end $$;

-- ---------------------------------------------------------------------
-- 8. Permisos de ejecución
-- ---------------------------------------------------------------------
do $$
declare f record;
begin
  for f in select p.oid::regprocedure as sig from pg_proc p join pg_namespace n on n.oid = p.pronamespace
            where n.nspname = 'public' and p.proname in ('render_privacy_notice','privacy_notice_hash','current_privacy_notice',
              'has_sex_consent','memberships_sex_guard','privacy_consents_immutable','_insert_consent','_current_notice_checked',
              'privacy_review_needed','review_privacy_notice','set_sex_consent','company_consent_stats','consent_evidence',
              'complete_registration','join_company','company_matrix','my_sex_data','set_company_privacy_contact',
              'my_privacy_controllers','_dsr_notify','submit_data_request','confirm_data_request','data_request_status','respond_data_request') loop
    execute format('revoke all on function %s from public, anon, authenticated', f.sig);
  end loop;
end $$;
grant execute on function public.current_privacy_notice() to anon, authenticated, service_role;
grant execute on function public.privacy_review_needed(), public.company_consent_stats(uuid, int), public.consent_evidence(text),
  public.company_matrix(uuid, int), public.my_sex_data(), public.set_company_privacy_contact(uuid, text, text),
  public.my_privacy_controllers(), public.respond_data_request(uuid, text, text) to authenticated;
grant execute on function public.submit_data_request(text, text, text, text, text, uuid, text), public.confirm_data_request(text),
  public.data_request_status(text, text) to anon, authenticated;
grant execute on function public.complete_registration(uuid, text, text, text, text, text, text, text, text, text, text, text, text, text, boolean, text, text),
  public.join_company(uuid, text, text, text, text, text, text, text, text, boolean, text, text),
  public.review_privacy_notice(uuid, text, text, boolean, text, text, text), public.set_sex_consent(uuid, uuid, boolean, text, text, text),
  public.render_privacy_notice(uuid), public.privacy_notice_hash(uuid), public.has_sex_consent(uuid, uuid) to service_role;

-- Clave de servicio (solo servidor): tablas nuevas. privacy_consents: solo lectura e inserción.
grant select, insert, update on public.privacy_settings, public.privacy_notice_renders to service_role;
grant select, insert on public.privacy_consents to service_role;
grant usage, select on sequence public.dsr_number_seq to service_role;

-- ---------------------------------------------------------------------
-- 9. Aviso de protección de datos personales, versión 1.1 (fuente: content/aviso-privacidad-1.1.md)
--    Al quedar vigente, todas las personas deben revisarlo en su siguiente ingreso.
-- ---------------------------------------------------------------------
update public.privacy_notices set is_current = false where is_current and version <> '1.1';
insert into public.privacy_notices(version, title, content_md, controller_info, processor_info, is_current, effective_date)
values ('1.1', 'Aviso de protección de datos personales', $aviso$## 1. Responsable del tratamiento

El responsable es la empresa empleadora a la que usted pertenece, identificada mediante el código de registro que ingresó. Cuando usted inicia sesión, en esta página se muestran la razón social, el RUC, la dirección y el correo de contacto de protección de datos de su empresa.

## 2. Encargado del tratamiento

HIGIASA S.A., RUC {{encargado_ruc}}, domicilio en {{encargado_direccion}}, Quito, Ecuador. Correo de contacto: {{encargado_correo}}. HIGIASA S.A. opera la plataforma por cuenta de cada empresa, conforme al contrato de encargo suscrito con ella, y no usa los datos para fines propios.

## 3. Delegado de protección de datos

{{delegado}}

## 4. Datos que tratamos

- Identificación: nombres, apellidos, tipo y número de identificación.
- Contacto: correo electrónico.
- Laborales: empresa, cargo, área o departamento, condición (trabajador, miembro del directorio, representante legal u otro participante).
- Académicos: avance, tiempo activo registrado, actividades, respuestas y calificaciones de las evaluaciones, horas reconocidas, capacitaciones externas y sus evidencias, certificados.
- Técnicos de seguridad: registros de acceso y de auditoría.
- Opcional, solo con su autorización: sexo, con fines estadísticos.

No tratamos imágenes de cámara, datos biométricos ni geolocalización.

## 5. Finalidades

- a) Vincularle con su empresa y validar su registro.
- b) Gestionar la capacitación anual obligatoria en igualdad salarial: contenidos, avance, evaluaciones y horas.
- c) Emitir su certificado y permitir su verificación pública por código o QR, que muestra solo nombre, curso, horas, fecha y estado.
- d) Permitir que su empleador prepare el reporte de capacitación y sensibilización ante el Ministerio de Trabajo y Desarrollo Humano en el Sistema Único de Trabajo (SUT) y conserve evidencia para inspecciones laborales.
- e) Garantizar la seguridad de la plataforma y la trazabilidad de los cambios.
- f) Solo si usted lo autoriza: elaborar estadísticas de igualdad con el dato de sexo.

No usamos sus datos para publicidad ni los vendemos o cedemos con fines comerciales.

## 6. Base legal

- Finalidades a) a e): cumplimiento de una obligación legal de su empleador, prevista en la Ley Orgánica para la Igualdad Salarial entre Mujeres y Hombres y en el Acuerdo Ministerial MDT-2025-006, reformado por el Acuerdo Ministerial MTDH-2026-049, y la ejecución de la relación laboral (art. 7 LOPDP).
- Finalidad f): su consentimiento (art. 8 LOPDP), que puede revocar en cualquier momento.

## 7. Consecuencias de entregar o no sus datos

Los datos del numeral 4 (identificación, contacto, laborales y académicos) son necesarios para que su empleador cumpla la obligación de capacitación. Si no los entrega, no podrá registrarse en esta plataforma, y su empleador deberá acreditar su capacitación por otro medio. El dato de sexo es opcional, y no entregarlo no tiene ninguna consecuencia. Entregar datos erróneos o inexactos puede impedir la emisión correcta de su certificado o del reporte de su empleador.

## 8. Conservación

Los datos se conservarán durante {{conservacion_anios}} años contados desde el cierre del periodo de capacitación, para atender los requerimientos de control del Ministerio de Trabajo y Desarrollo Humano. Cumplido el plazo, se eliminarán o anonimizarán. Los registros de consentimiento se conservarán mientras puedan ser requeridos como prueba.

## 9. Destinatarios y transferencias

- El administrador de su empresa, solo respecto del personal de esa empresa.
- HIGIASA S.A., como encargado.
- El Ministerio de Trabajo y Desarrollo Humano, mediante el reporte que presente su empleador.
- Proveedores tecnológicos de alojamiento: Vercel Inc. y Supabase Inc., con servidores en {{region_servidores}}. Esto constituye una transferencia internacional de datos, que se realiza con las garantías previstas en los artículos 55 a 61 de la LOPDP: {{mecanismo_transferencia}}.

## 10. Decisiones automatizadas

La calificación de las evaluaciones y la emisión del certificado se realizan de forma automática según reglas objetivas publicadas: nota mínima, módulos aprobados y encuesta completada. Usted puede solicitar la revisión humana de cualquier resultado a través del administrador de su empresa.

## 11. Sus derechos

Usted puede ejercer los derechos de acceso, rectificación y actualización, eliminación, oposición, portabilidad, suspensión del tratamiento y a no ser objeto de una decisión basada únicamente en valoraciones automatizadas, reconocidos en la LOPDP, así como revocar su consentimiento para el dato de sexo.

Para ello utilice el formulario "Derechos del titular" de esta plataforma o escriba al correo de contacto de protección de datos de su empresa (numeral 1) o a {{encargado_correo}}. Su solicitud será atendida en el plazo previsto en la LOPDP y su Reglamento.

## 12. Reclamos

Si considera que su solicitud no fue atendida o que se han vulnerado sus derechos, puede presentar un reclamo ante la Superintendencia de Protección de Datos Personales.

## 13. Cambios a este aviso

Cualquier cambio se publicará con una nueva versión y fecha, y se le pedirá que lo revise antes de continuar usando la plataforma.

*Texto sujeto a validación jurídica de cada empresa responsable.*
$aviso$,
  'Responsable del tratamiento: la empresa empleadora a la que pertenece la persona participante (numeral 1).',
  'Encargado del tratamiento: HIGIASA S.A. (numeral 2).', true, null)
on conflict (version) do nothing;
