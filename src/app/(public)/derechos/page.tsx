import { getContext } from "@/lib/auth";
import { DataRequestForm } from "./form";
export const metadata = { title: "Derechos del titular" };
export default async function RightsPage() {
  const { profile } = await getContext();
  return (
    <div className="mx-auto max-w-2xl px-4 py-12">
      <h1 className="text-3xl font-bold">Derechos del titular de datos</h1>
      <p className="mt-2 text-ink-600">Puede solicitar el acceso, rectificación, eliminación, oposición o portabilidad de sus datos personales. Su solicitud se registra y es atendida por su empresa (responsable del tratamiento) con apoyo de HIGIASA S.A. (encargado).</p>
      <div className="mt-6"><DataRequestForm name={profile ? `${profile.first_names} ${profile.last_names}` : undefined} email={profile?.email} /></div>
    </div>
  );
}
