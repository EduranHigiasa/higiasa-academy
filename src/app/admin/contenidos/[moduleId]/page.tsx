import { notFound } from "next/navigation";
import Link from "next/link";
import { createClient } from "@/lib/supabase/server";
import { PageHeader, Badge } from "@/components/ui/misc";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { ModuleForm, LessonForm, QuestionForm } from "../../forms";

export const metadata = { title: "Editar módulo" };
export default async function EditModule({ params }: { params: Promise<{ moduleId: string }> }) {
  const { moduleId } = await params;
  const supabase = await createClient();
  const { data: m } = await supabase.from("modules").select("id,position,title,description,summary_md,objectives,video_script,video_path,captions_path,recognized_minutes,legal_status").eq("id", moduleId).maybeSingle();
  if (!m) notFound();
  const [{ data: lessons }, { data: questions }] = await Promise.all([
    supabase.from("lessons").select("id,position,title,kind,content_md,estimated_minutes,active").eq("module_id", moduleId).order("position"),
    supabase.from("questions").select("id,statement,options,correct_index,justification,topic,difficulty,legal_source,active").eq("module_id", moduleId).order("statement"),
  ]);
  return (
    <div className="space-y-6">
      <Link href="/admin/contenidos" className="text-sm text-brand-700 underline">← Volver a contenidos</Link>
      <PageHeader eyebrow={`Módulo ${m.position}`} title={m.title} description={<Badge tone={m.legal_status === "aprobado" ? "green" : "yellow"}>{m.legal_status === "aprobado" ? "Aprobado" : "BORRADOR"}</Badge>} />
      <Card><CardHeader><CardTitle>Datos del módulo</CardTitle><CardDescription>{m.video_path ? `Video cargado${m.captions_path ? " con subtítulos" : " (faltan subtítulos)"}.` : "Sin video: se muestran el guion y la versión de lectura equivalente."}</CardDescription></CardHeader>
        <CardContent><ModuleForm m={{ ...m, objectives: (m.objectives as string[]) ?? [] }} /></CardContent></Card>
      <Card><CardHeader><CardTitle>Lecciones ({lessons?.length ?? 0})</CardTitle><CardDescription>Los casos y reflexiones se editan en su contexto; sus opciones y retroalimentación se cargan con la semilla de contenidos (content/curso).</CardDescription></CardHeader>
        <CardContent className="space-y-3">
          {(lessons ?? []).map((l) => <details key={l.id} className="rounded-lg border p-3"><summary className="cursor-pointer text-sm font-semibold">{l.position}. {l.title} <Badge tone="gray">{l.kind}</Badge> {!l.active && <Badge tone="red">Inactiva</Badge>}</summary><div className="mt-3"><LessonForm l={l} moduleId={m.id} /></div></details>)}
          <details className="rounded-lg border border-dashed p-3"><summary className="cursor-pointer text-sm font-semibold text-brand-700">Agregar lección de lectura</summary><div className="mt-3"><LessonForm moduleId={m.id} /></div></details>
        </CardContent></Card>
      <Card><CardHeader><CardTitle>Banco de preguntas ({questions?.filter((q) => q.active).length ?? 0} activas)</CardTitle><CardDescription>Se requieren al menos 20 preguntas activas por módulo. Las respuestas correctas solo son visibles aquí.</CardDescription></CardHeader>
        <CardContent className="space-y-3">
          {(questions ?? []).map((q) => <details key={q.id} className="rounded-lg border p-3"><summary className="cursor-pointer text-sm">{q.statement.slice(0, 140)} {!q.active && <Badge tone="red">Inactiva</Badge>}</summary><div className="mt-3"><QuestionForm q={{ ...q, options: q.options as string[] }} moduleId={m.id} /></div></details>)}
          <details className="rounded-lg border border-dashed p-3"><summary className="cursor-pointer text-sm font-semibold text-brand-700">Agregar pregunta</summary><div className="mt-3"><QuestionForm moduleId={m.id} /></div></details>
        </CardContent></Card>
    </div>
  );
}
