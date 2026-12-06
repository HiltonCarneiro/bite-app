import { uxCaseStudies } from "./ux-case-studies";
import unidade3 from "./unidade-3.json";

const registrosAcademicos = new Map([
  ...uxCaseStudies.map(({ id, title }) => [id, { titulo: title, destino: `/academico/refinamento#caso-${id}` }] as const),
  ...[...unidade3.cards, ...unidade3.growth].map(({ id, title }) => [id, { titulo: title, destino: `/academico/refinamento#${id}` }] as const),
]);

export function obterReferenciaAcademica(id: string) {
  const registro = registrosAcademicos.get(id);
  if (!registro) throw new Error(`Referência acadêmica desconhecida: ${id}`);
  return registro;
}

export const repositorio = "https://github.com/HiltonCarneiro/bite-app";

export const versoes = {
  antes: {
    titulo: "Versão 0 — Sem intervenções comportamentais",
    data: "2026-09-30",
    dataExtensa: "30 de setembro de 2026",
    sha: "7fc292430630cb6677df11bc41aecfbc5f8d337a",
    assunto: "docs: registra melhorias de experiência do Bite",
  },
  depois: {
    titulo: "Versão atual — Com intervenções comportamentais",
    data: "2026-12-02",
    dataExtensa: "2 de dezembro de 2026",
    sha: "f0047bc2a8149fdb6cd5755bb3c990c14d17e905",
    assunto: "docs: publica decisões, planilha e evidências da Unidade 3",
  },
};

export const casos = {
  amazon: { nome: "Amazon Purchase UX", url: "https://growth.design/case-studies/amazon-purchase-ux" },
  facebook: { nome: "Facebook Misinformation", url: "https://growth.design/case-studies/facebook-misinformation" },
  linkedin: { nome: "LinkedIn Retention Triggers", url: "https://growth.design/case-studies/linkedin-retention-triggers" },
  blinkist: { nome: "Blinkist User Onboarding", url: "https://growth.design/case-studies/blinkist-user-onboarding" },
};

export interface ParDeCapturas {
  cena: string;
  legenda: string;
  antes: string;
  depois: string;
}

export interface Comparacao {
  id: string;
  titulo: string;
  tela: string;
  unidade: string;
  unidade3?: boolean;
  capturas: ParDeCapturas[];
  mudanca: string;
  motivo: string;
  cartas: { id: string; aplicacao: string }[];
  referencias: { caso: keyof typeof casos; insights: string[]; adaptacao: string }[];
  efeito: string;
  passos?: string;
  codigo: { revisao: string; arquivo: string }[];
}

export const comparacoes: Comparacao[] = [
  {
    id: "informacoes-do-produto",
    titulo: "Composição ilustrativa e alergênicos",
    tela: "Produto",
    unidade: "Refinamento anterior à Unidade 3",
    capturas: [{
      cena: "informacoes", legenda: "Hambúrguer Clássico · resumo antes da personalização",
      antes: "Nome, descrição e preço do hambúrguer, seguidos da personalização. A ficha de composição ainda não existia.",
      depois: "A ficha identifica a receita como ilustrativa, distingue ingredientes base e opções e indica alergênicos não confirmados.",
    }],
    mudanca: "A página original seguia da descrição para a personalização. O primeiro refinamento passou a explicitar a falta de dados. Depois, todos os 14 produtos receberam fichas ilustrativas ou lacunas específicas.",
    motivo: "Uma foto ou descrição curta podia induzir suposições sobre ingredientes. A ficha explicita a origem e o limite das informações.",
    cartas: [
      { id: "B10", aplicacao: "A ficha explicita a incerteza para ajudar a questionar suposições sobre a composição." },
    ],
    referencias: [],
    efeito: "Ajudar a distinguir o que é ilustrativo do que ainda precisaria ser confirmado.",
    codigo: [{ revisao: "ff48122", arquivo: "src/app/produto/[slug]/page.tsx" }, { revisao: "d842dfa", arquivo: "src/components/menu/product-information.tsx" }],
  },
  {
    id: "escolhas-obrigatorias",
    titulo: "Orientação nas escolhas obrigatórias",
    tela: "Produto",
    unidade: "Unidade 3 · sobre refinamento anterior",
    unidade3: true,
    capturas: [
      { cena: "escolhas-desktop", legenda: "Primeira visita · nenhuma escolha marcada", antes: "Grupo de pães desmarcado com mensagem vermelha de validação.", depois: "Aviso de escolha explícita acima do grupo. O grupo desmarcado mostra instrução sem tratamento visual de erro." },
      { cena: "escolhas-celular", legenda: "A mesma escolha em celular", antes: "Alternativas de pão e aviso obrigatório em vermelho abaixo.", depois: "Alternativas com a mesma hierarquia e instrução de seleção em texto neutro." },
    ],
    mudanca: "O aviso de que nenhuma personalização vem marcada entrou no refinamento anterior. Na Unidade 3, as escolhas obrigatórias em aberto passaram a receber orientação com tratamento visual neutro.",
    motivo: "O destaque vermelho aparecia antes de qualquer tentativa. Era possível orientar o primeiro passo e ainda bloquear uma combinação incompleta.",
    cartas: [
      { id: "U3-V08", aplicacao: "A Unidade 3 substituiu o alerta inicial em vermelho por uma instrução neutra e manteve a validação." },
      { id: "B06", aplicacao: "O refinamento anterior tornou explícito que a escolha pertence ao usuário. As opções já começavam desmarcadas na Versão 0." },
    ],
    referencias: [{ caso: "amazon", insights: ["A01", "A04"], adaptacao: "A crítica à assinatura pré-selecionada e ao destaque desproporcional embasa a explicitação de escolhas desmarcadas e a preservação de alvos equivalentes." }],
    efeito: "Ajudar a localizar o que falta sem tratar o estado inicial como uma falha.",
    passos: "Abra o produto e observe o grupo do pão. Marque Brioche e Ao ponto para habilitar a inclusão. A inclusão incompleta é bloqueada nas duas versões.",
    codigo: [{ revisao: "ff48122", arquivo: "src/components/menu/product-customizer.tsx" }, { revisao: "a7d74d6", arquivo: "src/components/menu/product-customizer.tsx" }],
  },
  {
    id: "composicao-do-preco",
    titulo: "O preço da configuração por partes",
    tela: "Produto",
    unidade: "Refinamento anterior à Unidade 3",
    capturas: [{
      cena: "preco", legenda: "Dois hambúrgueres com queijo extra",
      antes: "Rodapé do personalizador resume o total atualizado em uma linha.",
      depois: "Rodapé discrimina preço base, acréscimos unitários e quantidade, junto ao total recalculado.",
    }],
    mudanca: "O total já mudava após cada escolha. O resumo passou a separar base por unidade, acréscimos por unidade, quantidade e total.",
    motivo: "Só o valor final dificultava reconstruir a diferença entre a base e o preço configurado.",
    cartas: [
      { id: "B01", aplicacao: "O preço base ganhou contexto com os acréscimos e o total calculado." },
      { id: "B09", aplicacao: "O detalhamento mostra como os valores por unidade e a quantidade compõem o total." },
      { id: "B15", aplicacao: "O total e a ação de incluir o item permanecem visíveis no mesmo resumo." },
    ],
    referencias: [{ caso: "amazon", insights: ["A02"], adaptacao: "A discussão da referência de preço unitário orientou a exposição de parcelas reais com o total sempre visível." }],
    efeito: "Ajudar a explicar de onde vem a diferença de valor depois de adicionar queijo e aumentar a quantidade.",
    codigo: [{ revisao: "ff48122", arquivo: "src/components/menu/product-customizer.tsx" }],
  },
  {
    id: "carrinho-e-edicao",
    titulo: "Custo da retirada e edição reversível",
    tela: "Carrinho, edição e detalhes do pedido",
    unidade: "Refinamento anterior à Unidade 3",
    capturas: [
      { cena: "carrinho", legenda: "Carrinho com a mesma configuração", antes: "Carrinho com opções do item, ações de edição e remoção, e resumo com subtotal.", depois: "Resumo com subtotal, taxa de retirada de valor zero, total e condição de pedido único." },
      { cena: "edicao", legenda: "Ao selecionar Editar no carrinho", antes: "O pão Brioche já estava restaurado ao editar o item.", depois: "A opção é restaurada e o aviso explica que a configuração veio da escolha anterior." },
      { cena: "detalhes", legenda: "O mesmo pedido no histórico", antes: "Detalhes com dados do pedido e total único.", depois: "Detalhes com subtotal, taxa de retirada e total registrados na apresentação." },
    ],
    mudanca: "Carrinho e detalhes passaram a explicitar a taxa de retirada de valor zero. Na edição, um aviso explica a restauração da configuração anterior. Editar, remover e desfazer já existiam na baseline.",
    motivo: "A composição do preço e a continuidade das escolhas precisavam ser legíveis em telas diferentes.",
    cartas: [
      { id: "B09", aplicacao: "Subtotal, taxa de retirada e total aparecem juntos para facilitar a conferência." },
      { id: "B12", aplicacao: "O preço e a condição do pedido são apresentados com linguagem factual." },
      { id: "B05", aplicacao: "A edição privada e reversível já existia. A relação com o viés é indireta." },
      { id: "B13", aplicacao: "Rótulos consistentes mantêm a familiaridade com as ações entre etapas." },
      { id: "B16", aplicacao: "O feedback imediato já existia na Versão 0 e continua informando o resultado da ação." },
    ],
    referencias: [{ caso: "amazon", insights: ["A09"], adaptacao: "A redução de esforço aparece na edição e no desfazer, disponíveis desde a Versão 0. O aviso posterior explica por que as escolhas anteriores reaparecem." }],
    efeito: "Permitir conferir os valores e retomar a edição com clareza sobre as escolhas anteriores.",
    passos: "Abra Editar para verificar as escolhas restauradas. No carrinho, use Remover e depois Desfazer para restaurar o item nas duas versões.",
    codigo: [{ revisao: "ff48122", arquivo: "src/components/cart/cart-view.tsx" }, { revisao: "ff48122", arquivo: "src/components/orders/order-details.tsx" }],
  },
  {
    id: "revisao-antes-de-confirmar",
    titulo: "Revisão completa antes de confirmar",
    tela: "Checkout",
    unidade: "Unidade 3 · sobre refinamento anterior",
    unidade3: true,
    capturas: [
      { cena: "revisao-desktop", legenda: "Checkout com carrinho pronto e formulário ainda vazio", antes: "Resumo lista dois hambúrgueres e o total, sem as personalizações.", depois: "Resumo lista pão, ponto e queijo extra em grupos, além de subtotal, taxa, total e aviso de simulação." },
      { cena: "revisao-celular", legenda: "O mesmo resumo em celular", antes: "Resumo compacto com quantidade, valor e total.", depois: "Grupos de personalização abaixo do item e condições da simulação antes de confirmar." },
    ],
    mudanca: "O refinamento anterior explicitou taxa, total e pedido único. Na Unidade 3, o checkout passou a listar as escolhas por grupo e informar que a confirmação simula um pedido sem cobrança.",
    motivo: "Na revisão final, quem quisesse conferir pão, ponto ou adicionais precisava voltar ao carrinho. A hierarquia aproxima a configuração do valor e a informação sobre a simulação da ação final.",
    cartas: [
      { id: "U3-V01", aplicacao: "As escolhas são agrupadas por item para facilitar a conferência sem voltar ao carrinho." },
      { id: "U3-V03", aplicacao: "A hierarquia aproxima cada item de suas escolhas e de seu preço." },
      { id: "B12", aplicacao: "A redação explica em termos factuais o que será simulado." },
    ],
    referencias: [
      { caso: "amazon", insights: ["A01", "A03", "A07"], adaptacao: "A crítica a defaults, promessas antecipadas e consequências de recorrência orientou explicitar o pedido único e a retirada. O pagamento já começava desmarcado." },
      { caso: "blinkist", insights: ["U3-G12"], adaptacao: "A transparência discutida no slide 27 orientou o aviso sobre a simulação e a revisão das escolhas antes de confirmar." },
    ],
    efeito: "Possibilitar a conferência das escolhas sem sair do checkout e esclarecer o que acontecerá ao confirmar.",
    codigo: [{ revisao: "ff48122", arquivo: "src/components/checkout/checkout-form.tsx" }, { revisao: "a7d74d6", arquivo: "src/components/checkout/checkout-form.tsx" }],
  },
  {
    id: "confirmacao-da-simulacao",
    titulo: "Confirmação que explica o que foi salvo",
    tela: "Confirmação",
    unidade: "Unidade 3",
    unidade3: true,
    capturas: [
      { cena: "confirmacao-desktop", legenda: "Confirmação do pedido fictício com PIX", antes: "Confirmação mostra o código e informa que o pedido foi salvo no navegador.", depois: "Confirmação chama o pedido de simulado, informa que nenhum pagamento foi feito e descreve o conteúdo dos detalhes." },
      { cena: "confirmacao-celular", legenda: "A mesma confirmação em celular", antes: "Estado Pedido confirmado, com código, total e retirada.", depois: "Estado Pedido simulado e texto em linguagem direta sobre o histórico e o pagamento." },
    ],
    mudanca: "A confirmação passou a dizer “Pedido simulado” e a explicar que os detalhes trazem itens, escolhas e forma de pagamento simulada.",
    motivo: "A expressão “pedido confirmado” deixava margem para entender a ação como compra real. O rótulo “Ver detalhes” também dizia pouco sobre o destino.",
    cartas: [
      { id: "U3-V07", aplicacao: "A confirmação usa palavras familiares para explicar o que foi registrado e o que aparece nos detalhes." },
    ],
    referencias: [
      { caso: "linkedin", insights: ["U3-G03"], adaptacao: "O slide 8 destaca o valor de explicar um benefício concreto. O texto informa o que a pessoa encontrará ao abrir os detalhes." },
      { caso: "blinkist", insights: ["U3-G17"], adaptacao: "Os slides 25–26 mostram como termos pouco familiares dificultam a compreensão. A confirmação descreve uma função já disponível com termos familiares." },
    ],
    efeito: "Ajudar a entender que a tarefa foi concluída localmente e antecipar o conteúdo do próximo passo.",
    codigo: [{ revisao: "a7d74d6", arquivo: "src/components/orders/order-confirmation.tsx" }],
  },
];
