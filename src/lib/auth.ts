import "server-only";
import { redirect } from "next/navigation";
import { cache } from "react";
import { createClient } from "./supabase/server";

export type Profile = { id: string; first_names: string; last_names: string; id_type: string; id_number: string; email: string; platform_role: string };
export type AdminRoles = { superadmin: boolean; company_ids: string[]; mfa_ok: boolean; require_mfa: boolean };

export const getContext = cache(async () => {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return { supabase, user: null, profile: null, roles: null } as const;
  const [{ data: profile }, { data: roles }] = await Promise.all([
    supabase.from("profiles").select("id,first_names,last_names,id_type,id_number,email,platform_role").eq("id", user.id).maybeSingle(),
    supabase.rpc("my_admin_roles"),
  ]);
  return { supabase, user, profile: profile as Profile | null, roles: roles as AdminRoles } as const;
});

/** ¿Debe la persona revisar la versión vigente del aviso de protección de datos? */
export const privacyReviewNeeded = cache(async () => {
  const supabase = await createClient();
  const { data } = await supabase.rpc("privacy_review_needed");
  return data === true;
});

export async function requireUser() {
  const ctx = await getContext();
  if (!ctx.user || !ctx.profile) redirect("/ingresar");
  // Una nueva versión del aviso bloquea el acceso (sin borrar el avance) hasta que se revise
  if (await privacyReviewNeeded()) redirect("/privacidad/revisar");
  return ctx as typeof ctx & { user: NonNullable<typeof ctx.user>; profile: Profile; roles: AdminRoles };
}

/** Exige MFA (aal2) si la política lo requiere. */
function requireMfa(roles: AdminRoles, next: string) {
  if (roles.require_mfa && !roles.mfa_ok) redirect(`/mfa?next=${encodeURIComponent(next)}`);
}

export async function requireSuperadmin() {
  const ctx = await requireUser();
  if (!ctx.roles.superadmin) redirect("/mi");
  requireMfa(ctx.roles, "/admin");
  return ctx;
}

export async function requireCompanyAdmin(companyId: string) {
  const ctx = await requireUser();
  if (!ctx.roles.superadmin && !ctx.roles.company_ids.includes(companyId)) redirect("/mi");
  requireMfa(ctx.roles, `/empresa/${companyId}`);
  return ctx;
}

export function homeFor(roles: AdminRoles | null): string {
  if (!roles) return "/mi";
  if (roles.superadmin) return "/admin";
  if (roles.company_ids.length > 0) return `/empresa/${roles.company_ids[0]}`;
  return "/mi";
}
