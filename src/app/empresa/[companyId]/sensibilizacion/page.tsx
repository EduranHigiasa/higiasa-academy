import { requireCompanyAdmin } from "@/lib/auth";
import { defaultPeriod, loadMatrix, parseFilters, periods } from "@/lib/company";
import { FilterBar } from "@/components/filters";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Alert, EmptyState, PageHeader, Table } from "@/components/ui/misc";
import { Button } from "@/components/ui/button";
import { AwarenessForm } from "./form";
import { deleteAwarenessAction } from "../actions";
import { fmtDate } from "@/lib/time";
import { signedUrl } from "@/lib/storage";
export const dynamic = "force-dynamic";
export const metadata = { title: "Sensibilización" };

export default async function AwarenessPage({ params, searchParams }: { params: Promise<{ companyId: string }>; searchParams: Promise<Record<string, string>> }) {
  const { companyId } = await params;
  const { supabase } = await requireCompanyAdmin(companyId);
  const f = parseFilters(await searchParams, await defaultPeriod(supabase));
  const [{ data: rows }, ps, { all }] = await Promise.all([
    supabase.from("awareness_actions").select("*, awareness_participants(membership_id)").eq("company_id", companyId).eq("period_year", f.periodo).order("action_date", { ascending: false }),
    periods(supabase), loadMatrix(supabase, companyId, f),
  ]);
  const links = await Promise.all((rows ?? []).map((r) => r.evidence_path ? signedUrl("evidencias", r.evidence_path, r.evidence_name ?? "evidencia") : Promise.resolve(null)));
  return (
    <>
      <PageHeader title="Acciones de sensibilización" description="Registro simple de acciones de sensibilización. Se reportan por separado y NO suman horas de capacitación." />
      <Alert tone="info" className="mb-4">Las acciones de sensibilización se distinguen de la capacitación y aparecen en un reporte separado.</Alert>
      <FilterBar f={f} periods={ps} />
      {(rows ?? []).length === 0 ? <EmptyState title="Sin acciones registradas en el periodo" /> : (
        <Table caption="Acciones de sensibilización">
          <thead><tr><th>Acción</th><th>Fecha</th><th>Canal</th><th>Destinatarios</th><th>Confirmados</th><th>Evidencia</th><th></th></tr></thead>
          <tbody>{rows!.map((r, i) => (
            <tr key={r.id}><td><p className="font-semibold">{r.name}</p>{r.description && <p className="text-xs text-ink-600">{r.description}</p>}</td><td>{fmtDate(r.action_date)}</td><td>{r.channel}</td><td>{r.audience}</td>
              <td>{(r.awareness_participants as unknown[]).length}</td><td>{links[i] ? <a className="text-brand-600 underline" href={links[i]!}>Ver</a> : "—"}</td>
              <td><form action={deleteAwarenessAction}><input type="hidden" name="id" value={r.id} /><input type="hidden" name="company_id" value={companyId} /><Button size="sm" variant="ghost" type="submit">Eliminar</Button></form></td></tr>
          ))}</tbody>
        </Table>
      )}
      <Card className="mt-6"><CardHeader><CardTitle>Nueva acción</CardTitle><CardDescription>El periodo se toma de la fecha de la acción.</CardDescription></CardHeader>
        <CardContent><AwarenessForm companyId={companyId} people={all.filter((r) => r.membership_status === "aprobado").map((r) => ({ id: r.membership_id, label: `${r.last_names} ${r.first_names}` }))} /></CardContent></Card>
    </>
  );
}
