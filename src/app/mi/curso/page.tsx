import Link from "next/link";
import { requireActiveMembership } from "@/lib/participant";
import { loadCourse } from "@/lib/course";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Alert, Badge, PageHeader, Progress } from "@/components/ui/misc";
import { Button } from "@/components/ui/button";
import { TOPIC_LABELS } from "@/lib/labels";
import { CheckCircle2, Circle, Lock, PlayCircle } from "lucide-react";

export const dynamic = "force-dynamic";
export const metadata = { title: "Mi curso" };
const KIND: Record<string, string> = { lectura: "Lectura", caso: "Caso práctico", reflexion: "Reflexión" };

export default async function CoursePage() {
  const { supabase, active } = await requireActiveMembership();
  const { data: course } = await supabase.from("courses").select("title,description,modality,planned_hours").eq("status", "activo").limit(1).maybeSingle();
  const c = await loadCourse(supabase, active.id);
  const allPassed = c.modules.every((m) => c.passed.has(m.id));
  const drafts = c.modules.some((m) => m.legal_status !== "aprobado");
  return (
    <>
      <PageHeader eyebrow={`${course?.modality} · ${Number(course?.planned_hours)} horas`} title={course?.title ?? "Curso"} description={course?.description}
        actions={<Button asChild><Link href="/mi/continuar"><PlayCircle aria-hidden />Continuar</Link></Button>} />
      {drafts && <Alert tone="warning" title="Contenido en revisión jurídica" className="mb-4">Algunos módulos están en estado BORRADOR hasta su aprobación por HIGIASA. Puede avanzar; el certificado se emite cuando todo el contenido esté aprobado.</Alert>}
      <div className="space-y-4">
        {c.modules.map((m) => {
          const doneCount = m.lessons.filter((l) => c.done.has(l.id)).length;
          const pass = c.passed.get(m.id);
          const allLessons = doneCount === m.lessons.length;
          const firstUnlocked = m.lessons.some((l) => c.unlocked.has(l.id));
          return (
            <Card key={m.id}>
              <CardHeader className="sm:flex-row sm:items-start sm:justify-between">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-brand-500">Módulo {m.position} · {Math.round(m.recognized_minutes / 60)} h · {TOPIC_LABELS[m.topic_code]}</p>
                  <CardTitle className="mt-1"><Link href={`/mi/curso/modulo/${m.id}`} className="hover:text-brand-600">{m.title}</Link></CardTitle>
                </div>
                <div className="flex flex-wrap gap-2">
                  {m.legal_status !== "aprobado" && <Badge tone="yellow">Borrador</Badge>}
                  {pass ? <Badge tone="green">Aprobado · {Number(pass.score ?? 0)}/100</Badge> : !firstUnlocked ? <Badge tone="gray"><Lock className="size-3" aria-hidden />Bloqueado</Badge> : <Badge tone="brand">Disponible</Badge>}
                </div>
              </CardHeader>
              <CardContent className="space-y-3">
                <Progress value={(doneCount / Math.max(m.lessons.length, 1)) * 100} label={`Avance del módulo ${m.position}`} />
                <ol className="grid gap-1.5 sm:grid-cols-2">
                  {m.lessons.map((l) => {
                    const isDone = c.done.has(l.id), open = c.unlocked.has(l.id);
                    const Icon = isDone ? CheckCircle2 : open ? Circle : Lock;
                    const content = <><Icon className={`size-4 shrink-0 ${isDone ? "text-green-700" : "text-ink-500"}`} aria-hidden /><span className="truncate">{l.title}</span><span className="ml-auto shrink-0 text-xs text-ink-600">{KIND[l.kind]} · {l.estimated_minutes} min</span></>;
                    return <li key={l.id}>{open ? <Link href={`/mi/curso/leccion/${l.id}`} className="flex items-center gap-2 rounded-lg px-2 py-1.5 text-sm hover:bg-gray-50">{content}<span className="sr-only">{isDone ? "(completada)" : "(pendiente)"}</span></Link>
                      : <span className="flex items-center gap-2 rounded-lg px-2 py-1.5 text-sm text-ink-500" aria-disabled>{content}<span className="sr-only">(bloqueada)</span></span>}</li>;
                  })}
                </ol>
                <div className="flex flex-wrap gap-2 pt-1">
                  <Button asChild variant="outline" size="sm"><Link href={`/mi/curso/modulo/${m.id}`}>Objetivos, glosario y referencias</Link></Button>
                  {!pass && allLessons && <Button asChild size="sm"><Link href={`/mi/curso/evaluacion/${m.id}`}>Rendir evaluación del módulo</Link></Button>}
                </div>
              </CardContent>
            </Card>
          );
        })}
        <Card>
          <CardHeader><CardTitle>Evaluación final y encuesta</CardTitle></CardHeader>
          <CardContent className="flex flex-wrap items-center gap-3">
            {c.final ? <Badge tone="green">Evaluación final aprobada · {Number(c.final.score)}/100</Badge>
              : allPassed ? <Button asChild><Link href="/mi/curso/evaluacion/final">Rendir evaluación final (25 preguntas)</Link></Button>
                : <span className="text-sm text-ink-600">Se habilita al aprobar los 5 módulos.</span>}
            {c.final && (c.surveyDone ? <Badge tone="green">Encuesta completada</Badge> : <Button asChild variant="secondary"><Link href="/mi/curso/encuesta">Completar encuesta de satisfacción</Link></Button>)}
          </CardContent>
        </Card>
      </div>
    </>
  );
}
