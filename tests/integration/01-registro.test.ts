import { describe, expect, it } from "vitest";
import { anon, service, signIn, signInMfa, rpc, currentNotice, PETRO, ADMIN_PETRO, ADMIN_METAL, PASSWORD } from "./helpers";

const NEW = { email: "nueva.persona@higiasa-academy.test", cedula: "1710034065" };

describe("1-3. Registro con código, aprobación y códigos inválidos o revocados", () => {
  it("rechaza un código inexistente, revocado o con RUC que no coincide", async () => {
    const s = service();
    for (const [code, ruc] of [["EMP-NOEXISTE-1", ""], ["EMP-PETRO-REVOC", ""], ["EMP-PETRO-2026", "1790099887001"]]) {
      const r = await rpc<{ ok: boolean; error: string }>(s, "check_registration", { p_code: code, p_ruc: ruc, p_id_type: "cedula", p_id_number: NEW.cedula, p_email: NEW.email });
      expect(r).toEqual({ ok: false, error: "codigo_invalido" });
    }
    await expect(rpc(s, "complete_registration", { p_user: crypto.randomUUID(), p_first: "X", p_last: "Y", p_id_type: "cedula", p_id_number: NEW.cedula,
      p_email: NEW.email, p_code: "EMP-PETRO-REVOC", p_ruc: "", p_position: "Op", p_department: "Planta", p_sex: "", p_condition: "trabajador", ...(await currentNotice()) }))
      .rejects.toThrow(/inválido o revocado/);
  });

  it("las funciones de registro no están disponibles para usuarios anónimos", async () => {
    const { error } = await anon().rpc("check_registration", { p_code: "EMP-PETRO-2026", p_ruc: "", p_id_type: "cedula", p_id_number: NEW.cedula, p_email: NEW.email });
    expect(error).not.toBeNull();
  });

  it("un registro con código válido queda PENDIENTE, con la declaración del aviso versionada", async () => {
    const s = service();
    const ok = await rpc<{ ok: boolean; company_id: string }>(s, "check_registration", { p_code: "emp-petro-2026", p_ruc: "1790011223001", p_id_type: "cedula", p_id_number: NEW.cedula, p_email: NEW.email });
    expect(ok.ok).toBe(true); expect(ok.company_id).toBe(PETRO);
    const { data: u } = await s.auth.admin.createUser({ email: NEW.email, password: "Prueba#Segura2026", email_confirm: true });
    const reg = await rpc<{ membership_id: string }>(s, "complete_registration", { p_user: u.user!.id, p_first: "Nueva", p_last: "Persona Ficticia", p_id_type: "cedula",
      p_id_number: NEW.cedula, p_email: NEW.email, p_code: "EMP-PETRO-2026", p_ruc: "", p_position: "Analista", p_department: "Talento Humano", p_sex: "", p_condition: "trabajador", ...(await currentNotice()) });
    const { data: m } = await s.from("memberships").select("status,company_id").eq("id", reg.membership_id).single();
    expect(m).toEqual({ status: "pendiente", company_id: PETRO });
    const { data: acc } = await s.from("privacy_consents").select("notice_version,granted_at,scope").eq("user_id", u.user!.id).single();
    expect(acc!.notice_version).toBe("1.1"); expect(acc!.granted_at).toBeTruthy(); expect(acc!.scope).toBe("informacion_obligatoria");
  });

  it("detecta duplicados por identificación y por correo", async () => {
    const s = service();
    const byId = await rpc<{ error: string }>(s, "check_registration", { p_code: "EMP-PETRO-2026", p_ruc: "", p_id_type: "cedula", p_id_number: NEW.cedula, p_email: "otra@higiasa-academy.test" });
    expect(byId.error).toBe("identificacion_registrada");
    const byMail = await rpc<{ error: string }>(s, "check_registration", { p_code: "EMP-PETRO-2026", p_ruc: "", p_id_type: "cedula", p_id_number: "0926687856", p_email: NEW.email.toUpperCase() });
    expect(byMail.error).toBe("correo_registrado");
  });

  it("un participante registrado no puede unirse con un código revocado", async () => {
    const { data: u } = await service().from("profiles").select("id").eq("email", NEW.email).single();
    await expect(rpc(service(), "join_company", { p_user: u!.id, p_code: "EMP-PETRO-REVOC", p_ruc: "", p_position: "Op", p_department: "Planta", p_sex: "", p_condition: "trabajador", ...(await currentNotice()) })).rejects.toThrow();
  });

  it("solo el administrador de la empresa, con MFA, aprueba el registro", async () => {
    const { data: m } = await service().from("memberships").select("id").eq("company_id", PETRO).eq("status", "pendiente").limit(1).single();
    // Sin AAL2 (sin MFA) no hay privilegios de administración
    const noMfa = await signIn(ADMIN_PETRO, PASSWORD);
    await expect(rpc(noMfa, "review_membership", { p_membership: m!.id, p_decision: "aprobado" })).rejects.toThrow(/autorizado/i);
    // Administrador de otra empresa
    const other = await signInMfa(ADMIN_METAL);
    await expect(rpc(other, "review_membership", { p_membership: m!.id, p_decision: "aprobado" })).rejects.toThrow(/autorizado/i);
    // Rechazo sin motivo no permitido; aprobación correcta
    const admin = await signInMfa(ADMIN_PETRO);
    await expect(rpc(admin, "review_membership", { p_membership: m!.id, p_decision: "rechazado" })).rejects.toThrow();
    await rpc(admin, "review_membership", { p_membership: m!.id, p_decision: "aprobado" });
    const { data } = await service().from("memberships").select("status,reviewed_by").eq("id", m!.id).single();
    expect(data!.status).toBe("aprobado"); expect(data!.reviewed_by).toBeTruthy();
    const { data: audit } = await service().from("audit_log").select("action").eq("entity", "memberships").eq("entity_id", m!.id);
    expect(audit!.length).toBeGreaterThan(0);
  });
});
