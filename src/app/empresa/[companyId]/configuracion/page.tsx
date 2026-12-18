import { requireCompanyAdmin } from "@/lib/auth";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge, PageHeader, Table } from "@/components/ui/misc";
import { Button } from "@/components/ui/button";
import { ChannelForm, LogoForm, PrivacyContactForm, RegenerateCodeForm } from "./forms";
import { deleteChannelAction } from "../actions";
import { fmtDateTime } from "@/lib/time";
import { signedUrl } from "@/lib/storage";
export const dynamic = "force-dynamic";
export const metadata = { title: "Configuración de la empresa" };

export default async function CompanySettings({ params }: { params: Promise<{ companyId: string }> }) {
  const { companyId } = await params;
  const { supabase } = await requireCompanyAdmin(companyId);
  const [{ data: company }, { data: codes }, { data: channels }, { data: plans }] = await Promise.all([
    supabase.from("companies").select("*").eq("id", companyId).single(),
    supabase.from("company_registration_codes").select("*").eq("company_id", companyId).order("created_at", { ascending: false }),
    supabase.from("company_complaint_channels").select("*").eq("company_id", companyId).order("position"),
    supabase.from("company_period_plans").select("*").eq("company_id", companyId).order("period_year", { ascending: false }),
  ]);
  const logo = company?.logo_path ? await signedUrl("logos", company.logo_path, "logo") : null;
  const activeCode = codes?.find((c) => c.active);
  return (
    <>
      <PageHeader title="Configuración de la empresa" description={`${company?.legal_name} · RUC ${company?.ruc} · ${company?.city}`} />
      <div className="grid gap-5 lg:grid-cols-2">
        <Card><CardHeader><CardTitle>Código de registro</CardTitle><CardDescription>Compártalo solo con su personal. No se publica un listado de empresas.</CardDescription></CardHeader><CardContent className="space-y-4">
          {activeCode ? <p className="rounded-xl bg-brand-50 p-4 text-center font-mono text-2xl font-bold tracking-wider text-brand-800" data-testid="registration-code">{activeCode.code}</p> : <p className="text-sm">No hay código activo.</p>}
          <RegenerateCodeForm companyId={companyId} />
          <details className="text-sm"><summary className="cursor-pointer text-brand-700">Historial de códigos</summary>
            <ul className="mt-2 space-y-1 text-xs">{codes?.map((c) => <li key={c.id}><span className="font-mono">{c.code}</span> · {c.active ? <Badge tone="green">Activo</Badge> : <Badge tone="red">Revocado {fmtDateTime(c.revoked_at)}</Badge>} {c.revoke_reason}</li>)}</ul></details>
        </CardContent></Card>
        <Card><CardHeader><CardTitle>Horas planificadas por periodo</CardTitle><CardDescription>Las define HIGIASA con la empresa, dentro del rango normativo del periodo.</CardDescription></CardHeader><CardContent>
          <ul className="space-y-1 text-sm">{plans?.map((p) => <li key={p.period_year}>{p.period_year}: <strong>{Number(p.planned_hours)} horas</strong></li>)}</ul>
        </CardContent></Card>
        <Card className="lg:col-span-2"><CardHeader><CardTitle>Canales de denuncia</CardTitle><CardDescription>Se muestran a su personal en el Módulo 3. HIGIASA ACADEMY no recibe denuncias ni inventa canales.</CardDescription></CardHeader><CardContent className="space-y-4">
          {(channels ?? []).length > 0 && <Table caption="Canales"><thead><tr><th>Canal</th><th>Contacto</th><th></th></tr></thead><tbody>
            {channels!.map((c) => <tr key={c.id}><td><p className="font-semibold">{c.name}</p><p className="text-xs text-ink-600">{c.description}</p></td><td className="text-xs">{c.contact}{c.url && <><br />{c.url}</>}</td>
              <td><form action={deleteChannelAction}><input type="hidden" name="id" value={c.id} /><input type="hidden" name="company_id" value={companyId} /><Button type="submit" size="sm" variant="ghost">Eliminar</Button></form></td></tr>)}
          </tbody></Table>}
          <ChannelForm companyId={companyId} />
        </CardContent></Card>
        <Card><CardHeader><CardTitle>Protección de datos personales</CardTitle><CardDescription>Su empresa es la responsable del tratamiento. Estos datos aparecen en el numeral 1 del aviso que ve su personal.</CardDescription></CardHeader><CardContent>
          {(!company?.address || !company?.privacy_email) && <p className="mb-3 rounded-lg bg-amber-50 p-3 text-sm text-amber-900">[POR COMPLETAR] Falta la dirección o el correo de contacto de protección de datos.</p>}
          <PrivacyContactForm companyId={companyId} address={company?.address ?? null} email={company?.privacy_email ?? null} />
        </CardContent></Card>
        <Card><CardHeader><CardTitle>Logotipo</CardTitle></CardHeader><CardContent className="space-y-3">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          {logo ? <img src={`${logo}&inline=1`} alt={`Logotipo de ${company?.legal_name}`} className="max-h-20 object-contain" /> : <p className="text-sm text-ink-600">Sin logotipo cargado.</p>}
          <LogoForm companyId={companyId} />
        </CardContent></Card>
      </div>
    </>
  );
}
