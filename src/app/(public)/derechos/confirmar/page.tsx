import { ConfirmDsrForm } from "../form";
export const dynamic = "force-dynamic";
export const metadata = { title: "Confirmar solicitud de derechos" };
export default async function ConfirmPage({ searchParams }: { searchParams: Promise<{ token?: string }> }) {
  const token = ((await searchParams).token ?? "").trim();
  return (
    <div className="mx-auto max-w-xl px-4 py-12">
      <h1 className="text-2xl font-bold">Confirmar su solicitud</h1>
      <p className="mt-2 text-ink-600">Al confirmar, verificamos que usted es titular del correo indicado y la solicitud pasa a trámite.</p>
      <div className="mt-6">{/^[0-9a-f]{48}$/.test(token) ? <ConfirmDsrForm token={token} /> : <p className="text-sm text-red-800">El enlace no es válido.</p>}</div>
    </div>
  );
}
