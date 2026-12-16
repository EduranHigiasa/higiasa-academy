import { createClient } from "@/lib/supabase/server";
import { PageHeader, Badge, Alert, RequirementBadge } from "@/components/ui/misc";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { RuleForm } from "../forms";
import { fmtDateTime } from "@/lib/time";

export const metadata = { title: "Reglas normativas" };
export default async function Rules() {
  const supabase = await createClient();
  const { data: rules } = await supabase.from("normative_rules").select("*").order("period_year", { ascending: false });
  return (
    <div className="space-y-6">
      <PageHeader title="Reglas normativas por periodo" description={<>Cada periodo de ejecución tiene su propia regla; el plazo de reporte SUT es independiente. Las reglas de un periodo no se aplican a otro. <RequirementBadge kind="legal" /></>} />
      <Alert tone="warning" title="No invente requisitos">Registre solo lo confirmado en fuentes oficiales. Lo no confirmado debe quedar como <strong>PENDIENTE DE VALIDACIÓN JURÍDICA</strong>. Los cambios quedan en la auditoría.</Alert>
      {(rules ?? []).map((r) => (
        <Card key={r.id}><CardHeader><div className="flex flex-wrap items-center justify-between gap-2"><CardTitle>Periodo {r.period_year}</CardTitle>
          <Badge tone={r.verification_status === "verificado" ? "green" : "yellow"}>{r.verification_status === "verificado" ? "Verificado" : "PENDIENTE DE VALIDACIÓN JURÍDICA"}</Badge></div>
          <CardDescription>Última actualización: {fmtDateTime(r.updated_at)}</CardDescription></CardHeader>
          <CardContent><RuleForm rule={r} /></CardContent></Card>
      ))}
      <Card><CardHeader><CardTitle>Nuevo periodo</CardTitle></CardHeader><CardContent><RuleForm /></CardContent></Card>
    </div>
  );
}
