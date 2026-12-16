import { requireActiveMembership } from "@/lib/participant";
import { Alert, PageHeader } from "@/components/ui/misc";
import { Card, CardContent } from "@/components/ui/card";
import { SurveyForm } from "./survey-client";
export const dynamic = "force-dynamic";
export const metadata = { title: "Encuesta de satisfacción" };
export default async function SurveyPage() {
  const { supabase, active } = await requireActiveMembership();
  const [{ data: fin }, { data: sv }] = await Promise.all([
    supabase.from("final_results").select("membership_id").eq("membership_id", active.id),
    supabase.from("satisfaction_surveys").select("submitted_at").eq("membership_id", active.id),
  ]);
  return (
    <div className="mx-auto max-w-2xl">
      <PageHeader title="Encuesta de satisfacción" description="Cinco preguntas breves. Es requisito para emitir el certificado." />
      <Card><CardContent className="pt-5">
        {(sv ?? []).length > 0 ? <Alert tone="success">Ya completó la encuesta. ¡Gracias!</Alert>
          : (fin ?? []).length === 0 ? <Alert tone="info">La encuesta se habilita al aprobar la evaluación final.</Alert> : <SurveyForm />}
      </CardContent></Card>
    </div>
  );
}
