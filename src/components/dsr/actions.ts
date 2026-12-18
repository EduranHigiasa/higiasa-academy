"use server";
import { revalidatePath } from "next/cache";
import { createClient } from "@/lib/supabase/server";
import { dbMessage, done, fail, type ActionResult } from "@/lib/action";

/** La autorización (empresa responsable o superadministración, con MFA) se valida en la función de la base de datos. Queda en auditoría. */
export async function respondDsrAction(_: ActionResult, fd: FormData): Promise<ActionResult> {
  const id = String(fd.get("id") ?? ""), status = String(fd.get("status") ?? ""), response = String(fd.get("response") ?? "");
  if (!/^[0-9a-f-]{36}$/.test(id)) return fail("Solicitud inválida.");
  const supabase = await createClient();
  const { error } = await supabase.rpc("respond_data_request", { p_id: id, p_status: status, p_response: response });
  if (error) return fail(dbMessage(error));
  revalidatePath("/admin/solicitudes"); revalidatePath("/empresa", "layout");
  return done("Solicitud actualizada.");
}
