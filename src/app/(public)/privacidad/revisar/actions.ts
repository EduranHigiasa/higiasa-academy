"use server";
import { createClient } from "@/lib/supabase/server";
import { createAdminClient } from "@/lib/supabase/admin";
import { homeFor, type AdminRoles } from "@/lib/auth";
import { requestMeta } from "@/lib/privacy";
import { dbMessage } from "@/lib/action";

export async function reviewPrivacyAction(input: { version: string; hash: string; sexConsent: boolean; sex: string }):
  Promise<{ ok: true; next: string } | { ok: false; message: string }> {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return { ok: false, message: "Su sesión terminó. Ingrese nuevamente." };
  if (!/^[0-9a-f]{64}$/.test(input.hash) || !/^\d+\.\d+$/.test(input.version)) return { ok: false, message: "Datos inválidos." };
  const meta = await requestMeta();
  // El usuario se toma de la sesión validada; la función solo acepta la clave de servicio (evidencia no falsificable desde el navegador)
  const { error } = await createAdminClient().rpc("review_privacy_notice", {
    p_user: user.id, p_version: input.version, p_hash: input.hash, p_sex_consent: Boolean(input.sexConsent),
    p_sex: input.sexConsent ? input.sex : null, p_ip_hash: meta.ipHash, p_ua: meta.ua,
  });
  if (error) return { ok: false, message: dbMessage(error) };
  const { data: roles } = await supabase.rpc("my_admin_roles");
  return { ok: true, next: homeFor(roles as AdminRoles) };
}

export async function cancelReviewAction() {
  const supabase = await createClient();
  await supabase.auth.signOut();
}
