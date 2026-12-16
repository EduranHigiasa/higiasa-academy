import "server-only";
import { randomUUID } from "node:crypto";
import type { SupabaseClient } from "@supabase/supabase-js";
import { externalTrainingSchema, formToObject, zodErrors, EVIDENCE_TYPES, MAX_EVIDENCE_BYTES } from "@/lib/validation/schemas";
import { putFile, validateUpload } from "@/lib/storage";
import { dbMessage, done, fail, type ActionResult } from "@/lib/action";
import { ecToday } from "@/lib/time";

/** Registro de capacitación externa (participante o administrador). La autorización final la valida la función SQL. */
export async function createExternal(supabase: SupabaseClient, fd: FormData, membershipIds: string[], companyId: string): Promise<ActionResult> {
  const p = externalTrainingSchema.safeParse(formToObject(fd, ["topics"]));
  if (!p.success) return fail("Revise los campos.", zodErrors(p.error));
  if (p.data.execution_date > ecToday()) return fail("La fecha de ejecución no puede ser futura.", { execution_date: "Fecha futura" });
  if (membershipIds.length === 0) return fail("Seleccione al menos una persona.", { membership_ids: "Seleccione al menos una persona" });
  const up = await validateUpload(fd.get("evidence"), { maxBytes: MAX_EVIDENCE_BYTES, allowed: EVIDENCE_TYPES, required: true });
  if (!up.ok) return fail(up.error, { evidence: up.error });
  // Verifica acceso a las membresías (RLS) antes de guardar el archivo
  const { data: ms } = await supabase.from("memberships").select("id,company_id").in("id", membershipIds);
  if (!ms || ms.length !== membershipIds.length || ms.some((m) => m.company_id !== companyId)) return fail("No autorizado.");
  const path = await putFile("evidencias", `${companyId}/${membershipIds.length === 1 ? membershipIds[0] : "general"}`, up.file!);
  const group = membershipIds.length > 1 ? randomUUID() : null;
  const errors: string[] = [];
  for (const mid of membershipIds) {
    const { error } = await supabase.rpc("create_external_training", {
      p_membership: mid, p_name: p.data.name, p_provider: p.data.provider, p_date: p.data.execution_date, p_hours: p.data.duration_hours,
      p_modality: p.data.modality, p_source_type: p.data.source_type, p_topics: p.data.topics, p_evidence_path: path,
      p_evidence_name: up.file!.name, p_evidence_mime: up.file!.mime, p_evidence_size: up.file!.size, p_group: group,
    });
    if (error) errors.push(dbMessage(error));
  }
  if (errors.length === membershipIds.length) return fail(errors[0]);
  if (errors.length) return done(`Registrado para ${membershipIds.length - errors.length} persona(s). ${errors.length} omitida(s): ${errors[0]}`);
  return done("Capacitación registrada. Cuenta para sus horas cuando el administrador de la empresa la valide.");
}
