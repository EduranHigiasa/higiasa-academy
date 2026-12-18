"use client";
import { Button } from "@/components/ui/button";
import { ActionForm, Field, Input, Select, SubmitButton, Textarea } from "@/components/form";
import { Hidden } from "@/components/admin-forms";
import * as A from "./actions";

export function CompanyForm({ period }: { period: number }) {
  return (
    <ActionForm action={A.createCompanyAction} schema="company" resetOnSuccess>
      <div className="grid gap-3 sm:grid-cols-2">
        <Field name="legal_name" label="Razón social" required><Input /></Field>
        <Field name="ruc" label="RUC" required hint="13 dígitos"><Input inputMode="numeric" maxLength={13} /></Field>
        <Field name="city" label="Ciudad" required><Input /></Field>
        <Field name="responsible" label="Administrador responsable" required><Input /></Field>
        <Field name="period_year" label="Periodo"><Input type="number" defaultValue={period} /></Field>
        <Field name="planned_hours" label="Horas planificadas" required hint="Entre 10 y 40 (y dentro del rango normativo del periodo)"><Input type="number" min={10} max={40} step="0.5" defaultValue={10} /></Field>
      </div>
      <SubmitButton>Crear empresa y generar código</SubmitButton>
    </ActionForm>
  );
}
export function PlanForm({ companyId, period }: { companyId: string; period: number }) {
  return (
    <ActionForm action={A.planAction} className="flex flex-wrap items-end gap-2 space-y-0">
      <Hidden values={{ company_id: companyId }} />
      <Field name="period_year" label="Periodo"><Input type="number" defaultValue={period} className="w-24" /></Field>
      <Field name="planned_hours" label="Horas"><Input type="number" min={10} max={40} step="0.5" className="w-24" /></Field>
      <SubmitButton size="sm" variant="secondary">Guardar</SubmitButton>
    </ActionForm>
  );
}
export function AdminInviteForm({ companyId }: { companyId: string }) {
  return (
    <ActionForm action={A.addCompanyAdminAction} resetOnSuccess>
      <Hidden values={{ company_id: companyId }} />
      <div className="grid gap-3 sm:grid-cols-2">
        <Field name="email" label="Correo" required hint="Si ya tiene cuenta, basta el correo"><Input type="email" /></Field>
        <Field name="first_names" label="Nombres"><Input /></Field>
        <Field name="last_names" label="Apellidos"><Input /></Field>
        <Field name="id_type" label="Tipo de identificación"><Select defaultValue="cedula"><option value="cedula">Cédula</option><option value="pasaporte">Pasaporte</option></Select></Field>
        <Field name="id_number" label="Identificación"><Input /></Field>
      </div>
      <SubmitButton size="sm">Asignar administrador</SubmitButton>
    </ActionForm>
  );
}
type Rule = { id: string; period_year: number; min_hours: number; max_hours: number | null; mandatory_topics: string[]; execution_start: string; execution_end: string; report_deadline: string; legal_basis: string; source: string; effective_date: string | null; verification_status: string; notes: string | null };
export function RuleForm({ rule }: { rule?: Rule }) {
  const t = rule?.mandatory_topics ?? ["a", "b", "c", "d"];
  return (
    <ActionForm action={A.ruleAction} schema="normativeRule">
      {rule && <Hidden values={{ id: rule.id }} />}
      <div className="grid gap-3 sm:grid-cols-3">
        <Field name="period_year" label="Periodo de ejecución" required><Input type="number" defaultValue={rule?.period_year} readOnly={!!rule} /></Field>
        <Field name="min_hours" label="Horas mínimas" required><Input type="number" step="0.5" defaultValue={rule?.min_hours} /></Field>
        <Field name="max_hours" label="Horas máximas" hint="Vacío = sin máximo"><Input type="number" step="0.5" defaultValue={rule?.max_hours ?? ""} /></Field>
        <Field name="execution_start" label="Inicio de ejecución" required><Input type="date" defaultValue={rule?.execution_start} /></Field>
        <Field name="execution_end" label="Fin de ejecución" required><Input type="date" defaultValue={rule?.execution_end} /></Field>
        <Field name="report_deadline" label="Plazo de reporte SUT" required><Input type="date" defaultValue={rule?.report_deadline} /></Field>
        <Field name="effective_date" label="Fecha de vigencia"><Input type="date" defaultValue={rule?.effective_date ?? ""} /></Field>
        <Field name="verification_status" label="Estado"><Select defaultValue={rule?.verification_status ?? "pendiente_validacion"}><option value="verificado">Verificado</option><option value="pendiente_validacion">Pendiente de validación jurídica</option></Select></Field>
      </div>
      <fieldset><legend className="text-sm font-semibold">Temas obligatorios</legend><div className="mt-1 flex gap-4 text-sm">
        {["a", "b", "c", "d"].map((x) => <label key={x} className="flex items-center gap-1.5"><input type="checkbox" name={`topic_${x}`} defaultChecked={t.includes(x)} className="accent-brand-500" />Literal {x})</label>)}</div></fieldset>
      <Field name="legal_basis" label="Fundamento" required><Textarea rows={2} defaultValue={rule?.legal_basis} /></Field>
      <Field name="source" label="Fuente" required><Textarea rows={2} defaultValue={rule?.source} /></Field>
      <Field name="notes" label="Notas"><Textarea rows={2} defaultValue={rule?.notes ?? ""} /></Field>
      <SubmitButton size="sm">{rule ? "Guardar cambios" : "Crear regla del periodo"}</SubmitButton>
    </ActionForm>
  );
}
type Settings = { passing_score: number; max_attempts: number; module_question_count: number; final_question_count: number; inactivity_minutes: number; min_reflection_chars: number; randomize_order: boolean; require_admin_mfa: boolean; allow_pending_course_access: boolean; registration_period: number | null };
export function SettingsForm({ s }: { s: Settings }) {
  const chk = (name: string, label: string, v: boolean) => <label className="flex items-center gap-2 text-sm"><input type="checkbox" name={name} defaultChecked={v} className="size-4 accent-brand-500" />{label}</label>;
  return (
    <ActionForm action={A.settingsAction} schema="settings">
      <div className="grid gap-3 sm:grid-cols-3">
        <Field name="passing_score" label="Nota mínima (0-100)"><Input type="number" defaultValue={s.passing_score} /></Field>
        <Field name="max_attempts" label="Intentos por evaluación"><Input type="number" defaultValue={s.max_attempts} /></Field>
        <Field name="module_question_count" label="Preguntas por módulo"><Input type="number" defaultValue={s.module_question_count} /></Field>
        <Field name="final_question_count" label="Preguntas evaluación final"><Input type="number" defaultValue={s.final_question_count} /></Field>
        <Field name="inactivity_minutes" label="Inactividad (minutos) que no se contabiliza"><Input type="number" defaultValue={s.inactivity_minutes} /></Field>
        <Field name="min_reflection_chars" label="Caracteres mínimos de reflexión"><Input type="number" defaultValue={s.min_reflection_chars} /></Field>
        <Field name="registration_period" label="Periodo de registro" hint="Vacío = año en curso (Ecuador)"><Input type="number" defaultValue={s.registration_period ?? ""} /></Field>
      </div>
      <div className="space-y-2">{chk("randomize_order", "Orden aleatorio de preguntas y opciones", s.randomize_order)}{chk("require_admin_mfa", "Exigir MFA a administradores (recomendado)", s.require_admin_mfa)}{chk("allow_pending_course_access", "Permitir avanzar en el curso con registro pendiente", s.allow_pending_course_access)}</div>
      <SubmitButton>Guardar políticas internas</SubmitButton>
    </ActionForm>
  );
}
type Mod = { id: string; title: string; description: string; summary_md: string | null; objectives: string[]; video_script: string | null; recognized_minutes: number };
export function ModuleForm({ m }: { m: Mod }) {
  return (
    <ActionForm action={A.moduleAction}>
      <Hidden values={{ id: m.id }} />
      <Field name="title" label="Título" required><Input defaultValue={m.title} /></Field>
      <Field name="description" label="Descripción" required><Textarea rows={2} defaultValue={m.description} /></Field>
      <Field name="objectives" label="Objetivos (uno por línea)"><Textarea rows={5} defaultValue={m.objectives.join("\n")} /></Field>
      <Field name="summary_md" label="Resumen (Markdown)"><Textarea rows={6} defaultValue={m.summary_md ?? ""} /></Field>
      <Field name="video_script" label="Guion del video"><Textarea rows={5} defaultValue={m.video_script ?? ""} /></Field>
      <div className="grid gap-3 sm:grid-cols-3">
        <Field name="recognized_minutes" label="Minutos reconocidos al aprobar"><Input type="number" defaultValue={m.recognized_minutes} /></Field>
        <Field name="video" label="Video (MP4, opcional)"><Input type="file" accept="video/mp4" /></Field>
        <Field name="captions" label="Subtítulos (WebVTT)"><Input type="file" accept=".vtt,text/vtt" /></Field>
      </div>
      <div className="grid gap-3 sm:grid-cols-2">
        <Field name="video_storage_path" label="O ruta del video ya cargado en Storage" hint="Para archivos grandes o en Vercel: súbalo al bucket «videos» de Supabase e indique la ruta, p. ej. modulo-1/video.mp4"><Input placeholder="modulo-1/video.mp4" /></Field>
        <Field name="captions_storage_path" label="O ruta de los subtítulos en Storage"><Input placeholder="modulo-1/subtitulos.vtt" /></Field>
      </div>
      <SubmitButton>Guardar módulo</SubmitButton>
    </ActionForm>
  );
}
type Les = { id?: string; title: string; content_md: string; estimated_minutes: number; active: boolean; kind?: string };
export function LessonForm({ l, moduleId }: { l?: Les; moduleId: string }) {
  return (
    <ActionForm action={A.lessonAction} resetOnSuccess={!l}>
      <Hidden values={l?.id ? { id: l.id } : { module_id: moduleId }} />
      <div className="grid gap-3 sm:grid-cols-[3fr_1fr]">
        <Field name="title" label="Título" required><Input defaultValue={l?.title} /></Field>
        <Field name="estimated_minutes" label="Minutos"><Input type="number" defaultValue={l?.estimated_minutes ?? 10} /></Field>
      </div>
      <Field name="content_md" label={l?.kind === "caso" ? "Contexto del caso (Markdown)" : "Contenido (Markdown)"}><Textarea rows={12} defaultValue={l?.content_md ?? ""} className="font-mono text-xs" /></Field>
      <label className="flex items-center gap-2 text-sm"><input type="checkbox" name="active" defaultChecked={l?.active ?? true} className="accent-brand-500" />Activa</label>
      <SubmitButton size="sm">{l ? "Guardar lección" : "Agregar lección de lectura"}</SubmitButton>
    </ActionForm>
  );
}
type Q = { id?: string; statement: string; options: string[]; correct_index: number; justification: string; topic: string | null; difficulty: string; legal_source: string | null; active: boolean };
export function QuestionForm({ q, moduleId }: { q?: Q; moduleId: string }) {
  return (
    <ActionForm action={A.questionAction} resetOnSuccess={!q}>
      <Hidden values={q?.id ? { id: q.id } : { module_id: moduleId }} />
      <Field name="statement" label="Enunciado" required><Textarea rows={2} defaultValue={q?.statement} /></Field>
      <div className="grid gap-2 sm:grid-cols-2">{[0, 1, 2, 3].map((i) => <Field key={i} name={`opt${i}`} label={`Opción ${String.fromCharCode(65 + i)}`} required><Input defaultValue={q?.options[i]} /></Field>)}</div>
      <div className="grid gap-2 sm:grid-cols-3">
        <Field name="correct_index" label="Respuesta correcta"><Select defaultValue={q?.correct_index ?? 0}>{[0, 1, 2, 3].map((i) => <option key={i} value={i}>{String.fromCharCode(65 + i)}</option>)}</Select></Field>
        <Field name="difficulty" label="Dificultad"><Select defaultValue={q?.difficulty ?? "media"}><option value="baja">Baja</option><option value="media">Media</option><option value="alta">Alta</option></Select></Field>
        <Field name="topic" label="Tema"><Input defaultValue={q?.topic ?? ""} /></Field>
      </div>
      <Field name="justification" label="Justificación" required><Textarea rows={2} defaultValue={q?.justification} /></Field>
      <Field name="legal_source" label="Fuente normativa"><Input defaultValue={q?.legal_source ?? ""} /></Field>
      <label className="flex items-center gap-2 text-sm"><input type="checkbox" name="active" defaultChecked={q?.active ?? true} className="accent-brand-500" />Activa</label>
      <SubmitButton size="sm">{q ? "Guardar pregunta" : "Agregar pregunta"}</SubmitButton>
    </ActionForm>
  );
}
type CS = { issuer_name: string; issuer_ruc: string | null; signer_name: string | null; signer_title: string | null; legend: string; show_company_logo: boolean };
export function CertSettingsForm({ c }: { c: CS }) {
  return (
    <ActionForm action={A.certSettingsAction}>
      <div className="grid gap-3 sm:grid-cols-2">
        <Field name="issuer_name" label="Entidad que certifica" required><Input defaultValue={c.issuer_name} /></Field>
        <Field name="issuer_ruc" label="RUC de la entidad" hint="Opcional; se imprime si se configura"><Input defaultValue={c.issuer_ruc ?? ""} maxLength={13} /></Field>
        <Field name="signer_name" label="Nombre del responsable" required><Input defaultValue={c.signer_name ?? ""} /></Field>
        <Field name="signer_title" label="Cargo del responsable" required><Input defaultValue={c.signer_title ?? ""} /></Field>
      </div>
      <Field name="legend" label="Leyenda" required><Textarea rows={3} defaultValue={c.legend} /></Field>
      <Field name="logo" label="Logotipo de la entidad (PNG/JPG, máx. 1 MB)"><Input type="file" accept="image/png,image/jpeg" /></Field>
      <label className="flex items-center gap-2 text-sm"><input type="checkbox" name="show_company_logo" defaultChecked={c.show_company_logo} className="accent-brand-500" />Mostrar el logotipo de la empresa del participante (si lo cargó)</label>
      <SubmitButton>Guardar plantilla</SubmitButton>
    </ActionForm>
  );
}
export function PrivacyForm({ current }: { current: { version: string; title: string; content_md: string; controller_info: string; processor_info: string } }) {
  const [maj, min] = current.version.split(".").map(Number);
  return (
    <ActionForm action={A.privacyAction} confirm="Se publicará una nueva versión y todas las personas deberán revisarla en su siguiente ingreso. ¿Continuar?">
      <div className="grid gap-3 sm:grid-cols-[1fr_1fr_2fr]">
        <Field name="version" label="Nueva versión" required><Input defaultValue={`${maj}.${(min ?? 0) + 1}`} /></Field>
        <Field name="effective_date" label="Vigente desde"><Input type="date" /></Field>
        <Field name="title" label="Título" required><Input defaultValue={current.title} /></Field>
      </div>
      <Field name="controller_info" label="Responsable del tratamiento (resumen)" required><Textarea rows={2} defaultValue={current.controller_info} /></Field>
      <Field name="processor_info" label="Encargado del tratamiento (resumen)" required><Textarea rows={2} defaultValue={current.processor_info} /></Field>
      <Field name="content_md" label="Contenido (Markdown)" required><Textarea rows={16} defaultValue={current.content_md} className="font-mono text-xs" /></Field>
      <SubmitButton>Publicar nueva versión</SubmitButton>
    </ActionForm>
  );
}
type PS = { processor_ruc?: string | null; processor_address?: string | null; processor_email?: string | null; dpo_info?: string | null;
  retention_years?: number | null; hosting_region?: string | null; transfer_mechanism?: string | null; dsr_response_days?: number | null };
export function PrivacySettingsForm({ s }: { s: PS }) {
  return (
    <ActionForm action={A.privacySettingsAction}>
      <div className="grid gap-3 sm:grid-cols-2">
        <Field name="processor_ruc" label="RUC de HIGIASA S.A."><Input defaultValue={s.processor_ruc ?? ""} inputMode="numeric" maxLength={13} /></Field>
        <Field name="processor_email" label="Correo de contacto de HIGIASA S.A."><Input type="email" defaultValue={s.processor_email ?? ""} /></Field>
        <Field name="processor_address" label="Dirección de HIGIASA S.A." className="sm:col-span-2"><Input defaultValue={s.processor_address ?? ""} /></Field>
        <Field name="dpo_info" label="Delegado de protección de datos (nombre y correo, o «No se ha designado»)" className="sm:col-span-2"><Input defaultValue={s.dpo_info ?? ""} /></Field>
        <Field name="retention_years" label="Años de conservación"><Input type="number" min={1} max={50} defaultValue={s.retention_years ?? ""} /></Field>
        <Field name="dsr_response_days" label="Plazo de respuesta a solicitudes (días)" hint="Valor validado jurídicamente."><Input type="number" min={1} max={120} defaultValue={s.dsr_response_days ?? ""} /></Field>
        <Field name="hosting_region" label="País o región de los servidores" className="sm:col-span-2"><Textarea rows={2} defaultValue={s.hosting_region ?? ""} /></Field>
        <Field name="transfer_mechanism" label="Mecanismo que habilita la transferencia internacional (arts. 55 a 61 LOPDP)" className="sm:col-span-2" hint="PENDIENTE DE VALIDACIÓN JURÍDICA."><Textarea rows={2} defaultValue={s.transfer_mechanism ?? ""} /></Field>
      </div>
      <SubmitButton variant="secondary">Guardar datos del aviso</SubmitButton>
    </ActionForm>
  );
}
export function EvidenceForm() {
  return (
    <form method="get" action="/api/admin/consentimientos" className="flex flex-wrap items-end gap-2">
      <div className="min-w-64 flex-1 space-y-1.5">
        <label htmlFor="evidence-q" className="block text-sm font-semibold">Correo o número de identificación del titular</label>
        <Input id="evidence-q" name="q" required maxLength={200} />
      </div>
      <Button type="submit" variant="outline">Exportar evidencia</Button>
    </form>
  );
}
type Map = { id: string; field_key: string; column_label: string; position: number; enabled: boolean };
export function MappingForm({ rows }: { rows: Map[] }) {
  return (
    <ActionForm action={A.mappingAction}>
      <div className="overflow-x-auto rounded-xl border"><table className="w-full text-sm"><thead className="bg-gray-50 text-left text-xs uppercase text-ink-600"><tr><th className="p-2">Campo interno</th><th className="p-2">Columna exportada</th><th className="p-2">Posición</th><th className="p-2">Incluir</th></tr></thead>
        <tbody>{rows.map((m) => <tr key={m.id} className="border-t"><td className="p-2 font-mono text-xs">{m.field_key}<input type="hidden" name="id" value={m.id} /></td>
          <td className="p-2"><Input name={`label_${m.id}`} defaultValue={m.column_label} aria-label={`Etiqueta de ${m.field_key}`} /></td>
          <td className="p-2"><Input name={`pos_${m.id}`} type="number" defaultValue={m.position} className="w-20" aria-label={`Posición de ${m.field_key}`} /></td>
          <td className="p-2"><input type="checkbox" name={`en_${m.id}`} defaultChecked={m.enabled} className="size-4 accent-brand-500" aria-label={`Incluir ${m.field_key}`} /></td></tr>)}</tbody></table></div>
      <SubmitButton>Guardar mapeo</SubmitButton>
    </ActionForm>
  );
}
export function RetentionForm({ p }: { p: { entity: string; retention_months: number; legal_basis: string | null; status: string } }) {
  return (
    <ActionForm action={A.retentionAction} className="flex flex-wrap items-end gap-2 space-y-0">
      <Hidden values={{ entity: p.entity }} />
      <Field name="retention_months" label="Meses"><Input type="number" defaultValue={p.retention_months} className="w-24" /></Field>
      <Field name="legal_basis" label="Base legal"><Input defaultValue={p.legal_basis ?? ""} className="w-72" /></Field>
      <Field name="status" label="Estado"><Select defaultValue={p.status}><option value="pendiente_validacion">Pendiente</option><option value="verificado">Verificado</option></Select></Field>
      <SubmitButton size="sm" variant="secondary">Guardar</SubmitButton>
    </ActionForm>
  );
}
