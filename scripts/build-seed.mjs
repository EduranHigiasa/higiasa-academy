// Genera supabase/seed.sql a partir del contenido del curso (content/curso/*.json) y datos ficticios.
import { readdirSync, readFileSync, writeFileSync } from "node:fs";
import { companies, revokedCode, superadmin, admins, participants, DEMO_PASSWORD } from "./seed-data.mjs";

const q = (v) => v === null || v === undefined ? "null" : `'${String(v).replace(/'/g, "''")}'`;
const j = (v) => `${q(JSON.stringify(v))}::jsonb`;
const out = [];
const push = (s) => out.push(s);

push(`-- ARCHIVO GENERADO por scripts/build-seed.mjs. No editar a mano.
-- Datos de prueba FICTICIOS. Contraseña de todas las cuentas de prueba: ver README (solo local).
set session_replication_role = default;
begin;`);

push(`insert into public.app_settings(id) values (1) on conflict do nothing;
insert into public.topics(code,label,is_mandatory,position) values
 ('a','Derechos y obligaciones laborales de mujeres y hombres',true,1),
 ('b','Igualdad de género',true,2),
 ('c','Erradicación de la violencia y no discriminación laboral',true,3),
 ('d','Igualdad de oportunidades, inclusión y conciliación laboral y familiar',true,4),
 ('complementario','Igualdad salarial y trabajo de igual valor (tema complementario)',false,5)
on conflict do nothing;
insert into public.normative_rules(period_year,min_hours,max_hours,mandatory_topics,execution_start,execution_end,report_deadline,legal_basis,source,effective_date,verification_status,notes) values
 (2025,40,null,array['a','b','c','d'],'2025-01-01','2025-12-31','2027-01-31',
  'Acuerdo Ministerial MDT-2025-006 (texto original, mínimo 40 horas anuales).',
  'Boletines de firmas y del Ministerio (fuentes secundarias). Pendiente cotejo con texto oficial.',null,'pendiente_validacion',
  'PENDIENTE DE VALIDACIÓN JURÍDICA: si la reforma (10 a 40 h) aplica al periodo 2025. Se configura la regla anterior (mínimo 40 h). El plazo de reporte en el SUT hasta el 31/01/2027 proviene de fuentes secundarias.'),
 (2026,10,40,array['a','b','c','d'],'2026-01-01','2026-12-31','2027-02-28',
  'Acuerdo Ministerial MDT-2025-006, reformado por el Acuerdo Ministerial MTDH-2026-049 (art. 3, literales a) a d)).',
  'Boletines de firmas y del Ministerio (fuentes secundarias). RO No. 429: fecha y texto íntegro pendientes de cotejo.','2026-11-30','verificado',
  'Carga horaria entre 10 y 40 horas según planificación del empleador. Carácter anual, continuo y obligatorio. Plazo de reporte SUT: 28/02/2027.')
on conflict do nothing;`);

// La versión 1.0 queda como histórica: la 1.1 (vigente) la crea la migración 0007
push(`insert into public.privacy_notices(version,title,content_md,controller_info,processor_info,is_current,published_at) values ('1.0','Aviso de privacidad de HIGIASA ACADEMY',${q(readFileSync("content/aviso-privacidad.md", "utf8"))},
 'Responsable del tratamiento: el empleador (empresa) al que pertenece la persona participante, identificado por su razón social y RUC en el registro.',
 'Encargado del tratamiento: HIGIASA S.A., operador de la plataforma HIGIASA ACADEMY (Quito, Ecuador), conforme al contrato o cláusula de encargo suscrito con cada empresa.',false,'2026-12-16 00:00:00-05')
on conflict do nothing;`);

push(`insert into public.retention_policies(entity,description,retention_months,legal_basis,status) values
 ('memberships','Registros de participación por empresa y periodo',84,'PENDIENTE DE VALIDACIÓN JURÍDICA','pendiente_validacion'),
 ('certificates','Certificados emitidos y su historial de revocación',84,'PENDIENTE DE VALIDACIÓN JURÍDICA','pendiente_validacion'),
 ('external_trainings','Capacitaciones externas y su evidencia',84,'PENDIENTE DE VALIDACIÓN JURÍDICA','pendiente_validacion'),
 ('audit_log','Registro de auditoría de accesos y cambios',60,'PENDIENTE DE VALIDACIÓN JURÍDICA','pendiente_validacion'),
 ('data_subject_requests','Solicitudes de derechos del titular',60,'PENDIENTE DE VALIDACIÓN JURÍDICA','pendiente_validacion')
on conflict do nothing;
insert into public.certificate_settings(id,issuer_name,issuer_ruc,signer_name,signer_title) values
 (1,'HIGIASA S.A.',null,'Ana Lucía Paredes Romo (dato ficticio de prueba)','Responsable de Capacitación') on conflict do nothing;`);

const mapping = [
  ["id_type", "Tipo de identificación"], ["id_number", "Número de identificación"], ["last_names", "Apellidos"], ["first_names", "Nombres"],
  ["position", "Cargo"], ["department", "Área"], ["condition", "Condición"], ["course_hours", "Horas curso en línea"],
  ["external_hours", "Horas capacitaciones externas validadas"], ["total_hours", "Horas totales"], ["planned_hours", "Horas planificadas"],
  ["topics", "Temas (literales art. 3)"], ["start_date", "Fecha de inicio"], ["end_date", "Fecha de finalización"],
  ["score", "Calificación final"], ["certificate_code", "Código de certificado"], ["traffic_light", "Estado de cumplimiento"],
];
push(`insert into public.sut_column_mappings(export_key,position,field_key,column_label) values
${mapping.map(([k, l], i) => ` ('matriz_participantes',${i + 1},${q(k)},${q(l)})`).join(",\n")}
on conflict do nothing;`);

// Curso
const courseId = "c0000000-0000-4000-8000-000000000001";
push(`insert into public.courses(id,code,title,description,modality,planned_hours) values (${q(courseId)},'IS-2026',
 'Igualdad salarial, equidad de género y prevención de la discriminación en el entorno laboral',
 'Curso virtual asincrónico de 10 horas (5 módulos de 120 minutos) alineado con los literales a) a d) del art. 3 del Acuerdo Ministerial MDT-2025-006 reformado por el Acuerdo Ministerial MTDH-2026-049.',
 'Virtual asincrónica',10) on conflict do nothing;`);

const files = readdirSync("content/curso").filter((f) => /^modulo-\d+\.json$/.test(f)).sort();
for (const f of files) {
  const m = JSON.parse(readFileSync(`content/curso/${f}`, "utf8"));
  const mid = `d0000000-0000-4000-8000-00000000000${m.position}`;
  push(`insert into public.modules(id,course_id,position,code,title,topic_code,description,objectives,minutes_plan,instructional_rationale,summary_md,glossary,references_list,video_script,legal_status)
values (${q(mid)},${q(courseId)},${m.position},${q(m.code)},${q(m.title)},${q(m.topic_code)},${q(m.description)},${j(m.objectives)},${j(m.minutes_plan)},${q(m.instructional_rationale)},${q(m.summary_md)},${j(m.glossary)},${j(m.references)},${q(m.video_script)},'borrador');`);
  let pos = 1;
  const lessonRows = [];
  for (const l of m.lessons) lessonRows.push(`(${q(mid)},${pos++},${q(l.title)},'lectura',${l.estimated_minutes},${q(l.content_md)},null,null)`);
  for (const c of m.cases) {
    const pub = { context: c.context, decision_prompt: c.decision_prompt, options: c.options.map((o) => o.text) };
    const fb = c.options.map((o) => ({ consequence: o.consequence, feedback: o.feedback, is_best: !!o.is_best }));
    lessonRows.push(`(${q(mid)},${pos++},${q(c.title)},'caso',${c.estimated_minutes},${q(c.context)},${j(pub)},${j(fb)})`);
  }
  const r = m.reflection;
  lessonRows.push(`(${q(mid)},${pos++},${q(r.title)},'reflexion',${r.estimated_minutes},${q(`${r.prompt}\n\n**Pautas:** ${r.guidance}`)},null,null)`);
  push(`insert into public.lessons(module_id,position,title,kind,estimated_minutes,content_md,case_public,case_feedback) values\n${lessonRows.join(",\n")};`);
  push(`insert into public.questions(module_id,statement,options,correct_index,justification,topic,difficulty,legal_source) values\n${m.questions.map((x) =>
    `(${q(mid)},${q(x.statement)},${j(x.options)},${x.correct_index},${q(x.justification)},${q(x.topic)},${q(x.difficulty)},${q(x.legal_source)})`).join(",\n")};`);
}
// El contenido recién sembrado debe quedar en BORRADOR (los disparadores no aplican al insert inicial de módulos)

// ---- Hasta aquí: configuración y curso (también para producción). Desde aquí: datos FICTICIOS de prueba ----
const baseCount = out.length;

// Empresas y códigos
for (const c of companies) {
  push(`insert into public.companies(id,legal_name,ruc,city,responsible_admin_name) values (${q(c.id)},${q(c.legal_name)},${q(c.ruc)},${q(c.city)},${q(c.responsible)});
insert into public.company_registration_codes(company_id,code) values (${q(c.id)},${q(c.code)});
insert into public.company_period_plans(company_id,period_year,planned_hours) values (${q(c.id)},2026,${c.plan2026}),(${q(c.id)},2025,${c.plan2025});`);
}
push(`insert into public.company_registration_codes(id,company_id,code,active,revoked_at,revoke_reason) values (${q(revokedCode.id)},${q(revokedCode.company_id)},${q(revokedCode.code)},false,now(),'Código de prueba revocado');`);
push(`insert into public.company_complaint_channels(company_id,name,description,contact,position) values
 (${q(companies[0].id)},'Comité de ética (dato ficticio de prueba)','Recepción confidencial de denuncias de discriminación, violencia y acoso laboral.','etica@petroandes-ficticia.test',1),
 (${q(companies[0].id)},'Buzón físico confidencial (dato ficticio de prueba)','Ubicado junto a la garita de ingreso de la Planta Norte.',null,2);`);

// Usuarios (auth.users + identities + perfiles)
const allUsers = [
  { ...superadmin, role: "superadmin" }, ...admins.map((a) => ({ ...a, role: "usuario" })), ...participants.map((p) => ({ ...p, role: "usuario" })),
];
for (const u of allUsers) {
  push(`insert into auth.users(instance_id,id,aud,role,email,encrypted_password,email_confirmed_at,raw_app_meta_data,raw_user_meta_data,created_at,updated_at,confirmation_token,recovery_token,email_change_token_new,email_change,email_change_token_current,phone_change,phone_change_token,reauthentication_token)
values ('00000000-0000-0000-0000-000000000000',${q(u.id)},'authenticated','authenticated',${q(u.email)},extensions.crypt(${q(DEMO_PASSWORD)},extensions.gen_salt('bf')),now(),'{"provider":"email","providers":["email"]}','{}',now(),now(),'','','','','','','','');
insert into auth.identities(id,user_id,provider_id,identity_data,provider,last_sign_in_at,created_at,updated_at)
values (gen_random_uuid(),${q(u.id)},${q(u.id)},${j({ sub: u.id, email: u.email, email_verified: true })},'email',now(),now(),now());
insert into public.profiles(id,first_names,last_names,id_type,id_number,email,platform_role) values (${q(u.id)},${q(u.first)},${q(u.last)},'cedula',${q(u.cedula)},${q(u.email)},${q(u.role)});
insert into public.privacy_acceptances(user_id,notice_id,version) select ${q(u.id)},id,version from public.privacy_notices where is_current;
insert into public.privacy_consents(user_id,company_id,notice_id,notice_version,notice_hash,scope,granted,granted_at,source)
select ${q(u.id)},${u.company !== undefined ? q(companies[u.company].id) : "null"},id,version,public.privacy_notice_hash(id),'informacion_obligatoria',true,now(),'registro' from public.privacy_notices where is_current;${u.sex ? `
insert into public.privacy_consents(user_id,company_id,notice_id,notice_version,notice_hash,scope,granted,granted_at,source)
select ${q(u.id)},${q(companies[u.company].id)},id,version,public.privacy_notice_hash(id),'dato_sexo',true,now(),'registro' from public.privacy_notices where is_current;` : ""}`);
}
for (const a of admins) push(`insert into public.company_admins(company_id,user_id) values (${q(companies[a.company].id)},${q(a.id)});`);
participants.forEach((p, i) => {
  push(`insert into public.memberships(id,user_id,company_id,period_year,position,department,sex,condition,status,reviewed_by,reviewed_at)
values (${q(`bbbbbbbb-0000-4000-8000-${String(i + 1).padStart(12, "0")}`)},${q(p.id)},${q(companies[p.company].id)},2026,${q(p.position)},${q(p.department)},${q(p.sex)},${q(p.condition)},${q(p.status)},${p.status === "aprobado" ? q(admins[p.company].id) : "null"},${p.status === "aprobado" ? "now()" : "null"});`);
});
push(`commit;`);
writeFileSync("supabase/seed.sql", out.join("\n\n") + "\n");
console.log(`seed.sql generado: ${files.length} módulos, ${allUsers.length} usuarios.`);

// Semilla de PRODUCCIÓN: sin empresas, códigos, canales ni usuarios ficticios; firmante del certificado vacío
// (debe configurarse en Superadministración → Plantilla de certificado antes de emitir certificados).
const prod = out.slice(1, baseCount).map((b) => b.replace("'Ana Lucía Paredes Romo (dato ficticio de prueba)','Responsable de Capacitación'", "null,null"));
writeFileSync("supabase/seed.prod.sql", [`-- ARCHIVO GENERADO por scripts/build-seed.mjs. No editar a mano.
-- Semilla de PRODUCCIÓN: configuración, reglas normativas, aviso de privacidad y curso (en BORRADOR). Sin datos ficticios.
begin;`, ...prod, "commit;"].join("\n\n") + "\n");
console.log(`seed.prod.sql generado (sin datos de prueba).`);
