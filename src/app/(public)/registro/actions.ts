"use server";
import { createClient as createSb } from "@supabase/supabase-js";
import { createAdminClient } from "@/lib/supabase/admin";
import { registrationSchema, formToObject, zodErrors } from "@/lib/validation/schemas";
import { done, fail, type ActionResult } from "@/lib/action";
import { requestMeta } from "@/lib/privacy";

const ERRORS: Record<string, [string, string]> = {
  codigo_invalido: ["registration_code", "El código de registro no es válido o fue revocado. Solicite el código vigente a su empresa."],
  identificacion_registrada: ["id_number", "Ya existe una cuenta con esta identificación. Inicie sesión y use «Unirme a otra empresa o periodo»."],
  correo_registrado: ["email", "Ya existe una cuenta con este correo. Inicie sesión o recupere su contraseña."],
  periodo_no_configurado: ["_", "El periodo actual aún no tiene configuración normativa. Contacte al administrador."],
};

export async function registerAction(_: ActionResult, fd: FormData): Promise<ActionResult> {
  const parsed = registrationSchema.safeParse(formToObject(fd));
  if (!parsed.success) return fail("Revise los campos marcados.", zodErrors(parsed.error));
  const d = parsed.data;
  const admin = createAdminClient();

  const { data: check, error: checkErr } = await admin.rpc("check_registration", {
    p_code: d.registration_code, p_ruc: d.ruc ?? "", p_id_type: d.id_type, p_id_number: d.id_number, p_email: d.email,
  });
  if (checkErr) return fail("No se pudo validar el registro. Intente nuevamente.");
  if (!check.ok) {
    const [field, msg] = ERRORS[check.error] ?? ["_", "No se pudo completar el registro."];
    return fail(msg, { [field]: msg });
  }

  // Alta en Supabase Auth: envía el correo de verificación (en local lo captura el buzón; no hay envíos reales)
  const anon = createSb(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!, { auth: { persistSession: false } });
  const { data: signUp, error: signErr } = await anon.auth.signUp({
    email: d.email, password: d.password,
    options: { emailRedirectTo: `${process.env.NEXT_PUBLIC_SITE_URL}/auth/confirm?next=/mi` },
  });
  if (signErr || !signUp.user) {
    const msg = signErr?.message?.toLowerCase().includes("password") ? "La contraseña no cumple los requisitos mínimos." : "No se pudo crear la cuenta. Intente nuevamente.";
    return fail(msg);
  }
  const meta = await requestMeta();
  const { error: regErr } = await admin.rpc("complete_registration", {
    p_user: signUp.user.id, p_first: d.first_names, p_last: d.last_names, p_id_type: d.id_type, p_id_number: d.id_number,
    p_email: d.email, p_code: d.registration_code, p_ruc: d.ruc ?? "", p_position: d.position, p_department: d.department,
    // Sin la casilla opcional, el dato de sexo no se envía ni se guarda (la base también lo impide)
    p_sex: d.sex_consent === "on" ? (d.sex ?? "") : "", p_condition: d.condition,
    p_notice_version: d.privacy_version, p_notice_hash: d.notice_hash, p_sex_consent: d.sex_consent === "on",
    p_ip_hash: meta.ipHash, p_ua: meta.ua,
  });
  if (regErr) {
    await admin.auth.admin.deleteUser(signUp.user.id); // compensación: no dejar cuentas huérfanas
    return fail(regErr.code === "23505" ? "Ya existe un registro con estos datos." : (regErr.message || "No se pudo completar el registro."));
  }
  // Si Supabase tiene desactivada la confirmación de correo (sin SMTP aún), signUp devuelve sesión.
  const msg = signUp.session
    ? "Registro recibido. Ya puede ingresar con su correo y contraseña. Su registro quedará pendiente hasta que su empresa lo apruebe."
    : "Registro recibido. Revise su correo electrónico para confirmar su cuenta. Su registro quedará pendiente hasta que su empresa lo apruebe.";
  return done(msg, { email: d.email, confirm: !signUp.session });
}
