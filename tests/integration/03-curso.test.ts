import { describe, expect, it } from "vitest";
import { signIn, rpc, mem, participant, moduleIds, completeLessons, correctAnswers, passModule, service } from "./helpers";

type Payload = { attempt_id: string; questions: { id: string; statement: string; options: string[] }[] };

describe("4-6. Curso: avance, calificación en servidor y horas sin duplicar", () => {
  it("no permite la evaluación del módulo sin completar las lecciones, ni lecciones bloqueadas", async () => {
    const c = await signIn(participant(2));
    const [m1, m2] = await moduleIds();
    await expect(rpc(c, "start_attempt", { p_membership: mem(2), p_module: m1 })).rejects.toThrow(/Complete todas las lecciones/);
    const { data: l2 } = await service().from("lessons").select("id").eq("module_id", m2).order("position").limit(1).single();
    await expect(rpc(c, "open_lesson", { p_membership: mem(2), p_lesson: l2!.id })).rejects.toThrow(/no está disponible/);
  });

  it("5. las preguntas llegan sin respuestas correctas y se califican en el servidor", async () => {
    const c = await signIn(participant(2));
    const [m1] = await moduleIds();
    await completeLessons(c, mem(2), m1);
    const p = await rpc<Payload>(c, "start_attempt", { p_membership: mem(2), p_module: m1 });
    expect(p.questions).toHaveLength(10);
    const raw = JSON.stringify(p);
    expect(raw).not.toMatch(/"(correct_index|correct|justification|is_best|feedback)":/);
    // Reanudar el mismo intento devuelve las mismas preguntas
    const again = await rpc<Payload>(c, "start_attempt", { p_membership: mem(2), p_module: m1 });
    expect(again.attempt_id).toBe(p.attempt_id);
    // Respuestas incorrectas: no aprueba y no revela las correctas (quedan intentos)
    const r1 = await rpc<{ passed: boolean; score: number; review: unknown; topics_to_review: string[]; attempts: { left: number } }>(c, "submit_attempt", { p_attempt: p.attempt_id, p_answers: await correctAnswers(p, true) });
    expect(r1.passed).toBe(false); expect(r1.score).toBe(0); expect(r1.review).toBeNull(); expect(r1.attempts.left).toBe(2);
    expect(r1.topics_to_review.length).toBeGreaterThan(0);
    await expect(rpc(c, "submit_attempt", { p_attempt: p.attempt_id, p_answers: {} })).rejects.toThrow(/ya fue entregado/);
    // Un intento nuevo, respondido correctamente, aprueba
    const p2 = await rpc<Payload>(c, "start_attempt", { p_membership: mem(2), p_module: m1 });
    const r2 = await rpc<{ passed: boolean; score: number; review: unknown[] }>(c, "submit_attempt", { p_attempt: p2.attempt_id, p_answers: await correctAnswers(p2) });
    expect(r2.passed).toBe(true); expect(r2.score).toBe(100); expect(r2.review).toHaveLength(10);
  });

  it("agota intentos y requiere recuperación autorizada por el administrador", async () => {
    const c = await signIn(participant(3));
    const [m1] = await moduleIds();
    await completeLessons(c, mem(3), m1);
    let last: { attempts: { left: number }; review: unknown } | null = null;
    for (let i = 0; i < 3; i++) {
      const p = await rpc<Payload>(c, "start_attempt", { p_membership: mem(3), p_module: m1 });
      last = await rpc(c, "submit_attempt", { p_attempt: p.attempt_id, p_answers: await correctAnswers(p, true) });
    }
    expect(last!.attempts.left).toBe(0);
    expect(last!.review).not.toBeNull(); // tras agotar intentos se muestra la retroalimentación
    await expect(rpc(c, "start_attempt", { p_membership: mem(3), p_module: m1 })).rejects.toThrow(/No le quedan intentos/);
    await expect(rpc(c, "grant_extra_attempt", { p_membership: mem(3), p_module: m1, p_extra: 1, p_reason: "autoaprobación" })).rejects.toThrow(/autorizado/i);
  });

  it("6. el tiempo activo no se duplica con sesiones simultáneas ni cuenta inactividad", async () => {
    const a = await signIn(participant(4));
    const b = await signIn(participant(4)); // segunda sesión (otro dispositivo)
    await rpc(a, "record_activity", { p_membership: mem(4) });
    await new Promise((r) => setTimeout(r, 2200));
    const r1 = await rpc<{ added_seconds: number }>(a, "record_activity", { p_membership: mem(4) });
    const r2 = await rpc<{ added_seconds: number }>(b, "record_activity", { p_membership: mem(4) });
    expect(r1.added_seconds).toBeGreaterThanOrEqual(2);
    expect(r1.added_seconds + r2.added_seconds).toBeLessThanOrEqual(3);
    // Inactividad: si el último conteo fue hace más del umbral, no se suma tiempo
    await service().from("time_tracking").update({ last_counted_at: new Date(Date.now() - 3600_000).toISOString() }).eq("membership_id", mem(4));
    const r3 = await rpc<{ added_seconds: number }>(a, "record_activity", { p_membership: mem(4) });
    expect(r3.added_seconds).toBe(0);
  });

  it("6. las horas reconocidas por módulo no se duplican", async () => {
    const c = await signIn(participant(2));
    const [m1] = await moduleIds();
    await expect(rpc(c, "start_attempt", { p_membership: mem(2), p_module: m1 })).rejects.toThrow(/ya está aprobado/);
    const sum = await rpc<{ course_hours: number }>(c, "period_summary", { p_membership: mem(2) });
    expect(Number(sum.course_hours)).toBe(2);
    const { error } = await service().from("module_completions").insert({ membership_id: mem(2), module_id: m1, score: 100, recognized_minutes: 120 });
    expect(error?.code).toBe("23505");
  });

  it("4. se retoma el curso desde otro dispositivo en la misma lección", async () => {
    const pc = await signIn(participant(2));
    const [, m2] = await moduleIds();
    const { data: ls } = await service().from("lessons").select("id,kind").eq("module_id", m2).order("position");
    await rpc(pc, "open_lesson", { p_membership: mem(2), p_lesson: ls![0].id });
    await rpc(pc, "complete_lesson", { p_membership: mem(2), p_lesson: ls![0].id });
    await rpc(pc, "open_lesson", { p_membership: mem(2), p_lesson: ls![1].id });
    const phone = await signIn(participant(2)); // nueva sesión: celular
    const r = await rpc<{ type: string; lesson_id: string }>(phone, "resume_point", { p_membership: mem(2) });
    expect(r).toEqual({ type: "lesson", lesson_id: ls![1].id });
  });

  it("los casos devuelven consecuencia y retroalimentación solo después de responder", async () => {
    const c = await signIn(participant(2));
    const [, m2] = await moduleIds();
    await completeLessons(c, mem(2), m2);
    const { data: caso } = await service().from("lessons").select("id").eq("module_id", m2).eq("kind", "caso").limit(1).single();
    const r = await rpc<{ consequence: string; feedback: string; best_index: number }>(c, "submit_case_response", { p_membership: mem(2), p_lesson: caso!.id, p_option: 1 });
    expect(r.consequence.length).toBeGreaterThan(10); expect(r.feedback.length).toBeGreaterThan(10); expect(typeof r.best_index).toBe("number");
    expect((await passModule(c, mem(2), m2)).passed).toBe(true);
  });
});
