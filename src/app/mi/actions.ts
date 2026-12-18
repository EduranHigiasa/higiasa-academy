"use server";
import { cookies } from "next/headers";
import { revalidatePath } from "next/cache";
import { createClient } from "@/lib/supabase/server";
import { createAdminClient } from "@/lib/supabase/admin";
import { requestMeta } from "@/lib/privacy";
import { SEXES } from "@/lib/validation/schemas";
import { MEMBERSHIP_COOKIE } from "@/lib/participant";
import { joinCompanySchema, formToObject, zodErrors } from "@/lib/validation/schemas";
import { dbMessage, done, fail, type ActionResult } from "@/lib/action";
import { z } from "zod";

export async function selectMembership(fd: FormData) {
  const id = String(fd.get("membership_id") ?? "");
  const supabase = await createClient();
  const { data } = await supabase.from("memberships").select("id").eq("id", id).maybeSingle(); // RLS: solo las propias
  if (data) (await cookies()).set(MEMBERSHIP_COOKIE, id, { httpOnly: true, sameSite: "lax", secure: process.env.NODE_ENV === "production", path: "/" });
  revalidatePath("/mi", "layout");
}

export async function joinCompanyAction(_: ActionResult, fd: FormData): Promise<ActionResult> {
  const p = joinCompanySchema.safeParse(formToObject(fd));
  if (!p.success) return fail("Revise los campos.", zodErrors(p.error));
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return fail("Su sesión terminó. Ingrese nuevamente.");
  const meta = await requestMeta();
  const consent = p.data.sex_consent === "on";
  const { data, error } = await createAdminClient().rpc("join_company", {
    p_user: user.id, p_code: p.data.registration_code, p_ruc: p.data.ruc ?? "", p_position: p.data.position, p_department: p.data.department,
    p_sex: consent ? (p.data.sex ?? "") : "", p_condition: p.data.condition, p_notice_version: p.data.privacy_version,
    p_notice_hash: p.data.notice_hash, p_sex_consent: consent, p_ip_hash: meta.ipHash, p_ua: meta.ua,
  });
  if (error) return fail(dbMessage(error), error.message.includes("Código") ? { registration_code: error.message } : undefined);
  (await cookies()).set(MEMBERSHIP_COOKIE, data.membership_id, { httpOnly: true, sameSite: "lax", path: "/" });
  return done(`Registro enviado para el periodo ${data.period_year}. Queda pendiente de aprobación por la empresa.`);
}

/** Otorgar o revocar la autorización del dato de sexo (Mi perfil → Privacidad). Crea siempre un registro nuevo. */
export async function sexConsentAction(_: ActionResult, fd: FormData): Promise<ActionResult> {
  const grant = String(fd.get("grant") ?? "") === "1";
  const company = String(fd.get("company_id") ?? "");
  const sex = String(fd.get("sex") ?? "");
  if (!/^[0-9a-f-]{36}$/.test(company)) return fail("Solicitud inválida.");
  if (grant && String(fd.get("sex_consent") ?? "") !== "on") return fail("Marque la casilla de autorización.", { sex_consent: "Marque la casilla para autorizar" });
  if (grant && !(SEXES as readonly string[]).includes(sex)) return fail("Seleccione una opción.", { sex: "Seleccione una opción" });
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return fail("Su sesión terminó. Ingrese nuevamente.");
  const meta = await requestMeta();
  const { error } = await createAdminClient().rpc("set_sex_consent", {
    p_user: user.id, p_company: company, p_grant: grant, p_sex: grant ? sex : null, p_ip_hash: meta.ipHash, p_ua: meta.ua,
  });
  if (error) return fail(dbMessage(error));
  revalidatePath("/mi/perfil");
  return done(grant ? "Autorización registrada." : "Autorización revocada. El dato de sexo se eliminó de su perfil y no se usará en estadísticas futuras.");
}

const namesSchema = z.object({ first_names: z.string().trim().min(2).max(100), last_names: z.string().trim().min(2).max(100) });
export async function updateNamesAction(_: ActionResult, fd: FormData): Promise<ActionResult> {
  const p = namesSchema.safeParse(formToObject(fd));
  if (!p.success) return fail("Revise los campos.", zodErrors(p.error));
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  const { error } = await supabase.from("profiles").update(p.data).eq("id", user!.id);
  if (error) return fail(dbMessage(error));
  return done("Datos actualizados. Si ya tiene un certificado, solicite a su empresa la reemisión.");
}
