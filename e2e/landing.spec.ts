import { devices, expect, test } from "@playwright/test";

/**
 * Landing pública (tarefa 023). Não cria conta e não depende de ordem: só
 * verifica rotas públicas, âncoras, ausência de console error, overflow e o
 * comportamento com `prefers-reduced-motion: reduce`.
 */
test("landing abre sem login e os CTAs levam às rotas públicas", async ({ page, isMobile }) => {
  const errors: string[] = [];
  page.on("console", (message) => {
    if (message.type() === "error") errors.push(message.text());
  });

  await page.goto("/");

  await expect(page.getByRole("heading", { level: 1, name: /Quem chamar hoje/ })).toBeVisible();
  await expect(page.locator('a[href="/cadastro"]:visible').first()).toHaveAttribute(
    "href",
    "/cadastro",
  );

  // Em v4 o botão Entrar aparece apenas no desktop. No mobile ele está oculto
  // (.lp-ent { display: none } no @media max-width: 900px). Pular esta verificação
  // em mobile para evitar timeout.
  if (!isMobile) {
    await expect(page.getByRole("link", { name: "Entrar" })).toBeVisible();
    await page.getByRole("link", { name: "Entrar" }).click();
    await expect(page).toHaveURL(/\/login$/);
  }

  await page.goto("/");
  await page.getByRole("link", { name: "Ver como funciona" }).click();
  await expect(page).toHaveURL(/#como$/);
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

test("reduced motion: nenhum elemento dentro de .lp-root tem animation/transition ativo", async ({
  browser,
}, testInfo) => {
  const context = await browser.newContext({
    ...devices[testInfo.project.name === "mobile-chrome" ? "Pixel 7" : "Desktop Chrome"],
    baseURL: testInfo.project.use.baseURL,
    reducedMotion: "reduce",
  });
  const page = await context.newPage();

  await page.goto("/");

  // Em v4 o CSS tem @media (prefers-reduced-motion: reduce) que coloca
  // transition: none !important em todos os elementos dentro de .lp-root.
  // Verificamos que, sob reduce motion, não há transition/animation ativos.
  const animated = await page.evaluate(() => {
    const root = document.querySelector(".lp-root");
    if (!root) return 0;
    const all = Array.from(root.querySelectorAll("*"));
    return all.filter((el) => {
      const s = getComputedStyle(el);
      return (
        s.animationName !== "none" ||
        s.transitionProperty !== "none" ||
        s.transitionDuration !== "0s"
      );
    }).length;
  });

  expect(animated).toBe(0);

  await expect(page.getByRole("heading", { level: 1 })).toBeVisible();

  await context.close();
});
