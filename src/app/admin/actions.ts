"use server";
import { revalidatePath } from "next/cache";
import { z } from "zod";
import { createClient } from "@/lib/supabase/server";
import { createAdminClient } from "@/lib/supabase/admin";
import { companySchema, normativeRuleSchema, settingsSchema, formToObject, zodErrors } from "@/lib/validation/schemas";
import { isValidCedula, isValidPassport } from "@/lib/validation/ec";
import { dbMessage, done, fail, type ActionResult } from "@/lib/action";
import { putFile, validateUpload } from "@/lib/storage";

const s = (fd: FormData, k: string) => String(fd.get(k) ?? "");
async function su() {
  const supabase = await createClient();
  const { data } = await supabase.rpc("is_superadmin");
  if (!data) throw new Error("No autorizado");
  return supabase;
}
const r = (p = "/admin") => revalidatePath(p, "layout");

export async function createCompanyAction(_: ActionResult, fd: FormData): Promise<ActionResult> {
  const p = companySchema.safeParse(formToObject(fd));
  if (!p.success) return fail("Revise los campos.", zodErrors(p.error));
  const supabase = await su();
  const { data, error } = await supabase.rpc("create_company", { p_legal_name: p.data.legal_name, p_ruc: p.data.ruc, p_city: p.data.city, p_responsible: p.data.responsible, p_period: p.data.period_year, p_planned_hours: p.data.planned_hours });
  if (error) return fail(error.code === "23505" ? "Ya existe una empresa con ese RUC." : dbMessage(error));
  r(); return done(`Empresa creada. Código de registro: ${data.code}`);
}

export async function companyStatusAction(fd: FormData) {
  const supabase = await su();
  await supabase.from("companies").update({ status: s(fd, "status") === "activa" ? "activa" : "inactiva" }).eq("id", s(fd, "id"));
  r();
}

export async function planAction(_: ActionResult, fd: FormData): Promise<ActionResult> {
  const year = Number(s(fd, "period_year")), hours = Number(s(fd, "planned_hours"));
  if (!Number.isInteger(year) || !(hours >= 10 && hours <= 40)) return fail("Horas entre 10 y 40.", { planned_hours: "Entre 10 y 40" });
  const supabase = await su();
  const { data: { user } } = await supabase.auth.getUser();
  const { error } = await supabase.from("company_period_plans").upsert({ company_id: s(fd, "company_id"), period_year: year, planned_hours: hours, updated_by: user!.id });
  if (error) return fail(dbMessage(error));
  r(); return done("Horas planificadas guardadas.");
}

const adminSchema = z.object({ email: z.string().trim().toLowerCase().email("Correo inválido"), first_names: z.string().trim().min(2).max(100), last_names: z.string().trim().min(2).max(100),
  id_type: z.enum(["cedula", "pasaporte"]), id_number: z.string().trim().toUpperCase() })
  .refine((d) => d.id_type === "cedula" ? isValidCedula(d.id_number) : isValidPassport(d.id_number), { path: ["id_number"], message: "Identificación inválida" });
export async function addCompanyAdminAction(_: ActionResult, fd: FormData): Promise<ActionResult> {
  const supabase = await su();
  const companyId = s(fd, "company_id");
  const email = s(fd, "email").trim().toLowerCase();
  const { data: existing } = await supabase.from("profiles").select("id").eq("email", email).maybeSingle();
  let userId = existing?.id as string | undefined;
  if (!userId) {
    const p = adminSchema.safeParse(formToObject(fd));
    if (!p.success) return fail("La persona no tiene cuenta: complete sus datos para invitarla.", zodErrors(p.error));
    const admin = createAdminClient();
    // Invitación (en local la captura el buzón; no se envían correos reales)
    const { data: inv, error } = await admin.auth.admin.inviteUserByEmail(email, { redirectTo: `${process.env.NEXT_PUBLIC_SITE_URL}/auth/restablecer` });
    if (error || !inv.user) return fail("No se pudo crear la invitación.");
    const { error: e2 } = await admin.from("profiles").insert({ id: inv.user.id, first_names: p.data.first_names, last_names: p.data.last_names, id_type: p.data.id_type, id_number: p.data.id_number, email });
    if (e2) { await admin.auth.admin.deleteUser(inv.user.id); return fail(dbMessage(e2)); }
    userId = inv.user.id;
  }
  const { data: { user } } = await supabase.auth.getUser();
  const { error } = await supabase.from("company_admins").upsert({ company_id: companyId, user_id: userId, active: true, created_by: user!.id });
  if (error) return fail(dbMessage(error));
  r(); return done(existing ? "Administrador asignado." : "Invitación creada y administrador asignado. Deberá configurar MFA al ingresar.");
}
export async function toggleAdminAction(fd: FormData) {
  const supabase = await su();
  await supabase.from("company_admins").update({ active: s(fd, "active") === "true" }).eq("company_id", s(fd, "company_id")).eq("user_id", s(fd, "user_id"));
  r();
}

export async function ruleAction(_: ActionResult, fd: FormData): Promise<ActionResult> {
  const p = normativeRuleSchema.safeParse(formToObject(fd));
  if (!p.success) return fail("Revise los campos.", zodErrors(p.error));
  const d = p.data;
  const topics = (["a", "b", "c", "d"] as const).filter((t) => fd.get(`topic_${t}`) === "on");
  if (topics.length === 0) return fail("Seleccione al menos un tema obligatorio.");
  const supabase = await su();
  const { data: { user } } = await supabase.auth.getUser();
  const row = { period_year: d.period_year, min_hours: d.min_hours, max_hours: d.max_hours === "" || d.max_hours === undefined ? null : Number(d.max_hours),
    mandatory_topics: topics, execution_start: d.execution_start, execution_end: d.execution_end, report_deadline: d.report_deadline, legal_basis: d.legal_basis,
    source: d.source, effective_date: d.effective_date || null, verification_status: d.verification_status, notes: d.notes || null, updated_by: user!.id };
  const { error } = s(fd, "id") ? await supabase.from("normative_rules").update(row).eq("id", s(fd, "id")) : await supabase.from("normative_rules").insert(row);
  if (error) return fail(dbMessage(error));
  r(); revalidatePath("/"); return done(`Regla del periodo ${d.period_year} guardada.`);
}

export async function settingsAction(_: ActionResult, fd: FormData): Promise<ActionResult> {
  const p = settingsSchema.safeParse(formToObject(fd));
  if (!p.success) return fail("Revise los campos.", zodErrors(p.error));
  const supabase = await su();
  const { data: { user } } = await supabase.auth.getUser();
  const d = p.data;
  const { error } = await supabase.from("app_settings").update({
    passing_score: d.passing_score, max_attempts: d.max_attempts, module_question_count: d.module_question_count, final_question_count: d.final_question_count,
    inactivity_minutes: d.inactivity_minutes, min_reflection_chars: d.min_reflection_chars, randomize_order: d.randomize_order === "on",
    require_admin_mfa: d.require_admin_mfa === "on", allow_pending_course_access: d.allow_pending_course_access === "on",
    registration_period: d.registration_period === "" || d.registration_period === undefined ? null : Number(d.registration_period), updated_by: user!.id,
  }).eq("id", 1);
  if (error) return fail(dbMessage(error));
  r(); return done("Políticas internas guardadas.");
}

export async function approveModuleAction(fd: FormData) {
  const supabase = await su();
  await supabase.rpc("approve_module", { p_module: s(fd, "module_id"), p_approve: s(fd, "approve") === "true" });
  r();
}

const moduleSchema = z.object({ title: z.string().trim().min(3).max(200), description: z.string().trim().min(5).max(2000), summary_md: z.string().max(20000),
  objectives: z.string().max(5000), video_script: z.string().max(20000), recognized_minutes: z.coerce.number().int().min(1).max(600) });
export async function moduleAction(_: ActionResult, fd: FormData): Promise<ActionResult> {
  const p = moduleSchema.safeParse(formToObject(fd));
  if (!p.success) return fail("Revise los campos.", zodErrors(p.error));
  const supabase = await su();
  const update: Record<string, unknown> = { ...p.data, objectives: p.data.objectives.split("\n").map((x) => x.trim()).filter(Boolean) };
  const video = fd.get("video"); const captions = fd.get("captions");
  // Archivos cargados directamente en el bucket «videos» (necesario en Vercel por el límite de tamaño de las solicitudes)
  const vPath = s(fd, "video_storage_path").trim(), cPath = s(fd, "captions_storage_path").trim();
  const safePath = /^[A-Za-z0-9][A-Za-z0-9_\-/.]{0,200}$/;
  if (vPath) { if (!safePath.test(vPath) || vPath.includes("..") || !vPath.endsWith(".mp4")) return fail("Ruta de video inválida (debe terminar en .mp4).", { video_storage_path: "Ruta inválida" }); update.video_path = vPath; }
  if (cPath) { if (!safePath.test(cPath) || cPath.includes("..") || !cPath.endsWith(".vtt")) return fail("Ruta de subtítulos inválida (debe terminar en .vtt).", { captions_storage_path: "Ruta inválida" }); update.captions_path = cPath; }
  if (video instanceof File && video.size > 0) {
    if (video.type !== "video/mp4" || video.size > 50 * 1024 * 1024) return fail("Video MP4 de máximo 50 MB (para archivos mayores, cárguelos en Supabase Storage).");
    const buf = Buffer.from(await video.arrayBuffer());
    if (buf.subarray(4, 8).toString("latin1") !== "ftyp") return fail("El archivo no es un MP4 válido.");
    update.video_path = await putRaw("videos", `${s(fd, "id")}/video.mp4`, buf, "video/mp4");
  }
  if (captions instanceof File && captions.size > 0) {
    const buf = Buffer.from(await captions.arrayBuffer());
    if (!buf.toString("utf8", 0, 10).replace(/^\uFEFF/, "").startsWith("WEBVTT") || buf.length > 1024 * 1024) return fail("Subtítulos en formato WebVTT (.vtt), máximo 1 MB.");
    update.captions_path = await putRaw("videos", `${s(fd, "id")}/subtitulos.vtt`, buf, "text/vtt");
  }
  const { error } = await supabase.from("modules").update(update).eq("id", s(fd, "id"));
  if (error) return fail(dbMessage(error));
  r(); return done("Módulo guardado. Si estaba aprobado, vuelve a BORRADOR hasta su nueva aprobación.");
}
async function putRaw(bucket: "videos", path: string, buf: Buffer, mime: string) {
  const { mkdir, writeFile } = await import("node:fs/promises");
  const { dirname, resolve, join } = await import("node:path");
  if (process.env.STORAGE_DRIVER === "supabase") {
    const { error } = await createAdminClient().storage.from(bucket).upload(path, buf, { contentType: mime, upsert: true });
    if (error) throw new Error(error.message);
  } else {
    const full = resolve(join(process.env.LOCAL_STORAGE_DIR || "./.local-stack/storage", bucket, path));
    await mkdir(dirname(full), { recursive: true }); await writeFile(full, buf);
  }
  return path;
}

const lessonSchema = z.object({ title: z.string().trim().min(3).max(200), content_md: z.string().max(50000), estimated_minutes: z.coerce.number().int().min(1).max(240) });
export async function lessonAction(_: ActionResult, fd: FormData): Promise<ActionResult> {
  const p = lessonSchema.safeParse(formToObject(fd));
  if (!p.success) return fail("Revise los campos.", zodErrors(p.error));
  const supabase = await su();
  const row = { ...p.data, active: fd.get("active") === "on" };
  const id = s(fd, "id");
  let error;
  if (id) ({ error } = await supabase.from("lessons").update(row).eq("id", id));
  else {
    const moduleId = s(fd, "module_id");
    const { data: last } = await supabase.from("lessons").select("position").eq("module_id", moduleId).order("position", { ascending: false }).limit(1);
    ({ error } = await supabase.from("lessons").insert({ ...row, module_id: moduleId, kind: "lectura", position: (last?.[0]?.position ?? 0) + 1 }));
  }
  if (error) return fail(dbMessage(error));
  r(); return done("Lección guardada. El módulo vuelve a BORRADOR hasta su aprobación.");
}

const questionSchema = z.object({ statement: z.string().trim().min(5).max(2000), opt0: z.string().trim().min(1).max(500), opt1: z.string().trim().min(1).max(500),
  opt2: z.string().trim().min(1).max(500), opt3: z.string().trim().min(1).max(500), correct_index: z.coerce.number().int().min(0).max(3),
  justification: z.string().trim().min(5).max(2000), topic: z.string().max(200).optional().default(""), difficulty: z.enum(["baja", "media", "alta"]), legal_source: z.string().max(500).optional().default("") });
export async function questionAction(_: ActionResult, fd: FormData): Promise<ActionResult> {
  const p = questionSchema.safeParse(formToObject(fd));
  if (!p.success) return fail("Revise los campos.", zodErrors(p.error));
  const d = p.data; const supabase = await su();
  const row = { statement: d.statement, options: [d.opt0, d.opt1, d.opt2, d.opt3], correct_index: d.correct_index, justification: d.justification, topic: d.topic || null,
    difficulty: d.difficulty, legal_source: d.legal_source || null, active: fd.get("active") === "on" };
  const id = s(fd, "id");
  const { error } = id ? await supabase.from("questions").update(row).eq("id", id) : await supabase.from("questions").insert({ ...row, module_id: s(fd, "module_id") });
  if (error) return fail(dbMessage(error));
  r(); return done("Pregunta guardada.");
}

const certSchema = z.object({ issuer_name: z.string().trim().min(2).max(200), issuer_ruc: z.union([z.literal(""), z.string().regex(/^\d{13}$/, "RUC de 13 dígitos")]),
  signer_name: z.string().trim().min(3).max(150), signer_title: z.string().trim().min(3).max(150), legend: z.string().trim().min(20).max(600) });
export async function certSettingsAction(_: ActionResult, fd: FormData): Promise<ActionResult> {
  const p = certSchema.safeParse(formToObject(fd));
  if (!p.success) return fail("Revise los campos.", zodErrors(p.error));
  const supabase = await su();
  const up = await validateUpload(fd.get("logo"), { maxBytes: 1024 * 1024, allowed: ["image/png", "image/jpeg"] });
  if (!up.ok) return fail(up.error, { logo: up.error });
  const update: Record<string, unknown> = { ...p.data, issuer_ruc: p.data.issuer_ruc || null, show_company_logo: fd.get("show_company_logo") === "on" };
  if (up.file) update.issuer_logo_path = await putFile("logos", "emisor/general", up.file);
  const { data: cur } = await supabase.from("certificate_settings").select("template_version").eq("id", 1).single();
  update.template_version = (cur?.template_version ?? 0) + 1;
  const { error } = await supabase.from("certificate_settings").update(update).eq("id", 1);
  if (error) return fail(dbMessage(error));
  r(); return done("Plantilla del certificado actualizada (aplica a nuevos certificados y reemisiones).");
}

const privacySchema = z.object({ version: z.string().trim().regex(/^\d+\.\d+$/, "Formato de versión: 1.1"), title: z.string().trim().min(5).max(200),
  effective_date: z.union([z.literal(""), z.string().regex(/^\d{4}-\d{2}-\d{2}$/)]).optional().default(""),
  content_md: z.string().trim().min(100).max(60000), controller_info: z.string().trim().min(10).max(2000), processor_info: z.string().trim().min(10).max(2000) });
export async function privacyAction(_: ActionResult, fd: FormData): Promise<ActionResult> {
  const p = privacySchema.safeParse(formToObject(fd));
  if (!p.success) return fail("Revise los campos.", zodErrors(p.error));
  const supabase = await su();
  const { data: { user } } = await supabase.auth.getUser();
  const { error: e1 } = await supabase.from("privacy_notices").update({ is_current: false }).eq("is_current", true);
  if (e1) return fail(dbMessage(e1));
  const { error } = await supabase.from("privacy_notices").insert({ ...p.data, effective_date: p.data.effective_date || null, is_current: true, created_by: user!.id });
  if (error) return fail(dbMessage(error));
  r(); revalidatePath("/privacidad"); return done(`Versión ${p.data.version} publicada. Todas las personas deberán revisarla en su siguiente ingreso.`);
}

const opt = (max: number) => z.string().trim().max(max).transform((v) => v || null);
const optInt = (min: number, max: number) => z.union([z.literal(""), z.coerce.number().int().min(min).max(max)]).transform((v) => v === "" ? null : v);
const privacySettingsSchema = z.object({
  processor_ruc: z.string().trim().refine((v) => v === "" || /^[0-9]{13}$/.test(v), "RUC de 13 dígitos").transform((v) => v || null),
  processor_email: z.string().trim().toLowerCase().refine((v) => v === "" || z.string().email().safeParse(v).success, "Correo inválido").transform((v) => v || null),
  processor_address: opt(300), dpo_info: opt(500), hosting_region: opt(500), transfer_mechanism: opt(1000),
  retention_years: optInt(1, 50), dsr_response_days: optInt(1, 120),
});
export async function privacySettingsAction(_: ActionResult, fd: FormData): Promise<ActionResult> {
  const p = privacySettingsSchema.safeParse(formToObject(fd));
  if (!p.success) return fail("Revise los campos.", zodErrors(p.error));
  const supabase = await su();
  const { data: { user } } = await supabase.auth.getUser();
  const { error } = await supabase.from("privacy_settings").update({ ...p.data, updated_by: user!.id }).eq("id", 1);
  if (error) return fail(dbMessage(error));
  r(); revalidatePath("/privacidad"); return done("Datos del aviso guardados.");
}

export async function mappingAction(_: ActionResult, fd: FormData): Promise<ActionResult> {
  const supabase = await su();
  const ids = fd.getAll("id").map(String);
  for (const id of ids) {
    const label = s(fd, `label_${id}`).trim(), pos = Number(s(fd, `pos_${id}`));
    if (!label || !Number.isInteger(pos)) return fail("Etiquetas y posiciones obligatorias.");
    const { error } = await supabase.from("sut_column_mappings").update({ column_label: label.slice(0, 120), position: pos, enabled: fd.get(`en_${id}`) === "on" }).eq("id", id);
    if (error) return fail(dbMessage(error));
  }
  r(); return done("Mapeo de columnas guardado.");
}

export async function retentionAction(_: ActionResult, fd: FormData): Promise<ActionResult> {
  const months = Number(s(fd, "retention_months"));
  if (!Number.isInteger(months) || months < 1 || months > 600) return fail("Meses entre 1 y 600.");
  const supabase = await su();
  const { error } = await supabase.from("retention_policies").update({ retention_months: months, legal_basis: s(fd, "legal_basis") || null,
    status: s(fd, "status") === "verificado" ? "verificado" : "pendiente_validacion", updated_at: new Date().toISOString() }).eq("entity", s(fd, "entity"));
  if (error) return fail(dbMessage(error));
  r(); return done("Política de conservación guardada.");
}
