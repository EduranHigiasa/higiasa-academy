import { getContext } from "@/lib/auth";
import { DataRequestForm, DsrStatusForm } from "./form";
export const dynamic = "force-dynamic";
export const metadata = { title: "Derechos del titular" };
export default async function RightsPage() {
  const { profile, supabase, user } = await getContext();
  const { data: ms } = user ? await supabase.from("memberships").select("company_id,companies(legal_name)").eq("user_id", user.id) : { data: null };
  const companies = [...new Map(((ms ?? []) as unknown as { company_id: string; companies: { legal_name: string } | null }[])
    .map((m) => [m.company_id, { id: m.company_id, name: m.companies?.legal_name ?? "Empresa" }])).values()];
  return (
    <div className="mx-auto max-w-2xl px-4 py-12">
      <h1 className="text-3xl font-bold">Derechos del titular de datos</h1>
      <p className="mt-2 text-ink-600">Puede ejercer los derechos de acceso, rectificación y actualización, eliminación, oposición, portabilidad, suspensión del tratamiento y a no ser objeto de decisiones basadas únicamente en valoraciones automatizadas, y revocar su autorización del dato de sexo. Su solicitud recibe un número y se envía al administrador de su empresa (responsable del tratamiento), con copia a HIGIASA S.A. (encargado).</p>
      {!user && <p className="mt-2 text-sm text-ink-700">Si no ha iniciado sesión, le enviaremos un enlace al correo indicado para confirmar su identidad. La solicitud solo se tramita cuando usted la confirma.</p>}
      <div className="mt-6"><DataRequestForm name={profile ? `${profile.first_names} ${profile.last_names}` : undefined} email={profile?.email} companies={companies} /></div>
      <section className="mt-10 border-t border-gray-200 pt-6" aria-labelledby="estado-title">
        <h2 id="estado-title" className="text-xl font-bold">Consultar el estado de una solicitud</h2>
        <p className="mt-1 text-sm text-ink-600">Estados: recibida, en trámite, respondida.</p>
        <div className="mt-4"><DsrStatusForm /></div>
      </section>
    </div>
  );
}
