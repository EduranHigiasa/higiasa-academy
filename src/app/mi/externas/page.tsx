import { requireActiveMembership } from "@/lib/participant";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Alert, Badge, EmptyState, PageHeader, Table } from "@/components/ui/misc";
import { ExternalForm } from "@/components/external-form";
import { createExternalAction } from "./actions";
import { ecToday, fmtDate, fmtDateTime, fmtHours } from "@/lib/time";
import { EXT_SOURCE, EXT_STATUS, MODALITY, TOPIC_SHORT } from "@/lib/labels";
import { signedUrl } from "@/lib/storage";

export const dynamic = "force-dynamic";
export const metadata = { title: "Capacitaciones externas" };

export default async function ExternalPage() {
  const { supabase, active } = await requireActiveMembership();
  const { data: rows } = await supabase.from("external_trainings").select("*").eq("membership_id", active.id).order("execution_date", { ascending: false });
  const links = await Promise.all((rows ?? []).map((r) => signedUrl("evidencias", r.evidence_path, r.evidence_name)));
  const today = ecToday();
  const maxDate = today.slice(0, 4) === String(active.period_year) ? today : `${active.period_year}-12-31`;
  return (
    <>
      <PageHeader title="Capacitaciones externas" description="Registre capacitaciones realizadas fuera de esta página (Plan de Igualdad, Protocolo de acoso, plataforma del Ministerio, capacitaciones presenciales). Solo cuentan las validadas por su empresa; una misma actividad no se cuenta dos veces en el periodo." />
      {active.status === "rechazado" ? <Alert tone="error">Su registro fue rechazado; no puede registrar capacitaciones.</Alert> : (
        <Card className="mb-6"><CardHeader><CardTitle>Nueva capacitación externa</CardTitle><CardDescription>Periodo {active.period_year}. La evidencia es obligatoria.</CardDescription></CardHeader>
          <CardContent><ExternalForm action={createExternalAction} minDate={`${active.period_year}-01-01`} maxDate={maxDate} /></CardContent></Card>
      )}
      <h2 className="mb-3 text-lg font-bold">Mis registros</h2>
      {(rows ?? []).length === 0 ? <EmptyState title="Aún no registra capacitaciones externas" /> : (
        <Table caption="Capacitaciones externas registradas">
          <thead><tr><th>Capacitación</th><th>Fecha de ejecución</th><th>Horas</th><th>Temas</th><th>Estado</th><th>Evidencia</th></tr></thead>
          <tbody>{rows!.map((r, i) => (
            <tr key={r.id}>
              <td><p className="font-semibold">{r.name}</p><p className="text-xs text-ink-600">{r.provider} · {MODALITY[r.modality]} · {EXT_SOURCE[r.source_type]}</p><p className="text-xs text-ink-600">Cargada: {fmtDateTime(r.created_at)}</p></td>
              <td>{fmtDate(r.execution_date)}</td><td>{fmtHours(r.duration_hours)}</td>
              <td>{(r.topics as string[]).map((t) => TOPIC_SHORT[t]).join(" ")}</td>
              <td><Badge tone={r.status === "validada" ? "green" : r.status === "rechazada" ? "red" : "yellow"}>{EXT_STATUS[r.status]}</Badge>{r.rejection_reason && <p className="mt-1 text-xs text-red-800">{r.rejection_reason}</p>}</td>
              <td><a href={links[i]} className="text-brand-600 underline">Descargar</a></td>
            </tr>))}</tbody>
        </Table>
      )}
    </>
  );
}
