import { NextResponse, type NextRequest } from "next/server";
import { createClient } from "@/lib/supabase/server";

/** Evidencia de consentimiento de un titular específico (solo superadministración con MFA; queda en auditoría). */
export async function GET(req: NextRequest) {
  const q = (req.nextUrl.searchParams.get("q") ?? "").trim().slice(0, 200);
  if (q.length < 3) return NextResponse.json({ error: "Indique el correo o la identificación del titular" }, { status: 400 });
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return NextResponse.json({ error: "No autenticado" }, { status: 401 });
  // consent_evidence valida is_superadmin() (exige AAL2) y registra la exportación en auditoría
  const { data, error } = await supabase.rpc("consent_evidence", { p_query: q });
  if (error) return NextResponse.json({ error: "No autorizado" }, { status: 403 });
  if (!data) return NextResponse.json({ error: "No se encontró un titular con ese dato" }, { status: 404 });
  const name = `evidencia-consentimiento-${String((data as { titular: { id: string } }).titular.id).slice(0, 8)}.json`;
  return new NextResponse(JSON.stringify(data, null, 2), {
    headers: { "Content-Type": "application/json; charset=utf-8", "Content-Disposition": `attachment; filename="${name}"`, "Cache-Control": "no-store" },
  });
}
