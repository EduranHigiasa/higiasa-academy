import Link from "next/link";
import { notFound } from "next/navigation";
import { requireActiveMembership } from "@/lib/participant";
import { PageHeader, RequirementBadge } from "@/components/ui/misc";
import { Card, CardContent } from "@/components/ui/card";
import { ActivityTracker } from "../../lesson-client";
import { Quiz } from "../../quiz-client";

export const dynamic = "force-dynamic";

export default async function EvaluationPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const isFinal = id === "final";
  if (!isFinal && !/^[0-9a-f-]{36}$/.test(id)) notFound();
  const { supabase, active } = await requireActiveMembership();
  const moduleId = isFinal ? null : id;
  const { data: m } = moduleId ? await supabase.from("modules").select("position,title").eq("id", moduleId).maybeSingle() : { data: null };
  if (moduleId && !m) notFound();
  const [{ data: info }, { data: settings }, passedQ] = await Promise.all([
    supabase.rpc("attempts_info", { p_membership: active.id, p_module: moduleId }),
    supabase.from("app_settings").select("passing_score,max_attempts,module_question_count,final_question_count,randomize_order").eq("id", 1).single(),
    moduleId ? supabase.from("module_completions").select("module_id").eq("membership_id", active.id).eq("module_id", moduleId)
      : supabase.from("final_results").select("membership_id").eq("membership_id", active.id),
  ]);
  const passed = (passedQ.data ?? []).length > 0;
  return (
    <div className="mx-auto max-w-3xl">
      <ActivityTracker lessonId={null} />
      <PageHeader eyebrow={isFinal ? "Evaluación final" : `Evaluación · Módulo ${m!.position}`} title={isFinal ? "Evaluación final del curso" : m!.title}
        actions={<Link href="/mi/curso" className="text-sm text-brand-600 hover:underline">← Volver al curso</Link>} />
      <Card className="mb-5"><CardContent className="space-y-1.5 pt-5 text-sm">
        <p><strong>{isFinal ? settings?.final_question_count : settings?.module_question_count}</strong> preguntas seleccionadas al azar del banco{settings?.randomize_order ? ", con opciones en orden aleatorio" : ""}. La calificación se realiza en el servidor.</p>
        <p>Nota mínima: <strong>{Number(settings?.passing_score)}/100</strong> · Intentos: <strong>{info?.allowed}</strong> · Recuperación autorizada por el administrador de su empresa. <RequirementBadge kind="interna" /></p>
      </CardContent></Card>
      <Quiz moduleId={moduleId} attemptsLeft={info?.left ?? 0} passed={passed} />
    </div>
  );
}
