import { describe, expect, it } from "vitest";
import { signIn, signInMfa, rpc, mem, participant, service, SUPER, ADMIN_PETRO, PETRO } from "./helpers";

const ext = (over: Record<string, unknown> = {}) => ({ p_membership: mem(2), p_name: "Prevención del acoso laboral", p_provider: "Entidad ficticia de formación",
  p_date: "2026-03-15", p_hours: 4, p_modality: "virtual", p_source_type: "protocolo_acoso", p_topics: ["c", "d"],
  p_evidence_path: "evidencias/prueba/certificado.pdf", p_evidence_name: "certificado.pdf", p_evidence_mime: "application/pdf", p_evidence_size: 1024, ...over });

describe("6. Capacitaciones externas: evidencia, validación y sin duplicar horas", () => {
  it("exige evidencia, fecha del periodo y no futura", async () => {
    const c = await signIn(participant(2));
    await expect(rpc(c, "create_external_training", ext({ p_evidence_path: null }))).rejects.toThrow(/evidencia/);
    await expect(rpc(c, "create_external_training", ext({ p_date: "2025-06-01" }))).rejects.toThrow(/periodo 2026/);
    await expect(rpc(c, "create_external_training", ext({ p_date: "2099-01-01" }))).rejects.toThrow(/futura/);
    await expect(rpc(c, "create_external_training", ext({ p_membership: mem(1) }))).rejects.toThrow(/autorizado/i);
  });

  it("no duplica la misma capacitación y solo cuentan las validadas", async () => {
    const c = await signIn(participant(2));
    const before = await rpc<{ external_hours: number }>(c, "period_summary", { p_membership: mem(2) });
    const id = await rpc<string>(c, "create_external_training", ext());
    await expect(rpc(c, "create_external_training", ext({ p_name: "  PREVENCIÓN del acoso laboral " }))).rejects.toThrow();
    await expect(rpc(c, "create_external_training", ext({ p_name: "prevención del acoso laboral" }))).rejects.toThrow(/no se duplican/);
    const pending = await rpc<{ external_hours: number }>(c, "period_summary", { p_membership: mem(2) });
    expect(Number(pending.external_hours)).toBe(Number(before.external_hours));
    const admin = await signInMfa(ADMIN_PETRO);
    await expect(rpc(admin, "review_external_training", { p_id: id, p_decision: "rechazada" })).rejects.toThrow(/motivo/);
    await rpc(admin, "review_external_training", { p_id: id, p_decision: "validada" });
    const after = await rpc<{ external_hours: number; topics_covered: string[] }>(c, "period_summary", { p_membership: mem(2) });
    expect(Number(after.external_hours)).toBe(Number(before.external_hours) + 4);
    expect(after.topics_covered).toEqual(expect.arrayContaining(["c", "d"]));
  });

  it("una capacitación rechazada no cuenta y puede volver a cargarse con nueva evidencia", async () => {
    const c = await signIn(participant(2));
    const id = await rpc<string>(c, "create_external_training", ext({ p_name: "Taller de valoración de puestos", p_date: "2026-04-10", p_topics: ["a"] }));
    const admin = await signInMfa(ADMIN_PETRO);
    await rpc(admin, "review_external_training", { p_id: id, p_decision: "rechazada", p_reason: "La evidencia no muestra la duración" });
    const { data } = await service().from("external_trainings").select("status,rejection_reason,created_at,execution_date").eq("id", id).single();
    expect(data!.status).toBe("rechazada"); expect(data!.rejection_reason).toContain("duración");
    expect(data!.execution_date).toBe("2026-04-10"); expect(data!.created_at).toBeTruthy(); // fecha de ejecución ≠ fecha de carga
    await expect(rpc(c, "create_external_training", ext({ p_name: "Taller de valoración de puestos", p_date: "2026-04-10", p_topics: ["a"] }))).resolves.toBeTruthy();
  });
});

describe("11. Reglas normativas editables y separadas por periodo", () => {
  it("el superadministrador edita la regla; otros roles no", async () => {
    const su = await signInMfa(SUPER);
    const { data: r } = await su.from("normative_rules").select("id,min_hours,notes").eq("period_year", 2026).single();
    const { error } = await su.from("normative_rules").update({ notes: "Nota editada en prueba" }).eq("id", r!.id);
    expect(error).toBeNull();
    const { data: after } = await service().from("normative_rules").select("notes").eq("id", r!.id).single();
    expect(after!.notes).toBe("Nota editada en prueba");
    const admin = await signInMfa(ADMIN_PETRO);
    const { data: upd } = await admin.from("normative_rules").update({ min_hours: 1 }).eq("id", r!.id).select("id");
    expect(upd ?? []).toEqual([]);
    const { data: same } = await service().from("normative_rules").select("min_hours").eq("id", r!.id).single();
    expect(Number(same!.min_hours)).toBe(Number(r!.min_hours));
  });

  it("2025 y 2026 tienen reglas y plazos de reporte distintos", async () => {
    const { data } = await service().from("normative_rules").select("period_year,min_hours,max_hours,report_deadline,verification_status").order("period_year");
    const r25 = data!.find((x) => x.period_year === 2025)!, r26 = data!.find((x) => x.period_year === 2026)!;
    expect(r25.report_deadline).toBe("2027-01-31"); expect(r26.report_deadline).toBe("2027-02-28");
    expect(Number(r26.min_hours)).toBe(10); expect(Number(r26.max_hours)).toBe(40);
    expect(r25.verification_status).toBe("pendiente_validacion");
  });

  it("las horas planificadas se validan contra la regla del periodo", async () => {
    const su = await signInMfa(SUPER);
    const { error: e1 } = await su.from("company_period_plans").upsert({ company_id: PETRO, period_year: 2026, planned_hours: 45 });
    expect(e1).not.toBeNull();
    const { error: e2 } = await su.from("company_period_plans").upsert({ company_id: PETRO, period_year: 2026, planned_hours: 30 });
    expect(e2).toBeNull();
    // Cambiar la regla 2026 (máximo 25) hace que un plan de 30 sea rechazado: la regla es la fuente de verdad
    await su.from("normative_rules").update({ max_hours: 25 }).eq("period_year", 2026);
    const { error: e3 } = await su.from("company_period_plans").upsert({ company_id: PETRO, period_year: 2026, planned_hours: 30 });
    expect(e3).not.toBeNull();
    await su.from("normative_rules").update({ max_hours: 40 }).eq("period_year", 2026);
    await su.from("company_period_plans").upsert({ company_id: PETRO, period_year: 2026, planned_hours: 20 });
  });

  it("las políticas internas son configurables solo por el superadministrador", async () => {
    const admin = await signInMfa(ADMIN_PETRO);
    const { data } = await admin.from("app_settings").update({ passing_score: 10 }).eq("id", 1).select("id");
    expect(data ?? []).toEqual([]);
    const su = await signInMfa(SUPER);
    const { error } = await su.from("app_settings").update({ passing_score: 80 }).eq("id", 1);
    expect(error).toBeNull();
  });
});
