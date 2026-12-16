import "server-only";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { requireUser } from "./auth";

export const MEMBERSHIP_COOKIE = "ha_membership";
export type Membership = {
  id: string; company_id: string; period_year: number; position: string; department: string; sex: string | null;
  condition: string; status: string; status_reason: string | null; created_at: string; companies: { legal_name: string; ruc: string } | null;
};
export type Summary = {
  membership_id: string; period_year: number; membership_status: string; planned_hours: number; min_hours: number; max_hours: number | null;
  course_hours: number; external_hours: number; external_pending: number; total_hours: number; topics_covered: string[]; mandatory_topics: string[];
  mandatory_covered: boolean; modules_total: number; modules_done: number; lessons_total: number; lessons_done: number; final_passed: boolean;
  final_score: number | null; final_passed_at: string | null; survey_done: boolean; certificate_code: string | null; certificate_id: string | null;
  started_at: string | null; active_seconds: number; progress_status: string; traffic_light: string; execution_end: string; report_deadline: string;
};

export async function getParticipant() {
  const ctx = await requireUser();
  const { data } = await ctx.supabase.from("memberships")
    .select("id,company_id,period_year,position,department,sex,condition,status,status_reason,created_at,companies(legal_name,ruc)")
    .eq("user_id", ctx.user.id).order("period_year", { ascending: false }).order("created_at", { ascending: false });
  const memberships = (data ?? []) as unknown as Membership[];
  const store = await cookies();
  const chosen = store.get(MEMBERSHIP_COOKIE)?.value;
  const active = memberships.find((m) => m.id === chosen) ?? memberships.find((m) => m.status !== "rechazado") ?? memberships[0] ?? null;
  return { ...ctx, memberships, active };
}

export async function requireActiveMembership() {
  const p = await getParticipant();
  if (!p.active) redirect("/mi");
  return p as typeof p & { active: Membership };
}
