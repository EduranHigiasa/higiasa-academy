import { describe, expect, it } from "vitest";
import { signIn, signInMfa, rpc, mem, participant, service, completeCourse, moduleIds, SUPER, ADMIN_PETRO } from "./helpers";

type Req = { eligible: boolean; missing: string[] };

describe("7-8. Certificado: emisión condicionada y verificación pública con datos mínimos", () => {
  it("7. no se emite si falta alguna condición; se emite al cumplir todas", async () => {
    // participante 6: registro PENDIENTE (puede avanzar en el curso, pero no certificarse)
    const p6 = await signIn(participant(6));
    const before = await rpc<Req>(p6, "certificate_requirements", { p_membership: mem(6) });
    expect(before.missing).toEqual(expect.arrayContaining(["registro_aprobado", "modulos_aprobados", "evaluacion_final", "encuesta", "contenido_aprobado"]));
    await expect(rpc(p6, "submit_survey", { p_membership: mem(6), p_ratings: { a: 5, b: 5, c: 5 }, p_comments: "" })).rejects.toThrow(/evaluación final/);
    await expect(rpc(p6, "start_attempt", { p_membership: mem(6) })).rejects.toThrow(/Apruebe todos los módulos/);
    await completeCourse(p6, mem(6));
    const r6 = await rpc<{ issued: boolean; missing: string[] }>(p6, "issue_certificate", { p_membership: mem(6) });
    expect(r6.issued).toBe(false);
    expect(r6.missing).toEqual(expect.arrayContaining(["registro_aprobado", "contenido_aprobado"]));

    // participante 1: aprobado; curso completo pero contenidos en BORRADOR
    const p1 = await signIn(participant(1));
    await completeCourse(p1, mem(1));
    const r1 = await rpc<{ issued: boolean; missing: string[] }>(p1, "issue_certificate", { p_membership: mem(1) });
    expect(r1).toEqual({ issued: false, missing: ["contenido_aprobado"] });

    // El superadministrador (con MFA) aprueba los contenidos
    const su = await signInMfa(SUPER);
    for (const m of await moduleIds()) await rpc(su, "approve_module", { p_module: m, p_approve: true });
    const ok = await rpc<{ issued: boolean; code: string; certificate_id: string }>(p1, "issue_certificate", { p_membership: mem(1) });
    expect(ok.issued).toBe(true); expect(ok.code).toMatch(/^HA-2026-[0-9A-F]{10}$/);
    // Idempotente: no se emite un segundo certificado válido
    const again = await rpc<{ existing: boolean; code: string }>(p1, "issue_certificate", { p_membership: mem(1) });
    expect(again.existing).toBe(true); expect(again.code).toBe(ok.code);
    const { data: cert } = await service().from("certificates").select("hours,id_masked,topics,score").eq("id", ok.certificate_id).single();
    expect(Number(cert!.hours)).toBe(10); expect(cert!.id_masked).toMatch(/\*{6}/); expect([...cert!.topics].sort()).toEqual(["a", "b", "c", "complementario", "d"]);
    // participante 6 sigue sin certificado hasta que su empresa lo apruebe
    expect((await rpc<{ issued: boolean }>(p6, "issue_certificate", { p_membership: mem(6) })).issued).toBe(false);
    const admin = await signInMfa(ADMIN_PETRO);
    await rpc(admin, "review_membership", { p_membership: mem(6), p_decision: "aprobado" });
    expect((await rpc<{ issued: boolean }>(p6, "issue_certificate", { p_membership: mem(6) })).issued).toBe(true);
  });

  it("8. la verificación devuelve solo nombre, curso, horas, fecha y estado", async () => {
    const s = service();
    const { data: c } = await s.from("certificates").select("code").eq("membership_id", mem(1)).eq("status", "valido").single();
    const v = await rpc<Record<string, unknown>>(s, "verify_certificate", { p_code: c!.code.toLowerCase(), p_ip_hash: "hash-prueba-1" });
    expect(Object.keys(v).sort()).toEqual(["code", "course_title", "end_date", "found", "full_name", "hours", "issued_on", "status"]);
    expect(v.status).toBe("valido");
    expect(JSON.stringify(v)).not.toMatch(/1790011223001|\d{10}|@/);
    expect(await rpc(s, "verify_certificate", { p_code: "HA-2026-NOEXISTE00", p_ip_hash: "hash-prueba-1" })).toEqual({ found: false });
  });

  it("8. límite de consultas por IP", async () => {
    const s = service();
    let last: Record<string, unknown> = {};
    for (let i = 0; i < 31; i++) last = await rpc(s, "verify_certificate", { p_code: "HA-2026-X", p_ip_hash: "hash-abuso" });
    expect(last).toEqual({ rate_limited: true });
  });

  it("revocación y reemisión con motivo, autor y fecha", async () => {
    const admin = await signInMfa(ADMIN_PETRO);
    const { data: c } = await admin.from("certificates").select("id,code").eq("membership_id", mem(1)).eq("status", "valido").single();
    await expect(rpc(admin, "reissue_certificate", { p_certificate: c!.id, p_reason: "corto" })).rejects.toThrow(/10 caracteres/);
    const n = await rpc<{ certificate_id: string; code: string }>(admin, "reissue_certificate", { p_certificate: c!.id, p_reason: "Corrección del nombre registrado" });
    expect(n.code).not.toBe(c!.code);
    const { data: old } = await service().from("certificates").select("status,revoked_by,revoked_at,revoke_reason").eq("id", c!.id).single();
    expect(old!.status).toBe("revocado"); expect(old!.revoked_by).toBeTruthy(); expect(old!.revoked_at).toBeTruthy(); expect(old!.revoke_reason).toContain("Corrección");
    const v = await rpc<{ status: string }>(service(), "verify_certificate", { p_code: c!.code, p_ip_hash: "hash-prueba-2" });
    expect(v.status).toBe("revocado");
    // un participante no puede revocar certificados
    const p1 = await signIn(participant(1));
    await expect(rpc(p1, "revoke_certificate", { p_certificate: n.certificate_id, p_reason: "Intento no autorizado de revocación" })).rejects.toThrow(/autorizado/i);
  });
});
