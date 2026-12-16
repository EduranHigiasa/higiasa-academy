import { createClient } from "@/lib/supabase/server";
import { PageHeader, RequirementBadge, Alert } from "@/components/ui/misc";
import { Card, CardContent } from "@/components/ui/card";
import { SettingsForm } from "../forms";

export const metadata = { title: "Políticas internas" };
export default async function Policies() {
  const supabase = await createClient();
  const { data } = await supabase.from("app_settings").select("*").eq("id", 1).single();
  return (
    <div className="space-y-6">
      <PageHeader title="Políticas internas" description={<>Parámetros definidos por HIGIASA; no son requisitos del Acuerdo Ministerial. <RequirementBadge kind="interna" /></>} />
      <Alert tone="info">La nota mínima, el número de intentos y el orden aleatorio son decisiones de política interna. Las horas mínimas y máximas se configuran en Reglas normativas.</Alert>
      <Card><CardContent className="pt-6">{data && <SettingsForm s={data} />}</CardContent></Card>
    </div>
  );
}
