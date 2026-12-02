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
  principios: string;
  referencias: { caso: keyof typeof casos; adaptacao: string }[];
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
    principios: "Viés de Confirmação (B10). O aviso de incerteza dá contexto para questionar uma suposição sobre a composição.",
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
    principios: "Viés da Negatividade (U3-V08), mitigado pela instrução neutra. Efeito Padrão (B06), tratado com consentimento explícito. A equivalência dos alvos, já presente na baseline, foi documentada pela Lei de Fitts (A04).",
    referencias: [{ caso: "amazon", adaptacao: "A crítica à assinatura pré-selecionada e ao destaque desproporcional embasa a explicitação de escolhas desmarcadas e a preservação de alvos equivalentes." }],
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
    principios: "Efeito Ancoragem (B01), ao contextualizar o preço inicial. Viés da Contabilidade Mental (B09), ao tornar custo unitário e soma explícitos. Viés de Saliência (B15), ao manter o total e a ação visíveis juntos.",
    referencias: [{ caso: "amazon", adaptacao: "A discussão da referência de preço unitário orientou a exposição de parcelas reais com o total sempre visível (A02)." }],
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
    principios: "Viés da Contabilidade Mental (B09) e Viés de Enquadramento (B12) sustentam a apresentação dos custos. A relação entre edição privada e Efeito Holofote (B05) é indireta. Mera Exposição (B13) e Viés do Presente (B16) foram registrados como hipóteses de continuidade para consistência e feedback imediato.",
    referencias: [{ caso: "amazon", adaptacao: "Spark Effect (A09) foi registrado como analogia para a facilidade de corrigir uma ação solicitada. O aviso novo explica o que já era reversível." }],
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
    principios: "Efeito de Blocamento (U3-V01) reúne escolhas relacionadas. Efeito de Usabilidade Estética (U3-V03) orienta a hierarquia entre item, escolhas e preço. Viés de Enquadramento (B12) orienta a redação factual.",
    referencias: [
      { caso: "amazon", adaptacao: "A crítica a defaults, promessas antecipadas e consequências de recorrência orientou explicitar o pedido único e a retirada (A01, A03, A07). O pagamento já começava desmarcado." },
      { caso: "blinkist", adaptacao: "Transparência do slide 27 (U3-G12), adaptada para revelar as condições da simulação e permitir revisar os itens antes do envio." },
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
    principios: "Viés da Fala Fácil (U3-V07). A linguagem familiar descreve o registro e a ausência de pagamento.",
    referencias: [
      { caso: "linkedin", adaptacao: "Benefício concreto do slide 8 (U3-G03). O texto informa o que a pessoa encontrará ao abrir os detalhes." },
      { caso: "blinkist", adaptacao: "Terminologia antes de demonstrar valor, slides 25–26 (U3-G17). A confirmação descreve uma função já disponível com termos familiares." },
    ],
    efeito: "Ajudar a entender que a tarefa foi concluída localmente e antecipar o conteúdo do próximo passo.",
    codigo: [{ revisao: "a7d74d6", arquivo: "src/components/orders/order-confirmation.tsx" }],
  },
];
