import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";
import audit from "../src/data/unidade-3.json";
import before from "../public/ux-refinement/unidade-3/antes.json";
import after from "../public/ux-refinement/unidade-3/depois.json";

test("abre a Unidade 3 e suas evidências com teclado", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/academico/refinamento");
  const nav = page.getByRole("navigation", { name: "Unidades de refinamento" });
  await expect(nav.getByRole("link", { name: "Unidades 1 e 2" })).toHaveAttribute("href", "#estudos");
  await nav.getByRole("link", { name: "Unidade 3" }).focus();
  await page.keyboard.press("Enter");
  await expect(page).toHaveURL(/#unidade-3$/);
  const unit = page.getByRole("region", { name: /Unidade 3/ });

  for (const item of [...audit.cards, ...audit.growth]) {
    await expect(unit.locator(`#${item.id}`)).toContainText(item.status);
  }
  for (const source of Object.values(audit.sources)) {
    await expect(unit.locator(`a[href="${source.url}"]`)).toBeVisible();
  }

  const mitigation = unit.locator("#U3-V08");
  await mitigation.getByRole("link", { name: "Comparar antes e depois" }).focus();
  await page.keyboard.press("Enter");
  await expect(page).toHaveURL(/#u3-evidencia-produto$/);
  const evidence = unit.getByRole("region", { name: "Escolha obrigatória no produto" });
  await evidence.locator("summary").first().focus();
  await page.keyboard.press("Enter");
  await expect(evidence.locator("details").first()).toHaveAttribute("open", "");
  await expect(evidence.getByRole("img", { name: /aviso vermelho/ })).toBeVisible();
  await expect(evidence.getByRole("img", { name: /instrução de texto/ })).toBeVisible();

  for (const manifest of [before, after]) {
    for (const scene of Object.values(manifest)) {
      for (const capture of Object.values(scene)) {
        expect((await page.request.get(capture.path)).ok(), capture.path).toBe(true);
      }
    }
  }
  expect((await new AxeBuilder({ page }).include("#unidade-3").analyze()).violations).toEqual([]);
});
