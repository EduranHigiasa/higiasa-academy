"use server";
import { createClient } from "@/lib/supabase/server";
import { dataRequestSchema, dsrLookupSchema, formToObject, zodErrors } from "@/lib/validation/schemas";
import { dbMessage, done, fail, type ActionResult } from "@/lib/action";
import { DSR_STATUS, DSR_TYPES } from "@/lib/labels";
import { fmtDate } from "@/lib/time";

export async function dataRequestAction(_: ActionResult, fd: FormData): Promise<ActionResult> {
  const p = dataRequestSchema.safeParse(formToObject(fd));
  if (!p.success) return fail("Revise los campos.", zodErrors(p.error));
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  const { data, error } = await supabase.rpc("submit_data_request", {
    p_full_name: p.data.full_name, p_email: p.data.email, p_type: p.data.request_type, p_details: p.data.details,
    p_company_code: p.data.company_code, p_company: user && p.data.company_id ? p.data.company_id : null,
    p_site_url: process.env.NEXT_PUBLIC_SITE_URL ?? "",
  });
  if (error) return fail(dbMessage(error), error.message.includes("código") ? { company_code: error.message } : undefined);
  const r = data as { request_number: string; status: string };
  if (r.status === "pendiente_confirmacion") {
    return done(`Solicitud ${r.request_number} registrada. Para verificar su identidad, le enviamos un enlace de confirmación a ${p.data.email}. La solicitud solo se tramita cuando usted la confirma (el enlace vence en 48 horas).`, r);
  }
  return done(`Solicitud ${r.request_number} recibida. Fue enviada al administrador de su empresa (responsable del tratamiento), con copia a HIGIASA S.A. Puede consultar su estado en «Mi perfil» o en «Consultar el estado de una solicitud».`, r);
}

export async function dsrStatusAction(_: ActionResult, fd: FormData): Promise<ActionResult> {
  const p = dsrLookupSchema.safeParse(formToObject(fd));
  if (!p.success) return fail("Revise los campos.", zodErrors(p.error));
  const supabase = await createClient();
  const { data, error } = await supabase.rpc("data_request_status", { p_number: p.data.request_number, p_email: p.data.email });
  if (error) return fail(dbMessage(error));
  if (!data) return fail("No encontramos una solicitud con ese número y correo.");
  const r = data as { request_number: string; status: string; request_type: string; created_at: string; due_date: string | null; response: string | null };
  return done(`Solicitud ${r.request_number} (${DSR_TYPES[r.request_type]}): ${DSR_STATUS[r.status]}. Presentada el ${fmtDate(r.created_at)}.${r.response ? ` Respuesta: ${r.response}` : ""}`, r);
}

export async function confirmDsrAction(_: ActionResult, fd: FormData): Promise<ActionResult> {
  const token = String(fd.get("token") ?? "");
  if (!/^[0-9a-f]{48}$/.test(token)) return fail("El enlace no es válido.");
  const supabase = await createClient();
  const { data, error } = await supabase.rpc("confirm_data_request", { p_token: token });
  if (error) return fail(dbMessage(error));
  const r = data as { request_number: string };
  return done(`Solicitud ${r.request_number} confirmada. Estado: Recibida. Fue enviada al administrador de su empresa, con copia a HIGIASA S.A.`, r);
}
