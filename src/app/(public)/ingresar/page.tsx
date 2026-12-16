import Link from "next/link";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Alert } from "@/components/ui/misc";
import { LoginForm } from "./form";
export const metadata = { title: "Ingresar" };

export default async function LoginPage({ searchParams }: { searchParams: Promise<{ next?: string; error?: string }> }) {
  const sp = await searchParams;
  return (
    <div className="mx-auto max-w-md px-4 py-12">
      <Card>
        <CardHeader><CardTitle className="text-2xl">Ingresar</CardTitle></CardHeader>
        <CardContent className="space-y-4">
          {sp.error === "enlace" && <Alert tone="error">El enlace no es válido o expiró. Solicite uno nuevo.</Alert>}
          <LoginForm next={sp.next} />
          <div className="flex justify-between text-sm">
            <Link href="/recuperar" className="text-brand-600 hover:underline">¿Olvidó su contraseña?</Link>
            <Link href="/registro" className="text-brand-600 hover:underline">Registrarme</Link>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
