import "server-only";
import { createHash } from "node:crypto";
import { headers } from "next/headers";
import { createAdminClient } from "./supabase/admin";
import { summarizeUserAgent } from "./user-agent";

export type CurrentNotice = { id: string; version: string; title: string; effective_date: string | null; published_at: string; text: string; hash: string };
export type PrivacySettings = {
  processor_ruc: string | null; processor_address: string | null; processor_email: string | null; dpo_info: string | null;
  retention_years: number | null; hosting_region: string | null; transfer_mechanism: string | null; dsr_response_days: number | null;
};

export const PENDING = "[POR COMPLETAR]";

/** Aviso vigente con el texto exacto mostrado y su hash SHA-256 (calculado en la base de datos). */
export async function getCurrentNotice(): Promise<CurrentNotice | null> {
  const { data } = await createAdminClient().rpc("current_privacy_notice");
  return (data as CurrentNotice | null) ?? null;
}

export async function getPrivacySettings(): Promise<PrivacySettings> {
  const { data } = await createAdminClient().from("privacy_settings").select("*").eq("id", 1).maybeSingle();
  return (data ?? {}) as PrivacySettings;
}

/** Resumen en lenguaje claro para el cuadro de información (máximo 8 viñetas). */
export function noticeSummary(s: PrivacySettings): string[] {
  return [
    "Responsable: su empresa empleadora, la que le entregó el código de registro.",
    "Encargado: HIGIASA S.A., que opera la plataforma por cuenta de su empresa y no usa sus datos para fines propios.",
    "Datos: identificación, correo, cargo y área, y su avance, evaluaciones, horas y certificado. El sexo, solo si usted lo autoriza.",
    "Para qué: gestionar su capacitación obligatoria en igualdad salarial, emitir su certificado y permitir que su empleador reporte en el SUT.",
    "Base legal: la obligación legal de su empleador (Ley Orgánica para la Igualdad Salarial entre Mujeres y Hombres; AM MDT-2025-006, reformado por el AM MTDH-2026-049) y la relación laboral (art. 7 LOPDP). El dato de sexo, su consentimiento (art. 8 LOPDP).",
    `Hasta cuándo: ${s.retention_years ? `${s.retention_years} años` : `${PENDING} años`} desde el cierre del periodo de capacitación; luego se eliminan o anonimizan.`,
    `Dónde se alojan: en servidores de Vercel Inc. y Supabase Inc. en ${s.hosting_region ?? `${PENDING}: país o región`}. Es una transferencia internacional de datos.`,
    "Sus derechos: acceso, rectificación, actualización, eliminación, oposición, portabilidad y suspensión, en «Derechos del titular» o desde «Mi perfil».",
  ];
}

/** Metadatos mínimos de la solicitud: hash con sal de la IP (nunca la IP en claro) y navegador/sistema resumidos. */
export async function requestMeta(): Promise<{ ipHash: string; ua: string }> {
  const h = await headers();
  const ip = (h.get("x-forwarded-for")?.split(",")[0] ?? h.get("x-real-ip") ?? "desconocida").trim();
  const ipHash = createHash("sha256").update(`consent|${process.env.RATE_LIMIT_SALT ?? ""}|${ip}`).digest("hex");
  return { ipHash, ua: summarizeUserAgent(h.get("user-agent")) };
}
