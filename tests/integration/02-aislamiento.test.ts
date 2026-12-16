import { describe, expect, it } from "vitest";
import { anon, signIn, signInMfa, rpc, mem, uid, participant, PETRO, METAL, ADMIN_METAL, ADMIN_PETRO } from "./helpers";

describe("9. Aislamiento entre empresas y entre personas (RLS)", () => {
  it("un participante solo ve su propia membresía y perfil", async () => {
    const c = await signIn(participant(1));
    const { data: ms } = await c.from("memberships").select("id,user_id");
    expect(ms!.every((m) => m.user_id === uid(1))).toBe(true);
    const { data: ps } = await c.from("profiles").select("id");
    expect(ps!.map((p) => p.id)).toEqual([uid(1)]);
    const { data: other } = await c.from("memberships").select("id").eq("id", mem(2));
    expect(other).toEqual([]);
  });

  it("un participante no puede operar sobre la membresía de otra persona", async () => {
    const c = await signIn(participant(2));
    await expect(rpc(c, "record_activity", { p_membership: mem(1) })).rejects.toThrow(/autorizado/i);
    await expect(rpc(c, "resume_point", { p_membership: mem(1) })).rejects.toThrow(/autorizado/i);
    await expect(rpc(c, "start_attempt", { p_membership: mem(1), p_module: null })).rejects.toThrow(/autorizado/i);
    const { data } = await c.from("profiles").update({ first_names: "Alterado" }).eq("id", uid(1)).select("id");
    expect(data ?? []).toEqual([]);
  });

  it("un participante no puede auto-aprobarse ni cambiar su empresa", async () => {
    const c = await signIn(participant(5)); // pendiente
    const { data } = await c.from("memberships").update({ status: "aprobado" }).eq("id", mem(5)).select("status");
    expect(data ?? []).toEqual([]);
    await expect(rpc(c, "review_membership", { p_membership: mem(5), p_decision: "aprobado" })).rejects.toThrow(/autorizado/i);
  });

  it("el administrador de una empresa no ve datos de otra", async () => {
    const a = await signInMfa(ADMIN_METAL);
    const { data: ms } = await a.from("memberships").select("company_id");
    expect(ms!.length).toBeGreaterThan(0);
    expect(ms!.every((m) => m.company_id === METAL)).toBe(true);
    await expect(rpc(a, "company_matrix", { p_company: PETRO, p_period: 2026 })).rejects.toThrow(/autorizado/i);
    const { data: ext } = await a.from("external_trainings").select("company_id");
    expect(ext!.every((e) => e.company_id === METAL)).toBe(true);
    const { data: prof } = await a.from("profiles").select("id").eq("id", uid(1));
    expect(prof).toEqual([]);
  });

  it("anónimos no leen datos personales", async () => {
    const c = anon();
    for (const t of ["memberships", "profiles", "certificates", "external_trainings", "audit_log", "company_registration_codes"]) {
      const { data } = await c.from(t).select("*").limit(1);
      expect(data ?? []).toEqual([]);
    }
  });

  it("las preguntas y la retroalimentación de casos no son legibles por participantes", async () => {
    const c = await signIn(participant(1));
    const { data: q } = await c.from("questions").select("*");
    expect(q).toEqual([]);
    const { error } = await c.from("lessons").select("case_feedback").limit(1);
    expect(error).not.toBeNull();
    const { data: l } = await c.from("lessons").select("id,title,case_public").limit(1);
    expect(l!.length).toBe(1);
  });

  it("no se publica un listado de empresas ni de códigos", async () => {
    const c = await signIn(participant(7));
    const { data: codes } = await c.from("company_registration_codes").select("code");
    expect(codes).toEqual([]);
    const { data: comp } = await c.from("companies").select("id");
    expect(comp!.map((x) => x.id)).toEqual([METAL]);
    const admin = await signInMfa(ADMIN_PETRO);
    const { data: own } = await admin.from("company_registration_codes").select("company_id");
    expect(own!.every((x) => x.company_id === PETRO)).toBe(true);
  });
});
