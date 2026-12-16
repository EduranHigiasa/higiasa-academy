"use server";
import { cookies } from "next/headers";
import { revalidatePath } from "next/cache";
import { createClient } from "@/lib/supabase/server";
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
  const { data, error } = await supabase.rpc("join_company", {
    p_code: p.data.registration_code, p_ruc: p.data.ruc ?? "", p_position: p.data.position, p_department: p.data.department,
    p_sex: p.data.sex ?? "", p_condition: p.data.condition,
  });
  if (error) return fail(dbMessage(error), error.message.includes("Código") ? { registration_code: error.message } : undefined);
  (await cookies()).set(MEMBERSHIP_COOKIE, data.membership_id, { httpOnly: true, sameSite: "lax", path: "/" });
  return done(`Registro enviado para el periodo ${data.period_year}. Queda pendiente de aprobación por la empresa.`);
}

export async function acceptPrivacyAction(fd: FormData) {
  const supabase = await createClient();
  await supabase.rpc("accept_privacy", { p_version: String(fd.get("version") ?? "") });
  revalidatePath("/mi", "layout");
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
