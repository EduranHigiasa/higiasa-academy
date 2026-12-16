import Link from "next/link";
import { createClient } from "@/lib/supabase/server";
import { PageHeader, Badge, Alert, Table } from "@/components/ui/misc";
import { Button } from "@/components/ui/button";
import { approveModuleAction } from "../actions";
import { fmtDateTime } from "@/lib/time";

export const metadata = { title: "Contenidos" };
export default async function Contents() {
  const supabase = await createClient();
  const { data: mods } = await supabase.from("modules").select("id,position,code,title,topic_code,legal_status,approved_at,video_path, lessons(id), questions(id)").order("position");
  return (
    <div className="space-y-6">
      <PageHeader title="Contenidos del curso" description="El contenido se administra desde la base de datos. Todo texto jurídico permanece en BORRADOR hasta su aprobación." />
      <Alert tone="warning">Cualquier edición de un módulo, lección o pregunta devuelve el módulo a BORRADOR. Los certificados solo se emiten con todos los módulos aprobados.</Alert>
      <Table><thead><tr><th>Módulo</th><th>Literal</th><th>Lecciones</th><th>Preguntas</th><th>Video</th><th>Estado</th><th><span className="sr-only">Acciones</span></th></tr></thead><tbody>
        {(mods ?? []).map((m) => (
          <tr key={m.id}><td><Link href={`/admin/contenidos/${m.id}`} className="font-semibold text-brand-700 hover:underline">{m.position}. {m.title}</Link></td><td>{m.topic_code})</td>
            <td>{m.lessons?.length ?? 0}</td><td>{m.questions?.length ?? 0}</td><td>{m.video_path ? "Cargado" : "Guion + lectura"}</td>
            <td><Badge tone={m.legal_status === "aprobado" ? "green" : "yellow"}>{m.legal_status === "aprobado" ? `Aprobado ${fmtDateTime(m.approved_at)}` : "BORRADOR"}</Badge></td>
            <td><form action={approveModuleAction}><input type="hidden" name="module_id" value={m.id} /><input type="hidden" name="approve" value={String(m.legal_status !== "aprobado")} />
              <Button size="sm" variant={m.legal_status === "aprobado" ? "outline" : "default"} type="submit" data-testid={`approve-${m.position}`}>{m.legal_status === "aprobado" ? "Volver a borrador" : "Aprobar"}</Button></form></td></tr>
        ))}</tbody></Table>
    </div>
  );
}
