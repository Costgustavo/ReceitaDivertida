import { test, expect } from "@playwright/test";

test.beforeEach(async ({ page }, testInfo) => {
  await page.goto("./");
  if (testInfo.title.startsWith("audita acessibilidade")) return;
  await page.getByRole("button", { name: "Entrar sem conta" }).click();
  await expect(page.getByRole("heading", { name: /Olá! O que vamos preparar hoje\?/i })).toBeVisible();
});

test("abre a página inicial em modo visitante", async ({ page }) => {
  await expect(page.getByRole("navigation", { name: "Menu principal" })).toBeVisible();
  await expect(page.getByRole("link", { name: "Receitas", exact: true })).toBeVisible();
});

test("navega até o catálogo e exibe receitas", async ({ page }) => {
  await page.getByRole("link", { name: "Receitas", exact: true }).click();
  await expect(page.getByRole("heading", { name: "Receitas", exact: true })).toBeVisible();
  await expect(page.locator(".recipe-card").first()).toBeVisible();
  await expect(page.locator(".results-summary")).toContainText("receitas");
});

test("abre detalhes de uma receita e acessa o modo cozinha", async ({ page }) => {
  await page.getByRole("link", { name: "Receitas", exact: true }).click();
  await page.locator(".recipe-link").first().click();
  await expect(page.getByRole("heading", { name: "Ingredientes", exact: true })).toBeVisible();
  await expect(page.getByRole("button", { name: /Começar modo cozinha/i })).toBeVisible();
  await page.getByRole("button", { name: /Começar modo cozinha/i }).click();
  await expect(page).toHaveURL(/\/cozinha\//);
});

test("abre o planejamento semanal", async ({ page }) => {
  await page.getByRole("link", { name: "Planejamento", exact: true }).click();
  await expect(page.getByRole("heading", { name: "Planejamento semanal", exact: true })).toBeVisible();
});

test("abre favoritos", async ({ page }) => {
  await page.getByRole("link", { name: "Favoritos", exact: true }).click();
  await expect(page.getByRole("heading", { name: "Favoritos", exact: true })).toBeVisible();
});

test("altera uma preferência alimentar no perfil", async ({ page }) => {
  await page.getByRole("link", { name: "Perfil", exact: true }).click();
  await expect(page.getByRole("heading", { name: "Perfil e acessibilidade", exact: true })).toBeVisible();
  const glutenOption = page.getByRole("button", { name: "Sem glúten", exact: true });
  await glutenOption.click();
  await expect(glutenOption).toHaveClass(/selected/);
});

test("o botão de feedback direciona ao Typeform configurado", async ({ page }) => {
  const feedback = page.getByRole("link", { name: /Enviar feedback/i });
  await expect(feedback).toHaveAttribute("href", "https://form.typeform.com/to/ZlYPxQRd");
});

async function auditAccessibility(page, testInfo, pageName) {
  const AxeBuilder = (await import("@axe-core/playwright")).default;
  const results = await new AxeBuilder({ page })
    .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"])
    .analyze();

  const report = {
    page: pageName,
    viewport: page.viewportSize(),
    timestamp: new Date().toISOString(),
    violationCount: results.violations.length,
    violations: results.violations.map(({ id, impact, help, nodes }) => ({
      id,
      impact,
      help,
      affectedElements: nodes.length,
      selectors: nodes.slice(0, 10).map((node) => node.target)
    })),
    passedRules: results.passes.length,
    incompleteRules: results.incomplete.length
  };

  const fileName = `auditoria-axe-${pageName.toLowerCase().replace(/[^a-z0-9]+/g, "-")}.json`;
  await testInfo.attach(fileName, {
    body: JSON.stringify(report, null, 2),
    contentType: "application/json"
  });

  console.log("RELATORIO_AXE=" + JSON.stringify(report));
  expect(report.violationCount, `Violações WCAG encontradas em ${pageName}: ${JSON.stringify(report.violations)}`).toBe(0);
}

test("audita acessibilidade da tela de login", async ({ page }, testInfo) => {
  await auditAccessibility(page, testInfo, "Login");
});

test("audita acessibilidade da página inicial", async ({ page }, testInfo) => {
  await page.getByRole("button", { name: "Entrar sem conta" }).click();
  await expect(page.getByRole("heading", { name: /Olá! O que vamos preparar hoje\\?/i })).toBeVisible();
  await auditAccessibility(page, testInfo, "Início");
});

test("audita acessibilidade do catálogo de receitas", async ({ page }, testInfo) => {
  await page.getByRole("button", { name: "Entrar sem conta" }).click();
  await page.getByRole("link", { name: "Receitas", exact: true }).click();
  await auditAccessibility(page, testInfo, "Receitas");
});

test("audita acessibilidade do perfil", async ({ page }, testInfo) => {
  await page.getByRole("button", { name: "Entrar sem conta" }).click();
  await page.getByRole("link", { name: "Perfil", exact: true }).click();
  await auditAccessibility(page, testInfo, "Perfil");
});
