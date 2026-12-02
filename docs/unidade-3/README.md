# Bite · Unidade 3

Entrega de 2 de dezembro de 2026 para a disciplina Interface com o Usuário. A seção fica em [Refinamento de UX, Unidade 3](https://bite-app-gamma.vercel.app/academico/refinamento#unidade-3). A [planilha Excel](./Bite_Unidade_3_Refinamento_UX.xlsx) reúne as dez cartas, os dois estudos, as decisões e suas evidências.

## Mudanças na jornada

| Tela | Alteração |
| --- | --- |
| `/produto/[slug]` | Uma instrução orienta o preenchimento de escolhas ainda em aberto. As opções permanecem desmarcadas e o botão depende de uma seleção válida. |
| `/checkout` | Cada item apresenta quantidade, valor e personalizações agrupadas. A página informa que o pedido será simulado antes de confirmar. |
| `/pedido/[id]/confirmado` | A confirmação identifica a simulação e explica o que foi salvo e o que o usuário pode consultar nos detalhes. |
| `/academico/refinamento#unidade-3` | Navegação entre unidades, inventário de decisões, fontes e comparações visuais. |

A revisão conserva os 14 produtos, as fichas ilustrativas, os preços, o modelo de pedidos e o armazenamento local. A comparação anterior é histórica e segue disponível na seção acadêmica. Na linha de base não havia alternador de nudges, páginas exclusivas de privacidade ou área de preferências e notificações.

## Decisões

| Status | Cartas | LinkedIn | Blinkist |
| --- | ---: | ---: | ---: |
| Implementado | 0 | 0 | 0 |
| Refinado | 3 | 1 | 2 |
| Mitigado | 1 | 0 | 0 |
| Já existente | 3 | 1 | 7 |
| Não implementado | 3 | 4 | 4 |
| Pendente / bloqueado | 0 | 0 | 0 |

As cartas de Dunning-Kruger, Porta na Cara e Competição foram excluídas porque a tarefa dispensa avaliações de competência, pressão comercial e disputas por status. O estudo do LinkedIn informa a leitura do pedido confirmado. Sua interação com uma pessoa identificável e a recuperação de permissão não têm equivalentes no protótipo. O estudo do Blinkist informa a revisão antes de confirmar, com o cardápio acessível desde o início. Rastreamento, questionários, recomendações, assinatura e barreira paga ficaram fora do fluxo.

As decisões usam os títulos e números das dez imagens fornecidas em `cartas unid 3.zip`. As interpretações dos estudos partem das versões textuais dos [slides de LinkedIn](https://growth.design/case-studies/linkedin-retention-triggers) e dos [slides de Blinkist](https://growth.design/case-studies/blinkist-user-onboarding). As comparações propostas pelos autores estão identificadas na matriz. As métricas dos estudos pertencem a seus produtos de origem.

## Evidências

- Linha de base da Unidade 3 em `52c1ce7be41dba44ed064af0b32fbb3dd58214b8`. A worktree original tinha alterações de outras tarefas e foi preservada.
- Revisão funcional em `a7d74d611134acadc1bf4ba0bd3940cd7bc9152e`, antes do commit acadêmico. O lockfile da revisão inclui a correção de dependências. A aplicação de linha de base executou Next.js 16.3.6, e a revisão executou 16.4.6.
- Dez pares WebP em [`public/ux-refinement/unidade-3/`](../../public/ux-refinement/unidade-3), nas dimensões 390 × 844 e 1440 × 1000. Os manifestos [Antes](../../public/ux-refinement/unidade-3/antes.json) e [Depois](../../public/ux-refinement/unidade-3/depois.json) registram rota, estado, dimensão, horário, revisão e SHA-256 de cada arquivo.
- A jornada usa armazenamento limpo no início e, depois, dois hambúrgueres com Brioche, Ao ponto e Queijo extra. O formulário está vazio na captura da revisão. A confirmação usa PIX, identificador fixo e nome fictício. Verificações visuais cobriram a mudança de instrução, o agrupamento e o texto de simulação. A captura de celular da confirmação mostra a parte superior da tela. O botão completo aparece na captura desktop.
- A planilha usa caminhos de arquivo relativos ao repositório. Mantenha a planilha em `docs/unidade-3/` para abrir os vínculos locais. A seção acadêmica também oferece as capturas diretamente no navegador.

## Validação

- Linha de base. Lint e build passaram. Vitest registrou um timeout no primeiro teste da página acadêmica executado em paralelo com outras verificações. A repetição passou com 49 de 49. Playwright passou com 14 de 14.
- Revisão final. `npm run lint`, `npx tsc --noEmit` e `npm run build` passaram. O build gerou 22 páginas, incluindo as 14 de produto. `npm run test` passou com 50 testes em 10 arquivos.
- `npm run test:e2e` passou com 18 testes no build local de produção. A configuração temporária apontou para a porta 3054 e usou Chrome local. A suíte cobriu compra, teclas de interação, edição, persistência, histórico, produto inexistente, informações dos 14 produtos e as evidências das três unidades. Os testes cobriram 320, 360, 375, 390, 430, 768, 1024 e 1440 px e zoom CSS de 200% na página acadêmica.
- Um teste separado de navegação e decodificação confirmou as fotos das 14 páginas de produto, as respectivas fichas, a página de produto inexistente e o console sem erros JavaScript.
- As análises axe passaram sem violações detectadas. Foram exercitados semântica e agrupamento, texto alternativo, uso de cor, contraste, redimensionamento, teclado, foco, alvos e instruções. Não houve avaliação com leitor de tela ou participantes. Os benefícios cognitivos seguem como hipóteses.
- A instalação inicial reportou 15 ocorrências de segurança nas dependências, duas críticas. `npm audit fix` aplicou atualizações compatíveis ao lockfile. `npm audit --audit-level=high` retornou zero ocorrências após a atualização. A linha de base não trazia pipeline próprio de SAST. A auditoria de dependências é um cheque distinto.

## Reproduzir

Use `npm ci`, `npm run dev` e abra `http://localhost:3000`. Para os testes no navegador, instale Chromium com `npx playwright install chromium` e rode `npm run test:e2e`.

Para capturar evidências, execute a linha de base ou a revisão funcional em uma área isolada. Com o servidor disponível, rode `node scripts/capturar-unidade-3.mjs antes http://127.0.0.1:3053` ou substitua `antes` por `depois` para a revisão funcional. A opção de ambiente `BITE_BROWSER=chrome` usa Chrome já instalado. Consulte o manifesto antes de substituir imagens que documentam uma revisão histórica.

A publicação usa a integração Git existente da Vercel, com `main` como branch de produção. O Bite usa o preset Next.js e dispensa variáveis de ambiente.
