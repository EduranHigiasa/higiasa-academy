import "server-only";
import { createHash } from "node:crypto";
import { headers } from "next/headers";
import { createAdminClient } from "./supabase/admin";

export type VerifyResult = { rate_limited?: boolean; found?: boolean; full_name?: string; course_title?: string; hours?: number; issued_on?: string; end_date?: string; status?: string; code?: string };

/** Verificación pública con límite de consultas por IP (la IP se guarda solo como hash con sal). */
export async function verifyCode(code: string): Promise<VerifyResult> {
  const h = await headers();
  const ip = (h.get("x-forwarded-for")?.split(",")[0] ?? h.get("x-real-ip") ?? "desconocida").trim();
  const ipHash = createHash("sha256").update(`${process.env.RATE_LIMIT_SALT ?? ""}|${ip}`).digest("hex");
  const { data, error } = await createAdminClient().rpc("verify_certificate", { p_code: code.slice(0, 40), p_ip_hash: ipHash });
  if (error) return { found: false };
  return data as VerifyResult;
}
