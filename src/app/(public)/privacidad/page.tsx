import { getContext } from "@/lib/auth";
import { getCurrentNotice } from "@/lib/privacy";
import { Markdown } from "@/components/markdown";
import { fmtDate } from "@/lib/time";
export const dynamic = "force-dynamic";
export const metadata = { title: "Aviso de protección de datos personales" };

export default async function PrivacyPage() {
  const [n, ctx] = await Promise.all([getCurrentNotice(), getContext()]);
  if (!n) return <div className="mx-auto max-w-3xl px-4 py-12">Aviso no disponible.</div>;
  // Con sesión iniciada: datos de la empresa responsable (numeral 1)
  const { data: controllers } = ctx.user ? await ctx.supabase.rpc("my_privacy_controllers") : { data: null };
  // El texto mostrado es exactamente el que se resume con el hash (encabezado + cuerpo)
  const [header, ...rest] = n.text.split("\n\n");
  const body = rest.join("\n\n");
  return (
    <article className="mx-auto max-w-3xl px-4 py-12">
      <p className="text-xs font-semibold uppercase tracking-wider text-brand-700">Versión {n.version} · Vigente desde {n.effective_date ? fmtDate(n.effective_date) : "[POR COMPLETAR: fecha]"}</p>
      <h1 className="mt-1 text-3xl font-bold">Aviso de protección de datos personales</h1>
      <p className="mt-1 text-ink-700">HIGIASA ACADEMY – Capacitación en Igualdad Salarial</p>
      <p className="sr-only">{header}</p>
      {controllers && (controllers as unknown[]).length > 0 && (
        <section aria-label="Su empresa responsable" className="mt-6 space-y-2 rounded-xl border border-gray-200 bg-gray-50 p-4 text-sm" data-testid="controller-info">
          <p className="font-semibold">Responsable del tratamiento de sus datos:</p>
          {(controllers as { legal_name: string; ruc: string; address: string | null; privacy_email: string | null }[]).map((c) => (
            <p key={c.ruc}>{c.legal_name} · RUC {c.ruc} · Dirección: {c.address ?? "[POR COMPLETAR]"} · Correo de protección de datos: {c.privacy_email ?? "[POR COMPLETAR]"}</p>
          ))}
        </section>
      )}
      <div className="mt-6"><Markdown>{body}</Markdown></div>
      <p className="mt-8 break-all text-xs text-ink-600">Huella del texto (SHA-256): <span className="font-mono">{n.hash}</span></p>
    </article>
  );
}
