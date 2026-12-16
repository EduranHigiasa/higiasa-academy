import Link from "next/link";
import { createClient } from "@/lib/supabase/server";
import { PageHeader, Stat, Alert, Badge } from "@/components/ui/misc";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ecYear, fmtDate } from "@/lib/time";

export const metadata = { title: "Superadministración" };
export default async function AdminHome() {
  const supabase = await createClient();
  const year = ecYear();
  const [companies, members, pendingMods, dsr, certs, rules] = await Promise.all([
    supabase.from("companies").select("id", { count: "exact", head: true }).eq("status", "activa"),
    supabase.from("memberships").select("id", { count: "exact", head: true }).eq("period_year", year),
    supabase.from("modules").select("id", { count: "exact", head: true }).eq("legal_status", "borrador"),
    supabase.from("data_subject_requests").select("id", { count: "exact", head: true }).in("status", ["recibida", "en_tramite"]),
    supabase.from("certificates").select("id", { count: "exact", head: true }).eq("status", "valido"),
    supabase.from("normative_rules").select("period_year,verification_status,report_deadline").order("period_year"),
  ]);
  return (
    <div className="space-y-6">
      <PageHeader eyebrow="HIGIASA S.A." title="Panel de superadministración" description="Gestión de empresas, reglas normativas, contenidos y protección de datos." />
      {(pendingMods.count ?? 0) > 0 && <Alert tone="warning" title="Contenidos en BORRADOR">{pendingMods.count} módulo(s) aún no están aprobados jurídicamente. No se emitirán certificados hasta su aprobación. <Link href="/admin/contenidos" className="font-semibold underline">Revisar contenidos</Link></Alert>}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Stat label="Empresas activas" value={companies.count ?? 0} />
        <Stat label={`Participantes ${year}`} value={members.count ?? 0} />
        <Stat label="Certificados válidos" value={certs.count ?? 0} />
        <Stat label="Solicitudes de titulares abiertas" value={dsr.count ?? 0} />
      </div>
      <Card><CardHeader><CardTitle>Reglas por periodo</CardTitle></CardHeader><CardContent>
        <ul className="divide-y text-sm">{(rules.data ?? []).map((r) => <li key={r.period_year} className="flex items-center justify-between py-2"><span>Periodo {r.period_year} · reporte SUT hasta {fmtDate(r.report_deadline)}</span>
          <Badge tone={r.verification_status === "verificado" ? "green" : "yellow"}>{r.verification_status === "verificado" ? "Verificado" : "PENDIENTE DE VALIDACIÓN JURÍDICA"}</Badge></li>)}</ul>
        <Link href="/admin/normativa" className="mt-3 inline-block text-sm font-semibold text-brand-700 underline">Editar reglas</Link>
      </CardContent></Card>
    </div>
  );
}
