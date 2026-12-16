import { redirect } from "next/navigation";
import { requireUser } from "@/lib/auth";
import { Logo } from "@/components/layout/logo";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { MfaClient } from "./mfa-client";
export const metadata = { title: "Verificación en dos pasos" };

export default async function MfaPage({ searchParams }: { searchParams: Promise<{ next?: string }> }) {
  const ctx = await requireUser();
  const sp = await searchParams;
  const next = sp.next && sp.next.startsWith("/") && !sp.next.startsWith("//") ? sp.next : "/mi";
  if (ctx.roles.mfa_ok && ctx.roles.require_mfa) redirect(next);
  return (
    <main id="contenido" className="mx-auto max-w-md px-4 py-10">
      <div className="mb-6"><Logo /></div>
      <Card>
        <CardHeader><CardTitle>Verificación en dos pasos</CardTitle>
          <CardDescription>Las cuentas de administración requieren autenticación multifactor (MFA) para acceder a datos de personas.</CardDescription></CardHeader>
        <CardContent><MfaClient next={next} /></CardContent>
      </Card>
    </main>
  );
}
