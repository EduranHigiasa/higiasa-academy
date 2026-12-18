import { requireCompanyAdmin } from "@/lib/auth";
import { PageHeader } from "@/components/ui/misc";
import { DsrList, type DsrRow } from "@/components/dsr/dsr-list";
export const dynamic = "force-dynamic";
export const metadata = { title: "Solicitudes de datos" };

export default async function CompanyDsr({ params }: { params: Promise<{ companyId: string }> }) {
  const { companyId } = await params;
  const { supabase } = await requireCompanyAdmin(companyId);
  const { data } = await supabase.from("data_subject_requests")
    .select("id,request_number,full_name,email,request_type,details,status,response,created_at,confirmed_at,resolved_at,due_date,company_id")
    .eq("company_id", companyId).order("created_at", { ascending: false }).limit(200);
  return (
    <>
      <PageHeader title="Solicitudes de derechos del titular" description="Su empresa es responsable del tratamiento: responda dentro del plazo configurado. HIGIASA S.A. (encargado) recibe copia. Todo cambio queda en auditoría." />
      <DsrList rows={(data ?? []) as DsrRow[]} />
    </>
  );
}
