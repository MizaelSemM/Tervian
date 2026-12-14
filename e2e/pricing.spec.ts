import { expect, test } from "@playwright/test";

test("precos renderiza os planos sem login (desktop)", async ({ page }) => {
  await page.goto("/precos");
  // Verifica que os títulos dos planos existem
  const planTitles = page.locator(".lp-plan-title");
  await expect(planTitles).toHaveCount(2);
  await expect(planTitles.nth(0)).toContainText("Starter");
  await expect(planTitles.nth(1)).toContainText("Team");
  // CTA "Criar conta" deve existir
  await expect(page.getByRole("link", { name: "Criar conta" })).toBeVisible();
});

test("precos renderiza os planos sem login (mobile)", async ({ page, isMobile }) => {
  await page.goto("/precos");
  const planTitles = page.locator(".lp-plan-title");
  await expect(planTitles).toHaveCount(2);
  if (isMobile) {
    // No mobile, grade é 1 coluna
    await expect(planTitles.nth(0)).toBeVisible();
  }
});

test("preços: CTA leva a /cadastro", async ({ page }) => {
  await page.goto("/precos");
  await page.getByRole("link", { name: "Criar conta" }).click();
  await expect(page).toHaveURL("/cadastro");
});

test("preços: sem overflow horizontal (desktop)", async ({ page }) => {
  await page.goto("/precos");
  const overflow = await page.evaluate(
    () => document.documentElement.scrollWidth > window.innerWidth + 1,
  );
  expect(overflow).toBe(false);
});

test("preços: nenhum elemento com opacity: 0 após rolar", async ({ page }) => {
  await page.goto("/precos");
  await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
  await page
    .evaluate(() => {
      const elements = Array.from(document.querySelectorAll(".lp-plan"));
      return elements.every((el) => getComputedStyle(el).opacity !== "0");
    })
    .then((allVisible) => {
      expect(allVisible).toBe(true);
    });
});
