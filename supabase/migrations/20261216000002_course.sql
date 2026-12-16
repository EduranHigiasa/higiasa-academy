-- =====================================================================
-- Migración 2: curso, contenidos administrables, avance y evaluaciones.
-- =====================================================================

create table public.courses (
  id uuid primary key default gen_random_uuid(),
  code text not null unique,
  title text not null,
  description text not null,
  modality text not null default 'Virtual asincrónica',
  planned_hours numeric(5,2) not null,
  status text not null default 'activo' check (status in ('activo','inactivo')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.modules (
  id uuid primary key default gen_random_uuid(),
  course_id uuid not null references public.courses(id) on delete cascade,
  position int not null,
  code text not null,
  title text not null,
  topic_code text not null references public.topics(code),
  description text not null,
  objectives jsonb not null default '[]'::jsonb,
  minutes_plan jsonb not null default '{}'::jsonb,
  instructional_rationale text null,
  summary_md text null,
  glossary jsonb not null default '[]'::jsonb,
  references_list jsonb not null default '[]'::jsonb,
  video_script text null,
  video_path text null,
  captions_path text null,
  recognized_minutes int not null default 120 check (recognized_minutes between 1 and 600),
  active boolean not null default true,
  legal_status text not null default 'borrador' check (legal_status in ('borrador','aprobado')),
  approved_by uuid null,
  approved_at timestamptz null,
  updated_at timestamptz not null default now(),
  unique (course_id, position),
  unique (course_id, code)
);

create table public.lessons (
  id uuid primary key default gen_random_uuid(),
  module_id uuid not null references public.modules(id) on delete cascade,
  position int not null,
  title text not null,
  kind text not null check (kind in ('lectura','caso','reflexion')),
  estimated_minutes int not null default 10 check (estimated_minutes between 1 and 240),
  content_md text not null default '',
  -- Datos públicos del caso: contexto, pregunta y texto de opciones
  case_public jsonb null,
  -- Consecuencia y retroalimentación de cada opción: NO legible directamente por participantes
  case_feedback jsonb null,
  active boolean not null default true,
  updated_at timestamptz not null default now(),
  unique (module_id, position)
);

create table public.questions (
  id uuid primary key default gen_random_uuid(),
  module_id uuid not null references public.modules(id) on delete cascade,
  statement text not null,
  options jsonb not null check (jsonb_typeof(options) = 'array' and jsonb_array_length(options) = 4),
  correct_index int not null check (correct_index between 0 and 3),
  justification text not null,
  topic text null,
  difficulty text not null default 'media' check (difficulty in ('baja','media','alta')),
  legal_source text null,
  active boolean not null default true,
  updated_at timestamptz not null default now()
);
create index on public.questions(module_id) where active;

-- ---------------------------------------------------------------------
-- Avance
-- ---------------------------------------------------------------------
create table public.lesson_progress (
  membership_id uuid not null references public.memberships(id) on delete cascade,
  lesson_id uuid not null references public.lessons(id) on delete cascade,
  started_at timestamptz not null default now(),
  last_visited_at timestamptz not null default now(),
  completed_at timestamptz null,
  active_seconds int not null default 0,
  primary key (membership_id, lesson_id)
);

create table public.case_responses (
  membership_id uuid not null references public.memberships(id) on delete cascade,
  lesson_id uuid not null references public.lessons(id) on delete cascade,
  option_index int not null,
  responded_at timestamptz not null default now(),
  primary key (membership_id, lesson_id)
);

create table public.activity_submissions (
  membership_id uuid not null references public.memberships(id) on delete cascade,
  lesson_id uuid not null references public.lessons(id) on delete cascade,
  response text not null,
  submitted_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  primary key (membership_id, lesson_id)
);

-- Tiempo activo: un único contador por membresía evita duplicar sesiones simultáneas.
create table public.time_tracking (
  membership_id uuid primary key references public.memberships(id) on delete cascade,
  active_seconds int not null default 0,
  first_activity_at timestamptz null,
  last_counted_at timestamptz null,
  last_activity_at timestamptz null
);

create table public.assessment_attempts (
  id uuid primary key default gen_random_uuid(),
  membership_id uuid not null references public.memberships(id) on delete cascade,
  module_id uuid null references public.modules(id),
  kind text not null check (kind in ('modulo','final')),
  attempt_number int not null,
  question_ids uuid[] not null,
  option_orders jsonb not null,
  status text not null default 'en_curso' check (status in ('en_curso','entregado','anulado')),
  started_at timestamptz not null default now(),
  submitted_at timestamptz null,
  answers jsonb null,
  correct_count int null,
  total int not null,
  score numeric(5,2) null,
  passed boolean null,
  check ((kind = 'modulo' and module_id is not null) or (kind = 'final' and module_id is null))
);
create index on public.assessment_attempts(membership_id, kind, module_id);
create unique index one_open_attempt on public.assessment_attempts(membership_id, kind, coalesce(module_id, '00000000-0000-0000-0000-000000000000'::uuid)) where status = 'en_curso';

create table public.attempt_grants (
  id uuid primary key default gen_random_uuid(),
  membership_id uuid not null references public.memberships(id) on delete cascade,
  module_id uuid null references public.modules(id),
  kind text not null check (kind in ('modulo','final')),
  extra_attempts int not null check (extra_attempts between 1 and 5),
  reason text not null check (length(trim(reason)) >= 5),
  granted_by uuid not null,
  granted_at timestamptz not null default now()
);

create table public.module_completions (
  membership_id uuid not null references public.memberships(id) on delete cascade,
  module_id uuid not null references public.modules(id),
  completed_at timestamptz not null default now(),
  score numeric(5,2) null,
  recognized_minutes int not null,
  attempt_id uuid null references public.assessment_attempts(id),
  source text not null default 'evaluacion' check (source in ('evaluacion','correccion_manual')),
  corrected_by uuid null,
  correction_reason text null,
  primary key (membership_id, module_id)
);

create table public.final_results (
  membership_id uuid primary key references public.memberships(id) on delete cascade,
  passed_at timestamptz not null default now(),
  score numeric(5,2) not null,
  attempt_id uuid null references public.assessment_attempts(id),
  source text not null default 'evaluacion' check (source in ('evaluacion','correccion_manual')),
  corrected_by uuid null,
  correction_reason text null
);

create table public.satisfaction_surveys (
  membership_id uuid primary key references public.memberships(id) on delete cascade,
  ratings jsonb not null,
  comments text null check (comments is null or length(comments) <= 2000),
  submitted_at timestamptz not null default now()
);

-- Edición de una lección o pregunta devuelve el módulo a BORRADOR (requiere nueva aprobación jurídica)
create or replace function public.reset_module_legal_status() returns trigger
language plpgsql security definer set search_path = public as $$
begin
  update modules set legal_status = 'borrador', approved_by = null, approved_at = null
   where id = coalesce(new.module_id, old.module_id) and legal_status = 'aprobado';
  return coalesce(new, old);
end $$;
create trigger lessons_reset_status after insert or update or delete on public.lessons
  for each row execute function public.reset_module_legal_status();
create trigger questions_reset_status after insert or update or delete on public.questions
  for each row execute function public.reset_module_legal_status();

create or replace function public.module_content_changed() returns trigger
language plpgsql as $$
begin
  if (new.title, new.description, new.objectives, new.summary_md, new.glossary, new.references_list, new.video_script)
     is distinct from (old.title, old.description, old.objectives, old.summary_md, old.glossary, old.references_list, old.video_script)
     and new.legal_status = 'aprobado' and old.legal_status = 'aprobado' then
    new.legal_status := 'borrador'; new.approved_by := null; new.approved_at := null;
  end if;
  new.updated_at := now();
  return new;
end $$;
create trigger modules_content_changed before update on public.modules for each row execute function public.module_content_changed();
create trigger t_lessons_upd before update on public.lessons for each row execute function public.touch_updated_at();
create trigger t_questions_upd before update on public.questions for each row execute function public.touch_updated_at();

create trigger audit_modules after insert or update or delete on public.modules for each row execute function public.audit_trigger();
create trigger audit_lessons after update or delete on public.lessons for each row execute function public.audit_trigger();
create trigger audit_questions after update or delete on public.questions for each row execute function public.audit_trigger();
create trigger audit_module_completions after insert or update or delete on public.module_completions for each row execute function public.audit_trigger('membership_id');
create trigger audit_final_results after insert or update or delete on public.final_results for each row execute function public.audit_trigger('membership_id');
create trigger audit_attempt_grants after insert on public.attempt_grants for each row execute function public.audit_trigger();

-- ---------------------------------------------------------------------
-- RLS
-- ---------------------------------------------------------------------
alter table public.courses enable row level security;
alter table public.modules enable row level security;
alter table public.lessons enable row level security;
alter table public.questions enable row level security;
alter table public.lesson_progress enable row level security;
alter table public.case_responses enable row level security;
alter table public.activity_submissions enable row level security;
alter table public.time_tracking enable row level security;
alter table public.assessment_attempts enable row level security;
alter table public.attempt_grants enable row level security;
alter table public.module_completions enable row level security;
alter table public.final_results enable row level security;
alter table public.satisfaction_surveys enable row level security;

revoke all on public.courses, public.modules, public.lessons, public.questions, public.lesson_progress,
  public.case_responses, public.activity_submissions, public.time_tracking, public.assessment_attempts,
  public.attempt_grants, public.module_completions, public.final_results, public.satisfaction_surveys
  from anon, authenticated;

grant select, insert, update on public.courses, public.modules to authenticated;
-- Columnas de lecciones: case_feedback se excluye de la lectura general
grant select (id, module_id, position, title, kind, estimated_minutes, content_md, case_public, active, updated_at)
  on public.lessons to authenticated;
grant insert, update, delete on public.lessons to authenticated;
grant select, insert, update, delete on public.questions to authenticated;
grant select on public.lesson_progress, public.case_responses, public.activity_submissions, public.time_tracking,
  public.assessment_attempts, public.attempt_grants, public.module_completions, public.final_results,
  public.satisfaction_surveys to authenticated;

create policy courses_read on public.courses for select to authenticated using (true);
create policy courses_write on public.courses for all to authenticated using (public.is_superadmin()) with check (public.is_superadmin());
create policy modules_read on public.modules for select to authenticated using (active or public.is_superadmin());
create policy modules_write on public.modules for all to authenticated using (public.is_superadmin()) with check (public.is_superadmin());
create policy lessons_read on public.lessons for select to authenticated using (active or public.is_superadmin());
create policy lessons_write on public.lessons for all to authenticated using (public.is_superadmin()) with check (public.is_superadmin());
-- Banco de preguntas: SOLO superadministrador. Participantes reciben preguntas vía start_attempt() sin respuestas.
create policy questions_admin on public.questions for all to authenticated using (public.is_superadmin()) with check (public.is_superadmin());

create policy lp_read on public.lesson_progress for select to authenticated using (public.can_view_membership(membership_id));
create policy cr_read on public.case_responses for select to authenticated using (public.can_view_membership(membership_id));
create policy as_read on public.activity_submissions for select to authenticated using (public.can_view_membership(membership_id));
create policy tt_read on public.time_tracking for select to authenticated using (public.can_view_membership(membership_id));
create policy aa_read on public.assessment_attempts for select to authenticated using (public.can_view_membership(membership_id));
create policy ag_read on public.attempt_grants for select to authenticated using (public.can_view_membership(membership_id));
create policy mc_read on public.module_completions for select to authenticated using (public.can_view_membership(membership_id));
create policy fr_read on public.final_results for select to authenticated using (public.can_view_membership(membership_id));
create policy ss_read on public.satisfaction_surveys for select to authenticated using (public.can_view_membership(membership_id));
