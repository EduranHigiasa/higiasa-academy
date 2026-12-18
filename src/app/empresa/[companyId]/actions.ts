"use server";
import { revalidatePath } from "next/cache";
import { z } from "zod";
import { createClient } from "@/lib/supabase/server";
import { dbMessage, done, fail, type ActionResult } from "@/lib/action";
import { awarenessSchema, formToObject, reasonSchema, sutReportSchema, zodErrors, EVIDENCE_TYPES, MAX_EVIDENCE_BYTES } from "@/lib/validation/schemas";
import { createExternal } from "@/lib/server/external";
import { putFile, validateUpload } from "@/lib/storage";

const uuid = z.string().uuid();
const s = (fd: FormData, k: string) => String(fd.get(k) ?? "");
async function sb() { return createClient(); }
function refresh(companyId: string) { revalidatePath(`/empresa/${companyId}`, "layout"); }

export async function reviewMembershipAction(_: ActionResult, fd: FormData): Promise<ActionResult> {
  const id = uuid.safeParse(s(fd, "membership_id")); const decision = s(fd, "decision");
  if (!id.success || !["aprobado", "rechazado"].includes(decision)) return fail("Solicitud inválida.");
  const reason = s(fd, "reason").trim();
  if (decision === "rechazado" && reason.length < 5) return fail("Indique el motivo del rechazo (mínimo 5 caracteres).", { reason: "Obligatorio para rechazar" });
  const supabase = await sb();
  const { error } = await supabase.rpc("review_membership", { p_membership: id.data, p_decision: decision, p_reason: reason || null });
  if (error) return fail(dbMessage(error));
  refresh(s(fd, "company_id"));
  return done(decision === "aprobado" ? "Registro aprobado." : "Registro rechazado.");
}

export async function grantAttemptAction(_: ActionResult, fd: FormData): Promise<ActionResult> {
  const r = reasonSchema.safeParse(formToObject(fd));
  if (!r.success) return fail("Indique el motivo.", zodErrors(r.error));
  const mod = s(fd, "module_id");
  const supabase = await sb();
  const { error } = await supabase.rpc("grant_extra_attempt", { p_membership: s(fd, "membership_id"), p_module: mod === "final" ? null : mod, p_extra: Number(s(fd, "extra") || 1), p_reason: r.data.reason });
  if (error) return fail(dbMessage(error));
  refresh(s(fd, "company_id"));
  return done("Recuperación autorizada.");
}

export async function correctCompletionAction(_: ActionResult, fd: FormData): Promise<ActionResult> {
  const reason = s(fd, "reason").trim();
  if (reason.length < 10) return fail("El motivo debe tener al menos 10 caracteres.", { reason: "Mínimo 10 caracteres" });
  const minutes = Number(s(fd, "minutes")); const score = s(fd, "score");
  if (!Number.isInteger(minutes) || minutes < 0 || minutes > 600) return fail("Minutos inválidos.", { minutes: "Entre 0 y 600" });
  const supabase = await sb();
  const { error } = await supabase.rpc("correct_module_completion", { p_membership: s(fd, "membership_id"), p_module: s(fd, "module_id"), p_minutes: minutes, p_score: score === "" ? null : Number(score), p_reason: reason });
  if (error) return fail(dbMessage(error));
  refresh(s(fd, "company_id"));
  return done("Corrección registrada en la auditoría.");
}

export async function reviewExternalAction(_: ActionResult, fd: FormData): Promise<ActionResult> {
  const decision = s(fd, "decision"); const reason = s(fd, "reason").trim();
  if (decision === "rechazada" && reason.length < 5) return fail("Indique el motivo del rechazo.", { reason: "Obligatorio para rechazar" });
  const supabase = await sb();
  const { error } = await supabase.rpc("review_external_training", { p_id: s(fd, "id"), p_decision: decision, p_reason: reason || null });
  if (error) return fail(dbMessage(error));
  refresh(s(fd, "company_id"));
  return done(decision === "validada" ? "Capacitación validada." : "Capacitación rechazada.");
}

export async function batchExternalAction(_: ActionResult, fd: FormData): Promise<ActionResult> {
  const companyId = s(fd, "company_id");
  const ids = fd.getAll("membership_ids").map(String).filter((x) => uuid.safeParse(x).success);
  const supabase = await sb();
  const r = await createExternal(supabase, fd, ids, companyId);
  refresh(companyId);
  return r;
}

export async function awarenessAction(_: ActionResult, fd: FormData): Promise<ActionResult> {
  const p = awarenessSchema.safeParse(formToObject(fd));
  if (!p.success) return fail("Revise los campos.", zodErrors(p.error));
  const companyId = s(fd, "company_id");
  const up = await validateUpload(fd.get("evidence"), { maxBytes: MAX_EVIDENCE_BYTES, allowed: EVIDENCE_TYPES });
  if (!up.ok) return fail(up.error, { evidence: up.error });
  const supabase = await sb();
  const { data: { user } } = await supabase.auth.getUser();
  const { data: isAdmin } = await supabase.rpc("is_company_admin", { cid: companyId });
  if (!isAdmin) return fail("No autorizado.");
  const path = up.file ? await putFile("evidencias", `${companyId}/general`, up.file) : null;
  const { data: action, error } = await supabase.from("awareness_actions").insert({
    company_id: companyId, period_year: Number(p.data.action_date.slice(0, 4)), name: p.data.name, action_date: p.data.action_date, channel: p.data.channel,
    audience: p.data.audience, description: p.data.description || null, evidence_path: path, evidence_name: up.file?.name ?? null, created_by: user!.id,
  }).select("id").single();
  if (error) return fail(dbMessage(error));
  const ids = fd.getAll("participants").map(String).filter((x) => uuid.safeParse(x).success);
  if (ids.length) {
    const { error: e2 } = await supabase.from("awareness_participants").insert(ids.map((membership_id) => ({ action_id: action.id, membership_id })));
    if (e2) return fail(`Acción creada, pero no se pudo registrar participantes: ${dbMessage(e2)}`);
  }
  refresh(companyId);
  return done("Acción de sensibilización registrada.");
}

export async function deleteAwarenessAction(fd: FormData) {
  const supabase = await sb();
  await supabase.from("awareness_actions").delete().eq("id", s(fd, "id"));
  refresh(s(fd, "company_id"));
}

export async function certificateAction(_: ActionResult, fd: FormData): Promise<ActionResult> {
  const reason = s(fd, "reason").trim(); const op = s(fd, "op");
  if (reason.length < 10) return fail("El motivo debe tener al menos 10 caracteres.", { reason: "Mínimo 10 caracteres" });
  const supabase = await sb();
  const { data, error } = op === "reissue"
    ? await supabase.rpc("reissue_certificate", { p_certificate: s(fd, "certificate_id"), p_reason: reason })
    : await supabase.rpc("revoke_certificate", { p_certificate: s(fd, "certificate_id"), p_reason: reason });
  if (error) return fail(dbMessage(error));
  refresh(s(fd, "company_id"));
  return done(op === "reissue" ? `Certificado reemitido con código ${data.code}.` : "Certificado revocado.");
}

export async function sutReportAction(_: ActionResult, fd: FormData): Promise<ActionResult> {
  const p = sutReportSchema.safeParse(formToObject(fd));
  if (!p.success) return fail("Revise los campos.", zodErrors(p.error));
  const companyId = s(fd, "company_id"); const period = Number(s(fd, "period_year"));
  const up = await validateUpload(fd.get("receipt"), { maxBytes: MAX_EVIDENCE_BYTES, allowed: EVIDENCE_TYPES });
  if (!up.ok) return fail(up.error, { receipt: up.error });
  const supabase = await sb();
  const { data: isAdmin } = await supabase.rpc("is_company_admin", { cid: companyId });
  if (!isAdmin) return fail("No autorizado.");
  const { data: existing } = await supabase.from("sut_reports").select("receipt_path").eq("company_id", companyId).eq("period_year", period).maybeSingle();
  if (p.data.status !== "borrador" && !up.file && !existing?.receipt_path) return fail("No se puede marcar como presentado sin adjuntar el comprobante.", { receipt: "Adjunte el comprobante" });
  const path = up.file ? await putFile("comprobantes", `${companyId}/general`, up.file) : null;
  const { error } = await supabase.rpc("save_sut_report", {
    p_company: companyId, p_period: period, p_status: p.data.status, p_submitted_on: p.data.submitted_on || null, p_responsible: p.data.responsible_name,
    p_procedure: p.data.procedure_number, p_receipt_path: path, p_receipt_name: up.file?.name ?? null, p_notes: p.data.notes || null,
  });
  if (error) return fail(dbMessage(error));
  refresh(companyId);
  return done("Registro del reporte guardado.");
}

const channelSchema = z.object({ name: z.string().trim().min(2).max(120), description: z.string().max(500).optional().default(""),
  contact: z.string().max(200).optional().default(""), url: z.union([z.literal(""), z.string().url().regex(/^https?:\/\//)]).optional().default("") });
export async function channelAction(_: ActionResult, fd: FormData): Promise<ActionResult> {
  const p = channelSchema.safeParse(formToObject(fd));
  if (!p.success) return fail("Revise los campos.", zodErrors(p.error));
  const supabase = await sb(); const companyId = s(fd, "company_id");
  const { error } = await supabase.from("company_complaint_channels").insert({ company_id: companyId, name: p.data.name, description: p.data.description || null, contact: p.data.contact || null, url: p.data.url || null, position: Number(s(fd, "position") || 1) });
  if (error) return fail(dbMessage(error));
  refresh(companyId);
  return done("Canal de denuncia agregado.");
}
export async function deleteChannelAction(fd: FormData) {
  const supabase = await sb();
  await supabase.from("company_complaint_channels").delete().eq("id", s(fd, "id"));
  refresh(s(fd, "company_id"));
}
export async function regenerateCodeAction(_: ActionResult, fd: FormData): Promise<ActionResult> {
  const r = reasonSchema.safeParse(formToObject(fd));
  if (!r.success) return fail("Indique el motivo.", zodErrors(r.error));
  const supabase = await sb();
  const { data, error } = await supabase.rpc("regenerate_registration_code", { p_company: s(fd, "company_id"), p_reason: r.data.reason });
  if (error) return fail(dbMessage(error));
  refresh(s(fd, "company_id"));
  return done(`Nuevo código generado: ${data}. El anterior quedó revocado.`);
}
export async function logoAction(_: ActionResult, fd: FormData): Promise<ActionResult> {
  const companyId = s(fd, "company_id");
  const up = await validateUpload(fd.get("logo"), { maxBytes: 1024 * 1024, allowed: ["image/png", "image/jpeg"], required: true });
  if (!up.ok) return fail(up.error, { logo: up.error });
  const supabase = await sb();
  const { data: isAdmin } = await supabase.rpc("is_company_admin", { cid: companyId });
  if (!isAdmin) return fail("No autorizado.");
  const path = await putFile("logos", `${companyId}/general`, up.file!);
  const { error } = await supabase.rpc("set_company_logo", { p_company: companyId, p_path: path });
  if (error) return fail(dbMessage(error));
  refresh(companyId);
  return done("Logotipo actualizado. Se mostrará en los certificados emitidos desde ahora.");
}

const privacyContactSchema = z.object({
  address: z.string().trim().min(5, "Dirección: mínimo 5 caracteres").max(300),
  privacy_email: z.string().trim().toLowerCase().email("Correo electrónico inválido").max(200),
});
/** Dirección y correo de contacto de protección de datos de la empresa (responsable del tratamiento), mostrados en el aviso. */
export async function privacyContactAction(_: ActionResult, fd: FormData): Promise<ActionResult> {
  const companyId = uuid.safeParse(s(fd, "company_id"));
  const p = privacyContactSchema.safeParse({ address: s(fd, "address"), privacy_email: s(fd, "privacy_email") });
  if (!companyId.success) return fail("Solicitud inválida.");
  if (!p.success) return fail("Revise los campos.", zodErrors(p.error));
  const supabase = await sb();
  const { error } = await supabase.rpc("set_company_privacy_contact", { p_company: companyId.data, p_address: p.data.address, p_email: p.data.privacy_email });
  if (error) return fail(dbMessage(error));
  refresh(companyId.data);
  return done("Datos de contacto de protección de datos guardados.");
}
