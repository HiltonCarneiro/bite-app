import type { Metadata } from "next";
import Link from "next/link";
import { ArrowDown, ArrowLeft } from "lucide-react";
import { CapturaEvolucao, type Captura } from "@/components/academic/captura-evolucao";
import { casos, comparacoes, obterReferenciaAcademica, repositorio, versoes, type Comparacao } from "@/data/evolucao-ux";
import manifesto from "../../../public/images/evolucao-ux/manifesto.json";

export const metadata: Metadata = {
  title: "Evolução da experiência do usuário",
  description: "Comparações com capturas reais do protótipo original do Bite e da versão publicada com a Unidade 3.",
};

const capturas: Record<string, { antes: Captura; depois: Captura }> = manifesto.capturas;
const link = "inline-flex min-h-11 items-center break-words font-semibold text-[#8f3800] underline underline-offset-4";
const destaque = "w-fit rounded-xl bg-[#fff0df] px-3 py-1 text-sm font-semibold text-[#8f3800]";

function LinkReferenciaAcademica({ id }: { id: string }) {
  const { titulo, destino } = obterReferenciaAcademica(id);
  return <Link className={link} href={destino}>{id} · {titulo}</Link>;
}

function ReferenciasComparacao({ item }: { item: Comparacao }) {
  return (
    <section className="grid min-w-0 gap-3 rounded-xl bg-[#f7f4ee] p-4" aria-labelledby={`${item.id}-referencias ${item.id}-titulo`}>
      <h4 className="m-0 text-lg font-semibold" id={`${item.id}-referencias`}>Referências e justificativas</h4>
      <div className="grid min-w-0 gap-5 md:grid-cols-2">
        <div>
          <h5 className="m-0 font-semibold">Cartas de vieses</h5>
          <ul className="m-0 grid list-none gap-2 p-0 text-sm">
            {item.cartas.map(({ id, aplicacao }) => (
              <li key={id}>
                <LinkReferenciaAcademica id={id} />
                <p className="m-0">{aplicacao}</p>
              </li>
            ))}
          </ul>
        </div>
        {item.referencias.length > 0 && (
          <div>
            <h5 className="m-0 font-semibold">Casos da Growth.Design</h5>
            <ul className="m-0 grid list-none gap-3 p-0 text-sm">
              {item.referencias.map(({ caso, insights, adaptacao }) => (
                <li key={caso}>
                  <a className={link} href={casos[caso].url}>{casos[caso].nome}</a>
                  <p className="m-0">{adaptacao}</p>
                  <ul className="m-0 list-none p-0">
                    {insights.map((id) => <li key={id}><LinkReferenciaAcademica id={id} /></li>)}
                  </ul>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </section>
  );
}

function SecaoComparativa({ item }: { item: Comparacao }) {
  return (
    <article id={item.id} aria-labelledby={`${item.id}-titulo`} className="card grid min-w-0 scroll-mt-24 gap-6 p-4 sm:p-7">
      <header className="grid gap-2">
        <p className={item.unidade3 ? destaque : "m-0 text-sm font-semibold text-[#5f5a57]"}>{item.unidade}</p>
        <h3 className="ux-section-title" id={`${item.id}-titulo`}>{item.titulo}</h3>
        <p className="m-0 text-sm font-semibold text-[#5f5a57]">{item.tela}</p>
      </header>
      <ReferenciasComparacao item={item} />
      {item.capturas.map(({ cena, legenda, antes, depois }, indice) => {
        const par = capturas[cena];
        const evidencia = (
          <div className="grid min-w-0 gap-3 sm:grid-cols-2 sm:gap-5">
            <CapturaEvolucao captura={par.antes} rotulo="Antes · Versão 0" alt={antes} />
            <CapturaEvolucao captura={par.depois} rotulo="Depois · Versão atual" alt={depois} />
          </div>
        );
        return indice === 0 ? (
          <div key={cena} className="grid gap-3">
            <h4 className="m-0 text-base font-semibold">{legenda}</h4>
            {evidencia}
          </div>
        ) : (
          <details key={cena} className="min-w-0 rounded-xl border border-[#ded6d0] bg-white px-3 open:pb-3">
            <summary className="min-h-11 cursor-pointer rounded-lg py-2.5 font-semibold">{legenda}</summary>
            {evidencia}
          </details>
        );
      })}
      {item.passos && <p className="ux-note m-0 text-sm"><strong>Para reproduzir.</strong> {item.passos}</p>}
      <dl className="m-0 grid gap-4 md:grid-cols-2">
        {[
          ["O que mudou?", item.mudanca],
          ["Por que mudou?", item.motivo],
          ["Efeito esperado na experiência", item.efeito],
        ].map(([titulo, texto]) => (
          <div key={titulo} className="rounded-xl bg-[#f7f4ee] p-4">
            <dt className="font-semibold">{titulo}</dt>
            <dd className="m-0 mt-1 text-sm">{texto}</dd>
          </div>
        ))}
      </dl>
      <details className="min-w-0 rounded-xl border border-[#ded6d0] px-3 open:pb-3">
        <summary className="min-h-11 cursor-pointer rounded-lg py-2.5 font-semibold">Rotas e evidências no código</summary>
        <p className="m-0 break-all text-sm">{[...new Set(item.capturas.flatMap(({ cena }) => [capturas[cena].antes.rota, capturas[cena].depois.rota]))].join(" · ")}</p>
        <ul className="m-0 list-none p-0 text-sm">
          {item.codigo.map(({ revisao, arquivo }) => (
            <li key={`${revisao}/${arquivo}`}>
              <a className={`${link} max-w-full break-all`} href={`${repositorio}/commit/${revisao}#:~:text=${encodeURIComponent(arquivo)}`}>
                {revisao} · {arquivo}
              </a>
            </li>
          ))}
        </ul>
      </details>
    </article>
  );
}

export default function EvolucaoUxPage() {
  const totalUnidade3 = comparacoes.filter((item) => item.unidade3).length;
  return (
    <div className="container-page page-section ux-study">
      <header className="overflow-hidden rounded-2xl border border-[#e4bc97] bg-[#fff0df]">
        <div className="grid gap-5 p-5 sm:p-9">
          <p className="ux-eyebrow m-0">Interface com o Usuário · Unidade 3</p>
          <h1 className="m-0 max-w-4xl text-3xl leading-tight font-bold sm:text-5xl">Evolução da experiência do usuário</h1>
          <p className="m-0 font-semibold">Versão 0 × Versão atual — intervenções comportamentais</p>
          <p className="m-0 max-w-3xl">O Bite é um protótipo acadêmico para escolher refeições, personalizar itens e simular pedidos para retirada. As capturas mostram como a jornada evoluiu, do produto à confirmação do pedido.</p>
          <dl className="m-0 flex flex-wrap gap-x-7 gap-y-3 border-t border-[#e4bc97] pt-4">
            <div className="flex flex-wrap items-baseline gap-2"><dt>Comparações</dt><dd className="m-0 text-2xl font-bold">{comparacoes.length}</dd></div>
            <div className="flex flex-wrap items-baseline gap-2"><dt>Com mudanças da Unidade 3</dt><dd className="m-0 text-2xl font-bold">{totalUnidade3}</dd></div>
          </dl>
        </div>
        <div className="grid gap-px border-t border-[#e4bc97] bg-[#e4bc97] sm:grid-cols-2">
          {Object.values(versoes).map(({ titulo, data, dataExtensa, sha }) => (
            <div className="grid gap-1 bg-white p-5 sm:px-9" key={sha}>
              <p className="m-0 font-semibold">{titulo}</p>
              <p className="m-0 text-sm"><time dateTime={data}>{dataExtensa}</time> · <a className={link} href={`${repositorio}/commit/${sha}`}>{sha.slice(0, 7)}</a></p>
            </div>
          ))}
        </div>
      </header>
      <nav className="card grid gap-2 p-4 sm:p-6" aria-labelledby="indice-evolucao">
        <h2 id="indice-evolucao" className="ux-section-title">Índice das comparações</h2>
        <ol className="m-0 grid list-none gap-x-5 p-0 sm:grid-cols-2">
          {comparacoes.map(({ id, titulo, unidade3 }) => (
            <li key={id}>
              <a className={`${link} gap-2`} href={`#${id}`}>
                <ArrowDown size={16} className="shrink-0" aria-hidden="true" />
                <span>{titulo}{unidade3 && <span className="text-sm"> · Unidade 3</span>}</span>
              </a>
            </li>
          ))}
        </ol>
      </nav>
      <section className="grid min-w-0 gap-5" aria-labelledby="comparacoes-evolucao">
        <h2 id="comparacoes-evolucao" className="ux-section-title">Da escolha à confirmação</h2>
        {comparacoes.map((item) => <SecaoComparativa key={item.id} item={item} />)}
      </section>
      <section className="card grid gap-3 p-4 sm:p-7" aria-labelledby="fontes-evolucao">
        <h2 id="fontes-evolucao" className="ux-section-title">Síntese, método e fontes</h2>
        <p className="m-0">Os primeiros refinamentos explicitaram composição, escolhas e custos. A Unidade 3 passou a orientar escolhas em aberto, agrupar personalizações antes da confirmação e esclarecer o que ficou salvo. Os efeitos descritos são hipóteses de experiência, sem medidas de efeito no Bite.</p>
        <p className="m-0">A Versão 0 é a baseline funcional após o polimento de interface e imediatamente anterior ao refinamento <code>ff48122</code>. Identidade visual, organização do cardápio, escolhas desmarcadas e feedback imediato já existiam. A versão atual corresponde à publicação da Unidade 3 na Vercel de 2 de dezembro de 2026.</p>
        <p className="m-0">As capturas foram feitas com Playwright a partir das revisões intactas, em 1440 × 900 e 390 × 844, com o mesmo produto e dados fictícios. A rolagem alinha o controle ou resumo comparado. No caso da ficha alimentar, o lado anterior mostra o ponto equivalente da página original.</p>
        <ul className="m-0 grid list-none p-0">
          <li><a className={link} href="/images/evolucao-ux/manifesto.json">Manifesto das capturas e revisões</a></li>
          <li><a className={link} href={`${repositorio}/blob/${versoes.depois.sha}/docs/unidade-3/Bite_Unidade_3_Refinamento_UX.xlsx`}>Planilha de decisões da Unidade 3</a></li>
          <li><Link className={link} href="/academico/refinamento">Relatório navegável de refinamento acadêmico</Link></li>
        </ul>
        <p className="m-0 text-sm">Os casos Amazon, LinkedIn e Blinkist aparecem junto às técnicas documentadas. O caso Facebook Misinformation permanece sem atribuição porque a consulta pública disponibilizou apenas prévia e cadastro. Ideias como lembretes, rastreamento, recorrência e prova social estão registradas nas decisões acadêmicas como fora do fluxo implementado.</p>
        <a className={link} href={casos.facebook.url}>{casos.facebook.nome}</a>
      </section>
      <Link className="button-secondary w-fit" href="/"><ArrowLeft size={18} aria-hidden="true" /> Voltar ao início</Link>
    </div>
  );
}
