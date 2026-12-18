import Link from "next/link";
import { getCurrentNotice, getPrivacySettings, noticeSummary } from "@/lib/privacy";
import { RegistrationForm } from "./form";
export const dynamic = "force-dynamic";
export const metadata = { title: "Registro" };

export default async function RegisterPage() {
  const [notice, settings] = await Promise.all([getCurrentNotice(), getPrivacySettings()]);
  return (
    <div className="mx-auto max-w-3xl px-4 py-10">
      <h1 className="text-3xl font-bold">Registro de participante</h1>
      <p className="mt-2 text-ink-600">Use el código de registro de su empresa. ¿Ya tiene cuenta? <Link href="/ingresar" className="font-semibold text-brand-600 underline">Ingrese aquí</Link>.</p>
      <div className="mt-8">{notice
        ? <RegistrationForm privacyVersion={notice.version} noticeHash={notice.hash} summary={noticeSummary(settings)} />
        : <p>El registro no está disponible: falta el aviso de protección de datos vigente.</p>}</div>
    </div>
  );
}
