import { verifyCode } from "@/lib/verify";
import { VerifyResultCard } from "@/components/verify-result";
import { Button } from "@/components/ui/button";
export const dynamic = "force-dynamic";
export const metadata = { title: "Verificar certificado" };

export default async function VerifyPage({ searchParams }: { searchParams: Promise<{ codigo?: string }> }) {
  const code = ((await searchParams).codigo ?? "").trim().toUpperCase();
  const result = code ? await verifyCode(code) : null;
  return (
    <div className="mx-auto max-w-2xl px-4 py-12">
      <h1 className="text-3xl font-bold">Verificar un certificado</h1>
      <p className="mt-2 text-ink-600">Ingrese el código impreso en el certificado o escanee su código QR.</p>
      <p className="mt-2 text-sm text-ink-700" data-testid="verify-scope">Al verificar se mostrarán únicamente: nombre del participante, curso, horas acreditadas, fecha de emisión y estado del certificado.</p>
      <form className="mt-6 flex gap-2" method="get" role="search">
        <label htmlFor="codigo" className="sr-only">Código del certificado</label>
        <input id="codigo" name="codigo" defaultValue={code} required maxLength={40} placeholder="HA-2026-XXXXXXXXXX"
          className="block w-full rounded-xl border border-gray-300 px-3 py-2.5 font-mono uppercase focus:border-brand-500 focus:outline-none focus:ring-2 focus:ring-brand-200" />
        <Button type="submit">Verificar</Button>
      </form>
      {result && <div className="mt-6"><VerifyResultCard r={result} code={code} /></div>}
    </div>
  );
}
