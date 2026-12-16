import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { requireActiveMembership } from "@/lib/participant";
import { loadCourse } from "@/lib/course";
import { Markdown } from "@/components/markdown";
import { Alert, Badge } from "@/components/ui/misc";
import { Card, CardContent } from "@/components/ui/card";
import { ActivityTracker, CaseActivity, CompleteButton, ReflectionActivity } from "../../lesson-client";
import { ChevronLeft } from "lucide-react";

export const dynamic = "force-dynamic";
const KIND: Record<string, string> = { lectura: "Lectura", caso: "Caso práctico", reflexion: "Actividad de reflexión" };

export default async function LessonPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  if (!/^[0-9a-f-]{36}$/.test(id)) notFound();
  const { supabase, active } = await requireActiveMembership();
  const { data: lesson } = await supabase.from("lessons").select("id,module_id,position,title,kind,estimated_minutes,content_md,case_public").eq("id", id).maybeSingle();
  if (!lesson) notFound();
  // Registra la apertura (y valida en el servidor el orden y el acceso)
  const { data: state, error } = await supabase.rpc("open_lesson", { p_membership: active.id, p_lesson: id });
  if (error) {
    return <div className="space-y-4"><Alert tone="warning" title="Lección no disponible">{error.message}</Alert><Link href="/mi/curso" className="text-brand-600 underline">Volver al curso</Link></div>;
  }
  const c = await loadCourse(supabase, active.id);
  const mod = c.modules.find((m) => m.id === lesson.module_id)!;
  const idx = mod.lessons.findIndex((l) => l.id === id);
  const next = mod.lessons[idx + 1];
  const nextHref = next ? `/mi/curso/leccion/${next.id}` : `/mi/curso/evaluacion/${mod.id}`;
  const prev = mod.lessons[idx - 1];
  const { data: settings } = await supabase.from("app_settings").select("min_reflection_chars").eq("id", 1).single();
  const showChannels = mod.topic_code === "c" && /canales de denuncia de su empresa/i.test(lesson.content_md);
  const { data: channels } = showChannels
    ? await supabase.from("company_complaint_channels").select("id,name,description,contact,url").eq("company_id", active.company_id).eq("active", true).order("position")
    : { data: null };
  if (!mod) redirect("/mi/curso");

  return (
    <article className="mx-auto max-w-3xl">
      <ActivityTracker lessonId={id} />
      <nav aria-label="Ruta" className="mb-3 text-sm"><Link href="/mi/curso" className="inline-flex items-center gap-1 text-brand-600 hover:underline"><ChevronLeft className="size-4" aria-hidden />Módulo {mod.position}: {mod.title}</Link></nav>
      <div className="mb-2 flex flex-wrap items-center gap-2">
        <Badge tone="brand">{KIND[lesson.kind]}</Badge><Badge>{lesson.estimated_minutes} min estimados</Badge>
        <Badge>Actividad {idx + 1} de {mod.lessons.length}</Badge>
        {mod.legal_status !== "aprobado" && <Badge tone="yellow">Borrador · en revisión jurídica</Badge>}
        {state?.completed && <Badge tone="green">Completada</Badge>}
      </div>
      <h1 className="text-2xl font-bold sm:text-3xl">{lesson.title}</h1>
      <Card className="mt-5"><CardContent className="pt-5">
        {lesson.kind === "lectura" && <Markdown>{lesson.content_md}</Markdown>}
        {lesson.kind === "caso" && (
          <div className="space-y-5">
            <div className="rounded-xl bg-gray-50 p-4"><p className="mb-1 text-xs font-semibold uppercase tracking-wide text-ink-600">Situación (ficticia)</p><Markdown>{lesson.case_public?.context ?? lesson.content_md}</Markdown></div>
            <CaseActivity lessonId={id} prompt={lesson.case_public?.decision_prompt ?? ""} options={lesson.case_public?.options ?? []} initial={state?.case_response ?? null} nextHref={nextHref} />
          </div>
        )}
        {lesson.kind === "reflexion" && (
          <div className="space-y-5"><Markdown>{lesson.content_md}</Markdown>
            <ReflectionActivity lessonId={id} initial={state?.reflection ?? null} minChars={settings?.min_reflection_chars ?? 80} nextHref={nextHref} /></div>
        )}
        {showChannels && (
          <section aria-labelledby="canales" className="mt-6 rounded-xl border border-brand-200 bg-brand-50 p-4">
            <h2 id="canales" className="font-bold text-brand-800">Canales de denuncia de su empresa</h2>
            <p className="text-xs text-ink-600">Configurados por {active.companies?.legal_name}. HIGIASA ACADEMY no recibe denuncias.</p>
            {channels && channels.length > 0 ? (
              <ul className="mt-3 space-y-2 text-sm">{channels.map((ch) => (
                <li key={ch.id}><strong>{ch.name}</strong>{ch.description && <> — {ch.description}</>}{ch.contact && <> · {ch.contact}</>}{ch.url && <> · <a href={ch.url} className="underline" rel="noopener noreferrer" target="_blank">{ch.url}</a></>}</li>
              ))}</ul>
            ) : <p className="mt-2 text-sm">Su empresa aún no ha configurado sus canales de denuncia. Consulte con Talento Humano.</p>}
          </section>
        )}
      </CardContent></Card>
      <div className="mt-5 flex items-center justify-between gap-3">
        {prev ? <Link href={`/mi/curso/leccion/${prev.id}`} className="text-sm text-brand-600 hover:underline">← Anterior</Link> : <span />}
        {lesson.kind === "lectura" && <CompleteButton lessonId={id} completed={!!state?.completed} nextHref={nextHref} />}
      </div>
    </article>
  );
}
