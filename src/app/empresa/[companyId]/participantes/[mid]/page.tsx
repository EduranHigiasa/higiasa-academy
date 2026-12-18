import Link from "next/link";
import { notFound } from "next/navigation";
import { requireCompanyAdmin } from "@/lib/auth";
import type { Summary } from "@/lib/participant";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge, PageHeader, RequirementBadge, Table, TrafficLight } from "@/components/ui/misc";
import { Button } from "@/components/ui/button";
import { CorrectionForm, GrantAttemptForm } from "@/components/admin-forms";
import { correctCompletionAction, grantAttemptAction } from "../../actions";
import { CONDITION_LABELS, EXT_STATUS, MEMBERSHIP_STATUS, TOPIC_LABELS } from "@/lib/labels";
import { fmtDate, fmtDateTime, fmtDuration, fmtHours } from "@/lib/time";
import { maskId } from "@/lib/validation/ec";
export const dynamic = "force-dynamic";

export default async function ParticipantDetail({ params }: { params: Promise<{ companyId: string; mid: string }> }) {
  const { companyId, mid } = await params;
  const { supabase } = await requireCompanyAdmin(companyId);
  const { data: m } = await supabase.from("memberships").select("id,user_id,company_id,period_year,position,department,condition,status,status_reason,reviewed_by,reviewed_at,created_at, profiles(first_names,last_names,id_type,id_number,email)").eq("id", mid).eq("company_id", companyId).maybeSingle();
  if (!m) notFound();
  const [{ data: s }, { data: mods }, { data: comps }, { data: attempts }, { data: ext }, { data: grants }] = await Promise.all([
    supabase.rpc("period_summary", { p_membership: mid }), supabase.from("modules").select("id,position,title").eq("active", true).order("position"),
    supabase.from("module_completions").select("*").eq("membership_id", mid), supabase.from("assessment_attempts").select("id,kind,module_id,attempt_number,status,score,passed,started_at,submitted_at").eq("membership_id", mid).order("started_at"),
    supabase.from("external_trainings").select("id,name,execution_date,duration_hours,status").eq("membership_id", mid), supabase.from("attempt_grants").select("*").eq("membership_id", mid),
  ]);
  const sum = s as Summary;
  const p = m.profiles as unknown as { first_names: string; last_names: string; id_type: string; id_number: string; email: string };
  const modList = (mods ?? []).map((x) => ({ id: x.id, label: `Módulo ${x.position}: ${x.title}` }));
  const modName = (id: string | null) => id ? modList.find((x) => x.id === id)?.label ?? "Módulo" : "Evaluación final";
  const hidden = { membership_id: mid, company_id: companyId };
  return (
    <>
      <PageHeader eyebrow={`Periodo ${m.period_year} · ${CONDITION_LABELS[m.condition]}`} title={`${p.first_names} ${p.last_names}`}
        description={<>{p.id_type === "cedula" ? "CI" : "Pasaporte"} {maskId(p.id_number)} · {p.email} · {m.position} · {m.department} · <Badge>{MEMBERSHIP_STATUS[m.status]}</Badge></>}
        actions={<><Button asChild variant="outline"><a href={`/api/reportes/${companyId}/individual?membership=${mid}`}>Registro individual (PDF)</a></Button><Button asChild variant="ghost"><Link href={`/empresa/${companyId}`}>← Volver</Link></Button></>} />
      <div className="grid gap-5 lg:grid-cols-3">
        <Card><CardHeader><CardTitle>Horas</CardTitle></CardHeader><CardContent className="space-y-1 text-sm">
          <p>Duración planificada del curso: <strong>10 h</strong></p>
          <p>Tiempo activo registrado: <strong>{fmtDuration(sum.active_seconds)}</strong> <span className="text-xs text-ink-600">(referencial)</span></p>
          <p>Horas reconocidas curso: <strong>{fmtHours(sum.course_hours)}</strong></p>
          <p>Externas validadas: <strong>{fmtHours(sum.external_hours)}</strong></p>
          <p>Total / planificadas: <strong>{fmtHours(sum.total_hours)} / {fmtHours(sum.planned_hours)}</strong></p>
          <TrafficLight value={sum.traffic_light} />
        </CardContent></Card>
        <Card><CardHeader><CardTitle>Temas cubiertos <RequirementBadge kind="legal" /></CardTitle></CardHeader><CardContent><ul className="space-y-1 text-sm">
          {Object.keys(TOPIC_LABELS).map((t) => <li key={t} className={sum.topics_covered.includes(t) ? "font-semibold text-green-800" : "text-ink-500"}>{sum.topics_covered.includes(t) ? "✓" : "○"} {TOPIC_LABELS[t]}</li>)}
        </ul></CardContent></Card>
        <Card><CardHeader><CardTitle>Estado del curso</CardTitle></CardHeader><CardContent className="space-y-1 text-sm">
          <p>Inicio: {fmtDateTime(sum.started_at)}</p><p>Módulos: {sum.modules_done}/{sum.modules_total}</p><p>Actividades: {sum.lessons_done}/{sum.lessons_total}</p>
          <p>Evaluación final: {sum.final_passed ? `${sum.final_score}/100 (${fmtDate(sum.final_passed_at)})` : "pendiente"}</p>
          <p>Encuesta: {sum.survey_done ? "completada" : "pendiente"}</p><p>Certificado: {sum.certificate_code ?? "—"}</p>
        </CardContent></Card>
      </div>
      <div className="mt-5 grid gap-5 lg:grid-cols-2">
        <Card><CardHeader><CardTitle>Intentos de evaluación</CardTitle></CardHeader><CardContent>
          <Table caption="Intentos"><thead><tr><th>Evaluación</th><th>#</th><th>Fecha</th><th>Nota</th></tr></thead><tbody>
            {(attempts ?? []).map((a) => <tr key={a.id}><td className="text-xs">{modName(a.module_id)}</td><td>{a.attempt_number}</td><td className="text-xs">{fmtDateTime(a.submitted_at ?? a.started_at)}</td><td>{a.status === "entregado" ? <Badge tone={a.passed ? "green" : "red"}>{a.score}</Badge> : <Badge>En curso</Badge>}</td></tr>)}
          </tbody></Table>
          {(grants ?? []).length > 0 && <ul className="mt-3 space-y-1 text-xs text-ink-600">{grants!.map((g) => <li key={g.id}>+{g.extra_attempts} intento(s) · {modName(g.module_id)} · {fmtDateTime(g.granted_at)} · {g.reason}</li>)}</ul>}
          <div className="mt-4 border-t pt-4"><p className="mb-2 text-sm font-semibold">Recuperación <RequirementBadge kind="interna" /></p><GrantAttemptForm action={grantAttemptAction} hidden={hidden} modules={modList} /></div>
        </CardContent></Card>
        <Card><CardHeader><CardTitle>Módulos reconocidos</CardTitle></CardHeader><CardContent>
          <Table caption="Módulos"><thead><tr><th>Módulo</th><th>Minutos</th><th>Nota</th><th>Origen</th></tr></thead><tbody>
            {(comps ?? []).map((c) => <tr key={c.module_id}><td className="text-xs">{modName(c.module_id)}</td><td>{c.recognized_minutes}</td><td>{c.score ?? "—"}</td><td className="text-xs">{c.source === "correccion_manual" ? `Corrección: ${c.correction_reason}` : "Evaluación"}</td></tr>)}
          </tbody></Table>
          <div className="mt-4 border-t pt-4"><p className="mb-2 text-sm font-semibold">Corrección manual (auditada)</p><CorrectionForm action={correctCompletionAction} hidden={hidden} modules={modList} /></div>
        </CardContent></Card>
        <Card className="lg:col-span-2"><CardHeader><CardTitle>Capacitaciones externas</CardTitle></CardHeader><CardContent>
          <Table caption="Externas"><thead><tr><th>Nombre</th><th>Fecha</th><th>Horas</th><th>Estado</th></tr></thead><tbody>
            {(ext ?? []).map((e) => <tr key={e.id}><td>{e.name}</td><td>{fmtDate(e.execution_date)}</td><td>{fmtHours(e.duration_hours)}</td><td>{EXT_STATUS[e.status]}</td></tr>)}
          </tbody></Table>
        </CardContent></Card>
      </div>
    </>
  );
}
