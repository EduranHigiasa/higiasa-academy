import { createClient } from "@/lib/supabase/server";
import { PageHeader, Table } from "@/components/ui/misc";
import { fmtDateTime } from "@/lib/time";

export const metadata = { title: "Auditoría" };
export default async function Audit({ searchParams }: { searchParams: Promise<{ entidad?: string; pagina?: string }> }) {
  const sp = await searchParams;
  const page = Math.max(1, Number(sp.pagina) || 1), size = 50;
  const supabase = await createClient();
  let q = supabase.from("audit_log").select("id,occurred_at,actor_id,actor_role,company_id,action,entity,entity_id,details,reason").order("id", { ascending: false }).range((page - 1) * size, page * size - 1);
  if (sp.entidad) q = q.eq("entity", sp.entidad);
  const { data } = await q;
  return (
    <div className="space-y-6">
      <PageHeader title="Registro de auditoría" description="Registro inalterable (solo inserción) de cambios y accesos sensibles." />
      <form className="flex gap-2"><label className="sr-only" htmlFor="entidad">Entidad</label><input id="entidad" name="entidad" defaultValue={sp.entidad} placeholder="Filtrar por entidad (p. ej. memberships)" className="h-10 w-72 rounded-lg border px-3 text-sm" /><button className="h-10 rounded-lg bg-brand-500 px-4 text-sm font-semibold text-white">Filtrar</button></form>
      <Table><thead><tr><th>Fecha</th><th>Acción</th><th>Entidad</th><th>Actor</th><th>Motivo</th><th>Detalle</th></tr></thead><tbody>
        {(data ?? []).map((a) => <tr key={a.id}><td className="whitespace-nowrap">{fmtDateTime(a.occurred_at)}</td><td>{a.action}</td><td>{a.entity}<br /><span className="font-mono text-xs text-ink-600">{a.entity_id?.slice(0, 8)}</span></td>
          <td className="font-mono text-xs">{a.actor_role ?? "—"}<br />{a.actor_id?.slice(0, 8) ?? "sistema"}</td><td>{a.reason ?? "—"}</td>
          <td><details><summary className="cursor-pointer text-xs text-brand-700">Ver</summary><pre className="max-w-md overflow-x-auto text-[11px]">{JSON.stringify(a.details, null, 1)}</pre></details></td></tr>)}
      </tbody></Table>
      <nav className="flex gap-3 text-sm" aria-label="Paginación">{page > 1 && <a className="underline" href={`?pagina=${page - 1}${sp.entidad ? `&entidad=${sp.entidad}` : ""}`}>Anterior</a>}{(data?.length ?? 0) === size && <a className="underline" href={`?pagina=${page + 1}${sp.entidad ? `&entidad=${sp.entidad}` : ""}`}>Siguiente</a>}</nav>
    </div>
  );
}
