import { test, expect } from "@playwright/test";
import { login, loginAdmin, PETRO, ADMIN_PETRO } from "./helpers";

test.describe("Aprobación por el administrador de empresa", () => {
  test("el panel de empresa exige MFA", async ({ page }) => {
    await login(page, ADMIN_PETRO, undefined, `/empresa/${PETRO}`);
    await expect(page).toHaveURL(/\/mfa/);
    await page.goto(`/empresa/${PETRO}/registros`);
    await expect(page).toHaveURL(/\/mfa/);
  });

  test("2. el administrador aprueba el registro pendiente", async ({ page, browser }) => {
    await loginAdmin(page, ADMIN_PETRO, `/empresa/${PETRO}/registros`);
    await page.goto(`/empresa/${PETRO}/registros?estado=pendiente`);
    const row = page.getByTestId("registro-registro.e2e@higiasa-academy.test");
    await expect(row).toBeVisible();
    await expect(row).toContainText("09******56"); // identificación enmascarada
    await row.getByRole("button", { name: "Aprobar" }).click();
    await expect(row).toHaveCount(0);
    await page.goto(`/empresa/${PETRO}/registros?estado=aprobado`);
    await expect(page.getByTestId("registro-registro.e2e@higiasa-academy.test")).toContainText("Aprobado");

    const ctx = await browser.newContext();
    const p = await ctx.newPage();
    await login(p, "registro.e2e@higiasa-academy.test", "Valeria#Segura2026");
    await p.goto("/mi");
    await expect(p.getByText("Aprobado").first()).toBeVisible();
    await ctx.close();
  });

  test("un administrador no accede al panel de otra empresa", async ({ page }) => {
    await loginAdmin(page, "admin.metalmecanica@higiasa-academy.test", "/mi");
    const r = await page.goto(`/empresa/${PETRO}`);
    expect(page.url()).not.toContain(`/empresa/${PETRO}`);
    expect(r?.status()).toBeLessThan(500);
    const api = await page.request.get(`/api/reportes/${PETRO}/matriz?formato=csv`);
    expect(api.status()).toBe(403);
  });
});
