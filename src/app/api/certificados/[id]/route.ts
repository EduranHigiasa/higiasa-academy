import { NextResponse, type NextRequest } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { certificatePdf, type CertificateRow } from "@/lib/pdf/certificate";

// Descarga del certificado en PDF. El acceso se controla por RLS (titular o administrador de la empresa).
export async function GET(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  if (!/^[0-9a-f-]{36}$/.test(id)) return NextResponse.json({ error: "No encontrado" }, { status: 404 });
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return NextResponse.json({ error: "No autenticado" }, { status: 401 });
  const { data: c } = await supabase.from("certificates").select("*").eq("id", id).maybeSingle();
  if (!c) return NextResponse.json({ error: "No encontrado" }, { status: 404 });
  await supabase.rpc("log_access", { p_action: "descarga", p_entity: "certificates", p_entity_id: id, p_company: c.company_id });
  const site = process.env.NEXT_PUBLIC_SITE_URL || req.nextUrl.origin;
  const bytes = await certificatePdf(c as CertificateRow, site);
  return new NextResponse(new Uint8Array(bytes), {
    headers: { "content-type": "application/pdf", "content-disposition": `attachment; filename="certificado-${c.code}.pdf"`, "cache-control": "private, no-store" },
  });
}
