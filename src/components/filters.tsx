import { CONDITION_LABELS } from "@/lib/labels";
import type { Filters, MatrixRow } from "@/lib/company";

export function FilterBar({ f, periods, all, extra }: { f: Filters; periods: number[]; all?: MatrixRow[]; extra?: React.ReactNode }) {
  const areas = [...new Set((all ?? []).map((r) => r.department))].sort();
  const cargos = [...new Set((all ?? []).map((r) => r.job_position))].sort();
  const sel = "rounded-lg border border-gray-300 bg-white px-2.5 py-2 text-sm";
  return (
    <form method="get" className="mb-5 flex flex-wrap items-end gap-2 rounded-2xl border border-gray-200 bg-white p-3" aria-label="Filtros">
      <label className="text-xs font-semibold">Periodo<select name="periodo" defaultValue={f.periodo} className={`${sel} mt-1 block`}>{periods.map((p) => <option key={p}>{p}</option>)}</select></label>
      {all && <>
        <label className="text-xs font-semibold">Área<select name="area" defaultValue={f.area ?? ""} className={`${sel} mt-1 block`}><option value="">Todas</option>{areas.map((a) => <option key={a}>{a}</option>)}</select></label>
        <label className="text-xs font-semibold">Cargo<select name="cargo" defaultValue={f.cargo ?? ""} className={`${sel} mt-1 block max-w-48`}><option value="">Todos</option>{cargos.map((a) => <option key={a}>{a}</option>)}</select></label>
        <label className="text-xs font-semibold">Condición<select name="condicion" defaultValue={f.condicion ?? ""} className={`${sel} mt-1 block`}><option value="">Todas</option>{Object.entries(CONDITION_LABELS).map(([k, v]) => <option key={k} value={k}>{v}</option>)}</select></label>
      </>}
      {extra}
      <button type="submit" className="h-9 rounded-lg bg-brand-500 px-3 text-sm font-semibold text-white hover:bg-brand-600">Aplicar</button>
    </form>
  );
}
export function qs(f: Filters) {
  const p = new URLSearchParams({ periodo: String(f.periodo) });
  if (f.area) p.set("area", f.area); if (f.cargo) p.set("cargo", f.cargo); if (f.condicion) p.set("condicion", f.condicion);
  return p.toString();
}
