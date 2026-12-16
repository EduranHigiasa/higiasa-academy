import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ResetForm } from "../../ingresar/form";
export const metadata = { title: "Nueva contraseña" };
export default function ResetPage() {
  return (
    <div className="mx-auto max-w-md px-4 py-12">
      <Card><CardHeader><CardTitle className="text-2xl">Crear nueva contraseña</CardTitle></CardHeader><CardContent><ResetForm /></CardContent></Card>
    </div>
  );
}
