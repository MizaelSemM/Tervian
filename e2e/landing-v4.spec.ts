import { test, expect } from "@playwright/test";

// Rola a página para o fim e volta, como um visitante real.
async function scrollAll(page: import("@playwright/test").Page) {
  await page.evaluate(async () => {
    for (let y = 0; y < document.body.scrollHeight; y += 400) {
      window.scrollTo(0, y);
      await new Promise((r) => setTimeout(r, 40));
    }
    window.scrollTo(0, 0);
  });
}

test("landing v4: estrutura, cores e sem overflow", async ({ page, isMobile }) => {
  await page.goto("/");
  await scrollAll(page);
  await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
  const nodes = page.locator('[data-lp="tl-node"]');
  await expect(nodes).toHaveCount(5);
  await expect(nodes.nth(2)).toHaveAttribute("data-lp-state", "next");
  const tls = page.locator('[data-lp="problem-timeline"]');
  await expect(tls).toHaveCount(2);
  for (const t of await tls.all()) await expect(t).toBeVisible();
  await expect(page.locator('[data-lp="feature-row"]')).toHaveCount(7);
  const bg = (s: string) => page.locator(s).evaluate((e) => getComputedStyle(e).backgroundColor);
  expect(await bg('[data-lp="band"]')).toBe("rgb(36, 71, 216)");
  expect(await bg('[data-lp="final-cta"]')).toBe("rgb(25, 29, 27)");
  expect(await bg('[data-lp="problem"]')).toBe("rgb(25, 29, 27)");
  // nada pode ficar escondido por opacidade
  const hidden = await page.evaluate(
    () =>
      [...document.querySelectorAll(".lp-root section *")].filter(
        (e) => getComputedStyle(e).opacity === "0",
      ).length,
  );
  expect(hidden).toBe(0);
  // hero: linha do tempo à direita do h1 no desktop, abaixo no mobile
  const h1 = (await page.getByRole("heading", { level: 1 }).boundingBox())!;
  const card = (await page.locator('[data-lp="hero-timeline"]').boundingBox())!;
  if (isMobile) expect(card.y).toBeGreaterThan(h1.y + h1.height);
  else expect(card.x).toBeGreaterThan(h1.x + h1.width * 0.8);
  // sem overflow horizontal, sem esconder com overflow-x
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(
    true,
  );
});
