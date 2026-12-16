import Link from "next/link";
import { getParticipant } from "@/lib/participant";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge, PageHeader, Table } from "@/components/ui/misc";
import { maskId } from "@/lib/validation/ec";
import { fmtDateTime } from "@/lib/time";
import { CONDITION_LABELS, DSR_TYPES, MEMBERSHIP_STATUS } from "@/lib/labels";
import { JoinCompanyForm, NamesForm } from "./forms";
export const dynamic = "force-dynamic";
export const metadata = { title: "Mi perfil" };

export default async function ProfilePage() {
  const { supabase, profile, memberships } = await getParticipant();
  const [{ data: acc }, { data: dsr }] = await Promise.all([
    supabase.from("privacy_acceptances").select("version,accepted_at").eq("user_id", profile.id).order("accepted_at", { ascending: false }),
    supabase.from("data_subject_requests").select("id,request_type,status,created_at").eq("user_id", profile.id).order("created_at", { ascending: false }),
  ]);
  return (
    <>
      <PageHeader title="Mi perfil" />
      <div className="grid gap-5 lg:grid-cols-2">
        <Card><CardHeader><CardTitle>Datos personales</CardTitle><CardDescription>Identificación: {profile.id_type === "cedula" ? "Cédula" : "Pasaporte"} {maskId(profile.id_number)} · {profile.email}. Para corregir la identificación o el correo, use <Link href="/derechos" className="underline">una solicitud de rectificación</Link>.</CardDescription></CardHeader>
          <CardContent><NamesForm first={profile.first_names} last={profile.last_names} />
            <p className="mt-4 text-sm"><Link href="/auth/restablecer" className="font-semibold text-brand-700 underline">Cambiar mi contraseña</Link></p></CardContent></Card>
        <Card><CardHeader><CardTitle>Unirme a otra empresa o periodo</CardTitle><CardDescription>Su historial se conserva por empresa y periodo, sin mezclar datos.</CardDescription></CardHeader>
          <CardContent><JoinCompanyForm /></CardContent></Card>
        <Card className="lg:col-span-2"><CardHeader><CardTitle>Historial de empresas y periodos</CardTitle></CardHeader><CardContent>
          <Table caption="Membresías"><thead><tr><th>Periodo</th><th>Empresa</th><th>Cargo</th><th>Condición</th><th>Estado</th></tr></thead>
            <tbody>{memberships.map((m) => <tr key={m.id}><td>{m.period_year}</td><td>{m.companies?.legal_name}</td><td>{m.position} · {m.department}</td><td>{CONDITION_LABELS[m.condition]}</td>
              <td><Badge tone={m.status === "aprobado" ? "green" : m.status === "rechazado" ? "red" : "yellow"}>{MEMBERSHIP_STATUS[m.status]}</Badge></td></tr>)}</tbody></Table>
        </CardContent></Card>
        <Card><CardHeader><CardTitle>Aceptaciones del aviso de privacidad</CardTitle></CardHeader><CardContent>
          <ul className="space-y-1 text-sm">{(acc ?? []).map((a, i) => <li key={i}>Versión {a.version} · {fmtDateTime(a.accepted_at)}</li>)}</ul>
        </CardContent></Card>
        <Card><CardHeader><CardTitle>Mis solicitudes de derechos</CardTitle><CardDescription><Link href="/derechos" className="underline">Nueva solicitud</Link></CardDescription></CardHeader><CardContent>
          {(dsr ?? []).length === 0 ? <p className="text-sm text-ink-600">Sin solicitudes.</p> :
            <ul className="space-y-1 text-sm">{dsr!.map((d) => <li key={d.id}>{DSR_TYPES[d.request_type]} · {fmtDateTime(d.created_at)} · <Badge>{d.status}</Badge></li>)}</ul>}
        </CardContent></Card>
      </div>
    </>
  );
}
