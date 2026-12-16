"use server";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";

export async function signOut() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (user) await supabase.rpc("log_access", { p_action: "cierre_sesion", p_entity: "sesion", p_entity_id: user.id });
  await supabase.auth.signOut();
  redirect("/");
}
