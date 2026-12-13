import { devices, expect, test } from "@playwright/test";

/**
 * Landing pública — fidelidade com a referência aprovada (docs/landing-reference.html).
 * Rolha a página inteira antes de medir, para disparar os reveals.
 * Cores em rgb: cobalto rgb(36, 71, 216), tinta rgb(25, 29, 27), papel rgb(244, 245, 240).
 */
test("hero: linha do tempo de 5 nós à direita do h1 no desktop, abaixo no mobile; sem today-demo", async ({
  page,
  isMobile,
}) => {
  await page.goto("/");
  await page.evaluate(() => window.scrollTo(0, 0));
  await page.waitForTimeout(300);

  // Não existe today-demo nem pílula de instalação
  await expect(page.locator("[data-demo-slot]")).toHaveCount(0);
  await expect(page.getByText("Instala no celular como app")).toHaveCount(0);

  // Não existe card com título "Hoje"
  await expect(page.getByRole("heading", { name: /^Hoje$/ })).toHaveCount(0);

  // Linha do tempo do hero com 5 nós nos estados esperados
  const timeline = page.locator('[data-lp="hero-timeline"]');
  await expect(timeline).toBeVisible();
  const nodes = timeline.locator('[data-lp="tl-node"]');
  await expect(nodes).toHaveCount(5);

  const states = [];
  for (const node of await nodes.all()) {
    states.push(await node.getAttribute("data-lp-state"));
  }
  expect(states).toEqual(["done", "done", "next", "future", "future"]);

  const h1Box = await page.locator("h1").boundingBox();
  const tlBox = await timeline.boundingBox();
  expect(h1Box).not.toBeNull();
  expect(tlBox).not.toBeNull();

  if (isMobile) {
    expect(tlBox!.y).toBeGreaterThan(h1Box!.y + h1Box!.height);
  } else {
    expect(tlBox!.x).toBeGreaterThan(h1Box!.x + h1Box!.width);
  }
});

test("problema: fundo tinta e 2 linhas do tempo com 5 colunas cada", async ({ page }) => {
  await page.goto("/");
  await page.evaluate(() => window.scrollTo(0, 0));
  await page.waitForTimeout(300);

  const problema = page.locator("#problema");
  await expect(problema).toHaveCSS("background-color", "rgb(25, 29, 27)");

  const timelines = page.locator('[data-lp="problem-timeline"]');
  await expect(timelines).toHaveCount(2);

  for (const tl of await timelines.all()) {
    const cols = tl.locator('[data-lp="problem-tc"]');
    await expect(cols).toHaveCount(5);
    const box = await tl.boundingBox();
    expect(box).not.toBeNull();
    expect(box!.width).toBeGreaterThan(0);
    expect(box!.height).toBeGreaterThan(0);
  }
});

test("como funciona: 3 numerais grandes (fonte ≥ 64px)", async ({ page }) => {
  await page.goto("/");
  await page.evaluate(() => window.scrollTo(0, 0));
  await page.waitForTimeout(300);

  const bigNumbers = page.locator('[data-lp="how-num"]');
  await expect(bigNumbers).toHaveCount(3);

  for (const num of await bigNumbers.all()) {
    const box = await num.boundingBox();
    const fontSize = await num.evaluate((el) => parseInt(getComputedStyle(el).fontSize, 10));
    expect(box).not.toBeNull();
    expect(fontSize).toBeGreaterThanOrEqual(64);
  }
});

test("recursos: 7 feature-row, 2 colunas desktop / 1 mobile, tag Admin 1 vez", async ({
  page,
  isMobile,
}) => {
  await page.goto("/");
  await page.evaluate(() => window.scrollTo(0, 0));
  await page.waitForTimeout(300);

  const rows = page.locator('[data-lp="feature-row"]');
  await expect(rows).toHaveCount(7);

  const adminTags = page.locator('[data-lp="feature-admin"]');
  await expect(adminTags).toHaveCount(1);

  if (isMobile) {
    const first = rows.first();
    const display = await first.evaluate((el) => getComputedStyle(el).display);
    expect(display).toBe("flex");
  } else {
    const first = rows.first();
    const gt = await first.evaluate((el) => getComputedStyle(el).gridTemplateColumns);
    const parts = gt.split(/\s+/).filter(Boolean);
    expect(parts.length).toBe(2);
  }
});

test("faixa cobalto: [data-lp=band] fundo rgb(36, 71, 216), 3 h3 sem estouro", async ({ page }) => {
  await page.goto("/");
  await page.evaluate(() => window.scrollTo(0, 0));
  await page.waitForTimeout(300);

  const band = page.locator('[data-lp="band"]');
  await expect(band).toHaveCSS("background-color", "rgb(36, 71, 216)");

  const h3s = band.locator("h3");
  await expect(h3s).toHaveCount(3);

  const bandBox = await band.boundingBox();
  for (const h3 of await h3s.all()) {
    const box = await h3.boundingBox();
    expect(box).not.toBeNull();
    expect(box!.x).toBeGreaterThanOrEqual(bandBox!.x - 1);
    expect(box!.x + box!.width).toBeLessThanOrEqual(bandBox!.x + bandBox!.width + 1);
  }
});

test("CTA final: fundo tinta rgb(25, 29, 27), 2 links, primário em papel", async ({ page }) => {
  await page.goto("/");
  await page.evaluate(() => window.scrollTo(0, 0));
  await page.waitForTimeout(300);

  const cta = page.locator('[data-lp="final-cta"]');
  await expect(cta).toHaveCSS("background-color", "rgb(25, 29, 27)");

  const links = cta.locator("a");
  await expect(links).toHaveCount(2);

  const primary = cta.locator('a:has-text("Criar conta")').first();
  await expect(primary).toHaveCSS("background-color", "rgb(244, 245, 240)");
  await expect(primary).toHaveCSS("color", "rgb(25, 29, 27)");
});

test("FAQ: 4 details, container com margem esquerda e direita iguais (±2px) no desktop", async ({
  page,
  isMobile,
}) => {
  if (isMobile) {
    test.skip();
  }

  await page.goto("/");
  await page.evaluate(() => window.scrollTo(0, 0));
  await page.waitForTimeout(300);

  const details = page.locator("#faq details");
  await expect(details).toHaveCount(4);

  const faq = page.locator("#faq");
  const faqBox = await faq.boundingBox();
  const pageWidth = await page.evaluate(() => window.innerWidth);
  const leftMargin = Math.round(faqBox!.x);
  const rightMargin = Math.round(pageWidth - (faqBox!.x + faqBox!.width));
  expect(Math.abs(leftMargin - rightMargin)).toBeLessThanOrEqual(2);
});

test("footer: Termos e Privacidade na metade direita, separados por ≥ 16px", async ({ page }) => {
  await page.goto("/");
  await page.evaluate(() => window.scrollTo(0, 0));
  await page.waitForTimeout(300);

  const termos = page.locator('a:has-text("Termos de uso")').first();
  const privacidade = page.locator('a:has-text("Privacidade")').first();

  const tb = await termos.boundingBox();
  const pb = await privacidade.boundingBox();
  expect(tb).not.toBeNull();
  expect(pb).not.toBeNull();

  const pageWidth = await page.evaluate(() => window.innerWidth);
  expect(tb!.x).toBeGreaterThan(pageWidth / 2);
  expect(pb!.x).toBeGreaterThan(pageWidth / 2);
  expect(Math.abs(pb!.x - tb!.x)).toBeGreaterThanOrEqual(16);
});

test("geral: sem overflow horizontal", async ({ page }) => {
  await page.goto("/");
  await page.evaluate(() => window.scrollTo(0, 0));
  await page.waitForTimeout(300);

  const overflow = await page.evaluate(
    () => document.documentElement.scrollWidth > window.innerWidth + 1,
  );
  expect(overflow).toBe(false);
});

test("reduced motion: nenhum elemento com animation ou transition ativo", async ({ browser }) => {
  const info = test.info();
  const isMobile = info.project.name === "mobile-chrome";
  const context = await browser.newContext({
    ...devices[isMobile ? "Pixel 7" : "Desktop Chrome"],
    baseURL: info.project.use.baseURL,
    reducedMotion: "reduce",
  });
  const page = await context.newPage();

  await page.goto("/");
  await page.waitForTimeout(300);

  const animated = await page.evaluate(() => {
    const all = Array.from(document.querySelectorAll("*"));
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

  await context.close();
});

test('arquivos: today-demo.tsx não existe; só reveal.tsx e active-section.tsx usam "use client"', async () => {
  const fs = await import("fs");
  const path = await import("path");

  const todayDemo = path.join(process.cwd(), "components/landing/today-demo.tsx");
  expect(fs.existsSync(todayDemo)).toBe(false);

  const componentsDir = path.join(process.cwd(), "components/landing");
  const files = fs.readdirSync(componentsDir).filter((f) => f.endsWith(".tsx"));

  const withUseClient: string[] = [];
  for (const f of files) {
    const content = fs.readFileSync(path.join(componentsDir, f), "utf-8");
    if (content.includes('"use client"')) {
      withUseClient.push(f);
    }
  }

  expect(withUseClient.sort()).toEqual(["active-section.tsx", "reveal.tsx"]);
});
