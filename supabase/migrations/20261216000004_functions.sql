-- =====================================================================
-- Migración 4: lógica de negocio en el servidor (funciones RPC).
-- Todas las funciones SECURITY DEFINER validan explícitamente la autorización.
-- =====================================================================

create or replace function public._raise(p_msg text) returns void
language plpgsql as $$ begin raise exception '%', p_msg using errcode = 'P0001'; end $$;

create or replace function public.is_service_role() returns boolean
language sql stable as $$
  select coalesce(nullif(current_setting('request.jwt.claims', true), '')::jsonb ->> 'role', '') = 'service_role'
$$;

create or replace function public.mask_id(p text) returns text
language sql immutable as $$
  select case when length(p) <= 4 then repeat('*', length(p))
              else left(p, 2) || repeat('*', length(p) - 4) || right(p, 2) end
$$;

-- ---------------------------------------------------------------------
-- Resumen del periodo por membresía (uso interno)
-- ---------------------------------------------------------------------
create or replace function public._period_summary(mid uuid) returns jsonb
language plpgsql stable security definer set search_path = public as $$
declare
  m memberships; r normative_rules; v_planned numeric; v_course_min int; v_ext numeric;
  v_topics text[]; v_mods_total int; v_mods_done int; v_final final_results; v_survey boolean;
  v_cert certificates; v_started timestamptz; v_lessons_done int; v_lessons_total int; v_active int;
  v_total numeric; v_covered boolean; v_status text; v_light text; v_ext_pending int;
begin
  select * into m from memberships where id = mid;
  if m.id is null then return null; end if;
  select * into r from normative_rules where period_year = m.period_year;
  select planned_hours into v_planned from company_period_plans where company_id = m.company_id and period_year = m.period_year;
  v_planned := coalesce(v_planned, r.min_hours);
  select coalesce(sum(recognized_minutes), 0) into v_course_min from module_completions where membership_id = mid;
  select coalesce(sum(duration_hours), 0) into v_ext from external_trainings where membership_id = mid and status = 'validada';
  select count(*) into v_ext_pending from external_trainings where membership_id = mid and status = 'enviada';
  select coalesce(array_agg(distinct t order by t), '{}') into v_topics from (
    select mo.topic_code as t from module_completions mc join modules mo on mo.id = mc.module_id where mc.membership_id = mid
    union select unnest(topics) from external_trainings where membership_id = mid and status = 'validada') x;
  select count(*) into v_mods_total from modules mo join courses c on c.id = mo.course_id where mo.active and c.status = 'activo';
  select count(*) into v_mods_done from module_completions mc join modules mo on mo.id = mc.module_id where mc.membership_id = mid and mo.active;
  select * into v_final from final_results where membership_id = mid;
  select exists(select 1 from satisfaction_surveys where membership_id = mid) into v_survey;
  select * into v_cert from certificates where membership_id = mid and status = 'valido';
  select min(started_at), count(*) filter (where completed_at is not null) into v_started, v_lessons_done from lesson_progress where membership_id = mid;
  select count(*) into v_lessons_total from lessons l join modules mo on mo.id = l.module_id where l.active and mo.active;
  select coalesce(active_seconds, 0) into v_active from time_tracking where membership_id = mid;
  v_total := round(v_course_min / 60.0, 2) + v_ext;
  v_covered := coalesce(r.mandatory_topics, array['a','b','c','d']) <@ v_topics;
  v_status := case when v_final.membership_id is not null and v_survey then 'completo'
                   when v_started is not null or v_ext > 0 or v_ext_pending > 0 then 'en_progreso'
                   else 'sin_iniciar' end;
  v_light := case when v_total >= v_planned and v_covered then 'verde'
                  when r.id is not null and public.ec_today() > r.execution_end then 'rojo'
                  else 'amarillo' end;
  return jsonb_build_object(
    'membership_id', m.id, 'period_year', m.period_year, 'membership_status', m.status,
    'planned_hours', v_planned, 'min_hours', r.min_hours, 'max_hours', r.max_hours,
    'course_hours', round(v_course_min / 60.0, 2), 'external_hours', v_ext, 'external_pending', v_ext_pending,
    'total_hours', v_total, 'topics_covered', to_jsonb(v_topics),
    'mandatory_topics', to_jsonb(coalesce(r.mandatory_topics, array['a','b','c','d'])), 'mandatory_covered', v_covered,
    'modules_total', v_mods_total, 'modules_done', v_mods_done,
    'lessons_total', v_lessons_total, 'lessons_done', coalesce(v_lessons_done, 0),
    'final_passed', v_final.membership_id is not null, 'final_score', v_final.score,
    'final_passed_at', v_final.passed_at, 'survey_done', v_survey,
    'certificate_code', v_cert.code, 'certificate_id', v_cert.id,
    'started_at', v_started, 'active_seconds', coalesce(v_active, 0),
    'progress_status', v_status, 'traffic_light', v_light,
    'execution_end', r.execution_end, 'report_deadline', r.report_deadline);
end $$;
revoke all on function public._period_summary(uuid) from public, anon, authenticated;

create or replace function public.period_summary(p_membership uuid) returns jsonb
language plpgsql stable security definer set search_path = public as $$
begin
  if not (public.can_view_membership(p_membership) or public.is_service_role()) then
    perform public._raise('No autorizado');
  end if;
  return public._period_summary(p_membership);
end $$;

-- ---------------------------------------------------------------------
-- Registro
-- ---------------------------------------------------------------------
create or replace function public._resolve_code(p_code text, p_ruc text) returns table(company_id uuid, code_id uuid)
language sql stable security definer set search_path = public as $$
  select c.id, rc.id from company_registration_codes rc join companies c on c.id = rc.company_id
   where rc.code = upper(trim(p_code)) and rc.active and c.status = 'activa'
     and (p_ruc is null or trim(p_ruc) = '' or c.ruc = trim(p_ruc))
$$;
revoke all on function public._resolve_code(text, text) from public, anon, authenticated;

-- Pre-validación (servidor con clave de servicio) para mensajes claros antes de crear la cuenta
create or replace function public.check_registration(p_code text, p_ruc text, p_id_type text, p_id_number text, p_email text)
returns jsonb language plpgsql stable security definer set search_path = public as $$
declare v_company uuid; v_period int := public.current_period();
begin
  if not public.is_service_role() then perform public._raise('No autorizado'); end if;
  select company_id into v_company from public._resolve_code(p_code, p_ruc);
  if v_company is null then return jsonb_build_object('ok', false, 'error', 'codigo_invalido'); end if;
  if exists (select 1 from profiles where id_type = p_id_type and id_number = upper(p_id_number)) then
    return jsonb_build_object('ok', false, 'error', 'identificacion_registrada');
  end if;
  if exists (select 1 from profiles where lower(email) = lower(p_email)) or exists (select 1 from auth.users where lower(email) = lower(p_email)) then
    return jsonb_build_object('ok', false, 'error', 'correo_registrado');
  end if;
  if not exists (select 1 from normative_rules where period_year = v_period) then
    return jsonb_build_object('ok', false, 'error', 'periodo_no_configurado');
  end if;
  return jsonb_build_object('ok', true, 'company_id', v_company, 'period_year', v_period);
end $$;
revoke all on function public.check_registration(text, text, text, text, text) from public, anon, authenticated;
grant execute on function public.check_registration(text, text, text, text, text) to service_role;

create or replace function public.complete_registration(
  p_user uuid, p_first text, p_last text, p_id_type text, p_id_number text, p_email text,
  p_code text, p_ruc text, p_position text, p_department text, p_sex text, p_condition text, p_notice_version text)
returns jsonb language plpgsql security definer set search_path = public as $$
declare v_company uuid; v_code uuid; v_notice privacy_notices; v_mid uuid; v_period int := public.current_period();
begin
  if not public.is_service_role() then perform public._raise('No autorizado'); end if;
  select company_id, code_id into v_company, v_code from public._resolve_code(p_code, p_ruc);
  if v_company is null then perform public._raise('Código de registro inválido o revocado'); end if;
  select * into v_notice from privacy_notices where is_current;
  if v_notice.id is null or v_notice.version <> p_notice_version then
    perform public._raise('Debe aceptar la versión vigente del aviso de privacidad');
  end if;
  insert into profiles(id, first_names, last_names, id_type, id_number, email)
  values (p_user, trim(p_first), trim(p_last), p_id_type, upper(trim(p_id_number)), lower(trim(p_email)));
  insert into memberships(user_id, company_id, period_year, position, department, sex, condition, registration_code_id)
  values (p_user, v_company, v_period, trim(p_position), trim(p_department), nullif(p_sex, ''), p_condition, v_code)
  returning id into v_mid;
  insert into privacy_acceptances(user_id, notice_id, version) values (p_user, v_notice.id, v_notice.version);
  insert into email_outbox(to_email, template, subject, payload)
  select ca_p.email, 'registro_pendiente', 'Nuevo registro pendiente de aprobación', jsonb_build_object('membership_id', v_mid)
    from company_admins ca join profiles ca_p on ca_p.id = ca.user_id where ca.company_id = v_company and ca.active;
  return jsonb_build_object('membership_id', v_mid, 'company_id', v_company, 'period_year', v_period);
end $$;
revoke all on function public.complete_registration(uuid, text, text, text, text, text, text, text, text, text, text, text, text) from public, anon, authenticated;
grant execute on function public.complete_registration(uuid, text, text, text, text, text, text, text, text, text, text, text, text) to service_role;

-- Persona ya registrada que se une a otra empresa o a un nuevo periodo (historial sin mezclar datos)
create or replace function public.join_company(p_code text, p_ruc text, p_position text, p_department text, p_sex text, p_condition text)
returns jsonb language plpgsql security definer set search_path = public as $$
declare v_company uuid; v_code uuid; v_mid uuid; v_period int := public.current_period();
begin
  if auth.uid() is null or not exists (select 1 from profiles where id = auth.uid()) then perform public._raise('No autorizado'); end if;
  select company_id, code_id into v_company, v_code from public._resolve_code(p_code, p_ruc);
  if v_company is null then perform public._raise('Código de registro inválido o revocado'); end if;
  if exists (select 1 from memberships where user_id = auth.uid() and company_id = v_company and period_year = v_period) then
    perform public._raise('Ya existe un registro suyo en esta empresa para el periodo ' || v_period);
  end if;
  if p_condition not in ('trabajador','directorio','representante_legal','otro') then perform public._raise('Condición inválida'); end if;
  insert into memberships(user_id, company_id, period_year, position, department, sex, condition, registration_code_id)
  values (auth.uid(), v_company, v_period, trim(p_position), trim(p_department), nullif(p_sex, ''), p_condition, v_code)
  returning id into v_mid;
  return jsonb_build_object('membership_id', v_mid, 'period_year', v_period);
end $$;

create or replace function public.accept_privacy(p_version text) returns void
language plpgsql security definer set search_path = public as $$
declare v_notice privacy_notices;
begin
  if auth.uid() is null then perform public._raise('No autorizado'); end if;
  select * into v_notice from privacy_notices where is_current and version = p_version;
  if v_notice.id is null then perform public._raise('Versión del aviso no vigente'); end if;
  insert into privacy_acceptances(user_id, notice_id, version) values (auth.uid(), v_notice.id, v_notice.version);
end $$;

create or replace function public.review_membership(p_membership uuid, p_decision text, p_reason text default null)
returns void language plpgsql security definer set search_path = public as $$
declare m memberships;
begin
  select * into m from memberships where id = p_membership;
  if m.id is null or not public.is_company_admin(m.company_id) then perform public._raise('No autorizado'); end if;
  if p_decision not in ('aprobado','rechazado') then perform public._raise('Decisión inválida'); end if;
  if p_decision = 'rechazado' and coalesce(length(trim(p_reason)), 0) < 5 then perform public._raise('Indique el motivo del rechazo'); end if;
  perform set_config('app.audit_reason', coalesce(p_reason, ''), true);
  update memberships set status = p_decision, status_reason = p_reason, reviewed_by = auth.uid(), reviewed_at = now()
   where id = p_membership;
end $$;

-- ---------------------------------------------------------------------
-- Empresas y códigos (superadministrador)
-- ---------------------------------------------------------------------
create or replace function public._new_code() returns text
language sql volatile set search_path = public, extensions as $$
  select 'EMP-' || upper(substr(encode(extensions.gen_random_bytes(8), 'hex'), 1, 4)) || '-' ||
         upper(substr(encode(extensions.gen_random_bytes(8), 'hex'), 1, 6))
$$;

create or replace function public.create_company(p_legal_name text, p_ruc text, p_city text, p_responsible text,
  p_period int, p_planned_hours numeric) returns jsonb
language plpgsql security definer set search_path = public as $$
declare v_id uuid; v_code text := public._new_code();
begin
  if not public.is_superadmin() then perform public._raise('No autorizado'); end if;
  insert into companies(legal_name, ruc, city, responsible_admin_name, created_by)
  values (trim(p_legal_name), trim(p_ruc), trim(p_city), trim(p_responsible), auth.uid()) returning id into v_id;
  insert into company_period_plans(company_id, period_year, planned_hours, updated_by) values (v_id, p_period, p_planned_hours, auth.uid());
  insert into company_registration_codes(company_id, code, created_by) values (v_id, v_code, auth.uid());
  return jsonb_build_object('company_id', v_id, 'code', v_code);
end $$;

create or replace function public.regenerate_registration_code(p_company uuid, p_reason text) returns text
language plpgsql security definer set search_path = public as $$
declare v_code text := public._new_code();
begin
  if not public.is_company_admin(p_company) then perform public._raise('No autorizado'); end if;
  if coalesce(length(trim(p_reason)), 0) < 5 then perform public._raise('Indique el motivo'); end if;
  perform set_config('app.audit_reason', p_reason, true);
  update company_registration_codes set active = false, revoked_at = now(), revoked_by = auth.uid(), revoke_reason = p_reason
   where company_id = p_company and active;
  insert into company_registration_codes(company_id, code, created_by) values (p_company, v_code, auth.uid());
  return v_code;
end $$;

create or replace function public.revoke_registration_code(p_code_id uuid, p_reason text) returns void
language plpgsql security definer set search_path = public as $$
declare v_company uuid;
begin
  select company_id into v_company from company_registration_codes where id = p_code_id;
  if v_company is null or not public.is_company_admin(v_company) then perform public._raise('No autorizado'); end if;
  if coalesce(length(trim(p_reason)), 0) < 5 then perform public._raise('Indique el motivo'); end if;
  perform set_config('app.audit_reason', p_reason, true);
  update company_registration_codes set active = false, revoked_at = now(), revoked_by = auth.uid(), revoke_reason = p_reason where id = p_code_id;
end $$;

create or replace function public.approve_module(p_module uuid, p_approve boolean default true) returns void
language plpgsql security definer set search_path = public as $$
begin
  if not public.is_superadmin() then perform public._raise('No autorizado'); end if;
  update modules set legal_status = case when p_approve then 'aprobado' else 'borrador' end,
         approved_by = case when p_approve then auth.uid() end, approved_at = case when p_approve then now() end
   where id = p_module;
end $$;

-- ---------------------------------------------------------------------
-- Curso: acceso, lecciones, tiempo activo
-- ---------------------------------------------------------------------
create or replace function public._course_access(p_membership uuid) returns memberships
language plpgsql stable security definer set search_path = public as $$
declare m memberships; s app_settings;
begin
  select * into m from memberships where id = p_membership;
  if m.id is null or m.user_id <> auth.uid() then perform public._raise('No autorizado'); end if;
  select * into s from app_settings where id = 1;
  if m.status = 'rechazado' then perform public._raise('Su registro fue rechazado por la empresa'); end if;
  if m.status = 'pendiente' and not s.allow_pending_course_access then
    perform public._raise('Su registro está pendiente de aprobación por la empresa');
  end if;
  return m;
end $$;
revoke all on function public._course_access(uuid) from public, anon, authenticated;

create or replace function public._lesson_unlocked(p_membership uuid, p_lesson uuid) returns boolean
language plpgsql stable security definer set search_path = public as $$
declare l lessons; mo modules;
begin
  select * into l from lessons where id = p_lesson and active;
  if l.id is null then return false; end if;
  select * into mo from modules where id = l.module_id and active;
  if mo.id is null then return false; end if;
  -- Módulo anterior aprobado
  if exists (select 1 from modules p where p.course_id = mo.course_id and p.active and p.position < mo.position
              and not exists (select 1 from module_completions mc where mc.membership_id = p_membership and mc.module_id = p.id)) then
    return false;
  end if;
  -- Lección anterior completada
  return not exists (select 1 from lessons pl where pl.module_id = l.module_id and pl.active and pl.position < l.position
                      and not exists (select 1 from lesson_progress lp where lp.membership_id = p_membership
                                       and lp.lesson_id = pl.id and lp.completed_at is not null));
end $$;
revoke all on function public._lesson_unlocked(uuid, uuid) from public, anon, authenticated;

create or replace function public.open_lesson(p_membership uuid, p_lesson uuid) returns jsonb
language plpgsql security definer set search_path = public as $$
declare v_prev lesson_progress; v_case jsonb; v_reflection text;
begin
  perform public._course_access(p_membership);
  if not public._lesson_unlocked(p_membership, p_lesson) then
    perform public._raise('Esta lección aún no está disponible: complete las anteriores');
  end if;
  insert into lesson_progress(membership_id, lesson_id) values (p_membership, p_lesson)
  on conflict (membership_id, lesson_id) do update set last_visited_at = now();
  select * into v_prev from lesson_progress where membership_id = p_membership and lesson_id = p_lesson;
  select jsonb_build_object('option_index', cr.option_index,
           'consequence', l.case_feedback -> cr.option_index -> 'consequence',
           'feedback', l.case_feedback -> cr.option_index -> 'feedback',
           'is_best', l.case_feedback -> cr.option_index -> 'is_best')
    into v_case from case_responses cr join lessons l on l.id = cr.lesson_id
   where cr.membership_id = p_membership and cr.lesson_id = p_lesson;
  select response into v_reflection from activity_submissions where membership_id = p_membership and lesson_id = p_lesson;
  return jsonb_build_object('completed', v_prev.completed_at is not null, 'case_response', v_case, 'reflection', v_reflection);
end $$;

create or replace function public.complete_lesson(p_membership uuid, p_lesson uuid) returns void
language plpgsql security definer set search_path = public as $$
begin
  perform public._course_access(p_membership);
  if (select kind from lessons where id = p_lesson) <> 'lectura' then perform public._raise('Esta actividad se completa al responderla'); end if;
  if not exists (select 1 from lesson_progress where membership_id = p_membership and lesson_id = p_lesson) then
    perform public._raise('Abra la lección antes de marcarla como completada');
  end if;
  update lesson_progress set completed_at = coalesce(completed_at, now()), last_visited_at = now()
   where membership_id = p_membership and lesson_id = p_lesson;
end $$;

create or replace function public.submit_case_response(p_membership uuid, p_lesson uuid, p_option int) returns jsonb
language plpgsql security definer set search_path = public as $$
declare l lessons; v_best int;
begin
  perform public._course_access(p_membership);
  select * into l from lessons where id = p_lesson and kind = 'caso';
  if l.id is null then perform public._raise('Caso no encontrado'); end if;
  if not exists (select 1 from lesson_progress where membership_id = p_membership and lesson_id = p_lesson) then
    perform public._raise('Abra el caso antes de responder');
  end if;
  if p_option < 0 or p_option >= jsonb_array_length(l.case_feedback) then perform public._raise('Opción inválida'); end if;
  insert into case_responses(membership_id, lesson_id, option_index) values (p_membership, p_lesson, p_option)
  on conflict (membership_id, lesson_id) do update set option_index = excluded.option_index, responded_at = now();
  update lesson_progress set completed_at = coalesce(completed_at, now()) where membership_id = p_membership and lesson_id = p_lesson;
  select (i - 1)::int into v_best from jsonb_array_elements(l.case_feedback) with ordinality e(v, i) where (v ->> 'is_best')::boolean limit 1;
  return jsonb_build_object('option_index', p_option,
    'consequence', l.case_feedback -> p_option ->> 'consequence', 'feedback', l.case_feedback -> p_option ->> 'feedback',
    'is_best', (l.case_feedback -> p_option ->> 'is_best')::boolean, 'best_index', v_best);
end $$;

create or replace function public.submit_reflection(p_membership uuid, p_lesson uuid, p_text text) returns void
language plpgsql security definer set search_path = public as $$
declare v_min int;
begin
  perform public._course_access(p_membership);
  if (select kind from lessons where id = p_lesson) <> 'reflexion' then perform public._raise('Actividad no encontrada'); end if;
  if not exists (select 1 from lesson_progress where membership_id = p_membership and lesson_id = p_lesson) then
    perform public._raise('Abra la actividad antes de entregarla');
  end if;
  select min_reflection_chars into v_min from app_settings where id = 1;
  if length(trim(coalesce(p_text, ''))) < v_min then perform public._raise('Su reflexión debe tener al menos ' || v_min || ' caracteres'); end if;
  if length(p_text) > 5000 then perform public._raise('Su reflexión excede 5000 caracteres'); end if;
  insert into activity_submissions(membership_id, lesson_id, response) values (p_membership, p_lesson, trim(p_text))
  on conflict (membership_id, lesson_id) do update set response = excluded.response, updated_at = now();
  update lesson_progress set completed_at = coalesce(completed_at, now()) where membership_id = p_membership and lesson_id = p_lesson;
end $$;

-- Latido de actividad: cuenta tiempo activo sin duplicar sesiones simultáneas ni contar inactividad
create or replace function public.record_activity(p_membership uuid, p_lesson uuid default null) returns jsonb
language plpgsql security definer set search_path = public as $$
declare t time_tracking; s app_settings; v_now timestamptz := now(); v_delta numeric; v_add int := 0;
begin
  perform public._course_access(p_membership);
  select * into s from app_settings where id = 1;
  insert into time_tracking(membership_id, first_activity_at, last_counted_at, last_activity_at)
  values (p_membership, v_now, v_now, v_now) on conflict (membership_id) do nothing;
  select * into t from time_tracking where membership_id = p_membership for update;
  v_delta := extract(epoch from (v_now - coalesce(t.last_counted_at, v_now)));
  if v_delta > 0 and v_delta <= s.inactivity_minutes * 60 then
    v_add := least(v_delta, s.heartbeat_cap_seconds)::int;
  end if;
  update time_tracking set active_seconds = active_seconds + v_add, last_counted_at = v_now, last_activity_at = v_now
   where membership_id = p_membership;
  if p_lesson is not null and v_add > 0 then
    update lesson_progress set active_seconds = active_seconds + v_add where membership_id = p_membership and lesson_id = p_lesson;
  end if;
  return jsonb_build_object('added_seconds', v_add, 'active_seconds', t.active_seconds + v_add);
end $$;

-- Lección para continuar: la última visitada sin completar, o la siguiente disponible
create or replace function public.resume_point(p_membership uuid) returns jsonb
language plpgsql stable security definer set search_path = public as $$
declare v_lesson uuid; v_module uuid;
begin
  if not public.owns_membership(p_membership) then perform public._raise('No autorizado'); end if;
  select lp.lesson_id into v_lesson from lesson_progress lp join lessons l on l.id = lp.lesson_id
   where lp.membership_id = p_membership and l.active
   order by lp.last_visited_at desc limit 1;
  if v_lesson is not null and exists (select 1 from lesson_progress where membership_id = p_membership and lesson_id = v_lesson and completed_at is null) then
    return jsonb_build_object('type', 'lesson', 'lesson_id', v_lesson);
  end if;
  -- Primera lección desbloqueada y no completada
  select l.id into v_lesson from lessons l join modules mo on mo.id = l.module_id
   where l.active and mo.active
     and not exists (select 1 from lesson_progress lp where lp.membership_id = p_membership and lp.lesson_id = l.id and lp.completed_at is not null)
     and not exists (select 1 from module_completions mc where mc.membership_id = p_membership and mc.module_id = mo.id)
   order by mo.position, l.position limit 1;
  if v_lesson is not null and public._lesson_unlocked(p_membership, v_lesson) then
    return jsonb_build_object('type', 'lesson', 'lesson_id', v_lesson);
  end if;
  -- Evaluación de módulo pendiente
  select mo.id into v_module from modules mo where mo.active
     and not exists (select 1 from module_completions mc where mc.membership_id = p_membership and mc.module_id = mo.id)
   order by mo.position limit 1;
  if v_module is not null then return jsonb_build_object('type', 'module_quiz', 'module_id', v_module); end if;
  if not exists (select 1 from final_results where membership_id = p_membership) then return jsonb_build_object('type', 'final'); end if;
  if not exists (select 1 from satisfaction_surveys where membership_id = p_membership) then return jsonb_build_object('type', 'survey'); end if;
  return jsonb_build_object('type', 'done');
end $$;

-- ---------------------------------------------------------------------
-- Evaluaciones (calificación exclusivamente en el servidor)
-- ---------------------------------------------------------------------
create or replace function public._attempts_info(p_membership uuid, p_kind text, p_module uuid) returns jsonb
language plpgsql stable security definer set search_path = public as $$
declare v_used int; v_extra int; s app_settings;
begin
  select * into s from app_settings where id = 1;
  select count(*) into v_used from assessment_attempts where membership_id = p_membership and kind = p_kind
     and module_id is not distinct from p_module and status = 'entregado';
  select coalesce(sum(extra_attempts), 0) into v_extra from attempt_grants where membership_id = p_membership and kind = p_kind
     and module_id is not distinct from p_module;
  return jsonb_build_object('used', v_used, 'allowed', s.max_attempts + v_extra, 'left', greatest(s.max_attempts + v_extra - v_used, 0));
end $$;
revoke all on function public._attempts_info(uuid, text, uuid) from public, anon, authenticated;

create or replace function public.attempts_info(p_membership uuid, p_module uuid default null) returns jsonb
language plpgsql stable security definer set search_path = public as $$
begin
  if not public.can_view_membership(p_membership) then perform public._raise('No autorizado'); end if;
  return public._attempts_info(p_membership, case when p_module is null then 'final' else 'modulo' end, p_module);
end $$;

create or replace function public._attempt_payload(a assessment_attempts) returns jsonb
language sql stable security definer set search_path = public as $$
  select jsonb_build_object('attempt_id', a.id, 'kind', a.kind, 'module_id', a.module_id, 'attempt_number', a.attempt_number,
    'total', a.total, 'started_at', a.started_at,
    'questions', (select jsonb_agg(jsonb_build_object('id', q.id, 'statement', q.statement,
        'options', (select jsonb_agg(q.options -> (o.v)::int order by o.i) from jsonb_array_elements_text(a.option_orders -> q.id::text) with ordinality o(v, i)))
        order by x.ord)
      from unnest(a.question_ids) with ordinality x(qid, ord) join questions q on q.id = x.qid))
$$;
revoke all on function public._attempt_payload(assessment_attempts) from public, anon, authenticated;

create or replace function public.start_attempt(p_membership uuid, p_module uuid default null) returns jsonb
language plpgsql security definer set search_path = public as $$
declare
  s app_settings; a assessment_attempts; v_kind text := case when p_module is null then 'final' else 'modulo' end;
  v_info jsonb; v_ids uuid[]; v_orders jsonb := '{}'::jsonb; v_q uuid; v_mods int; v_per int;
begin
  perform public._course_access(p_membership);
  select * into s from app_settings where id = 1;
  select * into a from assessment_attempts where membership_id = p_membership and kind = v_kind
     and module_id is not distinct from p_module and status = 'en_curso';
  if a.id is not null then return public._attempt_payload(a); end if;

  if v_kind = 'modulo' then
    if not exists (select 1 from modules where id = p_module and active) then perform public._raise('Módulo no encontrado'); end if;
    if exists (select 1 from module_completions where membership_id = p_membership and module_id = p_module) then
      perform public._raise('Este módulo ya está aprobado');
    end if;
    if exists (select 1 from lessons l where l.module_id = p_module and l.active and not exists (
        select 1 from lesson_progress lp where lp.membership_id = p_membership and lp.lesson_id = l.id and lp.completed_at is not null)) then
      perform public._raise('Complete todas las lecciones y actividades del módulo antes de la evaluación');
    end if;
  else
    if exists (select 1 from final_results where membership_id = p_membership) then perform public._raise('La evaluación final ya está aprobada'); end if;
    if exists (select 1 from modules mo where mo.active and not exists (
        select 1 from module_completions mc where mc.membership_id = p_membership and mc.module_id = mo.id)) then
      perform public._raise('Apruebe todos los módulos antes de la evaluación final');
    end if;
  end if;

  v_info := public._attempts_info(p_membership, v_kind, p_module);
  if (v_info ->> 'left')::int <= 0 then
    perform public._raise('No le quedan intentos. Solicite una recuperación al administrador de su empresa');
  end if;

  if v_kind = 'modulo' then
    select array_agg(id) into v_ids from (
      select id from questions where module_id = p_module and active
      order by case when s.randomize_order then random() else 0 end, id limit s.module_question_count) x;
  else
    select count(*) into v_mods from modules where active;
    v_per := ceil(s.final_question_count::numeric / greatest(v_mods, 1));
    select array_agg(id) into v_ids from (
      select id from (
        select q.id, row_number() over (partition by q.module_id order by random()) rn
          from questions q join modules mo on mo.id = q.module_id where q.active and mo.active) z
      where rn <= v_per order by random() limit s.final_question_count) x;
  end if;
  if v_ids is null or array_length(v_ids, 1) = 0 then perform public._raise('No hay preguntas configuradas'); end if;

  foreach v_q in array v_ids loop
    v_orders := v_orders || jsonb_build_object(v_q::text,
      case when s.randomize_order then (select jsonb_agg(n order by random()) from generate_series(0, 3) n)
           else '[0,1,2,3]'::jsonb end);
  end loop;

  insert into assessment_attempts(membership_id, module_id, kind, attempt_number, question_ids, option_orders, total)
  values (p_membership, p_module, v_kind, (v_info ->> 'used')::int + 1, v_ids, v_orders, array_length(v_ids, 1))
  returning * into a;
  return public._attempt_payload(a);
end $$;

create or replace function public.submit_attempt(p_attempt uuid, p_answers jsonb) returns jsonb
language plpgsql security definer set search_path = public as $$
declare
  a assessment_attempts; s app_settings; q questions; v_correct int := 0; v_disp int; v_correct_disp int;
  v_score numeric; v_passed boolean; v_info jsonb; v_review jsonb := '[]'::jsonb; v_topics text[] := '{}';
  v_order jsonb; v_show boolean; v_minutes int;
begin
  select * into a from assessment_attempts where id = p_attempt for update;
  if a.id is null then perform public._raise('Intento no encontrado'); end if;
  perform public._course_access(a.membership_id);
  if a.status <> 'en_curso' then perform public._raise('Este intento ya fue entregado'); end if;
  if p_answers is null or jsonb_typeof(p_answers) <> 'object' then perform public._raise('Respuestas inválidas'); end if;
  select * into s from app_settings where id = 1;

  for q in select qq.* from unnest(a.question_ids) with ordinality x(qid, ord) join questions qq on qq.id = x.qid order by x.ord loop
    v_order := a.option_orders -> q.id::text;
    v_disp := case when jsonb_typeof(p_answers -> q.id::text) = 'number' then (p_answers ->> q.id::text)::int else null end;
    select (i - 1)::int into v_correct_disp from jsonb_array_elements_text(v_order) with ordinality o(v, i) where v::int = q.correct_index;
    if v_disp is not null and v_disp = v_correct_disp then
      v_correct := v_correct + 1;
    else
      v_topics := array_append(v_topics, coalesce(q.topic, 'general'));
    end if;
    v_review := v_review || jsonb_build_object('question_id', q.id, 'statement', q.statement,
      'selected', case when v_disp between 0 and 3 then q.options -> ((v_order ->> v_disp)::int) else null end,
      'correct', q.options -> q.correct_index, 'is_correct', v_disp is not null and v_disp = v_correct_disp,
      'justification', q.justification);
  end loop;

  v_score := round(v_correct * 100.0 / a.total, 2);
  v_passed := v_score >= s.passing_score;
  update assessment_attempts set status = 'entregado', submitted_at = now(), answers = p_answers,
         correct_count = v_correct, score = v_score, passed = v_passed where id = a.id;

  if v_passed then
    if a.kind = 'modulo' then
      select recognized_minutes into v_minutes from modules where id = a.module_id;
      insert into module_completions(membership_id, module_id, score, recognized_minutes, attempt_id)
      values (a.membership_id, a.module_id, v_score, v_minutes, a.id) on conflict do nothing;
    else
      insert into final_results(membership_id, score, attempt_id) values (a.membership_id, v_score, a.id) on conflict do nothing;
    end if;
  end if;

  v_info := public._attempts_info(a.membership_id, a.kind, a.module_id);
  -- Las respuestas correctas solo se muestran tras aprobar o agotar los intentos
  v_show := v_passed or (v_info ->> 'left')::int = 0;
  return jsonb_build_object('score', v_score, 'passed', v_passed, 'correct', v_correct, 'total', a.total,
    'passing_score', s.passing_score, 'attempts', v_info,
    'review', case when v_show then v_review else null end,
    'topics_to_review', (select to_jsonb(array_agg(distinct t)) from unnest(v_topics) t));
end $$;

create or replace function public.grant_extra_attempt(p_membership uuid, p_module uuid, p_extra int, p_reason text) returns void
language plpgsql security definer set search_path = public as $$
begin
  if not public.is_company_admin(public.membership_company(p_membership)) then perform public._raise('No autorizado'); end if;
  insert into attempt_grants(membership_id, module_id, kind, extra_attempts, reason, granted_by)
  values (p_membership, p_module, case when p_module is null then 'final' else 'modulo' end, p_extra, p_reason, auth.uid());
end $$;

-- Corrección manual de horas o notas (queda auditada con autor, fecha y motivo)
create or replace function public.correct_module_completion(p_membership uuid, p_module uuid, p_minutes int, p_score numeric, p_reason text)
returns void language plpgsql security definer set search_path = public as $$
begin
  if not public.is_company_admin(public.membership_company(p_membership)) then perform public._raise('No autorizado'); end if;
  if coalesce(length(trim(p_reason)), 0) < 10 then perform public._raise('El motivo de la corrección debe tener al menos 10 caracteres'); end if;
  perform set_config('app.audit_reason', p_reason, true);
  if p_minutes is null or p_minutes <= 0 then
    delete from module_completions where membership_id = p_membership and module_id = p_module;
  else
    insert into module_completions(membership_id, module_id, score, recognized_minutes, source, corrected_by, correction_reason)
    values (p_membership, p_module, p_score, p_minutes, 'correccion_manual', auth.uid(), p_reason)
    on conflict (membership_id, module_id) do update set recognized_minutes = excluded.recognized_minutes,
      score = coalesce(excluded.score, module_completions.score), source = 'correccion_manual',
      corrected_by = auth.uid(), correction_reason = p_reason;
  end if;
end $$;

create or replace function public.submit_survey(p_membership uuid, p_ratings jsonb, p_comments text) returns void
language plpgsql security definer set search_path = public as $$
declare k text;
begin
  perform public._course_access(p_membership);
  if not exists (select 1 from final_results where membership_id = p_membership) then
    perform public._raise('La encuesta se habilita al aprobar la evaluación final');
  end if;
  if jsonb_typeof(p_ratings) <> 'object' or (select count(*) from jsonb_object_keys(p_ratings)) < 3 then perform public._raise('Encuesta incompleta'); end if;
  for k in select jsonb_object_keys(p_ratings) loop
    if jsonb_typeof(p_ratings -> k) <> 'number' or (p_ratings ->> k)::int not between 1 and 5 then perform public._raise('Valoraciones entre 1 y 5'); end if;
  end loop;
  insert into satisfaction_surveys(membership_id, ratings, comments) values (p_membership, p_ratings, nullif(trim(p_comments), ''))
  on conflict (membership_id) do nothing;
end $$;

-- ---------------------------------------------------------------------
-- Certificados
-- ---------------------------------------------------------------------
create or replace function public.certificate_requirements(p_membership uuid) returns jsonb
language plpgsql stable security definer set search_path = public as $$
declare m memberships; v_missing text[] := '{}'; cs certificate_settings;
begin
  select * into m from memberships where id = p_membership;
  if m.id is null or not (public.can_view_membership(p_membership)) then perform public._raise('No autorizado'); end if;
  select * into cs from certificate_settings where id = 1;
  if m.status <> 'aprobado' then v_missing := array_append(v_missing, 'registro_aprobado'); end if;
  if exists (select 1 from modules mo where mo.active and not exists (select 1 from module_completions mc where mc.membership_id = p_membership and mc.module_id = mo.id)) then
    v_missing := array_append(v_missing, 'modulos_aprobados');
  end if;
  if not exists (select 1 from final_results where membership_id = p_membership) then v_missing := array_append(v_missing, 'evaluacion_final'); end if;
  if not exists (select 1 from satisfaction_surveys where membership_id = p_membership) then v_missing := array_append(v_missing, 'encuesta'); end if;
  if exists (select 1 from modules where active and legal_status <> 'aprobado') then v_missing := array_append(v_missing, 'contenido_aprobado'); end if;
  if cs.id is null or cs.signer_name is null or cs.signer_title is null then v_missing := array_append(v_missing, 'configuracion_certificado'); end if;
  return jsonb_build_object('eligible', cardinality(v_missing) = 0, 'missing', to_jsonb(v_missing));
end $$;

create or replace function public._insert_certificate(p_membership uuid, p_replaces uuid) returns certificates
language plpgsql security definer set search_path = public, extensions as $$
declare m memberships; p profiles; c companies; cs certificate_settings; co courses; v_cert certificates;
  v_hours numeric; v_start date; v_end date; v_score numeric; v_topics text[];
begin
  select * into m from memberships where id = p_membership;
  select * into p from profiles where id = m.user_id;
  select * into c from companies where id = m.company_id;
  select * into cs from certificate_settings where id = 1;
  select * into co from courses where status = 'activo' order by created_at limit 1;
  select round(coalesce(sum(recognized_minutes), 0) / 60.0, 2) into v_hours from module_completions where membership_id = p_membership;
  select (min(started_at) at time zone 'America/Guayaquil')::date into v_start from lesson_progress where membership_id = p_membership;
  select (passed_at at time zone 'America/Guayaquil')::date, score into v_end, v_score from final_results where membership_id = p_membership;
  select array_agg(distinct mo.topic_code order by mo.topic_code) into v_topics
    from module_completions mc join modules mo on mo.id = mc.module_id where mc.membership_id = p_membership;
  insert into certificates(code, membership_id, user_id, company_id, period_year, full_name, id_masked, course_title, modality,
    hours, start_date, end_date, score, topics, company_name, company_ruc, issuer, issued_by, replaces_certificate_id)
  values ('HA-' || m.period_year || '-' || upper(substr(encode(gen_random_bytes(8), 'hex'), 1, 10)),
    m.id, p.id, c.id, m.period_year, p.first_names || ' ' || p.last_names, public.mask_id(p.id_number),
    co.title, co.modality, v_hours, coalesce(v_start, v_end), v_end, v_score, coalesce(v_topics, '{}'),
    c.legal_name, c.ruc,
    jsonb_build_object('issuer_name', cs.issuer_name, 'issuer_ruc', cs.issuer_ruc, 'issuer_logo_path', cs.issuer_logo_path,
      'signer_name', cs.signer_name, 'signer_title', cs.signer_title, 'legend', cs.legend,
      'show_company_logo', cs.show_company_logo, 'company_logo_path', c.logo_path, 'template_version', cs.template_version),
    auth.uid(), p_replaces)
  returning * into v_cert;
  return v_cert;
end $$;
revoke all on function public._insert_certificate(uuid, uuid) from public, anon, authenticated;

-- Emisión automática: solo si se cumplen TODAS las condiciones
create or replace function public.issue_certificate(p_membership uuid) returns jsonb
language plpgsql security definer set search_path = public as $$
declare v_req jsonb; v_cert certificates;
begin
  v_req := public.certificate_requirements(p_membership);
  select * into v_cert from certificates where membership_id = p_membership and status = 'valido';
  if v_cert.id is not null then return jsonb_build_object('issued', true, 'certificate_id', v_cert.id, 'code', v_cert.code, 'existing', true); end if;
  if not (v_req ->> 'eligible')::boolean then return jsonb_build_object('issued', false, 'missing', v_req -> 'missing'); end if;
  v_cert := public._insert_certificate(p_membership, null);
  return jsonb_build_object('issued', true, 'certificate_id', v_cert.id, 'code', v_cert.code, 'existing', false);
end $$;

create or replace function public.revoke_certificate(p_certificate uuid, p_reason text) returns void
language plpgsql security definer set search_path = public as $$
declare v_company uuid;
begin
  select company_id into v_company from certificates where id = p_certificate;
  if v_company is null or not public.is_company_admin(v_company) then perform public._raise('No autorizado'); end if;
  if coalesce(length(trim(p_reason)), 0) < 10 then perform public._raise('El motivo debe tener al menos 10 caracteres'); end if;
  perform set_config('app.audit_reason', p_reason, true);
  update certificates set status = 'revocado', revoked_at = now(), revoked_by = auth.uid(), revoke_reason = p_reason
   where id = p_certificate and status = 'valido';
end $$;

create or replace function public.reissue_certificate(p_certificate uuid, p_reason text) returns jsonb
language plpgsql security definer set search_path = public as $$
declare old certificates; v_req jsonb; v_new certificates;
begin
  select * into old from certificates where id = p_certificate;
  if old.id is null or not public.is_company_admin(old.company_id) then perform public._raise('No autorizado'); end if;
  if coalesce(length(trim(p_reason)), 0) < 10 then perform public._raise('El motivo debe tener al menos 10 caracteres'); end if;
  perform set_config('app.audit_reason', p_reason, true);
  update certificates set status = 'revocado', revoked_at = now(), revoked_by = auth.uid(), revoke_reason = 'Reemitido: ' || p_reason
   where id = p_certificate and status = 'valido';
  v_req := public.certificate_requirements(old.membership_id);
  if not (v_req ->> 'eligible')::boolean then perform public._raise('No cumple las condiciones para reemitir: ' || (v_req ->> 'missing')); end if;
  v_new := public._insert_certificate(old.membership_id, old.id);
  return jsonb_build_object('certificate_id', v_new.id, 'code', v_new.code);
end $$;

-- Verificación pública: datos mínimos y límite de consultas por IP (anonimizada)
create or replace function public.verify_certificate(p_code text, p_ip_hash text) returns jsonb
language plpgsql security definer set search_path = public as $$
declare v_window timestamptz := date_trunc('minute', now()) - make_interval(mins => (extract(minute from now())::int % 10));
  v_hits int; c certificates;
begin
  if not public.is_service_role() then perform public._raise('No autorizado'); end if;
  insert into verification_rate_limits(ip_hash, window_start, hits) values (p_ip_hash, v_window, 1)
  on conflict (ip_hash, window_start) do update set hits = verification_rate_limits.hits + 1 returning hits into v_hits;
  delete from verification_rate_limits where window_start < now() - interval '1 day';
  if v_hits > 30 then return jsonb_build_object('rate_limited', true); end if;
  select * into c from certificates where code = upper(trim(p_code));
  if c.id is null then return jsonb_build_object('found', false); end if;
  return jsonb_build_object('found', true, 'full_name', c.full_name, 'course_title', c.course_title,
    'hours', c.hours, 'issued_on', (c.issued_at at time zone 'America/Guayaquil')::date, 'end_date', c.end_date,
    'status', c.status, 'code', c.code);
end $$;
revoke all on function public.verify_certificate(text, text) from public, anon, authenticated;
grant execute on function public.verify_certificate(text, text) to service_role;

-- ---------------------------------------------------------------------
-- Capacitaciones externas
-- ---------------------------------------------------------------------
create or replace function public.create_external_training(p_membership uuid, p_name text, p_provider text, p_date date,
  p_hours numeric, p_modality text, p_source_type text, p_topics text[], p_evidence_path text, p_evidence_name text,
  p_evidence_mime text, p_evidence_size int, p_group uuid default null) returns uuid
language plpgsql security definer set search_path = public as $$
declare m memberships; v_id uuid;
begin
  select * into m from memberships where id = p_membership;
  if m.id is null or not (m.user_id = auth.uid() or public.is_company_admin(m.company_id)) then perform public._raise('No autorizado'); end if;
  if m.status = 'rechazado' then perform public._raise('El registro de esta persona fue rechazado'); end if;
  if p_date > public.ec_today() then perform public._raise('La fecha de ejecución no puede ser futura'); end if;
  if extract(year from p_date)::int <> m.period_year then perform public._raise('La fecha de ejecución debe pertenecer al periodo ' || m.period_year); end if;
  if p_evidence_path is null or length(p_evidence_path) = 0 then perform public._raise('La evidencia es obligatoria'); end if;
  begin
    insert into external_trainings(membership_id, company_id, period_year, group_id, name, provider, execution_date, duration_hours,
      modality, source_type, topics, evidence_path, evidence_name, evidence_mime, evidence_size, created_by)
    values (m.id, m.company_id, m.period_year, p_group, trim(p_name), trim(p_provider), p_date, p_hours, p_modality, p_source_type,
      p_topics, p_evidence_path, p_evidence_name, p_evidence_mime, p_evidence_size, auth.uid())
    returning id into v_id;
  exception when unique_violation then
    perform public._raise('Esta capacitación ya está registrada para esta persona en el periodo (no se duplican horas)');
  end;
  return v_id;
end $$;

create or replace function public.review_external_training(p_id uuid, p_decision text, p_reason text default null) returns void
language plpgsql security definer set search_path = public as $$
declare e external_trainings;
begin
  select * into e from external_trainings where id = p_id;
  if e.id is null or not public.is_company_admin(e.company_id) then perform public._raise('No autorizado'); end if;
  if p_decision not in ('validada','rechazada') then perform public._raise('Decisión inválida'); end if;
  if p_decision = 'rechazada' and coalesce(length(trim(p_reason)), 0) < 5 then perform public._raise('Indique el motivo del rechazo'); end if;
  perform set_config('app.audit_reason', coalesce(p_reason, ''), true);
  update external_trainings set status = p_decision, rejection_reason = case when p_decision = 'rechazada' then p_reason end,
         validated_by = auth.uid(), validated_at = now() where id = p_id;
end $$;

-- ---------------------------------------------------------------------
-- Reportes de empresa
-- ---------------------------------------------------------------------
create or replace function public.company_matrix(p_company uuid, p_period int) returns table (
  membership_id uuid, id_type text, id_number text, first_names text, last_names text, email text, sex text,
  job_position text, department text, member_condition text, membership_status text, registered_at timestamptz, summary jsonb)
language plpgsql stable security definer set search_path = public as $$
begin
  if not public.is_company_admin(p_company) then perform public._raise('No autorizado'); end if;
  return query
    select m.id, p.id_type, p.id_number, p.first_names, p.last_names, p.email, m.sex, m.position, m.department, m.condition,
           m.status, m.created_at, public._period_summary(m.id)
      from memberships m join profiles p on p.id = m.user_id
     where m.company_id = p_company and m.period_year = p_period
     order by p.last_names, p.first_names;
end $$;

create or replace function public.save_sut_report(p_company uuid, p_period int, p_status text, p_submitted_on date,
  p_responsible text, p_procedure text, p_receipt_path text, p_receipt_name text, p_notes text) returns uuid
language plpgsql security definer set search_path = public as $$
declare v_id uuid; v_existing sut_reports;
begin
  if not public.is_company_admin(p_company) then perform public._raise('No autorizado'); end if;
  select * into v_existing from sut_reports where company_id = p_company and period_year = p_period;
  if p_status in ('presentado','observado') and coalesce(p_receipt_path, v_existing.receipt_path) is null then
    perform public._raise('No se puede marcar como presentado sin adjuntar el comprobante');
  end if;
  insert into sut_reports(company_id, period_year, status, submitted_on, responsible_name, procedure_number, receipt_path, receipt_name, notes, created_by)
  values (p_company, p_period, p_status, p_submitted_on, nullif(trim(p_responsible), ''), nullif(trim(p_procedure), ''), p_receipt_path, p_receipt_name, p_notes, auth.uid())
  on conflict (company_id, period_year) do update set status = excluded.status, submitted_on = excluded.submitted_on,
     responsible_name = excluded.responsible_name, procedure_number = excluded.procedure_number,
     receipt_path = coalesce(excluded.receipt_path, sut_reports.receipt_path),
     receipt_name = coalesce(excluded.receipt_name, sut_reports.receipt_name), notes = excluded.notes
  returning id into v_id;
  return v_id;
end $$;

-- ---------------------------------------------------------------------
-- Derechos del titular y auditoría de accesos
-- ---------------------------------------------------------------------
create or replace function public.submit_data_request(p_full_name text, p_email text, p_type text, p_details text) returns uuid
language plpgsql security definer set search_path = public as $$
declare v_id uuid; v_company uuid;
begin
  if (select count(*) from data_subject_requests where lower(email) = lower(p_email) and created_at > now() - interval '1 day') >= 5 then
    perform public._raise('Ha alcanzado el máximo de solicitudes diarias');
  end if;
  if auth.uid() is not null then
    select company_id into v_company from memberships where user_id = auth.uid() order by created_at desc limit 1;
  end if;
  insert into data_subject_requests(user_id, company_id, full_name, email, request_type, details)
  values (auth.uid(), v_company, trim(p_full_name), lower(trim(p_email)), p_type, trim(p_details)) returning id into v_id;
  return v_id;
end $$;

create or replace function public.log_access(p_action text, p_entity text, p_entity_id text, p_company uuid default null, p_details jsonb default null)
returns void language plpgsql security definer set search_path = public as $$
begin
  if auth.uid() is null then perform public._raise('No autorizado'); end if;
  if p_action not in ('inicio_sesion','cierre_sesion','descarga','exportacion','consulta') then perform public._raise('Acción inválida'); end if;
  if p_company is not null and not (public.is_company_admin(p_company) or public.is_company_member(p_company)) then
    perform public._raise('No autorizado');
  end if;
  perform public.audit_write(p_action, p_entity, p_entity_id, p_company, p_details);
end $$;

-- Permisos de ejecución: se revoca PUBLIC y se otorga explícitamente
do $$
declare f record;
begin
  for f in select p.oid::regprocedure as sig from pg_proc p join pg_namespace n on n.oid = p.pronamespace
            where n.nspname = 'public' loop
    execute format('revoke all on function %s from public, anon', f.sig);
  end loop;
end $$;

grant execute on function public.period_summary(uuid), public.join_company(text, text, text, text, text, text),
  public.accept_privacy(text), public.review_membership(uuid, text, text),
  public.create_company(text, text, text, text, int, numeric), public.regenerate_registration_code(uuid, text),
  public.revoke_registration_code(uuid, text), public.approve_module(uuid, boolean), public.open_lesson(uuid, uuid),
  public.complete_lesson(uuid, uuid), public.submit_case_response(uuid, uuid, int), public.submit_reflection(uuid, uuid, text),
  public.record_activity(uuid, uuid), public.resume_point(uuid), public.attempts_info(uuid, uuid),
  public.start_attempt(uuid, uuid), public.submit_attempt(uuid, jsonb), public.grant_extra_attempt(uuid, uuid, int, text),
  public.correct_module_completion(uuid, uuid, int, numeric, text), public.submit_survey(uuid, jsonb, text),
  public.certificate_requirements(uuid), public.issue_certificate(uuid), public.revoke_certificate(uuid, text),
  public.reissue_certificate(uuid, text), public.create_external_training(uuid, text, text, date, numeric, text, text, text[], text, text, text, int, uuid),
  public.review_external_training(uuid, text, text), public.company_matrix(uuid, int),
  public.save_sut_report(uuid, int, text, date, text, text, text, text, text), public.log_access(text, text, text, uuid, jsonb),
  public.my_admin_roles(), public.current_period(), public.ec_today()
  to authenticated;
grant execute on function public.submit_data_request(text, text, text, text) to anon, authenticated;
-- Funciones usadas dentro de políticas RLS
grant execute on function public.is_superadmin(), public.is_company_admin(uuid), public.admin_mfa_ok(), public.jwt_aal(),
  public.owns_membership(uuid), public.membership_company(uuid), public.can_view_membership(uuid),
  public.admin_can_view_profile(uuid), public.is_company_member(uuid), public.is_service_role() to authenticated, anon;
grant execute on function public.check_registration(text, text, text, text, text), public.complete_registration(uuid, text, text, text, text, text, text, text, text, text, text, text, text),
  public.verify_certificate(text, text), public.period_summary(uuid) to service_role;
grant usage on schema public to service_role;
grant all on all tables in schema public to service_role;
grant all on all sequences in schema public to service_role;
grant execute on all functions in schema public to service_role;
