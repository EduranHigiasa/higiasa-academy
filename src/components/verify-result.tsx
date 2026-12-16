import { CheckCircle2, ShieldAlert, XCircle } from "lucide-react";
import type { VerifyResult } from "@/lib/verify";
import { fmtDate, fmtHours } from "@/lib/time";

export function VerifyResultCard({ r, code }: { r: VerifyResult; code: string }) {
  if (r.rate_limited) return <div role="alert" data-testid="verify-result" className="rounded-2xl border border-amber-200 bg-amber-50 p-5 text-amber-950"><ShieldAlert className="mb-2" aria-hidden />Demasiadas consultas desde su conexión. Intente nuevamente en unos minutos.</div>;
  if (!r.found) return <div role="alert" data-testid="verify-result" className="rounded-2xl border border-red-200 bg-red-50 p-5 text-red-900"><XCircle className="mb-2" aria-hidden />No existe un certificado con el código <strong>{code}</strong>.</div>;
  const valid = r.status === "valido";
  return (
    <div className={`rounded-2xl border p-6 ${valid ? "border-green-200 bg-green-50" : "border-red-200 bg-red-50"}`} data-testid="verify-result">
      <div className="flex items-center gap-2 text-lg font-bold">
        {valid ? <CheckCircle2 className="text-green-700" aria-hidden /> : <XCircle className="text-red-700" aria-hidden />}
        Certificado {valid ? "VÁLIDO" : "REVOCADO"}
      </div>
      <dl className="mt-4 grid gap-3 text-sm sm:grid-cols-2">
        <div><dt className="text-ink-600">Nombre</dt><dd className="font-semibold">{r.full_name}</dd></div>
        <div><dt className="text-ink-600">Curso</dt><dd className="font-semibold">{r.course_title}</dd></div>
        <div><dt className="text-ink-600">Horas acreditadas</dt><dd className="font-semibold">{fmtHours(r.hours)}</dd></div>
        <div><dt className="text-ink-600">Fecha</dt><dd className="font-semibold">{fmtDate(r.end_date ?? r.issued_on)}</dd></div>
        <div className="sm:col-span-2"><dt className="text-ink-600">Código</dt><dd className="font-mono font-semibold">{r.code}</dd></div>
      </dl>
      <p className="mt-4 text-xs text-ink-600">Este certificado acredita la participación en una capacitación del empleador. No constituye certificación del Ministerio de Trabajo y Desarrollo Humano.</p>
    </div>
  );
}
