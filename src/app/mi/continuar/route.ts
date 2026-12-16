import { NextResponse, type NextRequest } from "next/server";
import { cookies } from "next/headers";
import { createClient } from "@/lib/supabase/server";
import { MEMBERSHIP_COOKIE } from "@/lib/participant";

// "CONTINUAR MI CAPACITACIÓN": retoma la última lección o la siguiente actividad pendiente
export async function GET(req: NextRequest) {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  const url = req.nextUrl.clone(); url.search = "";
  if (!user) { url.pathname = "/ingresar"; return NextResponse.redirect(url); }
  const chosen = (await cookies()).get(MEMBERSHIP_COOKIE)?.value;
  const { data: ms } = await supabase.from("memberships").select("id,status").eq("user_id", user.id).order("period_year", { ascending: false }).order("created_at", { ascending: false });
  const m = ms?.find((x) => x.id === chosen) ?? ms?.find((x) => x.status !== "rechazado");
  if (!m) { url.pathname = "/mi"; return NextResponse.redirect(url); }
  const { data: rp } = await supabase.rpc("resume_point", { p_membership: m.id });
  const map: Record<string, string> = {
    lesson: `/mi/curso/leccion/${rp?.lesson_id}`, module_quiz: `/mi/curso/evaluacion/${rp?.module_id}`, final: "/mi/curso/evaluacion/final",
    survey: "/mi/curso/encuesta", done: "/mi/certificados",
  };
  url.pathname = map[rp?.type as string] ?? "/mi/curso";
  return NextResponse.redirect(url);
}
