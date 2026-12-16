import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { ForgotForm } from "../ingresar/form";
export const metadata = { title: "Recuperar contraseña" };
export default function ForgotPage() {
  return (
    <div className="mx-auto max-w-md px-4 py-12">
      <Card><CardHeader><CardTitle className="text-2xl">Recuperar contraseña</CardTitle><CardDescription>Le enviaremos un enlace a su correo.</CardDescription></CardHeader>
        <CardContent><ForgotForm /></CardContent></Card>
    </div>
  );
}
