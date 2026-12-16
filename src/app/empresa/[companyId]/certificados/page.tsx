import { requireCompanyAdmin } from "@/lib/auth";
import { defaultPeriod, parseFilters, periods } from "@/lib/company";
import { FilterBar } from "@/components/filters";
import { Badge, EmptyState, PageHeader, Table } from "@/components/ui/misc";
import { Button } from "@/components/ui/button";
import { ReasonForm } from "@/components/admin-forms";
import { certificateAction } from "../actions";
import { fmtDate, fmtDateTime, fmtHours } from "@/lib/time";
import type { ActionResult } from "@/lib/action";
export const dynamic = "force-dynamic";
export const metadata = { title: "Certificados" };

export default async function CompanyCertificates({ params, searchParams }: { params: Promise<{ companyId: string }>; searchParams: Promise<Record<string, string>> }) {
  const { companyId } = await params;
  const { supabase } = await requireCompanyAdmin(companyId);
  const f = parseFilters(await searchParams, await defaultPeriod(supabase));
  const [{ data: rows }, ps] = await Promise.all([
    supabase.from("certificates").select("*").eq("company_id", companyId).eq("period_year", f.periodo).order("issued_at", { ascending: false }), periods(supabase)]);
  const revoke = async (p: ActionResult, fd: FormData) => { "use server"; fd.set("op", "revoke"); return certificateAction(p, fd); };
  const reissue = async (p: ActionResult, fd: FormData) => { "use server"; fd.set("op", "reissue"); return certificateAction(p, fd); };
  return (
    <>
      <PageHeader title="Certificados emitidos" description="Descargue, revoque o reemita certificados. Toda revocación o reemisión queda registrada con motivo, autor y fecha." />
      <FilterBar f={f} periods={ps} />
      {(rows ?? []).length === 0 ? <EmptyState title="Sin certificados en el periodo" /> : (
        <Table caption="Certificados">
          <thead><tr><th>Código</th><th>Persona</th><th>Horas / nota</th><th>Emitido</th><th>Estado</th><th className="w-72">Acciones</th></tr></thead>
          <tbody>{rows!.map((c) => (
            <tr key={c.id}>
              <td className="font-mono text-xs">{c.code}{c.replaces_certificate_id && <p className="text-ink-600">Reemisión</p>}</td>
              <td>{c.full_name}<p className="text-xs text-ink-600">{c.id_masked}</p></td><td>{fmtHours(c.hours)} · {Number(c.score)}</td><td>{fmtDate(c.issued_at)}</td>
              <td>{c.status === "valido" ? <Badge tone="green">Válido</Badge> : <><Badge tone="red">Revocado</Badge><p className="text-xs text-ink-600">{fmtDateTime(c.revoked_at)} · {c.revoke_reason}</p></>}</td>
              <td className="space-y-2">
                <Button asChild size="sm" variant="outline"><a href={`/api/certificados/${c.id}`}>Descargar PDF</a></Button>
                {c.status === "valido" && <details className="text-sm"><summary className="cursor-pointer text-brand-700">Revocar o reemitir</summary><div className="mt-2 space-y-3">
                  <ReasonForm action={revoke} hidden={{ certificate_id: c.id, company_id: companyId }} label="Motivo de la revocación" button="Revocar" variant="destructive" minHint="Mínimo 10 caracteres" confirm="¿Revocar este certificado? La verificación pública mostrará el estado REVOCADO." />
                  <ReasonForm action={reissue} hidden={{ certificate_id: c.id, company_id: companyId }} label="Motivo de la reemisión" button="Reemitir" variant="secondary" minHint="El certificado actual se revoca y se emite uno nuevo con los datos vigentes" />
                </div></details>}
              </td>
            </tr>))}</tbody>
        </Table>
      )}
      
    </>
  );
}
