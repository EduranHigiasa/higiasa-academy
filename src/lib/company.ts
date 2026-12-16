import "server-only";
import type { SupabaseClient } from "@supabase/supabase-js";
import type { Summary } from "./participant";

export type MatrixRow = {
  membership_id: string; id_type: string; id_number: string; first_names: string; last_names: string; email: string; sex: string | null;
  job_position: string; department: string; member_condition: string; membership_status: string; registered_at: string; summary: Summary;
};
export type Filters = { periodo: number; area?: string; cargo?: string; condicion?: string; estado?: string };

export async function periods(supabase: SupabaseClient): Promise<number[]> {
  const { data } = await supabase.from("normative_rules").select("period_year").order("period_year", { ascending: false });
  return (data ?? []).map((r) => r.period_year);
}
export async function defaultPeriod(supabase: SupabaseClient) {
  const { data } = await supabase.rpc("current_period");
  return Number(data);
}
export function parseFilters(sp: Record<string, string | undefined>, fallback: number): Filters {
  const p = Number(sp.periodo);
  return { periodo: Number.isInteger(p) && p >= 2025 && p <= 2100 ? p : fallback, area: sp.area || undefined, cargo: sp.cargo || undefined, condicion: sp.condicion || undefined, estado: sp.estado || undefined };
}
export async function loadMatrix(supabase: SupabaseClient, companyId: string, f: Filters) {
  const { data, error } = await supabase.rpc("company_matrix", { p_company: companyId, p_period: f.periodo });
  if (error) throw new Error(error.message);
  const all = (data ?? []) as MatrixRow[];
  const rows = all.filter((r) =>
    (!f.area || r.department === f.area) && (!f.cargo || r.job_position === f.cargo) && (!f.condicion || r.member_condition === f.condicion) &&
    (!f.estado || r.membership_status === f.estado));
  return { all, rows };
}
export function stats(rows: MatrixRow[]) {
  const approved = rows.filter((r) => r.membership_status === "aprobado");
  const s = (fn: (r: MatrixRow) => boolean) => approved.filter(fn).length;
  return {
    registered: rows.length, approved: approved.length,
    pending: rows.filter((r) => r.membership_status === "pendiente").length,
    rejected: rows.filter((r) => r.membership_status === "rechazado").length,
    inProgress: s((r) => r.summary.progress_status === "en_progreso"), completed: s((r) => r.summary.progress_status === "completo"),
    notStarted: s((r) => r.summary.progress_status === "sin_iniciar"),
    planned: approved.reduce((a, r) => a + Number(r.summary.planned_hours), 0),
    recognized: approved.reduce((a, r) => a + Number(r.summary.total_hours), 0),
    certificates: s((r) => !!r.summary.certificate_code),
    green: s((r) => r.summary.traffic_light === "verde"), yellow: s((r) => r.summary.traffic_light === "amarillo"), red: s((r) => r.summary.traffic_light === "rojo"),
    board: { total: approved.filter((r) => r.member_condition === "directorio").length, ok: s((r) => r.member_condition === "directorio" && r.summary.traffic_light === "verde") },
    legal: { total: approved.filter((r) => r.member_condition === "representante_legal").length, ok: s((r) => r.member_condition === "representante_legal" && r.summary.traffic_light === "verde") },
  };
}
