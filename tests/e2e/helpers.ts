import { expect, type Page } from "@playwright/test";
import { existsSync, readFileSync, writeFileSync } from "node:fs";
import { totp } from "../totp";
export { PETRO, METAL, PASSWORD, participant, ADMIN_PETRO, ADMIN_METAL, SUPER, mem, moduleIds, completeLessons, signIn, service } from "../integration/helpers";

const SECRETS_FILE = ".local-stack/test-mfa-secrets.json";
const readSecrets = (): Record<string, string> => (existsSync(SECRETS_FILE) ? JSON.parse(readFileSync(SECRETS_FILE, "utf8")) : {});

export async function login(page: Page, email: string, password = "Demo#Higiasa2026", next?: string) {
  await page.goto(`/ingresar${next ? `?next=${encodeURIComponent(next)}` : ""}`);
  await page.locator("input[name=email]").fill(email);
  await page.locator("input[name=password]").fill(password);
  await page.getByRole("button", { name: "Ingresar" }).click();
  await page.waitForURL((u) => !u.pathname.startsWith("/ingresar"), { waitUntil: "commit" });
}

/** Completa el segundo factor (TOTP). Inscribe el autenticador la primera vez. */
export async function passMfa(page: Page, email: string) {
  await page.waitForURL(/\/mfa/, { waitUntil: "commit" });
  const secretEl = page.getByTestId("mfa-secret");
  const verifyBtn = page.getByRole("button", { name: "Verificar" });
  await expect(verifyBtn).toBeEnabled();
  let secret = readSecrets()[email];
  if (await secretEl.isVisible().catch(() => false)) {
    secret = (await secretEl.textContent())!.trim();
    writeFileSync(SECRETS_FILE, JSON.stringify({ ...readSecrets(), [email]: secret }), { mode: 0o600 });
  }
  await page.getByLabel(/Código de 6 dígitos/).fill(totp(secret!));
  await verifyBtn.click();
  await page.waitForURL((u) => !u.pathname.startsWith("/mfa"), { waitUntil: "commit" });
}

export async function loginAdmin(page: Page, email: string, next: string) {
  await login(page, email, undefined, next);
  await passMfa(page, email);
}

/** El cuadro de protección de datos aparece al entrar: se declara la lectura (sin autorizar el dato de sexo) */
export async function acceptPrivacyModal(page: Page, sexConsent = false) {
  const dlg = page.getByRole("dialog", { name: /Información y autorización/ });
  await expect(dlg).toBeVisible();
  await dlg.getByTestId("consent-info").check();
  if (sexConsent) await dlg.getByTestId("consent-sex").check();
  await dlg.getByRole("button", { name: "Aceptar y continuar" }).click();
  await expect(dlg).toBeHidden();
}

