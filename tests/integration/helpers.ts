import { config } from "dotenv";
import { createClient, type SupabaseClient } from "@supabase/supabase-js";
import { totp } from "../totp";
import { existsSync, readFileSync, writeFileSync, mkdirSync } from "node:fs";

config({ path: ".env.local", quiet: true });
export const URL = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const ANON = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!;
const SERVICE = process.env.SUPABASE_SERVICE_ROLE_KEY!;
export const PASSWORD = "Demo#Higiasa2026";
const opts = { auth: { persistSession: false, autoRefreshToken: false } };

export const PETRO = "11111111-1111-4111-8111-111111111111";
export const METAL = "22222222-2222-4222-8222-222222222222";
export const COURSE = "c0000000-0000-4000-8000-000000000001";
export const mem = (k: number) => `bbbbbbbb-0000-4000-8000-${String(k).padStart(12, "0")}`;
export const uid = (k: number) => `aaaaaaaa-0000-4000-8000-0000000001${String(k).padStart(2, "0")}`;
export const SUPER = "superadmin@higiasa-academy.test";
export const ADMIN_PETRO = "admin.petroandes@higiasa-academy.test";
export const ADMIN_METAL = "admin.metalmecanica@higiasa-academy.test";
export const participant = (k: number) => `participante${k}@higiasa-academy.test`;

export const anon = () => createClient(URL, ANON, opts);
export const service = () => createClient(URL, SERVICE, opts);

export async function signIn(email: string, password = PASSWORD): Promise<SupabaseClient> {
  const c = anon();
  const { error } = await c.auth.signInWithPassword({ email, password });
  if (error) throw new Error(`login ${email}: ${error.message}`);
  return c;
}

/** Inicia sesión y eleva a AAL2 con TOTP (inscribe el factor si no existe). */
export async function signInMfa(email: string): Promise<SupabaseClient> {
  const c = await signIn(email);
  const { data: f } = await c.auth.mfa.listFactors();
  let factor = f?.totp.find((x) => x.status === "verified");
  let secret = secrets.get(email);
  if (!factor || !secret) {
    for (const x of f?.all ?? []) await c.auth.mfa.unenroll({ factorId: x.id });
    const { data: en, error } = await c.auth.mfa.enroll({ factorType: "totp", friendlyName: `test-${Date.now()}` });
    if (error || !en) throw new Error(`enroll: ${error?.message}`);
    secret = en.totp.secret; secrets.set(email, secret);
    factor = { id: en.id } as typeof factor;
  }
  const { error } = await c.auth.mfa.challengeAndVerify({ factorId: factor!.id, code: totp(secret!) });
  if (error) throw new Error(`mfa verify: ${error.message}`);
  return c;
}
// Secretos TOTP de prueba compartidos entre procesos de prueba (archivo local, ignorado por git; se reinicia con la BD)
const SECRETS_FILE = ".local-stack/test-mfa-secrets.json";
const secrets = {
  get: (k: string): string | undefined => (existsSync(SECRETS_FILE) ? JSON.parse(readFileSync(SECRETS_FILE, "utf8")) : {})[k],
  set: (k: string, v: string) => { mkdirSync(".local-stack", { recursive: true }); const all = existsSync(SECRETS_FILE) ? JSON.parse(readFileSync(SECRETS_FILE, "utf8")) : {}; all[k] = v; writeFileSync(SECRETS_FILE, JSON.stringify(all), { mode: 0o600 }); },
};

export async function rpc<T = unknown>(c: SupabaseClient, fn: string, args: Record<string, unknown> = {}): Promise<T> {
  const { data, error } = await c.rpc(fn, args);
  if (error) throw new Error(error.message);
  return data as T;
}

type Lesson = { id: string; kind: string; module_id: string; case_feedback: { is_best: boolean }[] | null };
type Payload = { attempt_id: string; questions: { id: string; options: string[] }[] };

/** Respuestas correctas calculadas con la clave de servicio (el navegador nunca las recibe). */
export async function correctAnswers(p: Payload, wrong = false) {
  const { data: qs } = await service().from("questions").select("id,options,correct_index").in("id", p.questions.map((q) => q.id));
  const ans: Record<string, number> = {};
  for (const q of p.questions) {
    const real = qs!.find((x) => x.id === q.id)!;
    const correct = q.options.indexOf((real.options as string[])[real.correct_index]);
    ans[q.id] = wrong ? (correct + 1) % 4 : correct;
  }
  return ans;
}

export async function moduleIds(): Promise<string[]> {
  const { data } = await service().from("modules").select("id").eq("active", true).order("position");
  return data!.map((m) => m.id);
}

/** Completa todas las lecciones de un módulo mediante las RPC del participante. */
export async function completeLessons(c: SupabaseClient, membership: string, moduleId: string) {
  const { data } = await service().from("lessons").select("id,kind,module_id,case_feedback").eq("module_id", moduleId).eq("active", true).order("position");
  for (const l of data as Lesson[]) {
    await rpc(c, "open_lesson", { p_membership: membership, p_lesson: l.id });
    if (l.kind === "lectura") await rpc(c, "complete_lesson", { p_membership: membership, p_lesson: l.id });
    else if (l.kind === "caso") await rpc(c, "submit_case_response", { p_membership: membership, p_lesson: l.id, p_option: 0 });
    else await rpc(c, "submit_reflection", { p_membership: membership, p_lesson: l.id, p_text: "Reflexión de prueba ficticia: en mi área revisaremos los criterios de remuneración por cargo y documentaremos la valoración de puestos para asegurar igualdad." });
  }
}

export async function passModule(c: SupabaseClient, membership: string, moduleId: string) {
  await completeLessons(c, membership, moduleId);
  const p = await rpc<Payload>(c, "start_attempt", { p_membership: membership, p_module: moduleId });
  return rpc<{ passed: boolean; score: number }>(c, "submit_attempt", { p_attempt: p.attempt_id, p_answers: await correctAnswers(p) });
}

export async function completeCourse(c: SupabaseClient, membership: string) {
  for (const m of await moduleIds()) await passModule(c, membership, m);
  const p = await rpc<Payload>(c, "start_attempt", { p_membership: membership });
  const r = await rpc<{ passed: boolean }>(c, "submit_attempt", { p_attempt: p.attempt_id, p_answers: await correctAnswers(p) });
  if (!r.passed) throw new Error("final no aprobada");
  await rpc(c, "submit_survey", { p_membership: membership, p_ratings: { claridad: 5, utilidad: 4, plataforma: 5 }, p_comments: "Prueba" });
}

/** Versión y hash del aviso vigente, con los parámetros de evidencia que envía el servidor */
export async function currentNotice(sexConsent = false) {
  const n = await rpc<{ version: string; hash: string }>(service(), "current_privacy_notice");
  return { p_notice_version: n.version, p_notice_hash: n.hash, p_sex_consent: sexConsent, p_ip_hash: "b".repeat(64), p_ua: "Chrome · Linux" };
}
