import { devices, expect, test } from "@playwright/test";

/**
 * Landing pública (tarefa 023). Não cria conta e não depende de ordem: só
 * verifica rotas públicas, âncoras, ausência de console error, overflow e o
 * comportamento com `prefers-reduced-motion: reduce`.
 */
test("landing abre sem login e os CTAs levam às rotas públicas", async ({ page }) => {
  const errors: string[] = [];
  page.on("console", (message) => {
    if (message.type() === "error") errors.push(message.text());
  });

  await page.goto("/");

  await expect(page.getByRole("heading", { level: 1, name: /Quem chamar hoje/ })).toBeVisible();
  // O que já está na viewport é marcado visível de imediato, sem virar pending.
  await expect(page.locator("[data-reveal]").first()).toHaveAttribute(
    "data-reveal-visible",
    "true",
  );
  await expect(page.locator('a[href="/cadastro"]:visible').first()).toHaveAttribute(
    "href",
    "/cadastro",
  );

  await page.getByRole("link", { name: "Entrar" }).click();
  await expect(page).toHaveURL(/\/login$/);

  await page.goto("/");
  await page.getByRole("link", { name: "Ver como funciona" }).click();
  await expect(page).toHaveURL(/#como-funciona$/);
  await expect(page.getByRole("heading", { name: /Três passos/ })).toBeVisible();

  await page.goto("/precos");
  await expect(page.getByRole("heading", { level: 1, name: /Planos e preços/ })).toBeVisible();

  expect(errors).toEqual([]);
});

test("landing não tem overflow horizontal", async ({ page }) => {
  await page.goto("/");
  const overflow = await page.evaluate(
    () => document.documentElement.scrollWidth > window.innerWidth + 1,
  );
  expect(overflow).toBe(false);
});

test("reduced motion mantém o estado final visível e sem animação", async ({
  browser,
}, testInfo) => {
  const context = await browser.newContext({
    ...devices[testInfo.project.name === "mobile-chrome" ? "Pixel 7" : "Desktop Chrome"],
    baseURL: testInfo.project.use.baseURL,
    reducedMotion: "reduce",
  });
  const page = await context.newPage();

  await page.goto("/");

  const firstReveal = page.locator("[data-reveal]").first();
  await expect(firstReveal).toBeVisible();
  // Com reduce, o controller não roda: não há pending nem marcação de visible.
  expect(await firstReveal.getAttribute("data-reveal-pending")).toBeNull();
  expect(await firstReveal.getAttribute("data-reveal-visible")).toBeNull();
  await expect(firstReveal).toHaveCSS("opacity", "1");
  await expect(firstReveal).toHaveCSS("transform", /(none|matrix\(1, 0, 0, 1, 0, 0\))/);
  expect(
    await firstReveal.evaluate((element) => getComputedStyle(element).transitionDuration),
  ).toBe("0s");

  await expect(page.locator("[data-demo-running]")).toHaveAttribute("data-demo-running", "false");
  await expect(page.getByRole("heading", { level: 1 })).toBeVisible();

  await context.close();
});
