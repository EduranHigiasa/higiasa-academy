import { describe, expect, it } from "vitest";
import { anon, service, signIn, signInMfa, rpc, currentNotice, participant, PETRO, METAL, ADMIN_PETRO, ADMIN_METAL, SUPER } from "./helpers";

const s = service();
async function userId(email: string) {
  const { data } = await s.from("profiles").select("id").eq("email", email).single();
  return data!.id as string;
}
async function register(email: string, cedula: string, sex: string, sexConsent: boolean) {
  const { data: u } = await s.auth.admin.createUser({ email, password: "Prueba#Segura2026", email_confirm: true });
  const r = await rpc<{ membership_id: string }>(s, "complete_registration", {
    p_user: u.user!.id, p_first: "Titular", p_last: "Ficticio Prueba", p_id_type: "cedula", p_id_number: cedula, p_email: email,
    p_code: "EMP-PETRO-2026", p_ruc: "", p_position: "Analista", p_department: "Operaciones", p_sex: sex, p_condition: "trabajador",
    ...(await currentNotice(sexConsent)),
  });
  return { userId: u.user!.id, membershipId: r.membership_id };
}

describe("Protección de datos personales (LOPDP)", () => {
  it("[1] la base rechaza el registro sin la versión y el hash vigentes del aviso (sin declaración válida no hay cuenta)", async () => {
    const { data: u } = await s.auth.admin.createUser({ email: "sin.aviso@higiasa-academy.test", password: "Prueba#Segura2026", email_confirm: true });
    const n = await currentNotice();
    for (const bad of [{ p_notice_hash: "0".repeat(64) }, { p_notice_version: "0.9" }, { p_notice_hash: "" }]) {
      await expect(rpc(s, "complete_registration", { p_user: u.user!.id, p_first: "Sin", p_last: "Aviso Ficticio", p_id_type: "cedula", p_id_number: "0926687856",
        p_email: "sin.aviso@higiasa-academy.test", p_code: "EMP-PETRO-2026", p_ruc: "", p_position: "Op", p_department: "Planta", p_sex: "", p_condition: "trabajador", ...n, ...bad }))
        .rejects.toThrow(/aviso/i);
    }
    const { data: prof } = await s.from("profiles").select("id").eq("id", u.user!.id);
    expect(prof).toEqual([]);
    await s.auth.admin.deleteUser(u.user!.id);
  });

  it("[3] sin la casilla opcional el dato de sexo no se guarda; con ella sí, y la base impide guardarlo sin autorización", async () => {
    const a = await register("sin.sexo@higiasa-academy.test", "1710034073", "mujer", false);
    const { data: m1 } = await s.from("memberships").select("sex").eq("id", a.membershipId).single();
    expect(m1!.sex).toBeNull();
    const { data: c1 } = await s.from("privacy_consents").select("scope").eq("user_id", a.userId);
    expect(c1!.map((c) => c.scope)).toEqual(["informacion_obligatoria"]);
    // Ni siquiera con la clave de servicio se puede guardar el dato sin autorización vigente
    const { error } = await s.from("memberships").update({ sex: "mujer" }).eq("id", a.membershipId);
    expect(error?.message).toMatch(/autorización vigente/);

    const b = await register("con.sexo@higiasa-academy.test", "1710034081", "hombre", true);
    const { data: m2 } = await s.from("memberships").select("sex").eq("id", b.membershipId).single();
    expect(m2!.sex).toBe("hombre");
    await expect(register("sexo.otro@higiasa-academy.test", "0926687864", "otro", true)).rejects.toThrow(/no válida/);
  });

  it("[4] cada aceptación crea un registro con la versión y el hash SHA-256 del texto exacto mostrado", async () => {
    const id = await userId("con.sexo@higiasa-academy.test");
    const notice = await rpc<{ id: string; version: string; hash: string; text: string }>(s, "current_privacy_notice");
    const { data: rows } = await s.from("privacy_consents").select("scope,granted,granted_at,revoked_at,notice_version,notice_hash,ip_hash,user_agent,source").eq("user_id", id).order("scope");
    expect(rows).toHaveLength(2);
    for (const r of rows!) {
      expect(r).toMatchObject({ granted: true, revoked_at: null, notice_version: notice.version, notice_hash: notice.hash, source: "registro", user_agent: "Chrome · Linux" });
      expect(r.ip_hash).toMatch(/^[0-9a-f]{64}$/);
    }
    const { createHash } = await import("node:crypto");
    expect(createHash("sha256").update(notice.text, "utf8").digest("hex")).toBe(notice.hash);
    const { data: render } = await s.from("privacy_notice_renders").select("rendered_text").eq("notice_hash", notice.hash).single();
    expect(render!.rendered_text).toBe(notice.text);
  });

  it("los registros de consentimiento no se modifican ni se borran", async () => {
    const id = await userId("con.sexo@higiasa-academy.test");
    const { error: e1 } = await s.from("privacy_consents").update({ granted: false }).eq("user_id", id);
    expect(e1?.message).toMatch(/no se modifican|permission denied/);
    const { error: e2 } = await s.from("privacy_consents").delete().eq("user_id", id);
    expect(e2?.message).toMatch(/no se modifican|permission denied/);
    const { count } = await s.from("privacy_consents").select("id", { count: "exact", head: true }).eq("user_id", id);
    expect(count).toBe(2);
  });

  it("[6] la revocación del dato de sexo crea un registro nuevo y elimina el dato del perfil", async () => {
    const id = await userId(participant(1));
    const before = await rpc<{ company_id: string; sex: string | null; consent: boolean }[]>(await signIn(participant(1)), "my_sex_data");
    expect(before.find((r) => r.company_id === PETRO)).toMatchObject({ sex: "mujer", consent: true });
    const { count: n0 } = await s.from("privacy_consents").select("id", { count: "exact", head: true }).eq("user_id", id);
    await rpc(s, "set_sex_consent", { p_user: id, p_company: PETRO, p_grant: false, p_sex: null, p_ip_hash: "c".repeat(64), p_ua: "Firefox · Linux" });
    const { data: last } = await s.from("privacy_consents").select("scope,granted,granted_at,revoked_at,source").eq("user_id", id).order("created_at", { ascending: false }).limit(1).single();
    expect(last).toMatchObject({ scope: "dato_sexo", granted: false, granted_at: null, source: "perfil" });
    expect(last!.revoked_at).toBeTruthy();
    const { count: n1 } = await s.from("privacy_consents").select("id", { count: "exact", head: true }).eq("user_id", id);
    expect(n1).toBe(n0! + 1);
    const { data: m } = await s.from("memberships").select("sex").eq("user_id", id).eq("company_id", PETRO);
    expect(m!.every((x) => x.sex === null)).toBe(true);
    await expect(rpc(s, "set_sex_consent", { p_user: id, p_company: PETRO, p_grant: false, p_sex: null, p_ip_hash: "", p_ua: "" })).rejects.toThrow(/no hay una autorización/i);
  });

  it("[7] el administrador de empresa no ve consentimientos individuales (ni de otra empresa) ni el dato de sexo individual; solo agregados", async () => {
    const admin = await signInMfa(ADMIN_PETRO);
    const { data: own } = await admin.from("privacy_consents").select("user_id");
    const adminId = await userId(ADMIN_PETRO);
    expect(own!.every((r) => r.user_id === adminId)).toBe(true);
    const p1 = await userId(participant(1));
    const { data: other } = await admin.from("privacy_consents").select("id").eq("user_id", p1);
    expect(other).toEqual([]);
    const { error } = await admin.from("memberships").select("sex").eq("company_id", PETRO);
    expect(error).not.toBeNull();
    const stats = await rpc<Record<string, number>>(admin, "company_consent_stats", { p_company: PETRO, p_period: 2026 });
    expect(stats.participantes).toBeGreaterThan(0);
    expect(stats.autorizaron).toBeLessThanOrEqual(stats.participantes);
    expect(Object.keys(stats).sort()).toEqual(["autorizaron", "hombre", "mujer", "participantes", "prefiero_no_informar"]);
    await expect(rpc(admin, "company_consent_stats", { p_company: METAL, p_period: 2026 })).rejects.toThrow(/autorizado/i);
    const matrix = await rpc<Record<string, unknown>[]>(admin, "company_matrix", { p_company: PETRO, p_period: 2026 });
    expect(matrix.every((r) => !("sex" in r))).toBe(true);
    // La evidencia individual es solo para la superadministración
    await expect(rpc(admin, "consent_evidence", { p_query: participant(1) })).rejects.toThrow(/autorizado/i);
  });

  it("la superadministración exporta la evidencia de un titular y queda en auditoría", async () => {
    const sup = await signInMfa(SUPER);
    const ev = await rpc<{ titular: { correo: string }; registros: unknown[]; textos: Record<string, string> }>(sup, "consent_evidence", { p_query: participant(1) });
    expect(ev.titular.correo).toBe(participant(1));
    expect(ev.registros.length).toBeGreaterThanOrEqual(3);
    expect(Object.values(ev.textos)[0]).toMatch(/AVISO DE PROTECCIÓN DE DATOS PERSONALES/);
    const { data: audit } = await s.from("audit_log").select("action,entity").eq("entity", "privacy_consents").eq("action", "exportacion");
    expect(audit!.length).toBeGreaterThan(0);
  });

  it("[8] una solicitud de derechos sin sesión no se tramita hasta confirmar el correo", async () => {
    const c = anon();
    await expect(rpc(c, "submit_data_request", { p_full_name: "Titular Ficticio", p_email: "titular.dsr@ejemplo.test", p_type: "suspension",
      p_details: "Solicito la suspensión del tratamiento de prueba.", p_company_code: "EMP-NO-EXISTE", p_company: null, p_site_url: "http://localhost:3000" })).rejects.toThrow(/código/);
    const r = await rpc<{ request_number: string; status: string }>(c, "submit_data_request", { p_full_name: "Titular Ficticio", p_email: "titular.dsr@ejemplo.test",
      p_type: "suspension", p_details: "Solicito la suspensión del tratamiento de prueba.", p_company_code: "emp-petro-2026", p_company: null, p_site_url: "http://localhost:3000" });
    expect(r.status).toBe("pendiente_confirmacion");
    expect(r.request_number).toMatch(/^SOL-\d{4}-\d{6}$/);
    // La empresa responsable no la ve ni puede tramitarla aún
    const admin = await signInMfa(ADMIN_PETRO);
    const { data: hidden } = await admin.from("data_subject_requests").select("id").eq("request_number", r.request_number);
    expect(hidden).toEqual([]);
    const { data: row } = await s.from("data_subject_requests").select("id").eq("request_number", r.request_number).single();
    await expect(rpc(admin, "respond_data_request", { p_id: row!.id, p_status: "en_tramite", p_response: "" })).rejects.toThrow();
    // Bandeja simulada: el enlace de confirmación se registra, no se envía
    const { data: mail } = await s.from("email_outbox").select("payload,status").eq("to_email", "titular.dsr@ejemplo.test").eq("template", "dsr_confirmacion").single();
    expect(mail!.status).toBe("pendiente");
    const token = String((mail!.payload as { link: string }).link).split("token=")[1];
    await expect(rpc(c, "confirm_data_request", { p_token: "f".repeat(48) })).rejects.toThrow(/no es válido/);
    const ok = await rpc<{ status: string }>(c, "confirm_data_request", { p_token: token });
    expect(ok.status).toBe("recibida");
    await expect(rpc(c, "confirm_data_request", { p_token: token })).rejects.toThrow(/ya fue usado/);
    // Enrutada a la empresa con copia a la superadministración
    const { data: routed } = await s.from("email_outbox").select("to_email").eq("template", "dsr_nueva").contains("payload", { request_number: r.request_number });
    expect(routed!.map((x) => x.to_email).sort()).toEqual([ADMIN_PETRO, SUPER].sort());
    const { data: visible } = await admin.from("data_subject_requests").select("status").eq("request_number", r.request_number).single();
    expect(visible!.status).toBe("recibida");
    const metal = await signInMfa(ADMIN_METAL);
    const { data: notMine } = await metal.from("data_subject_requests").select("id").eq("request_number", r.request_number);
    expect(notMine).toEqual([]);
    await rpc(admin, "respond_data_request", { p_id: row!.id, p_status: "respondida", p_response: "Se suspendió el tratamiento (respuesta ficticia)." });
    const st = await rpc<{ status: string; response: string }>(c, "data_request_status", { p_number: r.request_number, p_email: "TITULAR.DSR@ejemplo.test" });
    expect(st).toMatchObject({ status: "respondida", response: "Se suspendió el tratamiento (respuesta ficticia)." });
    expect(await rpc(c, "data_request_status", { p_number: r.request_number, p_email: "otra@ejemplo.test" })).toBeNull();
    const { data: audit } = await s.from("audit_log").select("action").eq("entity", "data_subject_requests").eq("entity_id", row!.id);
    expect(audit!.length).toBeGreaterThanOrEqual(3);
  });

  it("con sesión, la solicitud queda vinculada a la cuenta y con plazo si está configurado", async () => {
    await s.from("privacy_settings").update({ dsr_response_days: 15 }).eq("id", 1);
    const c = await signIn(participant(2));
    const r = await rpc<{ request_number: string; status: string }>(c, "submit_data_request", { p_full_name: "Carlos Guamán", p_email: participant(2),
      p_type: "acceso", p_details: "Solicito copia de mis datos (prueba).", p_company_code: "", p_company: PETRO, p_site_url: "" });
    expect(r.status).toBe("recibida");
    const { data } = await s.from("data_subject_requests").select("user_id,company_id,due_date").eq("request_number", r.request_number).single();
    expect(data!.user_id).toBe(await userId(participant(2)));
    expect(data!.company_id).toBe(PETRO);
    expect(data!.due_date).toBeTruthy();
  });

  it("[5] al publicar una nueva versión, una persona existente debe revisarla y su avance se conserva", async () => {
    const p = await signIn(participant(1));
    expect(await rpc(p, "privacy_review_needed")).toBe(false);
    const id = await userId(participant(1));
    const { count: progress0 } = await s.from("lesson_progress").select("membership_id", { count: "exact", head: true }).in("membership_id",
      ((await s.from("memberships").select("id").eq("user_id", id)).data ?? []).map((m) => m.id));
    const sup = await signInMfa(SUPER);
    const { data: cur } = await sup.from("privacy_notices").select("*").eq("is_current", true).single();
    expect((await sup.from("privacy_notices").update({ is_current: false }).eq("id", cur!.id)).error).toBeNull();
    const { error } = await sup.from("privacy_notices").insert({ version: "1.2", title: cur!.title, content_md: cur!.content_md + "\n\nCambio de prueba.",
      controller_info: cur!.controller_info, processor_info: cur!.processor_info, is_current: true });
    expect(error).toBeNull();
    expect(await rpc(p, "privacy_review_needed")).toBe(true);
    const n = await currentNotice();
    expect(n.p_notice_version).toBe("1.2");
    await rpc(s, "review_privacy_notice", { p_user: id, p_version: n.p_notice_version, p_hash: n.p_notice_hash, p_sex_consent: false, p_sex: null, p_ip_hash: n.p_ip_hash, p_ua: n.p_ua });
    expect(await rpc(p, "privacy_review_needed")).toBe(false);
    const { data: last } = await s.from("privacy_consents").select("notice_version,source,scope").eq("user_id", id).order("created_at", { ascending: false }).limit(1).single();
    expect(last).toEqual({ notice_version: "1.2", source: "reaceptacion", scope: "informacion_obligatoria" });
    const { count: progress1 } = await s.from("lesson_progress").select("membership_id", { count: "exact", head: true }).in("membership_id",
      ((await s.from("memberships").select("id").eq("user_id", id)).data ?? []).map((m) => m.id));
    expect(progress1).toBe(progress0);
  });
});
