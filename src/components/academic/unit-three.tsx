import Image from "next/image";
import audit from "@/data/unidade-3.json";
import before from "../../../public/ux-refinement/unidade-3/antes.json";
import after from "../../../public/ux-refinement/unidade-3/depois.json";

const captions = {
  produto: {
    title: "Escolha obrigatória no produto",
    antes: "O grupo de pão exibe um aviso vermelho de erro antes de qualquer seleção.",
    depois: "O grupo de pão tem uma instrução de texto e mantém as opções inicialmente desmarcadas.",
  },
  revisao: {
    title: "Resumo antes da confirmação",
    antes: "O resumo mostra quantidade, nome e preço, sem a configuração escolhida.",
    depois: "Escolhas de pão, ponto e adicional aparecem sob o hambúrguer. O valor da linha e o total são R$ 63,80.",
  },
  confirmacao: {
    title: "Registro do pedido simulado",
    antes: "A confirmação apresenta o código e o link para detalhes, com uma mensagem sobre cobranças online e recorrentes.",
    depois: "O rótulo Pedido simulado identifica a confirmação. O texto informa que nenhum pagamento foi feito e descreve o conteúdo dos detalhes.",
  },
  menu: {
    title: "Acesso ao cardápio",
    antes: "Cardápio com busca, categorias e acesso ao produto.",
    depois: "Cardápio com busca, categorias e acesso ao produto.",
  },
  carrinho: {
    title: "Escolhas no carrinho",
    antes: "Carrinho com quantidade, preço e opções do Hambúrguer Clássico.",
    depois: "Carrinho com quantidade, preço e opções do Hambúrguer Clássico.",
  },
};

type Scene = keyof typeof captions;
type Decision = (typeof audit.cards)[number];

const growthStudies = Object.entries(audit.sources).map(([key, source]) => ({
  key,
  ...source,
  items: audit.growth.filter((item) => item.source === key),
}));

function UnitEvidence({ scene }: { scene: Scene }) {
  const caption = captions[scene];
  const references = [
    { source: "Carta do baralho", items: audit.cards },
    ...growthStudies.map(({ title, items }) => ({ source: `Growth.Design · ${title}`, items })),
  ].flatMap(({ source, items }) =>
    items
      .filter((item) => item.scene === scene && item.status !== "Não implementado")
      .map((item) => ({ ...item, source })),
  );
  const comparison = scene !== "menu" && scene !== "carrinho";
  const phases = comparison ? (["antes", "depois"] as const) : (["depois"] as const);

  return (
    <section id={`u3-evidencia-${scene}`} className="card grid gap-3 p-4 scroll-mt-28" aria-labelledby={`u3-evidence-title-${scene}`}>
      <h4 id={`u3-evidence-title-${scene}`} className="m-0 text-lg font-semibold">{caption.title}</h4>
      {!comparison && <p className="m-0 text-sm">Registro de uma prática que já existia na linha de base.</p>}
      <div className="grid gap-2 rounded-xl bg-[#f7f4ee] p-3 sm:p-4">
        <h5 className="m-0 text-base font-semibold">Referências e justificativas</h5>
        <ul className="m-0 grid list-none gap-3 p-0 md:grid-cols-2 xl:grid-cols-3">
          {references.map((item) => (
            <li key={item.id} className="min-w-0 rounded-xl border border-[#c8bdb5] bg-white p-3 text-sm">
              <p className="m-0 text-[#5f5a57]">{item.source} · {item.reference}</p>
              <a className="inline-flex min-h-11 items-center rounded-lg font-semibold underline" href={`#${item.id}`}>
                {item.id} · {item.title}
              </a>
              <p className="m-0 font-semibold">{item.status}</p>
              <p className="mb-0 mt-1">{item.decision}</p>
              <p className="mb-0 mt-2 text-[#5f5a57]">{item.reason}</p>
            </li>
          ))}
        </ul>
      </div>
      {(["celular", "desktop"] as const).map((device) => {
        const { width, height } = after[scene][device].viewport;
        return (
          <details key={device} className="min-w-0 rounded-xl border border-[#c8bdb5] p-3">
            <summary className="min-h-11 cursor-pointer content-center font-semibold">
              {device === "celular" ? "Celular" : "Desktop"} ({width} × {height} px)
            </summary>
            <div className={`grid gap-3 ${comparison ? "md:grid-cols-2" : ""}`}>
              {phases.map((phase) => {
                const capture = (phase === "antes" ? before : after)[scene][device];
                const label = comparison ? phase === "antes" ? "Antes" : "Depois" : "Registro atual";
                return (
                  <figure key={phase} className="m-0 grid min-w-0 gap-2 rounded-xl bg-[#f7f4ee] p-3">
                    <figcaption className="grid gap-1 text-sm">
                      <strong>{label}</strong>
                      <span>{caption[phase]}</span>
                    </figcaption>
                    <a href={capture.path} className="grid justify-items-center gap-2 rounded-lg font-semibold underline">
                      <Image src={capture.path} alt={caption[phase]} width={width} height={height} unoptimized className="h-auto max-h-[32rem] w-full object-contain" />
                      <span className="grid min-h-11 place-items-center text-sm">Abrir imagem em tamanho original</span>
                    </a>
                  </figure>
                );
              })}
            </div>
          </details>
        );
      })}
    </section>
  );
}

function DecisionList({ items }: { items: readonly Decision[] }) {
  return (
    <ul className="m-0 grid list-none gap-3 p-0 md:grid-cols-2">
      {items.map((item) => (
        <li key={item.id} id={item.id} className="card min-w-0 scroll-mt-28 p-4">
          <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
            <h4 className="m-0 text-base font-semibold">{item.title}</h4>
            <span className="ux-status">{item.status}</span>
          </div>
          <p className="mb-0 mt-2 text-sm text-[#5f5a57]">{item.id} · {item.reference}</p>
          <p className="mb-0 mt-2 text-sm">{item.decision}</p>
          <details className="mt-2 break-words text-sm">
            <summary className="min-h-11 cursor-pointer content-center font-semibold">Conceito e justificativa</summary>
            <dl className="m-0 grid gap-2">
              <div><dt className="font-semibold">Princípio da fonte</dt><dd className="m-0">{item.concept}</dd></div>
              <div><dt className="font-semibold">Contexto no Bite</dt><dd className="m-0">{item.before}</dd></div>
              <div><dt className="font-semibold">Decisão e limite ético</dt><dd className="m-0">{item.reason}</dd></div>
              <div><dt className="font-semibold">Local da decisão</dt><dd className="m-0">{item.location}</dd></div>
              {item.benefit !== "—" && <div><dt className="font-semibold">Benefício esperado</dt><dd className="m-0">{item.benefit}</dd></div>}
              <div><dt className="font-semibold">Cenário de validação</dt><dd className="m-0">{item.test}</dd></div>
            </dl>
          </details>
          {item.scene && (
            <a className="inline-flex min-h-11 items-center rounded-lg text-sm font-semibold underline" href={`#u3-evidencia-${item.scene}`}>
              {item.status === "Já existente" ? "Ver registro da prática" : "Comparar antes e depois"}
            </a>
          )}
        </li>
      ))}
    </ul>
  );
}

export function UnitThree() {
  return (
    <section id="unidade-3" className="section-stack scroll-mt-28" aria-labelledby="unidade-3-title">
      <header>
        <h2 id="unidade-3-title" className="ux-section-title">Unidade 3 · Vieses cognitivos e Growth.Design</h2>
        <p className="mb-0">A revisão do pedido passou a mostrar as personalizações de cada item. A tela de produto orienta as escolhas obrigatórias, e a confirmação explica o que a simulação registrou. As imagens e testes verificam a interface. Os benefícios para compreensão e memória são hipóteses a avaliar com participantes.</p>
      </header>
      <div className="section-stack">
        <h3 className="m-0 text-xl font-bold">Cartas de vieses</h3>
        <p className="m-0 text-sm text-[#5f5a57]">Fonte: dez cartas do arquivo “cartas unid 3.zip”, com a categoria e o número impressos.</p>
        <DecisionList items={audit.cards} />
      </div>
      {growthStudies.map((source) => (
        <div className="section-stack" key={source.key}>
          <h3 className="m-0 text-xl font-bold">Growth.Design · {source.title}</h3>
          <a className="inline-flex min-h-11 w-fit items-center rounded-lg font-semibold underline" href={source.url}>Ler estudo original sobre {source.key === "linkedin" ? "LinkedIn" : "Blinkist"}</a>
          <DecisionList items={source.items} />
        </div>
      ))}
      <div className="section-stack">
        <h3 className="m-0 text-xl font-bold">Evidências da Unidade 3</h3>
        <p className="m-0">Capturas reais com estados equivalentes. A revisão usa dois hambúrgueres com as mesmas escolhas, e a confirmação usa nome fictício.</p>
        {(Object.keys(captions) as Scene[]).map((scene) => <UnitEvidence key={scene} scene={scene} />)}
        <div className="flex flex-wrap gap-x-4">
          <a className="inline-flex min-h-11 items-center rounded-lg font-semibold underline" href="/ux-refinement/unidade-3/antes.json">Proveniência da linha de base</a>
          <a className="inline-flex min-h-11 items-center rounded-lg font-semibold underline" href="/ux-refinement/unidade-3/depois.json">Proveniência da revisão</a>
        </div>
      </div>
    </section>
  );
}
