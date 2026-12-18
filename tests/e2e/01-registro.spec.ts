import { test, expect, type Page } from "@playwright/test";
import { acceptPrivacyModal } from "./helpers";

const EMAIL = "registro.e2e@higiasa-academy.test";

async function fill(page: Page, code: string, email = EMAIL) {
  await page.goto("/registro");
  await page.waitForLoadState("networkidle");
  await acceptPrivacyModal(page);
  await page.locator("#f-registration_code").fill(code);
  await page.locator("#f-first_names").fill("Valeria");
  await page.locator("#f-last_names").fill("Prueba Ficticia");
  await page.locator("#f-id_number").fill("0926687856");
  await page.locator("#f-email").fill(email);
  await page.locator("#f-position").fill("Supervisora de planta");
  await page.locator("#f-department").fill("Producción");
  await page.locator("#f-condition").selectOption("trabajador");
  await page.locator("#f-password").fill("Valeria#Segura2026");
  await page.locator("#f-password_confirm").fill("Valeria#Segura2026");
  await page.getByRole("button", { name: "Crear mi cuenta" }).click();
}

test.describe("Registro con código de empresa", () => {
  test("3. rechaza un código inexistente o revocado", async ({ page }) => {
    for (const code of ["EMP-NOEXISTE-99", "EMP-PETRO-REVOC"]) {
      await fill(page, code);
      await expect(page.getByText("El código de registro no es válido o fue revocado").first()).toBeVisible();
    }
  });

  test("valida en el cliente la cédula y la contraseña", async ({ page }) => {
    await page.goto("/registro");
    await page.waitForLoadState("networkidle");
    await acceptPrivacyModal(page);
    await page.locator("#f-id_number").fill("1710034066");
    await page.locator("#f-password").fill("debil");
    await page.getByRole("button", { name: "Crear mi cuenta" }).click();
    await expect(page.getByText(/Cédula inválida/)).toBeVisible();
    await expect(page.getByText(/al menos 10 caracteres/)).toBeVisible();
  });

  test("1. registro con código válido → correo de verificación → queda PENDIENTE", async ({ page }) => {
    await fill(page, "emp-petro-2026");
    await expect(page.getByText(/Registro recibido/)).toBeVisible();
    let link: string | undefined;
    for (let i = 0; i < 20 && !link; i++) {
      const mails = await (await fetch(`http://localhost:54324/messages?to=${EMAIL}`)).json();
      link = mails[0]?.html?.match(/href="([^"]*auth\/confirm[^"]*)"/)?.[1]?.replace(/&amp;/g, "&");
      if (!link) await page.waitForTimeout(500);
    }
    expect(link).toBeTruthy();
    await page.goto(link!);
    await page.waitForURL(/\/mi/);
    await expect(page.getByText("Pendiente de aprobación").first()).toBeVisible();
  });

  test("detecta registro duplicado", async ({ page }) => {
    await fill(page, "EMP-PETRO-2026");
    await expect(page.getByText(/Ya existe una cuenta con esta identificación/).first()).toBeVisible();
  });
});
