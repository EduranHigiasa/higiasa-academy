import { test, expect, devices } from "@playwright/test";
import { login, participant, mem, moduleIds, completeLessons, signIn } from "./helpers";

test.describe("Curso", () => {
  test("4. se retoma desde el celular con «CONTINUAR MI CAPACITACIÓN»", async ({ browser }) => {
    const desktop = await browser.newContext();
    const pc = await desktop.newPage();
    await login(pc, participant(2));
    await pc.goto("/mi");
    await pc.getByRole("link", { name: "CONTINUAR MI CAPACITACIÓN" }).click();
    await pc.waitForURL(/\/mi\/curso\/leccion\//);
    const first = pc.url();
    await pc.getByRole("button", { name: "Marcar como leída y continuar" }).click();
    await pc.waitForURL((u) => u.href !== first);
    const second = pc.url();
    expect(second).toMatch(/\/mi\/curso\/leccion\//);
    await desktop.close();

    const phoneCtx = await browser.newContext({ ...devices["iPhone 13"] });
    const phone = await phoneCtx.newPage();
    await login(phone, participant(2));
    await phone.goto("/mi");
    await phone.getByRole("link", { name: "CONTINUAR MI CAPACITACIÓN" }).click();
    await phone.waitForURL(/\/mi\/curso\/leccion\//);
    expect(phone.url()).toBe(second);
    // Sin desbordamiento horizontal en móvil
    const overflow = await phone.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
    expect(overflow).toBeLessThanOrEqual(1);
    await phoneCtx.close();
  });

  test("5. la evaluación no expone respuestas correctas y se califica en el servidor", async ({ page }) => {
    const api = await signIn(participant(3));
    const [m1] = await moduleIds();
    await completeLessons(api, mem(3), m1);
    const bodies: string[] = [];
    // Se revisan el documento y las respuestas de datos (fetch/RSC/acciones), no los bundles de JavaScript
    page.on("response", async (r) => { if (!["document", "fetch", "xhr"].includes(r.request().resourceType())) return; try { bodies.push(await r.text()); } catch { /* binario */ } });
    await login(page, participant(3));
    await page.goto(`/mi/curso/evaluacion/${m1}`);
    const start = page.getByRole("button", { name: /Iniciar|Comenzar|Continuar/ });
    if (await start.isVisible().catch(() => false)) await start.click();
    await expect(page.getByTestId("quiz-question")).toHaveCount(10);
    await page.waitForLoadState("networkidle");
    const html = await page.content();
    expect(html).not.toMatch(/correct_index|"justification"|is_best/);
    for (const b of bodies) expect(b).not.toMatch(/correct_index|"justification"|is_best/);
    for (const q of await page.getByTestId("quiz-question").all()) await q.getByRole("radio").first().check();
    await page.getByRole("button", { name: /Entregar/ }).click();
    await expect(page.getByTestId("quiz-score")).toBeVisible();
  });
});
