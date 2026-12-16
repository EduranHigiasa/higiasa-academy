import { createClient } from "@/lib/supabase/server";
import { PageHeader, Alert, Badge } from "@/components/ui/misc";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { RetentionForm } from "../forms";

export const metadata = { title: "Conservación de datos" };
export default async function Retention() {
  const supabase = await createClient();
  const { data } = await supabase.from("retention_policies").select("*").order("entity");
  return (
    <div className="space-y-6">
      <PageHeader title="Política de conservación" description="Plazos de conservación por tipo de dato. La eliminación automática no está activada: requiere validación jurídica previa." />
      <Alert tone="warning">Los plazos sugeridos están PENDIENTES DE VALIDACIÓN JURÍDICA (Código del Trabajo, LOPDP y normativa tributaria).</Alert>
      {(data ?? []).map((p) => (
        <Card key={p.entity}><CardHeader><div className="flex flex-wrap justify-between gap-2"><CardTitle className="font-mono text-base">{p.entity}</CardTitle><Badge tone={p.status === "verificado" ? "green" : "yellow"}>{p.status === "verificado" ? "Verificado" : "Pendiente"}</Badge></div><CardDescription>{p.description}</CardDescription></CardHeader>
          <CardContent><RetentionForm p={p} /></CardContent></Card>
      ))}
    </div>
  );
}
