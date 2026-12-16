import Link from "next/link";
import { getParticipant, type Summary } from "@/lib/participant";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Alert, Badge, PageHeader, Progress, RequirementBadge, Stat, TrafficLight } from "@/components/ui/misc";
import { Button } from "@/components/ui/button";
import { fmtDate, fmtDuration, fmtHours, daysUntil } from "@/lib/time";
import { CONDITION_LABELS, MEMBERSHIP_STATUS, TOPIC_LABELS } from "@/lib/labels";
import { acceptPrivacyAction } from "./actions";
import { Award, BookOpen, Clock, PlayCircle, Timer } from "lucide-react";

export const dynamic = "force-dynamic";
export const metadata = { title: "Mi capacitación" };

const MISSING: Record<string, string> = {
  registro_aprobado: "Aprobación de su registro por la empresa",
  modulos_aprobados: "Aprobar los 5 módulos",
  evaluacion_final: "Aprobar la evaluación final",
  encuesta: "Completar la encuesta de satisfacción",
  contenido_aprobado: "Aprobación jurídica del contenido del curso (HIGIASA)",
  configuracion_certificado: "Configuración del certificado (HIGIASA)",
};

export default async function ParticipantHome({ searchParams }: { searchParams: Promise<{ bienvenida?: string }> }) {
  const p = await getParticipant();
  const sp = await searchParams;
  const { supabase, profile, active } = p;

  const { data: notice } = await supabase.from("privacy_notices").select("version").eq("is_current", true).maybeSingle();
  const { data: acc } = notice ? await supabase.from("privacy_acceptances").select("id").eq("user_id", profile.id).eq("version", notice.version).limit(1) : { data: [] };
  const needsPrivacy = notice && (acc ?? []).length === 0;

  if (!active) {
    return (
      <>
        <PageHeader title={`Hola, ${profile.first_names}`} />
        <Alert tone="info" title="Aún no está vinculado a una empresa">Use el código de registro de su empresa en <Link href="/mi/perfil" className="font-semibold underline">Mi perfil → Unirme a otra empresa o periodo</Link>.</Alert>
      </>
    );
  }
  const { data: s } = await supabase.rpc("period_summary", { p_membership: active.id });
  const sum = s as Summary;
  const { data: req } = await supabase.rpc("certificate_requirements", { p_membership: active.id });
  const pct = sum.lessons_total ? (sum.lessons_done / sum.lessons_total) * 100 : 0;
  const days = daysUntil(sum.execution_end);

  return (
    <>
      <PageHeader eyebrow={`Periodo ${active.period_year} · ${active.companies?.legal_name}`} title={`Hola, ${profile.first_names}`}
        description={<>{CONDITION_LABELS[active.condition]} · {active.position} · {active.department}</>}
        actions={<Button asChild size="lg"><Link href="/mi/continuar"><PlayCircle aria-hidden />CONTINUAR MI CAPACITACIÓN</Link></Button>} />

      <div className="space-y-3">
        {sp.bienvenida && <Alert tone="success" title="Correo confirmado">Bienvenido/a a HIGIASA ACADEMY.</Alert>}
        {needsPrivacy && (
          <Alert tone="warning" title={`Hay una nueva versión del aviso de privacidad (${notice!.version})`}>
            <form action={acceptPrivacyAction} className="mt-2 flex flex-wrap items-center gap-2">
              <input type="hidden" name="version" value={notice!.version} />
              <Link href="/privacidad" className="underline">Leer el aviso</Link>
              <Button size="sm" type="submit">Acepto la versión {notice!.version}</Button>
            </form>
          </Alert>
        )}
        {active.status === "pendiente" && <Alert tone="warning" title="Registro pendiente de aprobación">Puede avanzar en el curso, pero su participación solo cuenta en los reportes y puede obtener el certificado cuando el administrador de su empresa apruebe su registro.</Alert>}
        {active.status === "rechazado" && <Alert tone="error" title="Registro rechazado por la empresa">{active.status_reason ?? "Contacte al área de Talento Humano."}</Alert>}
      </div>

      <div className="mt-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <Stat label="Avance del curso" value={`${Math.round(pct)} %`} hint={`${sum.lessons_done} de ${sum.lessons_total} actividades`} icon={<BookOpen />} />
        <Stat label="Módulos aprobados" value={`${sum.modules_done} / ${sum.modules_total}`} hint={sum.final_passed ? `Evaluación final: ${sum.final_score}/100` : "Evaluación final pendiente"} icon={<Award />} />
        <Stat label="Horas reconocidas" value={fmtHours(sum.total_hours)} hint={`Planificadas por su empresa: ${fmtHours(sum.planned_hours)}`} icon={<Clock />} />
        <Stat label="Tiempo activo registrado" value={fmtDuration(sum.active_seconds)} hint="Referencial; no determina las horas" icon={<Timer />} />
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-[1.3fr_1fr]">
        <Card>
          <CardHeader>
            <CardTitle>Horas del periodo {active.period_year}</CardTitle>
            <CardDescription>Horas reconocidas por módulo aprobado (no por tiempo de conexión) más capacitaciones externas validadas.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <div className="mb-1.5 flex justify-between text-sm"><span>{fmtHours(sum.total_hours)} de {fmtHours(sum.planned_hours)}</span><TrafficLight value={sum.traffic_light} /></div>
              <Progress value={sum.planned_hours ? (sum.total_hours / sum.planned_hours) * 100 : 0} label="Horas reconocidas frente a horas planificadas" />
            </div>
            <dl className="grid grid-cols-3 gap-3 text-sm">
              <div className="rounded-xl bg-gray-50 p-3"><dt className="text-xs text-ink-600">Duración planificada del curso</dt><dd className="font-bold">10 h</dd></div>
              <div className="rounded-xl bg-gray-50 p-3"><dt className="text-xs text-ink-600">Curso en línea (reconocidas)</dt><dd className="font-bold">{fmtHours(sum.course_hours)}</dd></div>
              <div className="rounded-xl bg-gray-50 p-3"><dt className="text-xs text-ink-600">Externas validadas</dt><dd className="font-bold">{fmtHours(sum.external_hours)}</dd>{sum.external_pending > 0 && <dd className="text-xs text-amber-800">{sum.external_pending} en revisión</dd>}</div>
            </dl>
            <div>
              <p className="mb-2 text-sm font-semibold">Cobertura de temas obligatorios <RequirementBadge kind="legal" /></p>
              <ul className="space-y-1.5 text-sm">
                {sum.mandatory_topics.map((t) => (
                  <li key={t} className="flex items-start gap-2">
                    {sum.topics_covered.includes(t) ? <Badge tone="green">Cubierto</Badge> : <Badge tone="gray">Pendiente</Badge>}
                    <span>{TOPIC_LABELS[t]}</span>
                  </li>
                ))}
              </ul>
            </div>
            <p className="text-xs text-ink-600">
              Periodo de ejecución hasta el {fmtDate(sum.execution_end)}{days >= 0 ? ` (${days} días)` : " (cerrado)"}. El reporte en el SUT lo presenta su empresa hasta el {fmtDate(sum.report_deadline)}.
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader><CardTitle>Mi certificado</CardTitle><CardDescription>Se emite automáticamente al cumplir todas las condiciones.</CardDescription></CardHeader>
          <CardContent className="space-y-3">
            {sum.certificate_code ? (
              <>
                <Alert tone="success" title="Certificado emitido">Código <span className="font-mono">{sum.certificate_code}</span></Alert>
                <Button asChild><Link href="/mi/certificados">Ver y descargar</Link></Button>
              </>
            ) : (
              <ul className="space-y-2 text-sm">
                {Object.entries(MISSING).map(([k, label]) => {
                  const pending = !req || (req.missing ?? []).includes(k);
                  return <li key={k} className="flex items-start gap-2">{pending ? <Badge tone="gray">Pendiente</Badge> : <Badge tone="green">Listo</Badge>}<span>{label}</span></li>;
                })}
              </ul>
            )}
            <p className="text-xs text-ink-600">Estado de su registro: <strong>{MEMBERSHIP_STATUS[active.status]}</strong></p>
          </CardContent>
        </Card>
      </div>
    </>
  );
}
