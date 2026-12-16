import { NextResponse, type NextRequest } from "next/server";
import type { EmailOtpType } from "@supabase/supabase-js";
import { createClient } from "@/lib/supabase/server";

const TYPES: EmailOtpType[] = ["signup", "recovery", "invite", "email", "email_change", "magiclink"];
function safeNext(n: string | null) { return n && n.startsWith("/") && !n.startsWith("//") ? n : "/mi"; }

// Confirmación de correo, recuperación e invitaciones mediante token_hash (funciona desde cualquier dispositivo)
export async function GET(req: NextRequest) {
  const url = req.nextUrl;
  const tokenHash = url.searchParams.get("token_hash");
  const type = url.searchParams.get("type") as EmailOtpType | null;
  const code = url.searchParams.get("code");
  const next = safeNext(url.searchParams.get("next"));
  const supabase = await createClient();
  let ok = false;
  if (tokenHash && type && TYPES.includes(type)) {
    const { error } = await supabase.auth.verifyOtp({ type, token_hash: tokenHash });
    ok = !error;
  } else if (code) {
    const { error } = await supabase.auth.exchangeCodeForSession(code);
    ok = !error;
  }
  const dest = url.clone();
  dest.search = "";
  if (ok) { dest.pathname = next; if (type === "signup") dest.searchParams.set("bienvenida", "1"); }
  else { dest.pathname = "/ingresar"; dest.searchParams.set("error", "enlace"); }
  return NextResponse.redirect(dest);
}
