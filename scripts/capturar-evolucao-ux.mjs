import { chromium } from "@playwright/test";
import { execFileSync } from "node:child_process";
import { createHash } from "node:crypto";
import { mkdir, writeFile } from "node:fs/promises";
import sharp from "sharp";

const [pastaAntes, urlAntes, pastaDepois, urlDepois] = process.argv.slice(2);
if (!urlDepois) throw new Error("Informe pasta e URL da Versão 0, seguidas de pasta e URL da versão atual.");

const versoes = {
  antes: { pasta: pastaAntes, url: urlAntes, sha: "7fc292430630cb6677df11bc41aecfbc5f8d337a" },
  depois: { pasta: pastaDepois, url: urlDepois, sha: "f0047bc2a8149fdb6cd5755bb3c990c14d17e905" },
};
const pastaPublica = "/images/evolucao-ux";
const destino = `public${pastaPublica}`;
const desktop = { width: 1440, height: 900 };
const celular = { width: 390, height: 844 };
const produto = "/produto/hamburguer-classico";
const configuracao = "2 Hambúrgueres Clássicos, Brioche, Ao ponto e Queijo extra";
const pedido = `${configuracao}; PIX simulado e nome fictício`;
const capturas = {};

for (const { pasta, sha } of Object.values(versoes)) {
  const revisao = execFileSync("git", ["-C", pasta, "rev-parse", "HEAD"], { encoding: "utf8" }).trim();
  const mudancas = execFileSync("git", ["-C", pasta, "status", "--porcelain", "--untracked-files=no"], { encoding: "utf8" });
  if (revisao !== sha || mudancas) throw new Error(`A revisão ${sha} precisa estar intacta em ${pasta}.`);
}

async function capturar(page, fase, cena, alvo, estado, margem = 112) {
  await page.locator("h1").waitFor();
  await alvo.waitFor();
  await page.mouse.move(0, 0);
  await page.evaluate(() => document.fonts.ready);
  await alvo.evaluate((elemento, espaco) => {
    window.scrollTo({ top: scrollY + elemento.getBoundingClientRect().top - espaco, behavior: "instant" });
  }, margem);
  await page.waitForFunction(() => [...document.images].every((img) => {
    const { bottom, top } = img.getBoundingClientRect();
    return bottom <= 0 || top >= innerHeight || (img.complete && img.naturalWidth > 0);
  }));
  const arquivo = `${cena}-${fase}.webp`;
  const imagem = await sharp(await page.screenshot({ animations: "disabled" })).webp({ quality: 88 }).toBuffer();
  await writeFile(`${destino}/${arquivo}`, imagem);
  const url = new URL(page.url());
  capturas[cena] ??= {};
  capturas[cena][fase] = {
    arquivo: `${pastaPublica}/${arquivo}`,
    revisao: versoes[fase].sha,
    rota: url.pathname + url.search,
    viewport: page.viewportSize(),
    rolagemY: await page.evaluate(() => scrollY),
    estado,
    capturadaEm: new Date().toISOString(),
    sha256: createHash("sha256").update(imagem).digest("hex"),
  };
  console.log(arquivo);
}

await mkdir(destino, { recursive: true });
const browser = await chromium.launch(process.env.BITE_BROWSER ? { channel: process.env.BITE_BROWSER } : {});
try {
  for (const [fase, { url }] of Object.entries(versoes)) {
    for (const [largura, viewport] of Object.entries({ desktop, celular })) {
      const context = await browser.newContext({ baseURL: url, viewport, locale: "pt-BR", timezoneId: "America/Fortaleza", reducedMotion: "reduce" });
      const page = await context.newPage();
      await page.clock.setFixedTime(new Date("2026-12-02T15:00:00Z"));
      await page.goto(produto);
      const pao = page.getByRole("group", { name: /Escolha o pão/ });
      const adicionar = page.getByRole("button", { name: "Adicionar ao carrinho" });
      const resumo = page.getByRole("complementary", { name: "Resumo do pedido" });
      if (largura === "desktop") {
        await capturar(page, fase, "informacoes", page.locator("article header"), "Produto no início, ficha ilustrativa somente na versão atual");
      }
      await capturar(page, fase, `escolhas-${largura}`, pao, "Primeira visita ao produto, nenhuma personalização selecionada", 250);
      await page.getByRole("radio", { name: /Brioche/ }).check();
      await page.getByRole("radio", { name: /Ao ponto/ }).check();
      await page.getByRole("checkbox", { name: /Queijo extra/ }).check();
      await page.getByRole("button", { name: "Aumentar quantidade" }).click();
      if (largura === "desktop") {
        await capturar(page, fase, "preco", page.getByText("Total desta configuração", { exact: true }), configuracao, 290);
      }
      await page.evaluate(() => { crypto.randomUUID = () => "00000000-0000-4000-8000-000000001234"; });
      await adicionar.click();
      const avancar = page.getByRole("link", { name: "Continuar para checkout" });
      await avancar.waitFor();
      if (largura === "desktop") {
        await capturar(page, fase, "carrinho", page.locator("h1"), configuracao);
        await page.getByRole("link", { name: "Editar" }).click();
        await page.getByRole("radio", { name: /Brioche/ }).waitFor();
        await capturar(page, fase, "edicao", pao, `Editando ${configuracao}, com escolhas restauradas`, 250);
        await page.getByRole("button", { name: "Salvar alterações" }).click();
      }
      await avancar.click();
      await capturar(page, fase, `revisao-${largura}`, resumo, `${configuracao}; checkout antes de preencher o formulário`);
      await page.getByLabel("Nome para retirada (obrigatório)").fill("Pessoa de Teste");
      await page.getByRole("radio", { name: /PIX/ }).check();
      await page.evaluate(() => { crypto.randomUUID = () => "00000000-0000-4000-8000-000000123abc"; });
      await page.getByRole("button", { name: "Confirmar pedido" }).click();
      const detalhes = page.getByRole("link", { name: "Ver detalhes" });
      await detalhes.waitFor();
      await capturar(page, fase, `confirmacao-${largura}`, page.locator("h1"), pedido, largura === "desktop" ? 205 : 152);
      if (largura === "desktop") {
        await detalhes.click();
        await capturar(page, fase, "detalhes", page.getByText("Total", { exact: true }), pedido, 490);
      }
      await context.close();
    }
  }
  await writeFile(`${destino}/manifesto.json`, JSON.stringify({
    versoes: Object.fromEntries(Object.entries(versoes).map(([fase, { sha }]) => [fase, sha])),
    capturas,
  }, null, 2) + "\n");
} finally {
  await browser.close();
}
