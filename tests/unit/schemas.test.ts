import { describe, expect, it } from "vitest";
import { companySchema, externalTrainingSchema, normativeRuleSchema, registrationSchema, formToObject } from "@/lib/validation/schemas";

const base = {
  first_names: "María José", last_names: "Ficticia Prueba", id_type: "cedula", id_number: "1710034065", email: "MJ@EJEMPLO.TEST",
  password: "Segura#2026x", password_confirm: "Segura#2026x", privacy_accepted: "on", privacy_version: "1.1", notice_hash: "a".repeat(64),
  position: "Técnica de campo", department: "Operaciones", sex: "", condition: "trabajador", registration_code: "emp-petro-2026", ruc: "",
};

describe("registro de participante", () => {
  it("acepta datos válidos y normaliza correo y código", () => {
    const r = registrationSchema.safeParse(base);
    expect(r.success).toBe(true);
    if (r.success) { expect(r.data.email).toBe("mj@ejemplo.test"); expect(r.data.registration_code).toBe("EMP-PETRO-2026"); }
  });
  it("rechaza contraseñas débiles", () => {
    for (const pw of ["corta1A", "sinmayusculas123", "SINMINUSCULAS123", "SinNumerosAqui"]) {
      expect(registrationSchema.safeParse({ ...base, password: pw, password_confirm: pw }).success).toBe(false);
    }
  });
  it("no permite usar la cédula como contraseña", () => {
    const pw = "Ab1710034065";
    const r = registrationSchema.safeParse({ ...base, password: pw, password_confirm: pw });
    expect(r.success).toBe(false);
    if (!r.success) expect(r.error.issues.some((i) => i.path[0] === "password")).toBe(true);
  });
  it("[LOPDP 1] exige la declaración obligatoria de lectura del aviso, su hash y una cédula válida", () => {
    expect(registrationSchema.safeParse({ ...base, privacy_accepted: undefined }).success).toBe(false);
    expect(registrationSchema.safeParse({ ...base, privacy_accepted: "" }).success).toBe(false);
    expect(registrationSchema.safeParse({ ...base, notice_hash: "" }).success).toBe(false);
    expect(registrationSchema.safeParse({ ...base, id_number: "1710034066" }).success).toBe(false);
  });
  it("exige que las contraseñas coincidan", () => {
    expect(registrationSchema.safeParse({ ...base, password_confirm: "Otra#2026xx" }).success).toBe(false);
  });
});

describe("dato de sexo (LOPDP)", () => {
  it("solo admite Mujer, Hombre y Prefiero no informar; es opcional", () => {
    for (const v of ["mujer", "hombre", "prefiero_no_informar", ""]) expect(registrationSchema.safeParse({ ...base, sex: v }).success).toBe(true);
    for (const v of ["otro", "prefiero_no_decir", "no_informar"]) expect(registrationSchema.safeParse({ ...base, sex: v }).success).toBe(false);
  });
  it("la autorización opcional es una casilla desmarcada por defecto (ausente = no autoriza)", () => {
    const r = registrationSchema.safeParse(base);
    expect(r.success && r.data.sex_consent).toBe("");
  });
});

describe("empresa", () => {
  const c = { legal_name: "Empresa Ficticia S.A.", ruc: "1790011223001", city: "Quito", responsible: "Persona Ficticia", period_year: "2026", planned_hours: "20" };
  it("acepta horas entre 10 y 40", () => {
    expect(companySchema.safeParse(c).success).toBe(true);
    expect(companySchema.safeParse({ ...c, planned_hours: "9" }).success).toBe(false);
    expect(companySchema.safeParse({ ...c, planned_hours: "41" }).success).toBe(false);
  });
  it("rechaza RUC inválido", () => { expect(companySchema.safeParse({ ...c, ruc: "123" }).success).toBe(false); });
});

describe("regla normativa", () => {
  const r = { period_year: "2026", min_hours: "10", max_hours: "40", execution_start: "2026-01-01", execution_end: "2026-12-31",
    report_deadline: "2027-02-28", legal_basis: "Acuerdo Ministerial de prueba", source: "Registro Oficial", verification_status: "verificado" };
  it("separa periodo de ejecución y plazo de reporte", () => {
    expect(normativeRuleSchema.safeParse(r).success).toBe(true);
    expect(normativeRuleSchema.safeParse({ ...r, report_deadline: "2026-06-30" }).success).toBe(false);
  });
  it("máximo ≥ mínimo; máximo vacío = sin máximo", () => {
    expect(normativeRuleSchema.safeParse({ ...r, max_hours: "5" }).success).toBe(false);
    expect(normativeRuleSchema.safeParse({ ...r, max_hours: "" }).success).toBe(true);
  });
});

describe("capacitación externa", () => {
  it("exige al menos un literal y duración positiva", () => {
    const fd = new FormData();
    for (const [k, v] of Object.entries({ name: "Curso externo", provider: "Entidad ficticia", execution_date: "2026-03-10", duration_hours: "4", modality: "virtual", source_type: "otra" })) fd.set(k, v);
    expect(externalTrainingSchema.safeParse(formToObject(fd, ["topics"])).success).toBe(false);
    fd.append("topics", "a");
    expect(externalTrainingSchema.safeParse(formToObject(fd, ["topics"])).success).toBe(true);
  });
});
