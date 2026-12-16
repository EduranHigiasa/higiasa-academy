import { test, expect } from "@playwright/test";
import ExcelJS from "exceljs";
import { loginAdmin, login, participant, PETRO, ADMIN_PETRO, SUPER, service } from "./helpers";

test.describe("Exportaciones y configuración", () => {
  test("10. matriz en CSV, Excel y PDF solo con datos de la empresa", async ({ page }) => {
    await loginAdmin(page, ADMIN_PETRO, `/empresa/${PETRO}/reportes`);
    await page.goto(`/empresa/${PETRO}/reportes`);
    await expect(page.getByText(/no constituye|no se garantiza|insumo/i).first()).toBeVisible();
    const { data: own } = await service().from("profiles").select("id_number").eq("id", "aaaaaaaa-0000-4000-8000-000000000101").single();
    const { data: other } = await service().from("profiles").select("id_number").eq("id", "aaaaaaaa-0000-4000-8000-000000000107").single();

    const csv = await page.request.get(`/api/reportes/${PETRO}/matriz?formato=csv&periodo=2026`);
    expect(csv.status()).toBe(200);
    expect(csv.headers()["content-type"]).toContain("text/csv");
    const text = await csv.text();
    expect(text.charCodeAt(0)).toBe(0xfeff);
    expect(text).toContain(own!.id_number);
    expect(text).not.toContain(other!.id_number);

    const xlsx = await page.request.get(`/api/reportes/${PETRO}/matriz?formato=xlsx&periodo=2026`);
    expect(xlsx.status()).toBe(200);
    const wb = new ExcelJS.Workbook(); await wb.xlsx.load((await xlsx.body()) as unknown as ArrayBuffer);
    const cells = wb.worksheets[0].getSheetValues().flat().map(String);
    expect(cells).toContain(own!.id_number);

    const pdf = await page.request.get(`/api/reportes/${PETRO}/matriz?formato=pdf&periodo=2026`);
    expect((await pdf.body()).subarray(0, 5).toString()).toBe("%PDF-");
    for (const tipo of ["externas", "sensibilizacion"]) {
      const r = await page.request.get(`/api/reportes/${PETRO}/${tipo}?formato=csv&periodo=2026`);
      expect(r.status()).toBe(200);
    }
    const { data: log } = await service().from("audit_log").select("action").eq("company_id", PETRO).eq("action", "exportacion");
    expect(log!.length).toBeGreaterThan(0);
  });

  test("un participante no puede exportar", async ({ page }) => {
    await login(page, participant(1));
    const r = await page.request.get(`/api/reportes/${PETRO}/matriz?formato=csv`);
    expect(r.status()).toBe(403);
  });

  test("11. el superadministrador edita la regla normativa desde la interfaz", async ({ page }) => {
    await loginAdmin(page, SUPER, "/admin/normativa");
    await page.goto("/admin/normativa");
    await page.waitForLoadState("networkidle"); // esperar la hidratación antes de escribir
    const form = page.locator("form").filter({ has: page.locator('input[name="period_year"][value="2026"]') });
    await form.locator('textarea[name="notes"]').fill("Nota editada desde la prueba E2E");
    await form.getByRole("button", { name: "Guardar cambios" }).click();
    await expect(page.getByText("Regla del periodo 2026 guardada.")).toBeVisible();
    const { data } = await service().from("normative_rules").select("notes").eq("period_year", 2026).single();
    expect(data!.notes).toBe("Nota editada desde la prueba E2E");
    await page.goto("/");
    await expect(page.getByText(/2027/).first()).toBeVisible();
  });
});
