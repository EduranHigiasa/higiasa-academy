import { describe, expect, it } from "vitest";
import ExcelJS from "exceljs";
import { matrixTable, toCsv, toXlsx, toPdf } from "@/lib/reports";
import type { MatrixRow } from "@/lib/company";

const row = (over: Partial<MatrixRow> = {}): MatrixRow => ({
  membership_id: "m1", id_type: "cedula", id_number: "1710034065", first_names: "Ana", last_names: "Ficticia", email: "ana@ejemplo.test",
  sex: null, job_position: "Operadora", department: "Planta", member_condition: "directorio", membership_status: "aprobado", registered_at: "2026-03-01T10:00:00Z",
  summary: { course_hours: 4, external_hours: 2, total_hours: 6, planned_hours: 20, topics_covered: ["a", "b"], traffic_light: "amarillo", started_at: "2026-03-02T15:00:00Z",
    final_passed_at: null, final_score: null, certificate_code: null } as unknown as MatrixRow["summary"],
  ...over,
});
const maps = [
  { field_key: "last_names", column_label: "Apellidos", position: 2, enabled: true },
  { field_key: "id_number", column_label: "Identificación", position: 1, enabled: true },
  { field_key: "email", column_label: "Correo", position: 3, enabled: false },
  { field_key: "total_hours", column_label: "Horas totales", position: 4, enabled: true },
  { field_key: "topics", column_label: "Temas", position: 5, enabled: true },
];

describe("matriz por empresa y periodo", () => {
  it("respeta el mapeo configurable (orden, etiquetas, inclusión)", () => {
    const t = matrixTable([row()], maps, "Matriz", "Periodo 2026");
    expect(t.headers).toEqual(["Identificación", "Apellidos", "Horas totales", "Temas"]);
    expect(t.rows[0]).toEqual(["1710034065", "Ficticia", 6, "a) b)"]);
  });
  it("CSV con BOM, escapado y protección contra fórmulas", () => {
    const t = matrixTable([row({ last_names: '=HYPERLINK("x")' }), row({ last_names: "Pérez, Ruiz" })], maps, "M", "S");
    const csv = toCsv(t);
    expect(csv.startsWith("\uFEFF")).toBe(true);
    expect(csv).toContain(`"'=HYPERLINK(""x"")"`);
    expect(csv).toContain(`"Pérez, Ruiz"`);
    expect(csv.split("\r\n").filter(Boolean)).toHaveLength(3);
  });
  it("Excel legible con los encabezados y valores", async () => {
    const t = matrixTable([row()], maps, "Matriz 2026", "Petroandes");
    const buf = await toXlsx([t]);
    const wb = new ExcelJS.Workbook(); await wb.xlsx.load(buf as unknown as ArrayBuffer);
    const ws = wb.worksheets[0];
    const values = ws.getSheetValues().flat().filter((v) => v !== undefined && v !== null).map(String);
    expect(values).toContain("Identificación");
    expect(values).toContain("1710034065");
  });
  it("PDF válido", async () => {
    const pdf = await toPdf([matrixTable([row()], maps, "Matriz", "S")], "pie");
    expect(Buffer.from(pdf).subarray(0, 5).toString()).toBe("%PDF-");
  });
});
