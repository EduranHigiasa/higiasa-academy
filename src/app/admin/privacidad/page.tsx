import { createClient } from "@/lib/supabase/server";
import { PageHeader, Table, Badge } from "@/components/ui/misc";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { PrivacyForm } from "../forms";
import { fmtDateTime } from "@/lib/time";

export const metadata = { title: "Aviso de privacidad" };
export default async function PrivacyAdmin() {
  const supabase = await createClient();
  const { data: notices } = await supabase.from("privacy_notices").select("id,version,title,content_md,controller_info,processor_info,is_current,published_at").order("published_at", { ascending: false });
  const current = notices?.find((n) => n.is_current);
  const { count } = current ? await supabase.from("privacy_acceptances").select("id", { count: "exact", head: true }).eq("notice_id", current.id) : { count: 0 };
  return (
    <div className="space-y-6">
      <PageHeader title="Aviso de privacidad" description="Cada versión queda registrada; las aceptaciones guardan fecha, hora y versión." />
      <Table><thead><tr><th>Versión</th><th>Título</th><th>Publicada</th><th>Estado</th></tr></thead><tbody>
        {(notices ?? []).map((n) => <tr key={n.id}><td>{n.version}</td><td>{n.title}</td><td>{fmtDateTime(n.published_at)}</td><td>{n.is_current ? <Badge tone="green">Vigente · {count ?? 0} aceptaciones</Badge> : <Badge tone="gray">Histórica</Badge>}</td></tr>)}
      </tbody></Table>
      {current && <Card><CardHeader><CardTitle>Publicar nueva versión</CardTitle></CardHeader><CardContent><PrivacyForm current={current} /></CardContent></Card>}
    </div>
  );
}
