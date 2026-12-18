import { requireCompanyAdmin } from "@/lib/auth";
import { defaultPeriod, loadMatrix, parseFilters, periods } from "@/lib/company";
import { FilterBar, qs } from "@/components/filters";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Alert, Badge, PageHeader } from "@/components/ui/misc";
import { Button } from "@/components/ui/button";
import { SutForm } from "./form";
import { fmtDate } from "@/lib/time";
import { signedUrl } from "@/lib/storage";
import { FileSpreadsheet, FileText, Sheet } from "lucide-react";
export const dynamic = "force-dynamic";
export const metadata = { title: "Reportes y SUT" };

function Downloads({ href }: { href: string }) {
  return (
    <div className="flex flex-wrap gap-2">
      <Button asChild size="sm" variant="outline"><a href={`${href}&formato=pdf`}><FileText aria-hidden />PDF</a></Button>
      <Button asChild size="sm" variant="outline"><a href={`${href}&formato=xlsx`}><FileSpreadsheet aria-hidden />Excel</a></Button>
      <Button asChild size="sm" variant="outline"><a href={`${href}&formato=csv`}><Sheet aria-hidden />CSV</a></Button>
    </div>
  );
}

export default async function ReportsPage({ params, searchParams }: { params: Promise<{ companyId: string }>; searchParams: Promise<Record<string, string>> }) {
  const { companyId } = await params;
  const { supabase } = await requireCompanyAdmin(companyId);
  const f = parseFilters(await searchParams, await defaultPeriod(supabase));
  const [ps, { all }, { data: sut }, { data: rule }, { data: stats }] = await Promise.all([periods(supabase), loadMatrix(supabase, companyId, f),
    supabase.from("sut_reports").select("*").eq("company_id", companyId).eq("period_year", f.periodo).maybeSingle(),
    supabase.from("normative_rules").select("report_deadline").eq("period_year", f.periodo).maybeSingle(),
    supabase.rpc("company_consent_stats", { p_company: companyId, p_period: f.periodo })]);
  const st = (stats ?? { participantes: 0, autorizaron: 0, mujer: 0, hombre: 0, prefiero_no_informar: 0 }) as Record<string, number>;
  const api = `/api/reportes/${companyId}`;
  const receipt = sut?.receipt_path ? await signedUrl("comprobantes", sut.receipt_path, sut.receipt_name ?? "comprobante") : null;
  return (
    <>
      <PageHeader title="Reportes y exportaciones" description="Insumos para el reporte que su empresa presenta en el Sistema Único de Trabajo (SUT)." />
      <Alert tone="warning" className="mb-4" title="Compatibilidad con el SUT pendiente de verificación">El formato oficial del formulario del SUT no ha sido verificado. Las columnas se configuran (mapeo editable por HIGIASA) y los archivos son insumos: no se garantiza la carga directa. HIGIASA ACADEMY no solicita ni almacena credenciales del SUT.</Alert>
      <FilterBar f={f} periods={ps} all={all} />
      <div className="grid gap-5 lg:grid-cols-2">
        <Card><CardHeader><CardTitle>Matriz de participantes</CardTitle><CardDescription>Personas aprobadas del periodo {f.periodo}, con los filtros aplicados: identificación, nombres, cargo, condición, horas, temas, fechas, calificación y código de certificado.</CardDescription></CardHeader>
          <CardContent><Downloads href={`${api}/matriz?${qs(f)}`} /></CardContent></Card>
        <Card data-testid="sex-stats"><CardHeader><CardTitle>Estadística de igualdad (dato de sexo)</CardTitle>
          <CardDescription>Solo cifras agregadas de personas aprobadas del periodo {f.periodo}. El dato es opcional y requiere autorización de cada persona (art. 8 LOPDP); la plataforma no muestra qué decidió cada una.</CardDescription></CardHeader>
          <CardContent className="space-y-1 text-sm">
            <p><strong>{st.autorizaron}</strong> de <strong>{st.participantes}</strong> personas autorizaron el tratamiento del dato de sexo.</p>
            <p>Mujeres: <strong>{st.mujer}</strong> · Hombres: <strong>{st.hombre}</strong> · Prefieren no informar: <strong>{st.prefiero_no_informar}</strong></p>
          </CardContent></Card>
        <Card><CardHeader><CardTitle>Capacitaciones externas validadas</CardTitle><CardDescription>Detalle por persona, con fecha de ejecución y fecha de carga.</CardDescription></CardHeader>
          <CardContent><Downloads href={`${api}/externas?${qs(f)}`} /></CardContent></Card>
        <Card><CardHeader><CardTitle>Acciones de sensibilización</CardTitle><CardDescription>Se reportan por separado: no suman horas de capacitación.</CardDescription></CardHeader>
          <CardContent><Downloads href={`${api}/sensibilizacion?${qs(f)}`} /></CardContent></Card>
        <Card><CardHeader><CardTitle>Registro individual de capacitación</CardTitle><CardDescription>Disponible desde el detalle de cada persona (Resumen → nombre).</CardDescription></CardHeader>
          <CardContent><form method="get" action={`${api}/individual`} className="flex flex-wrap items-end gap-2">
            <input type="hidden" name="periodo" value={f.periodo} />
            <label className="text-xs font-semibold">Persona<select name="membership" required className="mt-1 block max-w-64 rounded-lg border border-gray-300 px-2.5 py-2 text-sm">{all.map((r) => <option key={r.membership_id} value={r.membership_id}>{r.last_names} {r.first_names}</option>)}</select></label>
            <label className="text-xs font-semibold">Formato<select name="formato" className="mt-1 block rounded-lg border border-gray-300 px-2.5 py-2 text-sm"><option value="pdf">PDF</option><option value="xlsx">Excel</option><option value="csv">CSV</option></select></label>
            <Button type="submit" size="sm" variant="outline" disabled={all.length === 0}>Descargar</Button>
          </form></CardContent></Card>
        <Card className="lg:col-span-2"><CardHeader><CardTitle>Registro manual del reporte en el SUT · periodo {f.periodo}</CardTitle>
          <CardDescription>Plazo según configuración normativa: {rule ? fmtDate(rule.report_deadline) : "no configurado"}. No se puede marcar «presentado» sin comprobante.</CardDescription></CardHeader>
          <CardContent className="space-y-4">
            {sut && <p className="text-sm">Estado actual: <Badge tone={sut.status === "presentado" ? "green" : sut.status === "observado" ? "red" : "gray"}>{sut.status}</Badge>{receipt && <> · <a href={receipt} className="text-brand-600 underline">Comprobante: {sut.receipt_name}</a></>}</p>}
            <SutForm companyId={companyId} period={f.periodo} current={sut} />
          </CardContent></Card>
      </div>
    </>
  );
}
