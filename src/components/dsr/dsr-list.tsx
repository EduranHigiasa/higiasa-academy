import { Badge, EmptyState } from "@/components/ui/misc";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { DSR_STATUS, DSR_TYPES } from "@/lib/labels";
import { daysUntil, fmtDate, fmtDateTime } from "@/lib/time";
import { cn } from "@/lib/utils";
import { RespondDsrForm } from "./respond-form";

export type DsrRow = {
  id: string; request_number: string; full_name: string; email: string; request_type: string; details: string; status: string;
  response: string | null; created_at: string; confirmed_at: string | null; resolved_at: string | null; due_date: string | null; company_id: string | null;
};

/** Semáforo del plazo de respuesta (configurable por la superadministración) */
export function DueLight({ r }: { r: Pick<DsrRow, "status" | "due_date"> }) {
  if (["respondida", "rechazada"].includes(r.status)) return <span className="text-xs text-ink-600">Cerrada</span>;
  if (r.status === "pendiente_confirmacion") return <span className="text-xs text-ink-600">Esperando confirmación del titular</span>;
  if (!r.due_date) return <Badge tone="yellow">Plazo [POR COMPLETAR]</Badge>;
  const d = daysUntil(r.due_date);
  const [color, text] = d < 0 ? ["bg-red-600", `Vencida hace ${-d} día(s)`] : d <= 3 ? ["bg-amber-400", `${d} día(s) restantes`] : ["bg-green-600", `${d} día(s) restantes`];
  return <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-ink-800" data-testid="dsr-due"><span className={cn("size-2.5 rounded-full", color)} aria-hidden />{text} · vence {fmtDate(r.due_date)}</span>;
}

export function DsrList({ rows, companyNames }: { rows: DsrRow[]; companyNames?: Map<string, string> }) {
  if (rows.length === 0) return <EmptyState title="Sin solicitudes" />;
  return (
    <div className="space-y-4">
      {rows.map((d) => (
        <Card key={d.id} data-testid="dsr-card">
          <CardHeader>
            <div className="flex flex-wrap items-start justify-between gap-2">
              <CardTitle><span className="font-mono">{d.request_number}</span> · {DSR_TYPES[d.request_type] ?? d.request_type}</CardTitle>
              <Badge tone={d.status === "respondida" ? "green" : d.status === "rechazada" ? "red" : "yellow"}>{DSR_STATUS[d.status] ?? d.status}</Badge>
            </div>
            <CardDescription>
              {d.full_name} · {d.email}{companyNames && d.company_id ? ` · ${companyNames.get(d.company_id) ?? ""}` : ""} · Recibida {fmtDateTime(d.confirmed_at ?? d.created_at)}
              {d.resolved_at ? ` · Cerrada ${fmtDateTime(d.resolved_at)}` : ""}
            </CardDescription>
            <DueLight r={d} />
          </CardHeader>
          <CardContent className="space-y-3">
            <p className="whitespace-pre-wrap text-sm">{d.details}</p>
            {d.status !== "pendiente_confirmacion" && <RespondDsrForm id={d.id} status={d.status} response={d.response} />}
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
