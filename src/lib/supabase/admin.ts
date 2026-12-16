import "server-only";
import { createClient } from "@supabase/supabase-js";

/**
 * Cliente con clave de servicio (omite RLS). Uso EXCLUSIVO en el servidor y solo para:
 * registro (validación previa y alta), verificación pública con límite por IP, invitaciones y archivos.
 * Cada uso debe verificar la autorización antes.
 */
export function createAdminClient() {
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!key) throw new Error("Falta SUPABASE_SERVICE_ROLE_KEY");
  return createClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, key, { auth: { persistSession: false, autoRefreshToken: false } });
}
