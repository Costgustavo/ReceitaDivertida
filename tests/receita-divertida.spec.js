import { test, expect } from "@playwright/test";

test.beforeEach(async ({ page }) => {
  await page.goto("./");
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
