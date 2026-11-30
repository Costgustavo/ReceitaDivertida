import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

const routes = [
  { name: "início", path: "/", guest: true },
  { name: "receitas", path: "/receitas", guest: true },
  { name: "perfil", path: "/perfil", guest: true },
  { name: "login", path: "/", guest: false }
];

for (const route of routes) {
  test(`gera diagnóstico automatizado de acessibilidade: ${route.name}`, async ({ page }) => {
    await page.goto(route.path);
    if (route.guest) {
      await page.getByRole("button", { name: "Entrar sem conta" }).click();
      if (route.path !== "/") {
        await page.goto(route.path);
      }
    }

    const results = await new AxeBuilder({ page }).withTags([
      "wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "best-practice"
    ]).analyze();

    await test.info().attach(`axe-${route.name}.json`, {
      body: JSON.stringify({
        page: route.name,
        violations: results.violations.map((item) => ({
          id: item.id,
          impact: item.impact,
          description: item.description,
          help: item.help,
          nodes: item.nodes.length
        })),
        passes: results.passes.length,
        incomplete: results.incomplete.length
      }, null, 2),
      contentType: "application/json"
    });

    console.log(`[A11Y] ${route.name}: ${results.violations.length} violações, ${results.passes.length} verificações aprovadas`);
    expect(results).toBeTruthy();
  });
}
