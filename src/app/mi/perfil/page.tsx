import Link from "next/link";
import { getParticipant } from "@/lib/participant";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge, PageHeader, Table } from "@/components/ui/misc";
import { maskId } from "@/lib/validation/ec";
import { fmtDateTime } from "@/lib/time";
import { CONDITION_LABELS, CONSENT_SCOPE, CONSENT_SOURCE, DSR_STATUS, DSR_TYPES, MEMBERSHIP_STATUS, SEX_LABELS } from "@/lib/labels";
import { getCurrentNotice } from "@/lib/privacy";
import { JoinCompanyForm, NamesForm, SexConsentForm } from "./forms";
export const dynamic = "force-dynamic";
export const metadata = { title: "Mi perfil" };

export default async function ProfilePage() {
  const { supabase, profile, memberships } = await getParticipant();
  const [{ data: consents }, { data: dsr }, { data: sexData }, notice] = await Promise.all([
    supabase.from("privacy_consents").select("id,company_id,scope,granted,granted_at,revoked_at,notice_version,source,created_at").eq("user_id", profile.id).order("created_at", { ascending: false }),
    supabase.from("data_subject_requests").select("id,request_number,request_type,status,created_at").eq("user_id", profile.id).order("created_at", { ascending: false }),
    supabase.rpc("my_sex_data"), getCurrentNotice(),
  ]);
  const companyName = new Map(memberships.map((m) => [m.company_id, m.companies?.legal_name ?? "Empresa"]));
  // Estado del dato de sexo por empresa (la autorización es por empresa responsable)
  const byCompany = new Map<string, { consent: boolean; sex: string | null; period: number }>();
  for (const r of (sexData ?? []) as { company_id: string; period_year: number; sex: string | null; consent: boolean }[]) {
    const prev = byCompany.get(r.company_id);
    if (!prev || r.period_year > prev.period) byCompany.set(r.company_id, { consent: r.consent, sex: r.sex, period: r.period_year });
  }
  return (
    <>
      <PageHeader title="Mi perfil" />
      <div className="grid gap-5 lg:grid-cols-2">
        <Card><CardHeader><CardTitle>Datos personales</CardTitle><CardDescription>Identificación: {profile.id_type === "cedula" ? "Cédula" : "Pasaporte"} {maskId(profile.id_number)} · {profile.email}. Para corregir la identificación o el correo, use <Link href="/derechos" className="underline">una solicitud de rectificación</Link>.</CardDescription></CardHeader>
          <CardContent><NamesForm first={profile.first_names} last={profile.last_names} />
            <p className="mt-4 text-sm"><Link href="/auth/restablecer" className="font-semibold text-brand-700 underline">Cambiar mi contraseña</Link></p></CardContent></Card>
        <Card><CardHeader><CardTitle>Unirme a otra empresa o periodo</CardTitle><CardDescription>Su historial se conserva por empresa y periodo, sin mezclar datos.</CardDescription></CardHeader>
          <CardContent>{notice ? <JoinCompanyForm version={notice.version} hash={notice.hash} /> : <p className="text-sm">No hay un aviso de protección de datos vigente.</p>}</CardContent></Card>
        <Card className="lg:col-span-2"><CardHeader><CardTitle>Historial de empresas y periodos</CardTitle></CardHeader><CardContent>
          <Table caption="Membresías"><thead><tr><th>Periodo</th><th>Empresa</th><th>Cargo</th><th>Condición</th><th>Estado</th></tr></thead>
            <tbody>{memberships.map((m) => <tr key={m.id}><td>{m.period_year}</td><td>{m.companies?.legal_name}</td><td>{m.position} · {m.department}</td><td>{CONDITION_LABELS[m.condition]}</td>
              <td><Badge tone={m.status === "aprobado" ? "green" : m.status === "rechazado" ? "red" : "yellow"}>{MEMBERSHIP_STATUS[m.status]}</Badge></td></tr>)}</tbody></Table>
        </CardContent></Card>
        <section id="privacidad" aria-labelledby="privacidad-title" className="space-y-5 lg:col-span-2">
          <h2 id="privacidad-title" className="text-xl font-bold">Privacidad</h2>
          <Card><CardHeader><CardTitle>Dato de sexo (opcional, con fines estadísticos)</CardTitle>
            <CardDescription>Su autorización es libre: no afecta su registro, su capacitación ni su certificado. Si la revoca, el dato se elimina de su perfil y se excluye de las estadísticas futuras.</CardDescription></CardHeader>
            <CardContent className="space-y-4">
              {byCompany.size === 0 ? <p className="text-sm text-ink-600">Aún no está vinculado a una empresa.</p> : [...byCompany.entries()].map(([cid, st]) => (
                <div key={cid} className="rounded-xl border border-gray-200 p-4" data-testid={`sex-consent-${cid}`}>
                  <p className="text-sm font-semibold">{companyName.get(cid)}</p>
                  <p className="mb-3 text-sm text-ink-700">{st.consent ? <>Autorizado · dato registrado: <strong>{st.sex ? SEX_LABELS[st.sex] : "sin dato"}</strong></> : "No autorizado"}</p>
                  <SexConsentForm companyId={cid} companyName={companyName.get(cid) ?? "su empresa"} authorized={st.consent} />
                </div>
              ))}
            </CardContent></Card>
          <Card><CardHeader><CardTitle>Historial de información y autorizaciones</CardTitle>
            <CardDescription>Registro probatorio: no se modifica ni se borra. Cada revocación crea un registro nuevo.</CardDescription></CardHeader><CardContent>
            {(consents ?? []).length === 0 ? <p className="text-sm text-ink-600">Sin registros.</p> :
              <Table caption="Historial de consentimientos"><thead><tr><th>Fecha</th><th>Tipo</th><th>Estado</th><th>Aviso</th><th>Empresa</th><th>Origen</th></tr></thead>
                <tbody>{consents!.map((c) => <tr key={c.id}><td>{fmtDateTime(c.granted_at ?? c.revoked_at ?? c.created_at)}</td><td>{CONSENT_SCOPE[c.scope]}</td>
                  <td>{c.scope === "informacion_obligatoria" ? <Badge tone="blue">Leído y comprendido</Badge> : c.granted ? <Badge tone="green">Autorizado</Badge> : <Badge tone="red">Revocado</Badge>}</td>
                  <td>Versión {c.notice_version}</td><td>{c.company_id ? companyName.get(c.company_id) ?? "—" : "—"}</td><td>{CONSENT_SOURCE[c.source]}</td></tr>)}</tbody></Table>}
          </CardContent></Card>
        </section>
        <Card><CardHeader><CardTitle>Mis solicitudes de derechos</CardTitle><CardDescription><Link href="/derechos" className="underline">Nueva solicitud</Link></CardDescription></CardHeader><CardContent>
          {(dsr ?? []).length === 0 ? <p className="text-sm text-ink-600">Sin solicitudes.</p> :
            <ul className="space-y-1 text-sm">{dsr!.map((d) => <li key={d.id}><span className="font-mono">{d.request_number}</span> · {DSR_TYPES[d.request_type]} · {fmtDateTime(d.created_at)} · <Badge>{DSR_STATUS[d.status] ?? d.status}</Badge></li>)}</ul>}
        </CardContent></Card>
      </div>
    </>
  );
}
