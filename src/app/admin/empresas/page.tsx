import { createClient } from "@/lib/supabase/server";
import { PageHeader, Badge, Table, EmptyState } from "@/components/ui/misc";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { CompanyForm, PlanForm, AdminInviteForm } from "../forms";
import { companyStatusAction, toggleAdminAction } from "../actions";
import { ecYear, fmtDate } from "@/lib/time";
import Link from "next/link";

export const metadata = { title: "Empresas" };
export default async function Companies() {
  const supabase = await createClient();
  const year = ecYear();
  const { data: companies } = await supabase.from("companies").select("id,legal_name,ruc,city,responsible_admin_name,status,created_at, company_registration_codes(code,active), company_period_plans(period_year,planned_hours), company_admins(user_id,active, profiles(first_names,last_names,email))").order("legal_name");
  return (
    <div className="space-y-6">
      <PageHeader title="Empresas" description="Solo la superadministración crea empresas. Los códigos de registro se entregan de forma privada a cada empresa; nunca se publica un listado." />
      <Card><CardHeader><CardTitle>Nueva empresa</CardTitle><CardDescription>Se genera automáticamente un código de registro único y revocable.</CardDescription></CardHeader><CardContent><CompanyForm period={year} /></CardContent></Card>
      {!companies?.length ? <EmptyState title="Sin empresas" /> : companies.map((c) => {
        const code = c.company_registration_codes?.find((x: { active: boolean }) => x.active);
        return (
          <Card key={c.id}><CardHeader>
            <div className="flex flex-wrap items-start justify-between gap-2">
              <div><CardTitle>{c.legal_name}</CardTitle><CardDescription>RUC {c.ruc} · {c.city} · Responsable: {c.responsible_admin_name} · Creada {fmtDate(c.created_at)}</CardDescription></div>
              <div className="flex items-center gap-2"><Badge tone={c.status === "activa" ? "green" : "gray"}>{c.status === "activa" ? "Activa" : "Inactiva"}</Badge>
                <form action={companyStatusAction}><input type="hidden" name="id" value={c.id} /><input type="hidden" name="status" value={c.status === "activa" ? "inactiva" : "activa"} />
                  <Button size="sm" variant="outline" type="submit">{c.status === "activa" ? "Desactivar" : "Activar"}</Button></form>
                <Button asChild size="sm" variant="secondary"><Link href={`/empresa/${c.id}`}>Abrir panel</Link></Button></div>
            </div></CardHeader>
            <CardContent className="space-y-5">
              <p className="text-sm">Código de registro vigente: <code className="rounded bg-gray-100 px-2 py-0.5 font-mono">{code?.code ?? "— (sin código activo)"}</code></p>
              <div><h3 className="text-sm font-semibold">Horas planificadas por periodo</h3>
                <p className="mb-2 text-sm text-ink-600">{(c.company_period_plans ?? []).sort((a: { period_year: number }, b: { period_year: number }) => a.period_year - b.period_year).map((p: { period_year: number; planned_hours: number }) => `${p.period_year}: ${p.planned_hours} h`).join(" · ") || "Sin planificación"}</p>
                <PlanForm companyId={c.id} period={year} /></div>
              <div><h3 className="text-sm font-semibold">Administradores de la empresa</h3>
                {c.company_admins?.length ? <Table><thead><tr><th>Nombre</th><th>Correo</th><th>Estado</th><th><span className="sr-only">Acción</span></th></tr></thead><tbody>
                  {c.company_admins.map((a: { user_id: string; active: boolean; profiles: { first_names: string; last_names: string; email: string } | { first_names: string; last_names: string; email: string }[] | null }) => { const p = Array.isArray(a.profiles) ? a.profiles[0] : a.profiles; return (
                    <tr key={a.user_id}><td>{p?.first_names} {p?.last_names}</td><td>{p?.email}</td><td><Badge tone={a.active ? "green" : "gray"}>{a.active ? "Activo" : "Inactivo"}</Badge></td>
                      <td><form action={toggleAdminAction}><input type="hidden" name="company_id" value={c.id} /><input type="hidden" name="user_id" value={a.user_id} /><input type="hidden" name="active" value={String(!a.active)} />
                        <Button size="sm" variant="ghost" type="submit">{a.active ? "Desactivar" : "Activar"}</Button></form></td></tr>); })}
                </tbody></Table> : <p className="text-sm text-ink-600">Sin administradores asignados.</p>}
                <details className="mt-3 rounded-lg border p-3"><summary className="cursor-pointer text-sm font-semibold text-brand-700">Asignar o invitar administrador</summary><div className="mt-3"><AdminInviteForm companyId={c.id} /></div></details>
              </div>
            </CardContent></Card>
        );
      })}
    </div>
  );
}
