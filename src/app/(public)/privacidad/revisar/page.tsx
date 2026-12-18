import { redirect } from "next/navigation";
import { getContext, homeFor, privacyReviewNeeded } from "@/lib/auth";
import { getCurrentNotice, getPrivacySettings, noticeSummary } from "@/lib/privacy";
import { ReviewNotice } from "./review";
export const dynamic = "force-dynamic";
export const metadata = { title: "Revisión del aviso de protección de datos" };

export default async function ReviewPage() {
  const ctx = await getContext();
  if (!ctx.user || !ctx.profile) redirect("/ingresar");
  if (!(await privacyReviewNeeded())) redirect(homeFor(ctx.roles));
  const [notice, settings, { data: period }, { data: sexData }] = await Promise.all([
    getCurrentNotice(), getPrivacySettings(), ctx.supabase.rpc("current_period"), ctx.supabase.rpc("my_sex_data"),
  ]);
  if (!notice) redirect(homeFor(ctx.roles));
  const current = ((sexData ?? []) as { period_year: number; consent: boolean }[]).filter((r) => r.period_year === Number(period));
  const sexAlreadyAuthorized = current.length > 0 && current.every((r) => r.consent);
  return (
    <div className="mx-auto max-w-2xl px-4 py-12">
      <h1 className="text-2xl font-bold">Nueva versión del aviso de protección de datos</h1>
      <p className="mt-2 text-ink-600">Publicamos la versión {notice.version} del Aviso de Protección de Datos Personales. Para continuar, revise la información. Su avance en el curso se conserva.</p>
      <ReviewNotice version={notice.version} hash={notice.hash} summary={noticeSummary(settings)} sexAlreadyAuthorized={sexAlreadyAuthorized} hasCompany={current.length > 0} />
    </div>
  );
}
