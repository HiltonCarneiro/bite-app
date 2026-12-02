import { chromium } from "@playwright/test";
import { execFileSync } from "node:child_process";
import { createHash } from "node:crypto";
import fs from "node:fs/promises";
import sharp from "sharp";

const [phase, origin = "http://127.0.0.1:3053"] = process.argv.slice(2);
if (!["antes", "depois"].includes(phase)) throw new Error("Informe antes ou depois.");
const directory = "public/ux-refinement/unidade-3";
const revision = execFileSync("git", ["rev-parse", "HEAD"], { encoding: "utf8" }).trim();
const browser = await chromium.launch(process.env.BITE_BROWSER ? { channel: process.env.BITE_BROWSER } : {});
const viewports = { celular: { width: 390, height: 844 }, desktop: { width: 1440, height: 1000 } };
const manifest = {};

async function capture(page, scene, target, state, device) {
  await page.locator("h1").waitFor();
  await target.waitFor();
  await page.evaluate(() => document.fonts.ready);
  await page.addStyleTag({ content: "nextjs-portal { display: none !important } html { scroll-behavior: auto !important }" });
  if (["produto", "revisao"].includes(scene)) {
    await target.evaluate((node) => {
      node.scrollIntoView({ block: "start" });
      window.scrollBy(0, -108);
    });
  }
  await page.waitForFunction(() => Array.from(document.images).every((img) => {
    const box = img.getBoundingClientRect();
    return box.bottom <= 0 || box.top >= innerHeight || (img.complete && img.naturalWidth > 0);
  }));
  const file = `${scene}-${device}-${phase}.webp`;
  const bytes = await sharp(await page.screenshot({ animations: "disabled" })).webp({ quality: 84 }).toBuffer();
  await fs.writeFile(`${directory}/${file}`, bytes);
  manifest[scene] ??= {};
  manifest[scene][device] = {
    path: `/${directory.replace("public/", "")}/${file}`,
    revision,
    viewport: viewports[device],
    route: new URL(page.url()).pathname,
    state,
    capturedAt: new Date().toISOString(),
    sha256: createHash("sha256").update(bytes).digest("hex"),
  };
  console.log(file);
}

try {
  await fs.mkdir(directory, { recursive: true });
  for (const [device, viewport] of Object.entries(viewports)) {
    const context = await browser.newContext({ baseURL: origin, viewport, locale: "pt-BR", reducedMotion: "reduce" });
    const page = await context.newPage();
    const menuFilter = page.getByLabel("Pesquisar no cardápio");
    const product = page.getByRole("group", { name: /Escolha o pão/ });
    const summary = page.getByRole("complementary", { name: "Resumo do pedido" });
    const selection = "2 Hambúrgueres Clássicos com Brioche, Ao ponto e Queijo extra";
    await page.goto("/cardapio");
    await capture(page, "menu", menuFilter, "Cardápio sem filtro ou pesquisa, carrinho vazio", device);
    await page.goto("/produto/hamburguer-classico");
    await capture(page, "produto", product, "Hambúrguer Clássico, nenhuma personalização selecionada", device);
    await page.getByRole("radio", { name: /Brioche/ }).check();
    await page.getByRole("radio", { name: /Ao ponto/ }).check();
    await page.getByRole("checkbox", { name: /Queijo extra/ }).check();
    await page.getByRole("button", { name: "Aumentar quantidade" }).click();
    await page.getByRole("button", { name: "Adicionar ao carrinho" }).click();
    await capture(page, "carrinho", page.getByRole("heading", { name: "Hambúrguer Clássico" }), selection, device);
    await page.getByRole("link", { name: "Continuar para checkout" }).click();
    await capture(page, "revisao", summary, `${selection}, formulário sem preencher`, device);
    await page.getByLabel("Nome para retirada (obrigatório)").fill("Pessoa de Teste");
    await page.getByRole("radio", { name: /PIX/ }).check();
    await page.evaluate(() => {
      crypto.randomUUID = () => "00000000-0000-4000-8000-000000123abc";
    });
    await page.getByRole("button", { name: "Confirmar pedido" }).click();
    await page.waitForURL(/\/pedido\/.+\/confirmado/);
    await capture(page, "confirmacao", page.getByRole("heading", { name: "Tudo certo, Pessoa de Teste!" }), `${selection}, PIX simulado, nome fictício`, device);
    await context.close();
  }
  await fs.writeFile(`${directory}/${phase}.json`, JSON.stringify(manifest, null, 2) + "\n");
} finally {
  await browser.close();
}
