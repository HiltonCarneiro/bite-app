import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

for (const width of [360, 390, 1440]) {
  test(`revisa escolhas e confirma uma simulação em ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 });
    const errors: string[] = [];
    page.on("pageerror", (error) => errors.push(error.message));
    await page.goto("/produto/hamburguer-classico");

    const bread = page.getByRole("group", { name: /Escolha o pão/ });
    await expect(bread).toHaveAccessibleDescription(/Selecione uma opção/);
    await expect(bread.locator(".error-message")).toHaveCount(0);
    const add = page.getByRole("button", { name: "Adicionar ao carrinho" });
    await expect(add).toBeDisabled();

    await bread.getByRole("radio", { name: /Brioche/ }).focus();
    await page.keyboard.press("Space");
    await page.getByRole("radio", { name: /Ao ponto/ }).check();
    await page.getByRole("checkbox", { name: /Queijo extra/ }).check();
    await page.getByRole("button", { name: "Aumentar quantidade" }).click();
    await add.click();
    await page.getByRole("link", { name: "Continuar para checkout" }).click();

    const summary = page.getByRole("complementary", { name: "Resumo do pedido" });
    const row = summary.getByRole("listitem");
    for (const choice of ["Brioche", "Ao ponto", "Queijo extra"]) {
      await expect(row.getByText(choice, { exact: true })).toBeVisible();
    }
    await expect(row.getByRole("heading", { name: "2 × Hambúrguer Clássico" })).toBeVisible();
    await expect(row.getByText("R$ 63,80")).toBeVisible();
    await expect(summary.getByText("R$ 0,00")).toBeVisible();
    await expect(summary.getByText(/O pedido será simulado, sem cobrança/)).toBeVisible();
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= document.documentElement.clientWidth)).toBe(true);
    if (width === 360) expect((await new AxeBuilder({ page }).analyze()).violations).toEqual([]);

    const notes = page.getByLabel("Observações do pedido (opcional)");
    await notes.fill("Observação demonstrativa");
    const confirm = page.getByRole("button", { name: "Confirmar pedido" });
    await confirm.focus();
    await page.keyboard.press("Enter");
    const name = page.getByLabel("Nome para retirada (obrigatório)");
    await expect(name).toBeFocused();
    await expect(notes).toHaveValue("Observação demonstrativa");
    await name.fill("Pessoa de Teste");
    await page.getByRole("radio", { name: /PIX/ }).check();
    await confirm.click();

    await expect(page.getByText("Pedido simulado", { exact: true })).toBeVisible();
    await expect(page.getByText(/Nenhum pagamento foi feito/)).toBeVisible();
    await page.getByRole("link", { name: "Ver detalhes" }).click();
    await expect(page).toHaveURL(/\/pedidos\/[^/]+$/);
    await expect(page.getByRole("heading", { name: "Itens do pedido" })).toBeVisible();
    await expect(page.getByText(/Queijo extra/)).toBeVisible();
    await expect(page.getByText("PIX", { exact: true })).toBeVisible();
    expect(errors).toEqual([]);
  });
}
