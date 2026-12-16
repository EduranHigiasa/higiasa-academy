import "server-only";
import type { SupabaseClient } from "@supabase/supabase-js";

export type Lesson = { id: string; module_id: string; position: number; title: string; kind: "lectura" | "caso" | "reflexion"; estimated_minutes: number };
export type Module = {
  id: string; position: number; code: string; title: string; topic_code: string; description: string; objectives: string[];
  minutes_plan: Record<string, number>; legal_status: string; recognized_minutes: number; lessons: Lesson[];
};

export async function loadCourse(supabase: SupabaseClient, membershipId: string) {
  const [{ data: mods }, { data: progress }, { data: completions }, { data: finals }, { data: survey }] = await Promise.all([
    supabase.from("modules").select("id,position,code,title,topic_code,description,objectives,minutes_plan,legal_status,recognized_minutes,lessons(id,module_id,position,title,kind,estimated_minutes,active)")
      .eq("active", true).order("position"),
    supabase.from("lesson_progress").select("lesson_id,completed_at,last_visited_at").eq("membership_id", membershipId),
    supabase.from("module_completions").select("module_id,score,completed_at").eq("membership_id", membershipId),
    supabase.from("final_results").select("score,passed_at").eq("membership_id", membershipId),
    supabase.from("satisfaction_surveys").select("submitted_at").eq("membership_id", membershipId),
  ]);
  const modules = (mods ?? []).map((m) => ({
    ...m, lessons: ((m.lessons as (Lesson & { active: boolean })[]) ?? []).filter((l) => l.active).sort((a, b) => a.position - b.position),
  })) as Module[];
  const done = new Set((progress ?? []).filter((p) => p.completed_at).map((p) => p.lesson_id));
  const visited = new Set((progress ?? []).map((p) => p.lesson_id));
  const passed = new Map((completions ?? []).map((c) => [c.module_id, c]));
  // Estado de desbloqueo (el servidor lo vuelve a validar al abrir cada lección)
  const unlocked = new Set<string>();
  let prevModulePassed = true;
  for (const m of modules) {
    let prevDone = prevModulePassed;
    for (const l of m.lessons) { if (prevDone) unlocked.add(l.id); prevDone = prevDone && done.has(l.id); }
    prevModulePassed = prevModulePassed && passed.has(m.id);
  }
  const ordered = modules.flatMap((m) => m.lessons);
  return { modules, done, visited, passed, unlocked, ordered, final: finals?.[0] ?? null, surveyDone: (survey ?? []).length > 0 };
}
