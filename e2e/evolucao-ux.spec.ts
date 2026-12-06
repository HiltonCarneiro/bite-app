import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";
import { comparacoes, obterReferenciaAcademica, versoes } from "../src/data/evolucao-ux";
import manifesto from "../public/images/evolucao-ux/manifesto.json";

test("leva da última seção do início ao comparativo e de volta", async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 812 });
  await page.goto("/");
  const cta = page.getByRole("link", { name: "Ver evolução do Bite" });
  await expect(page.locator("main > section").last()).toContainText("Conheça a evolução do Bite");
  await expect(page.locator("main > section").last().getByRole("link")).toHaveAttribute("href", "/evolucao-ux");
  await expect(page.locator("main + footer")).toBeVisible();
  await cta.click();
  await expect(page).toHaveURL(/\/evolucao-ux$/);
  await page.getByRole("link", { name: "Voltar ao início" }).click();
  await expect(page).toHaveURL("/");
});

test("abre diretamente, mantém as referências após recarregar e serve todas as evidências", async ({ page, request }) => {
  const erros: string[] = [];
  page.on("pageerror", (erro) => erros.push(erro.message));
  page.on("console", (mensagem) => {
    if (mensagem.type() === "error") erros.push(mensagem.text());
  });
  page.on("response", (resposta) => {
    if (resposta.status() >= 400) erros.push(`${resposta.status()} ${resposta.url()}`);
  });
  await page.goto("/evolucao-ux");
  await page.reload();
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Evolução da experiência do usuário");
  for (const { titulo } of Object.values(versoes)) await expect(page.getByText(titulo, { exact: true })).toBeVisible();
  await expect(page.locator("article[id]")).toHaveCount(comparacoes.length);
  for (const { id, titulo, cartas, referencias } of comparacoes) {
    const artigo = page.locator(`#${id}`);
    await expect(artigo.getByRole("heading", { name: titulo, exact: true })).toBeVisible();
    const referenciasExibidas = artigo.getByRole("region", { name: `Referências e justificativas ${titulo}` });
    for (const codigo of [...cartas.map((carta) => carta.id), ...referencias.flatMap((caso) => caso.insights)]) {
      const registro = obterReferenciaAcademica(codigo);
      await expect(referenciasExibidas.getByRole("link", { name: `${codigo} · ${registro.titulo}` })).toHaveAttribute("href", registro.destino);
    }
  }
  await page.locator("article details").evaluateAll((elementos) => {
    elementos.forEach((elemento) => { (elemento as HTMLDetailsElement).open = true; });
  });
  const imagens = page.locator("figure > button img");
  const pares = Object.values(manifesto.capturas);
  expect(manifesto.versoes).toEqual({ antes: versoes.antes.sha, depois: versoes.depois.sha });
  await expect(imagens).toHaveCount(pares.length * 2);
  for (const imagem of await imagens.all()) {
    await imagem.scrollIntoViewIfNeeded();
    await expect.poll(() => imagem.evaluate((elemento) => (elemento as HTMLImageElement).naturalWidth)).toBeGreaterThan(0);
  }
  const resposta = await request.get("/images/evolucao-ux/manifesto.json");
  expect(resposta.ok()).toBeTruthy();
  expect(await resposta.json()).toEqual(manifesto);
  expect(erros).toEqual([]);
  const carta = page.getByRole("link", { name: "U3-V01 · Efeito de Blocamento" });
  await carta.focus();
  await page.keyboard.press("Enter");
  await expect(page).toHaveURL(/\/academico\/refinamento#U3-V01$/);
  await expect(page.locator("#U3-V01").getByRole("heading", { name: "Efeito de Blocamento" })).toBeVisible();
});

test("amplia com teclado, fecha com Escape e restaura o foco", async ({ page }) => {
  await page.goto("/evolucao-ux");
  const ampliar = page.getByRole("button", { name: /^Ampliar antes/ }).first();
  await ampliar.focus();
  await page.keyboard.press("Enter");
  const modal = page.getByRole("dialog");
  await expect(modal).toBeVisible();
  await expect(modal.getByRole("button", { name: "Fechar" })).toBeFocused();
  await expect(modal.getByRole("img")).toBeVisible();
  expect((await new AxeBuilder({ page }).include("dialog[open]").analyze()).violations).toEqual([]);
  await page.keyboard.press("Escape");
  await expect(modal).toBeHidden();
  await expect(ampliar).toBeFocused();
});

test("mantém a ordem das capturas e a leitura em diferentes larguras e ampliações", async ({ page }) => {
  await page.goto("/evolucao-ux");
  const primeiro = page.locator("article").first();
  await expect(primeiro.getByRole("heading", { name: "Composição ilustrativa e alergênicos" })).toBeVisible();
  for (const width of [320, 375, 430, 768, 1024, 1440]) {
    await page.setViewportSize({ width, height: 900 });
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(width);
  }
  const coordenadas = () => primeiro.locator("figure").evaluateAll((figuras) => figuras.map((figura) => {
    const { left, top } = figura.getBoundingClientRect();
    return { left, top };
  }));
  let [antes, depois] = await coordenadas();
  expect(antes.top).toBe(depois.top);
  expect(antes.left).toBeLessThan(depois.left);
  await page.setViewportSize({ width: 320, height: 844 });
  [antes, depois] = await coordenadas();
  expect(antes.top).toBeLessThan(depois.top);
  expect((await new AxeBuilder({ page }).analyze()).violations).toEqual([]);
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.evaluate(() => { document.body.style.zoom = "2"; });
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(1440);
});
