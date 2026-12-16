import { createClient } from "@/lib/supabase/server";
import { PageHeader, Alert } from "@/components/ui/misc";
import { Card, CardContent } from "@/components/ui/card";
import { CertSettingsForm } from "../forms";

export const metadata = { title: "Plantilla de certificado" };
export default async function CertSettings() {
  const supabase = await createClient();
  const { data } = await supabase.from("certificate_settings").select("*").eq("id", 1).single();
  return (
    <div className="space-y-6">
      <PageHeader title="Plantilla del certificado" description={`Versión de plantilla ${data?.template_version ?? 1}. Los requisitos formales oficiales de certificados están PENDIENTES DE VALIDACIÓN JURÍDICA.`} />
      <Alert tone="info">El PDF incluye un espacio reservado para firma electrónica. La plataforma no simula firmas manuscritas ni electrónicas.</Alert>
      <Card><CardContent className="pt-6">{data && <CertSettingsForm c={data} />}</CardContent></Card>
    </div>
  );
}
