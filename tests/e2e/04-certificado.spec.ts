import { test, expect } from "@playwright/test";
import { login, participant, service, mem } from "./helpers";

test.describe("Certificado y verificación pública", () => {
  test("7-8. descarga el PDF y la verificación muestra solo datos mínimos", async ({ page }) => {
    await login(page, participant(1));
    await page.goto("/mi/certificados");
    const { data: c } = await service().from("certificates").select("id,code,full_name").eq("membership_id", mem(1)).eq("status", "valido").single();
    await expect(page.getByText(c!.code)).toBeVisible();
    const pdf = await page.request.get(`/api/certificados/${c!.id}`);
    expect(pdf.status()).toBe(200);
    expect(pdf.headers()["content-type"]).toContain("application/pdf");
    expect((await pdf.body()).subarray(0, 5).toString()).toBe("%PDF-");

    const anon = await page.context().browser()!.newContext();
    const v = await anon.newPage();
    await v.goto(`/verificar/${c!.code}`);
    const box = v.getByTestId("verify-result");
    await expect(box).toContainText(c!.full_name);
    await expect(box).toContainText(/10/);
    await expect(box).toContainText(/válido/i);
    const text = await v.locator("main").innerText();
    expect(text).not.toMatch(/\d{10}/); // ni cédula ni RUC
    expect(text).not.toContain("@");
    // Un tercero no puede descargar el PDF
    const denied = await v.request.get(`/api/certificados/${c!.id}`);
    expect([401, 403, 404]).toContain(denied.status());
    await v.goto("/verificar/HA-2026-NOEXISTE00");
    await expect(v.getByTestId("verify-result")).toContainText(/no encontr|no existe|No se encontró/i);
    await anon.close();
  });

  test("7. sin todas las condiciones no hay certificado", async ({ page }) => {
    await login(page, participant(2));
    await page.goto("/mi/certificados");
    await expect(page.getByText("Aún no tiene certificados")).toBeVisible();
  });
});
