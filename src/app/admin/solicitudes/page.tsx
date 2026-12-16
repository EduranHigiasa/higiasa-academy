import { createClient } from "@/lib/supabase/server";
import { PageHeader, Badge, EmptyState } from "@/components/ui/misc";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { DsrForm } from "../forms";
import { fmtDateTime } from "@/lib/time";
import { DSR_TYPES } from "@/lib/labels";

export const metadata = { title: "Derechos del titular" };
export default async function Dsr() {
  const supabase = await createClient();
  const { data } = await supabase.from("data_subject_requests").select("*").order("created_at", { ascending: false }).limit(200);
  return (
    <div className="space-y-6">
      <PageHeader title="Solicitudes de derechos del titular" description="Acceso, rectificación, eliminación, oposición y portabilidad (LOPDP). Coordine la respuesta con el empleador responsable del tratamiento. Los plazos de respuesta legales están PENDIENTES DE VALIDACIÓN JURÍDICA." />
      {!data?.length ? <EmptyState title="Sin solicitudes" /> : data.map((d) => (
        <Card key={d.id}><CardHeader><div className="flex flex-wrap justify-between gap-2"><CardTitle>{DSR_TYPES[d.request_type] ?? d.request_type} · {d.full_name}</CardTitle><Badge tone={d.status === "atendida" ? "green" : d.status === "rechazada" ? "red" : "yellow"}>{d.status}</Badge></div>
          <CardDescription>{d.email} · Recibida {fmtDateTime(d.created_at)}{d.resolved_at ? ` · Cerrada ${fmtDateTime(d.resolved_at)}` : ""}</CardDescription></CardHeader>
          <CardContent className="space-y-3"><p className="whitespace-pre-wrap text-sm">{d.details}</p><DsrForm id={d.id} status={d.status} response={d.response} /></CardContent></Card>
      ))}
    </div>
  );
}
