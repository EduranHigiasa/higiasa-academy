import { verifyCode } from "@/lib/verify";
import { VerifyResultCard } from "@/components/verify-result";
export const dynamic = "force-dynamic";
export const metadata = { title: "Verificación de certificado" };
export default async function VerifyCodePage({ params }: { params: Promise<{ code: string }> }) {
  const code = decodeURIComponent((await params).code).trim().toUpperCase();
  const r = await verifyCode(code);
  return (
    <div className="mx-auto max-w-2xl px-4 py-12">
      <h1 className="mb-6 text-3xl font-bold">Verificación de certificado</h1>
      <VerifyResultCard r={r} code={code} />
    </div>
  );
}
