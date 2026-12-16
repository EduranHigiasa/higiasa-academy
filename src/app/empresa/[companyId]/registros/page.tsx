import { requireCompanyAdmin } from "@/lib/auth";
import { defaultPeriod, loadMatrix, parseFilters, periods } from "@/lib/company";
import { FilterBar } from "@/components/filters";
import { Badge, EmptyState, PageHeader, Table } from "@/components/ui/misc";
import { DecisionForm } from "@/components/admin-forms";
import { reviewMembershipAction } from "../actions";
import { CONDITION_LABELS, MEMBERSHIP_STATUS, SEX_LABELS } from "@/lib/labels";
import { maskId } from "@/lib/validation/ec";
import { fmtDateTime } from "@/lib/time";
export const dynamic = "force-dynamic";
export const metadata = { title: "Aprobación de registros" };

export default async function RegistrationsPage({ params, searchParams }: { params: Promise<{ companyId: string }>; searchParams: Promise<Record<string, string>> }) {
  const { companyId } = await params;
  const { supabase } = await requireCompanyAdmin(companyId);
  const sp = await searchParams;
  const f = parseFilters({ ...sp, estado: sp.estado ?? "pendiente" }, await defaultPeriod(supabase));
  const [{ all, rows }, ps] = await Promise.all([loadMatrix(supabase, companyId, f), periods(supabase)]);
  return (
    <>
      <PageHeader title="Aprobación de registros" description="Verifique que la persona pertenece a su empresa. Solo los registros aprobados cuentan en los reportes y pueden obtener certificado." />
      <FilterBar f={f} periods={ps} all={all} extra={
        <label className="text-xs font-semibold">Estado<select name="estado" defaultValue={f.estado} className="mt-1 block rounded-lg border border-gray-300 bg-white px-2.5 py-2 text-sm">
          <option value="pendiente">Pendientes</option><option value="aprobado">Aprobados</option><option value="rechazado">Rechazados</option></select></label>} />
      {rows.length === 0 ? <EmptyState title="No hay registros en este estado" /> : (
        <Table caption="Registros">
          <thead><tr><th>Persona</th><th>Identificación</th><th>Cargo / área</th><th>Condición</th><th>Registrado</th><th>Estado</th><th className="w-72">Acción</th></tr></thead>
          <tbody>{rows.map((r) => (
            <tr key={r.membership_id} data-testid={`registro-${r.email}`}>
              <td><p className="font-semibold">{r.last_names} {r.first_names}</p><p className="text-xs text-ink-600">{r.email}{r.sex ? ` · ${SEX_LABELS[r.sex]}` : ""}</p></td>
              <td className="font-mono text-xs">{r.id_type === "cedula" ? "CI" : "PAS"} {maskId(r.id_number)}</td>
              <td>{r.job_position}<p className="text-xs text-ink-600">{r.department}</p></td>
              <td>{CONDITION_LABELS[r.member_condition]}</td><td className="text-xs">{fmtDateTime(r.registered_at)}</td>
              <td><Badge tone={r.membership_status === "aprobado" ? "green" : r.membership_status === "rechazado" ? "red" : "yellow"}>{MEMBERSHIP_STATUS[r.membership_status]}</Badge></td>
              <td>{r.membership_status === "pendiente"
                ? <DecisionForm action={reviewMembershipAction} hidden={{ membership_id: r.membership_id, company_id: companyId }} approve={["aprobado", "Aprobar"]} reject={["rechazado", "Rechazar"]} />
                : r.membership_status === "rechazado" ? <DecisionForm action={reviewMembershipAction} hidden={{ membership_id: r.membership_id, company_id: companyId }} approve={["aprobado", "Aprobar"]} reject={["rechazado", "Mantener rechazo"]} /> : <span className="text-xs text-ink-600">—</span>}</td>
            </tr>))}</tbody>
        </Table>
      )}
    </>
  );
}
