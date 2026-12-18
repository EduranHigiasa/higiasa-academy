import { createClient } from "@/lib/supabase/server";
import { PageHeader } from "@/components/ui/misc";
import { DsrList, type DsrRow } from "@/components/dsr/dsr-list";
export const dynamic = "force-dynamic";
export const metadata = { title: "Derechos del titular" };

export default async function Dsr() {
  const supabase = await createClient();
  const [{ data }, { data: cs }, { data: settings }] = await Promise.all([
    supabase.from("data_subject_requests").select("id,request_number,full_name,email,request_type,details,status,response,created_at,confirmed_at,resolved_at,due_date,company_id")
      .order("created_at", { ascending: false }).limit(200),
    supabase.from("companies").select("id,legal_name"),
    supabase.from("privacy_settings").select("dsr_response_days").eq("id", 1).maybeSingle(),
  ]);
  return (
    <div className="space-y-6">
      <PageHeader title="Solicitudes de derechos del titular" description={`Copia de todas las solicitudes, enrutadas a la empresa responsable. Plazo de respuesta configurado: ${settings?.dsr_response_days ? `${settings.dsr_response_days} días` : "[POR COMPLETAR: plazo en días validado jurídicamente]"} (se configura en «Aviso de protección de datos»).`} />
      <DsrList rows={(data ?? []) as DsrRow[]} companyNames={new Map((cs ?? []).map((c) => [c.id, c.legal_name]))} />
    </div>
  );
}
