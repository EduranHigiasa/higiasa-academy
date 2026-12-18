import { describe, expect, it } from "vitest";
import { signInMfa, rpc, anon, service, PETRO, METAL, ADMIN_PETRO, mem } from "./helpers";
import { matrixTable, toCsv } from "@/lib/reports";
import type { MatrixRow } from "@/lib/company";

describe("10. Exportaciones y reporte SUT", () => {
  it("la matriz contiene solo personas de la empresa y del periodo", async () => {
    const admin = await signInMfa(ADMIN_PETRO);
    const rows = await rpc<MatrixRow[]>(admin, "company_matrix", { p_company: PETRO, p_period: 2026 });
    const { data: expected } = await service().from("memberships").select("id").eq("company_id", PETRO).eq("period_year", 2026);
    expect(rows.map((r) => r.membership_id).sort()).toEqual(expected!.map((e) => e.id).sort());
    const p1 = rows.find((r) => r.membership_id === mem(1))!;
    expect(Number(p1.summary.course_hours)).toBe(10);
    expect(p1.summary.certificate_code).toMatch(/^HA-2026-/);
    const p2 = rows.find((r) => r.membership_id === mem(2))!;
    expect(Number(p2.summary.external_hours)).toBe(4); // solo las validadas
    const empty = await rpc<MatrixRow[]>(admin, "company_matrix", { p_company: PETRO, p_period: 2025 });
    expect(empty).toEqual([]);
    const { data: maps } = await admin.from("sut_column_mappings").select("field_key,column_label,position,enabled").eq("export_key", "matriz_participantes");
    const csv = toCsv(matrixTable(rows, maps!, "Matriz", "Petroandes 2026"));
    const lines = csv.trim().split("\r\n");
    expect(lines).toHaveLength(rows.length + 1);
    expect(csv).toContain(p1.id_number);
    expect(csv).not.toContain("1790099887001");
  });

  it("no se puede marcar el reporte SUT como presentado sin comprobante", async () => {
    const admin = await signInMfa(ADMIN_PETRO);
    await expect(rpc(admin, "save_sut_report", { p_company: PETRO, p_period: 2026, p_status: "presentado", p_submitted_on: "2027-02-10",
      p_responsible: "Persona Ficticia", p_procedure: "TRAM-001", p_receipt_path: null, p_receipt_name: null, p_notes: null })).rejects.toThrow(/comprobante/);
    await expect(rpc(admin, "save_sut_report", { p_company: PETRO, p_period: 2026, p_status: "borrador", p_submitted_on: null,
      p_responsible: "", p_procedure: "", p_receipt_path: null, p_receipt_name: null, p_notes: "Preparando la matriz" })).resolves.toBeTruthy();
    await expect(rpc(admin, "save_sut_report", { p_company: METAL, p_period: 2026, p_status: "borrador", p_submitted_on: null,
      p_responsible: "", p_procedure: "", p_receipt_path: null, p_receipt_name: null, p_notes: null })).rejects.toThrow(/autorizado/i);
  });

  it("formulario de derechos del titular con límite diario", async () => {
    const c = anon();
    for (let i = 0; i < 5; i++) await rpc(c, "submit_data_request", { p_full_name: "Titular Ficticio", p_email: "titular@ejemplo.test", p_type: "acceso", p_details: "Solicito acceso a mis datos de prueba.", p_company_code: "EMP-PETRO-2026", p_company: null, p_site_url: "http://localhost:3000" });
    await expect(rpc(c, "submit_data_request", { p_full_name: "Titular Ficticio", p_email: "titular@ejemplo.test", p_type: "acceso", p_details: "Sexta solicitud del día.", p_company_code: "EMP-PETRO-2026", p_company: null, p_site_url: "http://localhost:3000" })).rejects.toThrow(/máximo/);
  });

  it("las correcciones manuales quedan auditadas con motivo", async () => {
    const admin = await signInMfa(ADMIN_PETRO);
    const { data: m } = await service().from("modules").select("id").eq("position", 3).single();
    await expect(rpc(admin, "correct_module_completion", { p_membership: mem(4), p_module: m!.id, p_minutes: 120, p_score: 85, p_reason: "corto" })).rejects.toThrow(/10 caracteres/);
    await rpc(admin, "correct_module_completion", { p_membership: mem(4), p_module: m!.id, p_minutes: 120, p_score: 85, p_reason: "Asistió a la sesión presencial equivalente (acta ficticia 12)" });
    const { data: log } = await service().from("audit_log").select("reason,actor_id").eq("entity", "module_completions").order("id", { ascending: false }).limit(1).single();
    expect(log!.reason).toContain("acta ficticia 12"); expect(log!.actor_id).toBeTruthy();
  });
});
