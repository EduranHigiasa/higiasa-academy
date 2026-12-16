"use server";
import { createClient } from "@/lib/supabase/server";
import { loginSchema, forgotSchema, resetSchema, formToObject, zodErrors } from "@/lib/validation/schemas";
import { done, fail, type ActionResult } from "@/lib/action";
import { homeFor, type AdminRoles } from "@/lib/auth";

function safeNext(n: unknown) { return typeof n === "string" && n.startsWith("/") && !n.startsWith("//") ? n : null; }

export async function loginAction(_: ActionResult, fd: FormData): Promise<ActionResult> {
  const parsed = loginSchema.safeParse(formToObject(fd));
  if (!parsed.success) return fail("Revise los campos.", zodErrors(parsed.error));
  const supabase = await createClient();
  const { data, error } = await supabase.auth.signInWithPassword(parsed.data);
  if (error || !data.user) {
    if (error?.message?.toLowerCase().includes("not confirmed")) return fail("Debe confirmar su correo electrónico antes de ingresar. Revise su bandeja de entrada.");
    return fail("Correo o contraseña incorrectos.");
  }
  await supabase.rpc("log_access", { p_action: "inicio_sesion", p_entity: "sesion", p_entity_id: data.user.id });
  const { data: roles } = await supabase.rpc("my_admin_roles");
  const r = roles as AdminRoles;
  const isAdmin = r.superadmin || r.company_ids.length > 0;
  let dest = safeNext(fd.get("next")) ?? homeFor(r);
  if (isAdmin && r.require_mfa && !r.mfa_ok) dest = `/mfa?next=${encodeURIComponent(dest)}`;
  return done(undefined, { redirect: dest });
}

export async function forgotAction(_: ActionResult, fd: FormData): Promise<ActionResult> {
  const parsed = forgotSchema.safeParse(formToObject(fd));
  if (!parsed.success) return fail("Revise el correo.", zodErrors(parsed.error));
  const supabase = await createClient();
  await supabase.auth.resetPasswordForEmail(parsed.data.email, { redirectTo: `${process.env.NEXT_PUBLIC_SITE_URL}/auth/restablecer` });
  // Respuesta genérica: no revela si el correo existe
  return done("Si el correo está registrado, recibirá un enlace para restablecer su contraseña.");
}

export async function resetAction(_: ActionResult, fd: FormData): Promise<ActionResult> {
  const parsed = resetSchema.safeParse(formToObject(fd));
  if (!parsed.success) return fail("Revise los campos.", zodErrors(parsed.error));
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return fail("El enlace expiró. Solicite uno nuevo.");
  const { error } = await supabase.auth.updateUser({ password: parsed.data.password });
  if (error) return fail(error.message.includes("different") ? "La nueva contraseña debe ser distinta de la anterior." : "No se pudo actualizar la contraseña.");
  return done("Contraseña actualizada. Ya puede continuar.", { redirect: "/mi" });
}
