import { NextResponse, type NextRequest } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { loadMatrix, parseFilters } from "@/lib/company";
import { generatedAt, matrixTable, toCsv, toPdf, toXlsx, type Mapping, type Table } from "@/lib/reports";
import { EXT_SOURCE, MODALITY, TOPIC_LABELS, TOPIC_SHORT } from "@/lib/labels";
import { fmtDate, fmtDateTime, fmtDuration } from "@/lib/time";
import type { Summary } from "@/lib/participant";
import { maskId } from "@/lib/validation/ec";

const TIPOS = ["matriz", "externas", "sensibilizacion", "individual"];
const DISCLAIMER = "Insumo para el reporte en el SUT. El formato oficial del SUT está pendiente de verificación: no se garantiza compatibilidad de carga directa.";

export async function GET(req: NextRequest, { params }: { params: Promise<{ companyId: string; tipo: string }> }) {
  const { companyId, tipo } = await params;
  const q = req.nextUrl.searchParams;
  const formato = q.get("formato") ?? "pdf";
  if (!TIPOS.includes(tipo) || !["csv", "xlsx", "pdf"].includes(formato) || !/^[0-9a-f-]{36}$/.test(companyId)) return NextResponse.json({ error: "Solicitud inválida" }, { status: 400 });
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return NextResponse.json({ error: "No autenticado" }, { status: 401 });
  const { data: allowed } = await supabase.rpc("is_company_admin", { cid: companyId });
  if (!allowed) return NextResponse.json({ error: "No autorizado" }, { status: 403 });
  const { data: company } = await supabase.from("companies").select("legal_name,ruc").eq("id", companyId).single();
  const { data: cp } = await supabase.rpc("current_period");
  const f = parseFilters(Object.fromEntries(q.entries()), Number(cp));
  const sub = `${company!.legal_name} · RUC ${company!.ruc} · Periodo ${f.periodo} · ${generatedAt()}`;
  let tables: Table[] = [];
  let name = `${tipo}-${f.periodo}`;

  if (tipo === "matriz") {
    const { rows } = await loadMatrix(supabase, companyId, { ...f, estado: q.get("estado") ?? "aprobado" });
    const { data: maps } = await supabase.from("sut_column_mappings").select("field_key,column_label,position,enabled").eq("export_key", "matriz_participantes");
    tables = [matrixTable(rows, (maps ?? []) as Mapping[], "Matriz de participantes", sub)];
  } else if (tipo === "externas") {
    const { data } = await supabase.from("external_trainings").select("*, memberships(profiles(first_names,last_names,id_number))")
      .eq("company_id", companyId).eq("period_year", f.periodo).eq("status", "validada").order("execution_date");
    tables = [{ title: "Capacitaciones externas validadas", subtitle: sub,
      headers: ["Identificación", "Apellidos y nombres", "Capacitación", "Entidad / instructor", "Fecha de ejecución", "Fecha de carga", "Horas", "Modalidad", "Origen", "Temas", "Validada el"],
      rows: (data ?? []).map((e) => { const p = (e.memberships as { profiles: { first_names: string; last_names: string; id_number: string } }).profiles;
        return [p.id_number, `${p.last_names} ${p.first_names}`, e.name, e.provider, fmtDate(e.execution_date), fmtDateTime(e.created_at), Number(e.duration_hours), MODALITY[e.modality], EXT_SOURCE[e.source_type], (e.topics as string[]).map((t) => TOPIC_SHORT[t]).join(" "), fmtDateTime(e.validated_at)]; }) }];
  } else if (tipo === "sensibilizacion") {
    const { data } = await supabase.from("awareness_actions").select("*, awareness_participants(memberships(profiles(first_names,last_names)))").eq("company_id", companyId).eq("period_year", f.periodo).order("action_date");
    tables = [{ title: "Registro de acciones de sensibilización", subtitle: `${sub} · No suman horas de capacitación`,
      headers: ["Acción", "Fecha", "Canal", "Destinatarios", "Descripción", "Evidencia", "N.º confirmados", "Participantes confirmados"],
      rows: (data ?? []).map((a) => { const ps = (a.awareness_participants as { memberships: { profiles: { first_names: string; last_names: string } } }[]).map((x) => `${x.memberships.profiles.last_names} ${x.memberships.profiles.first_names}`);
        return [a.name, fmtDate(a.action_date), a.channel, a.audience, a.description ?? "", a.evidence_name ? "Sí" : "No", ps.length, ps.join("; ")]; }) }];
  } else {
    const mid = q.get("membership") ?? "";
    const { data: m } = await supabase.from("memberships").select("id,user_id,company_id,period_year,position,department,condition,status,status_reason,reviewed_by,reviewed_at,created_at, profiles(first_names,last_names,id_type,id_number,email)").eq("id", mid).eq("company_id", companyId).maybeSingle();
    if (!m) return NextResponse.json({ error: "No encontrado" }, { status: 404 });
    const [{ data: s }, { data: comps }, { data: mods }, { data: attempts }, { data: ext }] = await Promise.all([
      supabase.rpc("period_summary", { p_membership: mid }), supabase.from("module_completions").select("*").eq("membership_id", mid),
      supabase.from("modules").select("id,position,title,topic_code").order("position"),
      supabase.from("assessment_attempts").select("kind,module_id,attempt_number,score,passed,submitted_at").eq("membership_id", mid).eq("status", "entregado").order("submitted_at"),
      supabase.from("external_trainings").select("name,execution_date,duration_hours,status,topics").eq("membership_id", mid)]);
    const sum = s as Summary; const p = m.profiles as unknown as { first_names: string; last_names: string; id_type: string; id_number: string; email: string };
    const modTitle = (id: string | null) => id ? `M${mods?.find((x) => x.id === id)?.position} ${mods?.find((x) => x.id === id)?.title}` : "Evaluación final";
    const isub = `${p.last_names} ${p.first_names} · ${p.id_type === "cedula" ? "CI" : "Pasaporte"} ${maskId(p.id_number)} · ${m.position} · ${sub}`;
    name = `registro-individual-${p.last_names.split(" ")[0]}-${f.periodo}`;
    tables = [
      { title: "Registro individual de capacitación", subtitle: isub, headers: ["Concepto", "Valor"], rows: [
        ["Inicio", fmtDateTime(sum.started_at)], ["Finalización (evaluación final)", fmtDateTime(sum.final_passed_at)], ["Calificación final", sum.final_score ?? ""],
        ["Duración planificada del curso", "10 h"], ["Tiempo activo registrado (referencial)", fmtDuration(sum.active_seconds)], ["Horas reconocidas curso", sum.course_hours],
        ["Horas externas validadas", sum.external_hours], ["Horas totales del periodo", sum.total_hours], ["Horas planificadas por la empresa", sum.planned_hours],
        ["Temas cubiertos", sum.topics_covered.map((t) => TOPIC_LABELS[t]).join("; ")], ["Actividades completadas", `${sum.lessons_done}/${sum.lessons_total}`],
        ["Encuesta", sum.survey_done ? "Completada" : "Pendiente"], ["Código de certificado", sum.certificate_code ?? "—"]] },
      { title: "Módulos aprobados", subtitle: isub, headers: ["Módulo", "Fecha", "Nota", "Minutos reconocidos", "Origen"],
        rows: (comps ?? []).map((c) => [modTitle(c.module_id), fmtDateTime(c.completed_at), c.score ?? "", c.recognized_minutes, c.source === "correccion_manual" ? `Corrección manual: ${c.correction_reason}` : "Evaluación"]) },
      { title: "Intentos de evaluación", subtitle: isub, headers: ["Evaluación", "Intento", "Fecha", "Nota", "Resultado"],
        rows: (attempts ?? []).map((a) => [modTitle(a.module_id), a.attempt_number, fmtDateTime(a.submitted_at), Number(a.score), a.passed ? "Aprobado" : "No aprobado"]) },
      { title: "Capacitaciones externas", subtitle: isub, headers: ["Capacitación", "Fecha", "Horas", "Temas", "Estado"],
        rows: (ext ?? []).map((e) => [e.name, fmtDate(e.execution_date), Number(e.duration_hours), (e.topics as string[]).map((t) => TOPIC_SHORT[t]).join(" "), e.status]) },
    ];
  }

  await supabase.rpc("log_access", { p_action: "exportacion", p_entity: tipo, p_entity_id: `${f.periodo}:${formato}`, p_company: companyId });
  const fname = `${name}.${formato}`.replace(/[^\w.\-]/g, "_");
  const headers = { "content-disposition": `attachment; filename="${fname}"`, "cache-control": "private, no-store" };
  if (formato === "csv") return new NextResponse(tables.map(toCsv).join("\r\n"), { headers: { ...headers, "content-type": "text/csv; charset=utf-8" } });
  if (formato === "xlsx") return new NextResponse(new Uint8Array(await toXlsx(tables)), { headers: { ...headers, "content-type": "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet" } });
  return new NextResponse(new Uint8Array(await toPdf(tables, `HIGIASA ACADEMY · ${DISCLAIMER}`)), { headers: { ...headers, "content-type": "application/pdf" } });
}
