import Link from "next/link";
import { requireCompanyAdmin } from "@/lib/auth";
import { defaultPeriod, loadMatrix, parseFilters, periods, stats } from "@/lib/company";
import { FilterBar, qs } from "@/components/filters";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Alert, Badge, PageHeader, Progress, Stat, Table, TrafficLight } from "@/components/ui/misc";
import { Button } from "@/components/ui/button";
import { daysUntil, fmtDate, fmtHours } from "@/lib/time";
import { CONDITION_LABELS, MEMBERSHIP_STATUS, PROGRESS_STATUS, TOPIC_SHORT } from "@/lib/labels";
import { Award, Clock, UserCheck, UserPlus, Users } from "lucide-react";

export const dynamic = "force-dynamic";
export const metadata = { title: "Panel de empresa" };

export default async function CompanyDashboard({ params, searchParams }: { params: Promise<{ companyId: string }>; searchParams: Promise<Record<string, string>> }) {
  const { companyId } = await params;
  const { supabase } = await requireCompanyAdmin(companyId);
  const f = parseFilters(await searchParams, await defaultPeriod(supabase));
  const [{ all, rows }, ps, { data: rule }, { data: plan }, { data: sut }] = await Promise.all([
    loadMatrix(supabase, companyId, f), periods(supabase),
    supabase.from("normative_rules").select("*").eq("period_year", f.periodo).maybeSingle(),
    supabase.from("company_period_plans").select("planned_hours").eq("company_id", companyId).eq("period_year", f.periodo).maybeSingle(),
    supabase.from("sut_reports").select("status,submitted_on").eq("company_id", companyId).eq("period_year", f.periodo).maybeSingle(),
  ]);
  const st = stats(rows);
  const deadlineDays = rule ? daysUntil(rule.report_deadline) : null;
  const base = `/empresa/${companyId}`;

  return (
    <>
      <PageHeader eyebrow={`Periodo de ejecución ${f.periodo}`} title="Resumen de cumplimiento"
        actions={<Button asChild variant="outline"><Link href={`${base}/reportes?${qs(f)}`}>Reportes y exportaciones</Link></Button>} />
      <FilterBar f={f} periods={ps} all={all} />

      {rule && (
        <Alert tone={sut?.status === "presentado" ? "success" : deadlineDays !== null && deadlineDays < 0 ? "error" : deadlineDays !== null && deadlineDays <= 30 ? "warning" : "info"}
          title={`Reporte en el SUT del periodo ${f.periodo}: hasta el ${fmtDate(rule.report_deadline)}`} className="mb-5">
          {sut?.status === "presentado" ? <>Registrado como presentado el {fmtDate(sut.submitted_on)}.</>
            : deadlineDays! >= 0 ? <>Faltan {deadlineDays} días. Estado del registro: {sut?.status ?? "sin registrar"}.</> : <>El plazo venció hace {-deadlineDays!} días.</>}
          {" "}Plazo tomado de la configuración normativa ({rule.verification_status === "verificado" ? "verificado en fuente secundaria" : "pendiente de validación jurídica"}).
          Horas planificadas por la empresa: <strong>{fmtHours(plan?.planned_hours ?? rule.min_hours)}</strong>.
        </Alert>
      )}

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <Stat label="Personal registrado" value={st.registered} hint={`${st.pending} pendientes · ${st.rejected} rechazados`} icon={<Users />} />
        <Stat label="Aprobados (cuentan en reportes)" value={st.approved} hint={`${st.inProgress} en progreso · ${st.notStarted} sin iniciar`} icon={<UserCheck />} />
        <Stat label="Completaron el curso" value={st.completed} hint={`${st.certificates} certificados emitidos`} icon={<Award />} />
        <Stat label="Horas reconocidas / planificadas" value={`${fmtHours(st.recognized)}`} hint={`de ${fmtHours(st.planned)} planificadas (aprobados)`} icon={<Clock />} />
      </div>

      <div className="mt-5 grid gap-5 lg:grid-cols-3">
        <Card><CardHeader><CardTitle>Semáforo de cumplimiento</CardTitle></CardHeader><CardContent className="space-y-3 text-sm">
          {[["verde", st.green], ["amarillo", st.yellow], ["rojo", st.red]].map(([k, v]) => (
            <div key={k as string} className="flex items-center justify-between"><TrafficLight value={k as string} /><strong>{v as number}</strong></div>))}
          <p className="text-xs text-ink-600">Verde: cumple horas planificadas y temas a) a d). Amarillo: en curso dentro del plazo. Rojo: no cumple al cierre del periodo.</p>
        </CardContent></Card>
        <Card><CardHeader><CardTitle>Directorio y representante legal</CardTitle></CardHeader><CardContent className="space-y-4 text-sm">
          <div><div className="mb-1 flex justify-between"><span>Miembros del directorio que cumplen</span><strong>{st.board.ok} / {st.board.total}</strong></div><Progress value={st.board.total ? (st.board.ok / st.board.total) * 100 : 0} label="Cobertura del directorio" /></div>
          <div><div className="mb-1 flex justify-between"><span>Representante legal que cumple</span><strong>{st.legal.ok} / {st.legal.total}</strong></div><Progress value={st.legal.total ? (st.legal.ok / st.legal.total) * 100 : 0} label="Cobertura del representante legal" /></div>
          {st.legal.total === 0 && <p className="text-xs text-amber-800">No hay representante legal registrado y aprobado en este periodo.</p>}
        </CardContent></Card>
        <Card><CardHeader><CardTitle>Pendientes de gestión</CardTitle></CardHeader><CardContent className="space-y-2 text-sm">
          <Link href={`${base}/registros`} className="flex items-center justify-between rounded-lg p-2 hover:bg-gray-50"><span className="flex items-center gap-2"><UserPlus className="size-4 text-brand-500" aria-hidden />Registros por aprobar</span><Badge tone={st.pending ? "yellow" : "gray"}>{st.pending}</Badge></Link>
          <Link href={`${base}/externas`} className="flex items-center justify-between rounded-lg p-2 hover:bg-gray-50"><span>Capacitaciones externas por validar</span><Badge tone="gray">{rows.reduce((a, r) => a + r.summary.external_pending, 0)}</Badge></Link>
        </CardContent></Card>
      </div>

      <h2 className="mb-3 mt-8 text-lg font-bold">Personal ({rows.length})</h2>
      <Table caption="Personal de la empresa en el periodo">
        <thead><tr><th>Persona</th><th>Cargo / área</th><th>Condición</th><th>Registro</th><th>Avance</th><th>Horas</th><th>Temas</th><th>Semáforo</th></tr></thead>
        <tbody>{rows.map((r) => (
          <tr key={r.membership_id}>
            <td><Link href={`${base}/participantes/${r.membership_id}`} className="font-semibold text-brand-700 hover:underline">{r.last_names} {r.first_names}</Link><p className="text-xs text-ink-600">{r.email}</p></td>
            <td>{r.job_position}<p className="text-xs text-ink-600">{r.department}</p></td>
            <td>{CONDITION_LABELS[r.member_condition]}</td>
            <td><Badge tone={r.membership_status === "aprobado" ? "green" : r.membership_status === "rechazado" ? "red" : "yellow"}>{MEMBERSHIP_STATUS[r.membership_status]}</Badge></td>
            <td>{PROGRESS_STATUS[r.summary.progress_status]}<p className="text-xs text-ink-600">{r.summary.modules_done}/{r.summary.modules_total} módulos</p></td>
            <td>{fmtHours(r.summary.total_hours)}<p className="text-xs text-ink-600">de {fmtHours(r.summary.planned_hours)}</p></td>
            <td className="whitespace-nowrap">{r.summary.mandatory_topics.map((t) => <span key={t} className={r.summary.topics_covered.includes(t) ? "font-bold text-green-700" : "text-gray-400"}>{TOPIC_SHORT[t]} </span>)}</td>
            <td>{r.membership_status === "aprobado" ? <TrafficLight value={r.summary.traffic_light} /> : <span className="text-xs text-ink-600">No cuenta</span>}</td>
          </tr>))}
        </tbody>
      </Table>
    </>
  );
}
