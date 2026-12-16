"use server";
import { createClient } from "@/lib/supabase/server";
import { dataRequestSchema, formToObject, zodErrors } from "@/lib/validation/schemas";
import { dbMessage, done, fail, type ActionResult } from "@/lib/action";

export async function dataRequestAction(_: ActionResult, fd: FormData): Promise<ActionResult> {
  const p = dataRequestSchema.safeParse(formToObject(fd));
  if (!p.success) return fail("Revise los campos.", zodErrors(p.error));
  const supabase = await createClient();
  const { data, error } = await supabase.rpc("submit_data_request", { p_full_name: p.data.full_name, p_email: p.data.email, p_type: p.data.request_type, p_details: p.data.details });
  if (error) return fail(dbMessage(error));
  return done(`Solicitud registrada con el número ${String(data).slice(0, 8).toUpperCase()}. Será atendida por la empresa responsable con apoyo de HIGIASA S.A.`);
}
