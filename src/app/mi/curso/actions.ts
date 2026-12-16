"use server";
import { revalidatePath } from "next/cache";
import { requireActiveMembership } from "@/lib/participant";
import { dbMessage } from "@/lib/action";

type R<T = unknown> = { ok: true; data: T } | { ok: false; error: string };
async function ctx() { const p = await requireActiveMembership(); return { supabase: p.supabase, mid: p.active.id }; }

export async function heartbeat(lessonId: string | null): Promise<void> {
  const { supabase, mid } = await ctx();
  await supabase.rpc("record_activity", { p_membership: mid, p_lesson: lessonId });
}
export async function completeLesson(lessonId: string): Promise<R> {
  const { supabase, mid } = await ctx();
  const { error } = await supabase.rpc("complete_lesson", { p_membership: mid, p_lesson: lessonId });
  if (error) return { ok: false, error: dbMessage(error) };
  revalidatePath("/mi", "layout");
  return { ok: true, data: null };
}
export async function answerCase(lessonId: string, option: number): Promise<R<{ option_index: number; consequence: string; feedback: string; is_best: boolean; best_index: number }>> {
  const { supabase, mid } = await ctx();
  const { data, error } = await supabase.rpc("submit_case_response", { p_membership: mid, p_lesson: lessonId, p_option: option });
  if (error) return { ok: false, error: dbMessage(error) };
  revalidatePath("/mi", "layout");
  return { ok: true, data };
}
export async function submitReflection(lessonId: string, text: string): Promise<R> {
  const { supabase, mid } = await ctx();
  if (typeof text !== "string" || text.length > 5000) return { ok: false, error: "Texto inválido" };
  const { error } = await supabase.rpc("submit_reflection", { p_membership: mid, p_lesson: lessonId, p_text: text });
  if (error) return { ok: false, error: dbMessage(error) };
  revalidatePath("/mi", "layout");
  return { ok: true, data: null };
}
export type AttemptPayload = { attempt_id: string; kind: string; module_id: string | null; attempt_number: number; total: number; questions: { id: string; statement: string; options: string[] }[] };
export async function startAttempt(moduleId: string | null): Promise<R<AttemptPayload>> {
  const { supabase, mid } = await ctx();
  const { data, error } = await supabase.rpc("start_attempt", { p_membership: mid, p_module: moduleId });
  if (error) return { ok: false, error: dbMessage(error) };
  return { ok: true, data };
}
export type AttemptResult = { score: number; passed: boolean; correct: number; total: number; passing_score: number; attempts: { used: number; allowed: number; left: number };
  review: { question_id: string; statement: string; selected: string | null; correct: string; is_correct: boolean; justification: string }[] | null; topics_to_review: string[] | null; certificate?: { issued: boolean; code?: string } };
export async function submitAttempt(attemptId: string, answers: Record<string, number>): Promise<R<AttemptResult>> {
  const { supabase, mid } = await ctx();
  const clean: Record<string, number> = {};
  for (const [k, v] of Object.entries(answers ?? {})) if (/^[0-9a-f-]{36}$/.test(k) && Number.isInteger(v) && v >= 0 && v <= 3) clean[k] = v;
  const { data, error } = await supabase.rpc("submit_attempt", { p_attempt: attemptId, p_answers: clean });
  if (error) return { ok: false, error: dbMessage(error) };
  if (data.passed) {
    const { data: cert } = await supabase.rpc("issue_certificate", { p_membership: mid });
    data.certificate = cert;
  }
  revalidatePath("/mi", "layout");
  return { ok: true, data };
}
export async function submitSurvey(ratings: Record<string, number>, comments: string): Promise<R<{ issued: boolean; code?: string; missing?: string[] }>> {
  const { supabase, mid } = await ctx();
  const { error } = await supabase.rpc("submit_survey", { p_membership: mid, p_ratings: ratings, p_comments: (comments ?? "").slice(0, 2000) });
  if (error) return { ok: false, error: dbMessage(error) };
  // Emisión automática del certificado si se cumplen todas las condiciones
  const { data: cert } = await supabase.rpc("issue_certificate", { p_membership: mid });
  revalidatePath("/mi", "layout");
  return { ok: true, data: cert };
}
