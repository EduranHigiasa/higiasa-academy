import { createClient } from "@/lib/supabase/server";
import { PageHeader, Table, Badge } from "@/components/ui/misc";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { EvidenceForm, PrivacyForm, PrivacySettingsForm } from "../forms";
import { fmtDate, fmtDateTime } from "@/lib/time";
import { getCurrentNotice } from "@/lib/privacy";
export const dynamic = "force-dynamic";
export const metadata = { title: "Aviso de protección de datos" };

export default async function PrivacyAdmin() {
  const supabase = await createClient();
  const [{ data: notices }, { data: settings }, current] = await Promise.all([
    supabase.from("privacy_notices").select("id,version,title,content_md,controller_info,processor_info,is_current,published_at,effective_date,created_by").order("published_at", { ascending: false }),
    supabase.from("privacy_settings").select("*").eq("id", 1).maybeSingle(),
    getCurrentNotice(),
  ]);
  const authorIds = [...new Set((notices ?? []).map((n) => n.created_by).filter(Boolean))] as string[];
  const { data: authors } = authorIds.length ? await supabase.from("profiles").select("id,first_names,last_names").in("id", authorIds) : { data: [] };
  const authorName = new Map((authors ?? []).map((a) => [a.id, `${a.first_names} ${a.last_names}`]));
  const cur = notices?.find((n) => n.is_current);
  const [{ count: infoCount }, { count: sexCount }] = cur ? await Promise.all([
    supabase.from("privacy_consents").select("id", { count: "exact", head: true }).eq("notice_id", cur.id).eq("scope", "informacion_obligatoria"),
    supabase.from("privacy_consents").select("id", { count: "exact", head: true }).eq("notice_id", cur.id).eq("scope", "dato_sexo").eq("granted", true),
  ]) : [{ count: 0 }, { count: 0 }];
  return (
    <div className="space-y-6">
      <PageHeader title="Aviso de protección de datos personales" description="Control de versiones (versión, vigencia, autor y huella SHA-256 del texto mostrado). Al publicar una versión nueva, todas las personas deben revisarla en su siguiente ingreso." />
      <Table caption="Versiones del aviso"><thead><tr><th>Versión</th><th>Vigente desde</th><th>Publicada</th><th>Autor</th><th>Estado</th></tr></thead><tbody>
        {(notices ?? []).map((n) => <tr key={n.id}><td>{n.version}</td><td>{n.effective_date ? fmtDate(n.effective_date) : "[POR COMPLETAR]"}</td><td>{fmtDateTime(n.published_at)}</td>
          <td>{n.created_by ? authorName.get(n.created_by) ?? "—" : "Migración del sistema"}</td>
          <td>{n.is_current ? <Badge tone="green">Vigente · {infoCount ?? 0} declaraciones · {sexCount ?? 0} autorizaciones de sexo</Badge> : <Badge tone="gray">Histórica</Badge>}</td></tr>)}
      </tbody></Table>
      {current && <p className="break-all text-xs text-ink-600">Huella SHA-256 del texto vigente mostrado: <span className="font-mono" data-testid="notice-hash">{current.hash}</span></p>}
      <Card><CardHeader><CardTitle>Datos del aviso [POR COMPLETAR]</CardTitle>
        <CardDescription>Se insertan en el texto del aviso. Lo vacío se muestra como [POR COMPLETAR]. Cambiar estos datos modifica el texto y su huella; para exigir una nueva revisión a todas las personas, publique una versión nueva.</CardDescription></CardHeader>
        <CardContent><PrivacySettingsForm s={settings ?? {}} /></CardContent></Card>
      {cur && <Card><CardHeader><CardTitle>Publicar nueva versión</CardTitle>
        <CardDescription>Marcadores disponibles: {"{{encargado_ruc}} {{encargado_direccion}} {{encargado_correo}} {{delegado}} {{conservacion_anios}} {{region_servidores}} {{mecanismo_transferencia}}"}.</CardDescription></CardHeader>
        <CardContent><PrivacyForm current={cur} /></CardContent></Card>}
      <Card><CardHeader><CardTitle>Evidencia de consentimiento de un titular</CardTitle>
        <CardDescription>Exporta en JSON los registros de información y autorización de una persona, con el texto exacto mostrado. Cada exportación queda en auditoría.</CardDescription></CardHeader>
        <CardContent><EvidenceForm /></CardContent></Card>
    </div>
  );
}
