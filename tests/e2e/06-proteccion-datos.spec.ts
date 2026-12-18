import { test, expect, type Page } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
import { acceptPrivacyModal, login, participant, service } from "./helpers";

const dialog = (page: Page) => page.getByRole("dialog", { name: /Información y autorización para el tratamiento de datos personales/ });

async function openRegistro(page: Page) {
  await page.goto("/registro");
  await page.waitForLoadState("networkidle");
  await expect(dialog(page)).toBeVisible();
}

async function fillForm(page: Page, email: string, cedula: string) {
  await page.locator("#f-registration_code").fill("EMP-PETRO-2026");
  await page.locator("#f-first_names").fill("Daniela");
  await page.locator("#f-last_names").fill("Prueba Ficticia");
  await page.locator("#f-id_number").fill(cedula);
  await page.locator("#f-email").fill(email);
  await page.locator("#f-position").fill("Asistente");
  await page.locator("#f-department").fill("Administración");
  await page.locator("#f-condition").selectOption("trabajador");
  await page.locator("#f-password").fill("Daniela#Segura2026");
  await page.locator("#f-password_confirm").fill("Daniela#Segura2026");
}

test.describe("Protección de datos personales: cuadro de información y autorización", () => {
  test("2. ninguna casilla aparece marcada por defecto y los botones de avance están deshabilitados", async ({ page }) => {
    await openRegistro(page);
    const dlg = dialog(page);
    await expect(dlg).toHaveAttribute("aria-modal", "true");
    await expect(dlg.getByTestId("consent-info")).not.toBeChecked();
    await expect(dlg.getByTestId("consent-sex")).not.toBeChecked();
    expect(await page.locator('input[type="checkbox"]:checked').count()).toBe(0);
    await expect(dlg.getByRole("button", { name: "Aceptar y continuar" })).toBeDisabled();
    await expect(dlg.getByRole("link", { name: /Leer el aviso completo/ })).toHaveAttribute("target", "_blank");
    expect(await dlg.locator("li").count()).toBeLessThanOrEqual(8);
  });

  test("1. no se puede crear una cuenta sin marcar la casilla obligatoria", async ({ page }) => {
    await openRegistro(page);
    const dlg = dialog(page);
    // Solo la casilla opcional no basta
    await dlg.getByTestId("consent-sex").check();
    await expect(dlg.getByRole("button", { name: "Aceptar y continuar" })).toBeDisabled();
    // Es obligatorio: Escape no lo cierra
    await page.keyboard.press("Escape");
    await expect(dlg).toBeVisible();
    // El botón "Crear mi cuenta" sigue deshabilitado detrás del cuadro
    await expect(page.locator("form button[type=submit]", { hasText: "Crear mi cuenta" })).toBeDisabled();
    // Cancelar vuelve al inicio sin crear la cuenta
    await dlg.getByRole("button", { name: "Cancelar" }).click();
    await page.waitForURL((u) => u.pathname === "/");
  });

  test("3 y 4. sin la casilla opcional el sexo queda deshabilitado y no se guarda; se registra la declaración con versión y hash", async ({ page }) => {
    const email = "daniela.lopdp@higiasa-academy.test";
    await openRegistro(page);
    await acceptPrivacyModal(page, false);
    await expect(page.locator("#f-sex")).toBeDisabled();
    await expect(page.getByRole("button", { name: "Crear mi cuenta" })).toBeEnabled();
    await fillForm(page, email, "1712345600");
    await page.getByRole("button", { name: "Crear mi cuenta" }).click();
    await expect(page.getByText(/Registro recibido/).first()).toBeVisible();
    const s = service();
    const { data: prof } = await s.from("profiles").select("id").eq("email", email).single();
    const { data: m } = await s.from("memberships").select("sex").eq("user_id", prof!.id).single();
    expect(m!.sex).toBeNull();
    const { data: n } = await s.rpc("current_privacy_notice");
    const { data: c } = await s.from("privacy_consents").select("scope,notice_version,notice_hash,source").eq("user_id", prof!.id);
    expect(c).toEqual([{ scope: "informacion_obligatoria", notice_version: n.version, notice_hash: n.hash, source: "registro" }]);
  });

  test("3b. con la casilla opcional, el sexo se habilita y se guarda con su autorización", async ({ page }) => {
    const email = "andrea.lopdp@higiasa-academy.test";
    await openRegistro(page);
    await acceptPrivacyModal(page, true);
    await expect(page.locator("#f-sex")).toBeEnabled();
    expect(await page.locator("#f-sex option").allTextContents()).toEqual(["Seleccione…", "Mujer", "Hombre", "Prefiero no informar"]);
    await fillForm(page, email, "1712345618");
    await page.locator("#f-sex").selectOption("prefiero_no_informar");
    await page.getByRole("button", { name: "Crear mi cuenta" }).click();
    await expect(page.getByText(/Registro recibido/).first()).toBeVisible();
    const s = service();
    const { data: prof } = await s.from("profiles").select("id").eq("email", email).single();
    const { data: m } = await s.from("memberships").select("sex").eq("user_id", prof!.id).single();
    expect(m!.sex).toBe("prefiero_no_informar");
    const { data: c } = await s.from("privacy_consents").select("scope").eq("user_id", prof!.id).order("scope");
    expect(c!.map((x) => x.scope)).toEqual(["dato_sexo", "informacion_obligatoria"]);
  });

  test("9. el cuadro es navegable con teclado, atrapa el foco y cumple WCAG 2.1 AA (axe)", async ({ page }) => {
    await openRegistro(page);
    const dlg = dialog(page);
    // El foco inicia dentro del cuadro y no sale de él al tabular en ambos sentidos
    expect(await page.evaluate(() => !!document.activeElement?.closest('[role="dialog"]'))).toBe(true);
    for (let i = 0; i < 12; i++) {
      await page.keyboard.press("Tab");
      expect(await page.evaluate(() => !!document.activeElement?.closest('[role="dialog"]'))).toBe(true);
    }
    for (let i = 0; i < 6; i++) {
      await page.keyboard.press("Shift+Tab");
      expect(await page.evaluate(() => !!document.activeElement?.closest('[role="dialog"]'))).toBe(true);
    }
    // Operable solo con teclado: marcar la casilla obligatoria con Espacio y aceptar con Enter
    await dlg.getByTestId("consent-info").focus();
    await page.keyboard.press("Space");
    await expect(dlg.getByTestId("consent-info")).toBeChecked();
    const results = await new AxeBuilder({ page }).include('[data-testid="privacy-modal"]').withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"]).analyze();
    expect(results.violations.map((v) => `${v.id}: ${v.help}`)).toEqual([]);
    await dlg.getByRole("button", { name: "Aceptar y continuar" }).focus();
    await page.keyboard.press("Enter");
    await expect(dlg).toBeHidden();
  });

  test("10. el cuadro funciona en un celular de 390 px", async ({ browser }) => {
    const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true });
    const page = await ctx.newPage();
    await openRegistro(page);
    const dlg = dialog(page);
    const box = await dlg.boundingBox();
    expect(box!.x).toBeGreaterThanOrEqual(0);
    expect(box!.x + box!.width).toBeLessThanOrEqual(390);
    expect(box!.y + box!.height).toBeLessThanOrEqual(844);
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(390);
    // Los botones quedan visibles (pie fijo del cuadro) y el contenido se desplaza dentro
    await expect(dlg.getByRole("button", { name: "Aceptar y continuar" })).toBeInViewport();
    await dlg.getByTestId("consent-info").tap();
    await dlg.getByRole("button", { name: "Aceptar y continuar" }).tap();
    await expect(dlg).toBeHidden();
    await ctx.close();
  });

  test("Mi perfil → Privacidad: historial y revocación del dato de sexo", async ({ page }) => {
    await login(page, participant(2));
    await page.goto("/mi/perfil#privacidad");
    await expect(page.getByRole("heading", { name: "Privacidad" })).toBeVisible();
    await expect(page.getByRole("table", { name: "Historial de consentimientos" })).toBeVisible();
    page.once("dialog", (d) => d.accept());
    await page.getByRole("button", { name: "Revocar mi autorización" }).click();
    await expect(page.getByText(/Autorización revocada/).first()).toBeVisible();
    await expect(page.getByText("No autorizado").first()).toBeVisible();
  });

  test("/verificar informa qué datos se muestran y el pie enlaza el aviso", async ({ page }) => {
    await page.goto("/verificar");
    await expect(page.getByTestId("verify-scope")).toHaveText("Al verificar se mostrarán únicamente: nombre del participante, curso, horas acreditadas, fecha de emisión y estado del certificado.");
    await expect(page.getByRole("link", { name: "Aviso de protección de datos personales" })).toBeVisible();
  });
  test("5. con una nueva versión, una persona existente debe revisarla al iniciar sesión y conserva su avance", async ({ page }) => {
    const s = service();
    const { data: cur } = await s.from("privacy_notices").select("*").eq("is_current", true).single();
    await s.from("privacy_notices").update({ is_current: false }).eq("id", cur!.id);
    await s.from("privacy_notices").insert({ version: "1.9", title: cur!.title, content_md: `${cur!.content_md}\n\nCambio de prueba E2E.`,
      controller_info: cur!.controller_info, processor_info: cur!.processor_info, is_current: true });
    await login(page, participant(1));
    await page.waitForURL(/\/privacidad\/revisar/);
    const dlg = dialog(page);
    await expect(dlg).toBeVisible();
    await expect(dlg.getByText(/versión 1\.9/).first()).toBeVisible();
    // Ya había autorizado el dato de sexo en el registro: se informa cómo revocarlo
    await expect(dlg.getByTestId("sex-already")).toBeVisible();
    await dlg.getByTestId("consent-info").check();
    await dlg.getByRole("button", { name: "Aceptar y continuar" }).click();
    await page.waitForURL(/\/mi/);
    // El avance se conserva (participante 1 tiene el curso completo y certificado)
    await expect(page.getByText("100 %").first()).toBeVisible();
  });

});
