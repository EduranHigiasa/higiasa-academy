import { describe, expect, it } from "vitest";
import { summarizeUserAgent } from "@/lib/user-agent";
import { dataRequestSchema, dsrLookupSchema } from "@/lib/validation/schemas";

describe("agente de usuario resumido (sin huella del dispositivo)", () => {
  it("devuelve solo navegador y sistema", () => {
    expect(summarizeUserAgent("Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36")).toBe("Chrome · Windows");
    expect(summarizeUserAgent("Mozilla/5.0 (iPhone; CPU iPhone OS 18_1 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.1 Mobile/15E148 Safari/604.1")).toBe("Safari · iOS");
    expect(summarizeUserAgent("Mozilla/5.0 (Linux; Android 14) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0 Mobile Safari/537.36 EdgA/131.0 Edg/131.0")).toBe("Edge · Android");
    expect(summarizeUserAgent(null)).toBe("Otro navegador · Otro sistema");
  });
});

describe("solicitudes de derechos del titular", () => {
  const base = { full_name: "Persona Ficticia", email: "p@ejemplo.test", request_type: "acceso", details: "Solicito copia de mis datos." };
  it("sin sesión exige el código de la empresa", () => {
    expect(dataRequestSchema.safeParse(base).success).toBe(false);
    expect(dataRequestSchema.safeParse({ ...base, company_code: "emp-petro-2026" }).success).toBe(true);
    expect(dataRequestSchema.safeParse({ ...base, company_id: "00000000-0000-4000-8000-000000000001" }).success).toBe(true);
  });
  it("incluye los nuevos derechos", () => {
    for (const t of ["actualizacion", "suspension", "no_automatizadas", "revocar_sexo"]) {
      expect(dataRequestSchema.safeParse({ ...base, company_code: "EMP-PETRO-2026", request_type: t }).success).toBe(true);
    }
  });
  it("valida el número de solicitud", () => {
    expect(dsrLookupSchema.safeParse({ request_number: "sol-2026-000012", email: "p@ejemplo.test" }).success).toBe(true);
    expect(dsrLookupSchema.safeParse({ request_number: "12", email: "p@ejemplo.test" }).success).toBe(false);
  });
});
