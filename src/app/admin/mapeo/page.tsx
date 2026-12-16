import { createClient } from "@/lib/supabase/server";
import { PageHeader, Alert } from "@/components/ui/misc";
import { MappingForm } from "../forms";

export const metadata = { title: "Mapeo de columnas" };
export default async function Mapping() {
  const supabase = await createClient();
  const { data } = await supabase.from("sut_column_mappings").select("id,field_key,column_label,position,enabled").eq("export_key", "matriz_participantes").order("position");
  return (
    <div className="space-y-6">
      <PageHeader title="Mapeo de columnas de la matriz" description="Configure etiquetas, orden e inclusión de columnas del archivo exportado." />
      <Alert tone="warning" title="Insumo, no integración">La matriz es un insumo para que la empresa complete su reporte. Los campos oficiales del SUT están PENDIENTES DE VALIDACIÓN; la plataforma no declara compatibilidad con el SUT ni solicita sus credenciales.</Alert>
      <MappingForm rows={data ?? []} />
    </div>
  );
}
