import Link from "next/link";
import { getParticipant } from "@/lib/participant";
import { Badge, EmptyState, PageHeader, Table } from "@/components/ui/misc";
import { Button } from "@/components/ui/button";
import { fmtDate, fmtHours } from "@/lib/time";
import { Download } from "lucide-react";
export const dynamic = "force-dynamic";
export const metadata = { title: "Mis certificados" };

export default async function CertificatesPage() {
  const { supabase, profile } = await getParticipant();
  const { data: rows } = await supabase.from("certificates").select("id,code,course_title,hours,period_year,company_name,issued_at,end_date,status,revoke_reason").eq("user_id", profile.id).order("issued_at", { ascending: false });
  return (
    <>
      <PageHeader title="Mis certificados" description="Historial de certificados por empresa y periodo. Cada certificado tiene un código único y un QR de verificación pública." />
      {(rows ?? []).length === 0 ? <EmptyState title="Aún no tiene certificados"><p className="mt-1">Se emiten automáticamente al cumplir todos los requisitos. <Link href="/mi" className="underline">Ver requisitos</Link></p></EmptyState> : (
        <Table caption="Certificados">
          <thead><tr><th>Código</th><th>Curso</th><th>Empresa / periodo</th><th>Horas</th><th>Emitido</th><th>Estado</th><th></th></tr></thead>
          <tbody>{rows!.map((c) => (
            <tr key={c.id}>
              <td className="font-mono text-xs">{c.code}</td><td className="max-w-64">{c.course_title}</td><td>{c.company_name}<br /><span className="text-xs text-ink-600">{c.period_year}</span></td>
              <td>{fmtHours(c.hours)}</td><td>{fmtDate(c.issued_at)}</td>
              <td>{c.status === "valido" ? <Badge tone="green">Válido</Badge> : <Badge tone="red">Revocado</Badge>}{c.revoke_reason && <p className="mt-1 text-xs text-ink-600">{c.revoke_reason}</p>}</td>
              <td className="space-y-1"><Button asChild size="sm" variant="outline"><a href={`/api/certificados/${c.id}`}><Download aria-hidden />PDF</a></Button>
                <Link href={`/verificar/${c.code}`} className="block text-xs text-brand-600 underline">Verificación pública</Link></td>
            </tr>))}</tbody>
        </Table>
      )}
    </>
  );
}
