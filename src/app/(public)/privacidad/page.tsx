import { createClient } from "@/lib/supabase/server";
import { Markdown } from "@/components/markdown";
import { fmtDate } from "@/lib/time";
export const dynamic = "force-dynamic";
export const metadata = { title: "Aviso de privacidad" };

export default async function PrivacyPage() {
  const supabase = await createClient();
  const { data: n } = await supabase.from("privacy_notices").select("*").eq("is_current", true).maybeSingle();
  if (!n) return <div className="mx-auto max-w-3xl px-4 py-12">Aviso no disponible.</div>;
  return (
    <article className="mx-auto max-w-3xl px-4 py-12">
      <p className="text-xs font-semibold uppercase tracking-wider text-brand-500">Versión {n.version} · publicada el {fmtDate(n.published_at)}</p>
      <h1 className="mt-1 text-3xl font-bold">{n.title}</h1>
      <div className="mt-6 space-y-2 rounded-xl border border-gray-200 bg-gray-50 p-4 text-sm">
        <p>{n.controller_info}</p><p>{n.processor_info}</p>
      </div>
      <div className="mt-6"><Markdown>{n.content_md}</Markdown></div>
    </article>
  );
}
