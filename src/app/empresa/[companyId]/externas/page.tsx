import { requireCompanyAdmin } from "@/lib/auth";
import { defaultPeriod, loadMatrix, parseFilters, periods } from "@/lib/company";
import { FilterBar } from "@/components/filters";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge, EmptyState, PageHeader, Table } from "@/components/ui/misc";
import { DecisionForm } from "@/components/admin-forms";
import { ExternalForm } from "@/components/external-form";
import { batchExternalAction, reviewExternalAction } from "../actions";
import { EXT_SOURCE, EXT_STATUS, MODALITY, TOPIC_SHORT } from "@/lib/labels";
import { ecToday, fmtDate, fmtDateTime, fmtHours } from "@/lib/time";
import { signedUrl } from "@/lib/storage";
import type { ActionResult } from "@/lib/action";
export const dynamic = "force-dynamic";
export const metadata = { title: "Capacitaciones externas" };

export default async function CompanyExternal({ params, searchParams }: { params: Promise<{ companyId: string }>; searchParams: Promise<Record<string, string>> }) {
  const { companyId } = await params;
  const { supabase } = await requireCompanyAdmin(companyId);
  const f = parseFilters(await searchParams, await defaultPeriod(supabase));
  const [{ data: rows }, ps, { all }] = await Promise.all([
    supabase.from("external_trainings").select("*, memberships(profiles(first_names,last_names))").eq("company_id", companyId).eq("period_year", f.periodo).order("created_at", { ascending: false }),
    periods(supabase), loadMatrix(supabase, companyId, f),
  ]);
  const links = await Promise.all((rows ?? []).map((r) => signedUrl("evidencias", r.evidence_path, r.evidence_name)));
  const people = all.filter((r) => r.membership_status !== "rechazado").map((r) => ({ id: r.membership_id, label: `${r.last_names} ${r.first_names}` }));
  const today = ecToday();
  const batch = async (p: ActionResult, fd: FormData) => { "use server"; fd.set("company_id", companyId); return batchExternalAction(p, fd); };
  return (
    <>
      <PageHeader title="Capacitaciones externas" description="Valide las capacitaciones realizadas fuera de la página. Solo las validadas suman horas. Una misma actividad no se cuenta dos veces para la misma persona y periodo." />
      <FilterBar f={f} periods={ps} />
      <h2 className="mb-3 text-lg font-bold">Registros del periodo {f.periodo}</h2>
      {(rows ?? []).length === 0 ? <EmptyState title="Sin registros" /> : (
        <Table caption="Capacitaciones externas">
          <thead><tr><th>Persona</th><th>Capacitación</th><th>Ejecución / carga</th><th>Horas</th><th>Temas</th><th>Evidencia</th><th>Estado</th><th className="w-64">Acción</th></tr></thead>
          <tbody>{rows!.map((r, i) => {
            const pr = (r.memberships as { profiles: { first_names: string; last_names: string } }).profiles;
            return (
              <tr key={r.id}>
                <td>{pr.last_names} {pr.first_names}</td>
                <td><p className="font-semibold">{r.name}</p><p className="text-xs text-ink-600">{r.provider} · {MODALITY[r.modality]} · {EXT_SOURCE[r.source_type]}</p></td>
                <td className="text-xs">Ejecución: {fmtDate(r.execution_date)}<br />Carga: {fmtDateTime(r.created_at)}</td>
                <td>{fmtHours(r.duration_hours)}</td><td>{(r.topics as string[]).map((t) => TOPIC_SHORT[t]).join(" ")}</td>
                <td><a href={links[i]} className="text-brand-600 underline">Ver</a></td>
                <td><Badge tone={r.status === "validada" ? "green" : r.status === "rechazada" ? "red" : "yellow"}>{EXT_STATUS[r.status]}</Badge>{r.rejection_reason && <p className="text-xs text-red-800">{r.rejection_reason}</p>}</td>
                <td>{r.status === "enviada" ? <DecisionForm action={reviewExternalAction} hidden={{ id: r.id, company_id: companyId }} approve={["validada", "Validar"]} reject={["rechazada", "Rechazar"]} /> : <span className="text-xs text-ink-600">{fmtDateTime(r.validated_at)}</span>}</td>
              </tr>
            );
          })}</tbody>
        </Table>
      )}
      <Card className="mt-6"><CardHeader><CardTitle>Registrar capacitación para varias personas</CardTitle><CardDescription>Por ejemplo, una capacitación presencial del Plan de Igualdad. Queda en estado «enviada» y debe validarse.</CardDescription></CardHeader>
        <CardContent><ExternalForm action={batch} people={people} minDate={`${f.periodo}-01-01`} maxDate={today.slice(0, 4) === String(f.periodo) ? today : `${f.periodo}-12-31`} /></CardContent></Card>
    </>
  );
}
