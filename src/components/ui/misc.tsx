import * as React from "react";
import { cn } from "@/lib/utils";
import { AlertTriangle, CheckCircle2, Info, XCircle } from "lucide-react";

export function Badge({ className, tone = "gray", ...p }: React.HTMLAttributes<HTMLSpanElement> & { tone?: "gray" | "brand" | "green" | "yellow" | "red" | "blue" }) {
  const tones = {
    gray: "bg-gray-100 text-gray-800", brand: "bg-brand-50 text-brand-700 ring-1 ring-brand-100",
    green: "bg-green-50 text-green-800 ring-1 ring-green-200", yellow: "bg-amber-50 text-amber-900 ring-1 ring-amber-200",
    red: "bg-red-50 text-red-800 ring-1 ring-red-200", blue: "bg-sky-50 text-sky-800 ring-1 ring-sky-200",
  };
  return <span className={cn("inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-semibold", tones[tone], className)} {...p} />;
}

export function Progress({ value, label, className }: { value: number; label: string; className?: string }) {
  const v = Math.max(0, Math.min(100, Math.round(value)));
  return (
    <div className={cn("w-full", className)}>
      <div role="progressbar" aria-valuenow={v} aria-valuemin={0} aria-valuemax={100} aria-label={label}
        className="h-2.5 w-full overflow-hidden rounded-full bg-gray-100">
        <div className="h-full rounded-full bg-brand-500 transition-all" style={{ width: `${v}%` }} />
      </div>
    </div>
  );
}

export function Alert({ tone = "info", title, children, className }: { tone?: "info" | "success" | "warning" | "error"; title?: string; children?: React.ReactNode; className?: string }) {
  const map = {
    info: ["bg-sky-50 border-sky-200 text-sky-900", Info], success: ["bg-green-50 border-green-200 text-green-900", CheckCircle2],
    warning: ["bg-amber-50 border-amber-200 text-amber-950", AlertTriangle], error: ["bg-red-50 border-red-200 text-red-900", XCircle],
  } as const;
  const [cls, Icon] = map[tone];
  return (
    <div role={tone === "error" ? "alert" : "status"} className={cn("flex gap-3 rounded-xl border p-3.5 text-sm", cls, className)}>
      <Icon className="mt-0.5 size-4 shrink-0" aria-hidden />
      <div>{title && <p className="font-semibold">{title}</p>}{children && <div className={title ? "mt-0.5" : ""}>{children}</div>}</div>
    </div>
  );
}

/** Distingue requisito legal de política interna, como exige la especificación. */
export function RequirementBadge({ kind }: { kind: "legal" | "interna" | "pendiente" }) {
  if (kind === "legal") return <Badge tone="blue" title="Requisito establecido en la normativa">Requisito legal</Badge>;
  if (kind === "pendiente") return <Badge tone="yellow" title="Pendiente de validación jurídica">Pendiente de validación jurídica</Badge>;
  return <Badge tone="gray" title="Política interna configurable; no es un requisito legal">Política interna</Badge>;
}

export function TrafficLight({ value }: { value: string }) {
  const map: Record<string, [string, string]> = {
    verde: ["bg-green-600", "Verde · cumple"], amarillo: ["bg-amber-400", "Amarillo · en curso"], rojo: ["bg-red-600", "Rojo · no cumple"],
  };
  const [c, l] = map[value] ?? ["bg-gray-400", value];
  return <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-ink-700"><span className={cn("size-2.5 rounded-full", c)} aria-hidden />{l}</span>;
}

export function PageHeader({ title, description, actions, eyebrow }: { title: string; description?: React.ReactNode; actions?: React.ReactNode; eyebrow?: string }) {
  return (
    <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
      <div>
        {eyebrow && <p className="text-xs font-semibold uppercase tracking-wider text-brand-500">{eyebrow}</p>}
        <h1 className="text-2xl font-bold text-ink-900 sm:text-3xl">{title}</h1>
        {description && <div className="mt-1 max-w-3xl text-sm text-ink-600">{description}</div>}
      </div>
      {actions && <div className="flex flex-wrap gap-2">{actions}</div>}
    </div>
  );
}

export function Stat({ label, value, hint, icon }: { label: string; value: React.ReactNode; hint?: React.ReactNode; icon?: React.ReactNode }) {
  return (
    <div className="rounded-2xl border border-gray-200/80 bg-white p-4 shadow-[0_1px_3px_rgba(16,24,40,.06)]">
      <div className="flex items-center justify-between text-xs font-medium text-ink-600">{label}{icon && <span className="text-brand-500 [&_svg]:size-4">{icon}</span>}</div>
      <div className="mt-1 text-2xl font-bold text-ink-900 font-display">{value}</div>
      {hint && <div className="mt-0.5 text-xs text-ink-600">{hint}</div>}
    </div>
  );
}

export function EmptyState({ title, children }: { title: string; children?: React.ReactNode }) {
  return <div className="rounded-2xl border border-dashed border-gray-300 p-8 text-center text-sm text-ink-600"><p className="font-semibold text-ink-700">{title}</p>{children}</div>;
}

export function Table({ children, caption }: { children: React.ReactNode; caption?: string }) {
  return (
    <div className="overflow-x-auto rounded-xl border border-gray-200">
      <table className="w-full text-left text-sm [&_th]:bg-gray-50 [&_th]:px-3 [&_th]:py-2.5 [&_th]:text-xs [&_th]:font-semibold [&_th]:uppercase [&_th]:tracking-wide [&_th]:text-ink-600 [&_td]:border-t [&_td]:border-gray-100 [&_td]:px-3 [&_td]:py-2.5 [&_td]:align-top">
        {caption && <caption className="sr-only">{caption}</caption>}
        {children}
      </table>
    </div>
  );
}
