import Link from "next/link";
import { notFound } from "next/navigation";
import { requireActiveMembership } from "@/lib/participant";
import { Markdown } from "@/components/markdown";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge, PageHeader, RequirementBadge } from "@/components/ui/misc";
import { TOPIC_LABELS } from "@/lib/labels";
import { signedUrl } from "@/lib/storage";

export const dynamic = "force-dynamic";
const PLAN: Record<string, string> = { lectura: "Lectura", casos: "Casos prácticos", actividades: "Actividad de reflexión", evaluacion: "Evaluación" };

export default async function ModulePage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const { supabase } = await requireActiveMembership();
  const { data: m } = await supabase.from("modules").select("*").eq("id", id).maybeSingle();
  if (!m) notFound();
  const video = m.video_path ? await signedUrl("videos", m.video_path, "video.mp4") : null;
  const captions = m.captions_path ? await signedUrl("videos", m.captions_path, "subtitulos.vtt") : null;
  const refs = (m.references_list ?? []) as { citation: string; status: string; note?: string }[];
  return (
    <>
      <PageHeader eyebrow={`Módulo ${m.position} · ${TOPIC_LABELS[m.topic_code]}`} title={m.title} description={m.description}
        actions={<Link href="/mi/curso" className="text-sm text-brand-600 hover:underline">← Volver al curso</Link>} />
      <div className="grid gap-5 lg:grid-cols-2">
        <Card><CardHeader><CardTitle>Objetivos</CardTitle></CardHeader><CardContent><ul className="list-disc space-y-1.5 pl-5 text-sm">{(m.objectives as string[]).map((o, i) => <li key={i}>{o}</li>)}</ul></CardContent></Card>
        <Card><CardHeader><CardTitle>Distribución de los 120 minutos</CardTitle></CardHeader><CardContent>
          <ul className="space-y-1.5 text-sm">{Object.entries(m.minutes_plan as Record<string, number>).map(([k, v]) => <li key={k} className="flex justify-between"><span>{PLAN[k] ?? k}</span><strong>{v} min</strong></li>)}</ul>
          {m.instructional_rationale && <p className="mt-3 text-xs text-ink-600">{m.instructional_rationale}</p>}
        </CardContent></Card>
        <Card className="lg:col-span-2"><CardHeader><CardTitle>Material audiovisual</CardTitle></CardHeader><CardContent>
          {video ? (
            <video controls className="w-full rounded-xl" preload="metadata">
              <source src={video} type="video/mp4" />{captions && <track kind="captions" src={captions} srcLang="es" label="Español" default />}
            </video>
          ) : (
            <details className="text-sm"><summary className="cursor-pointer font-semibold">Guion del video (versión de lectura equivalente: las lecciones del módulo)</summary>
              <div className="mt-3 whitespace-pre-line rounded-xl bg-gray-50 p-4">{m.video_script}</div></details>
          )}
        </CardContent></Card>
        <Card className="lg:col-span-2"><CardHeader><CardTitle>Resumen</CardTitle></CardHeader><CardContent><Markdown>{m.summary_md ?? ""}</Markdown></CardContent></Card>
        <Card><CardHeader><CardTitle>Glosario</CardTitle></CardHeader><CardContent>
          <dl className="space-y-2 text-sm">{(m.glossary as { term: string; definition: string }[]).map((g) => <div key={g.term}><dt className="font-semibold">{g.term}</dt><dd className="text-ink-600">{g.definition}</dd></div>)}</dl>
        </CardContent></Card>
        <Card><CardHeader><CardTitle>Referencias normativas</CardTitle></CardHeader><CardContent>
          <ul className="space-y-2 text-sm">{refs.map((r, i) => <li key={i}><span>{r.citation}</span> {r.status === "verificado" ? <Badge tone="green">Verificado</Badge> : <RequirementBadge kind="pendiente" />}{r.note && <p className="text-xs text-ink-600">{r.note}</p>}</li>)}</ul>
        </CardContent></Card>
      </div>
    </>
  );
}
