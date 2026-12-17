# Plano de implementação do facelift

## Objetivo e restrição principal

Atualizar a apresentação visual do Expense Tracker com base no arquivo [Finly no Figma](https://www.figma.com/design/j9HPrmOLSJ7UNVPjAgsy4L/Finly?node-id=1-520), mantendo todas as capacidades que já existem. Este documento é o roteiro de execução: implementar uma camada visual sobre o comportamento atual, sem remover fluxos, dados, rotas, cálculos ou controles por não aparecerem no protótipo.

## Referências

- Especificação de cores, tipografia, espaçamento e estilo: `docs/metabuddy_neobrutalismo_suave_light.md`.
- Telas e navegação do Figma: `docs/figma-assets/` (exportações locais e imagens originais disponíveis).
- A página inicial de referência do Figma é “Web — Seu Dia” (node `1:520`). A composição desktop usa barra superior persistente. O arquivo também inclui composições móveis, como “Mobile — Gastos” e “Mobile — Resumo”, com navegação inferior.

## Regra de preservação funcional

Antes de alterar cada página, mapear seus controles atuais e callbacks. Reutilizar os mesmos contexts, hooks, repositórios, rotas e handlers; mudar markup, classes e composição visual sem reimplementar regras de negócio. Se um recurso atual não tiver equivalente no Figma, mantê-lo visível e funcional num cartão, seção, menu ou diálogo adaptado ao novo estilo.

Capacidades que precisam continuar acessíveis: criar/selecionar/excluir metas; registrar, editar e excluir gastos; escolher data, categoria e tipo essencial; limites por categoria e alertas de excedente; cálculos diário e do período; análises e gráficos; histórico e navegação mensal; importação/exportação de backup; alternância de tema se já oferecida; toasts, estados vazios e tratamento de erro.

## Identidade visual a aplicar

- Fundo `#F8F7F4`, superfície branca `#FFFFFF`, tinta/borda `#1A1A1A`, texto secundário `#525252`.
- Amarelo `#FDE047` para destaque/parceiro e item ativo; índigo `#4F46E5` para ações principais e progresso; lavanda `#EEF0FF`, amarelo claro `#FEF9C3` e cinza quente `#F3F1EC` para superfícies de apoio.
- Space Grotesk em títulos e métricas; DM Sans em formulários, rótulos e texto. Valores monetários com algarismos tabulares e moeda/data em formato pt-BR.
- Grade de 4/8 px, cartões/ações com cantos arredondados, borda sólida de 2 px e sombra deslocada sem blur. Feedback de clique curto e tátil; sem animações decorativas contínuas.
- Desktop: shell centralizado de até aproximadamente 1152 px, margens generosas e navegação no topo. Mobile: coluna central de até 390 px, margem interna de 20 px e navegação inferior fixa. Preservar as quatro rotas e seus rótulos: Dia, Mês, Análise e Gastos.

## Passos de implementação

1. **Inventário funcional.** Leia `AGENTS.md`, `client/src/App.tsx`, `client/src/contexts/ExpenseContext.tsx` e as quatro páginas abaixo. Anote cada campo, ação, estado condicional e caminho de navegação antes de mudar a UI. Use `docs/figma-assets/web-seu-dia.png` como guia visual de desktop e compare com a tela correspondente no Figma.
2. **Tokens e tipografia.** Em `client/src/index.css`, defina variáveis semânticas para as cores acima e carregue Space Grotesk/DM Sans. Faça o mapeamento nos tokens existentes de tema/Tailwind, sem espalhar hex codes novos pelas páginas. Mantenha legibilidade, foco de teclado e contraste.
3. **Shell e navegação.** Refatore a navegação em `client/src/App.tsx` para topo persistente no desktop e barra inferior fixa no mobile, com estado ativo ligado à rota Wouter atual. Não altere paths nem remova labels. Considere safe-area inferior e espaço de conteúdo para a barra não cobrir controles. Preserve ThemeProvider, ExpenseProvider, Toaster, TooltipProvider e ErrorBoundary.
4. **Dia (`client/src/pages/DayPage.tsx`).** Aplicar título/data, seletor/resumo da meta ativa e ação “Adicionar gasto”; construir o cartão parceiro amarelo com mascote e texto dinâmico; cartão principal do disponível hoje, indicador de progresso e métricas auxiliares; manter gastos do dia, edição/exclusão e qualquer formulário/modal já presente. Não copiar valores estáticos do Figma: derivar tudo do contexto.
5. **Mês (`client/src/pages/MonthPage.tsx`).** Preservar mudança de mês, totais, dias e seleção/navegação por dia existentes. Reestilizar cabeçalho, calendário/resumo e listas como cartões com bordas e sombras sólidas. Adicionar visão em coluna em telas estreitas sem retirar informação.
6. **Análise (`client/src/pages/AnalysisPage.tsx`).** Manter todos os gráficos, filtros, comparações e totais já existentes. Adaptar cartões, paleta de séries e legendas à identidade visual; garantir que cores não sejam a única forma de distinguir séries e que os gráficos continuem responsivos.
7. **Gastos (`client/src/pages/ExpensePage.tsx`).** Usar a composição móvel “Mobile — Gastos” como referência para formulário e histórico. Preservar todos os campos (valor, descrição, data, categoria e essencial/não essencial), validações, categorias configuradas, criar/editar/excluir, feedback e histórico. Reutilizar os handlers atuais.
8. **Recursos sem tela no Figma.** Localizar cada capacidade do inventário que não aparece nos frames. Manter seu ponto de acesso atual; adaptar visualmente menus, diálogos, formulários, alertas e estados vazios ao mesmo sistema. Não remover backup, limites de categoria, gestão de metas ou configurações por falta de frame correspondente.
9. **Responsividade e estados.** Conferir largura mobile (~390 px) e desktop (~1280 px), conteúdo longo, listas vazias, valores negativos/excedidos, categorias excedidas, carregamento e erro. Navegação fixa não pode tapar a ação principal nem o histórico.
10. **Revisão de interação.** Percorrer as quatro rotas e executar cada fluxo registrado no inventário: navegação, criar/selecionar meta, gasto CRUD, limites, filtros e backup. Confirmar que os dados continuam persistindo e que números vêm dos cálculos reais. Corrigir qualquer ação que tenha virado apenas decoração.

## Arquivos de código prioritários

- `client/src/App.tsx` — shell e navegação.
- `client/src/index.css` — tokens, fontes e estilos globais.
- `client/src/pages/DayPage.tsx` — resumo diário.
- `client/src/pages/MonthPage.tsx` — resumo mensal.
- `client/src/pages/AnalysisPage.tsx` — análises.
- `client/src/pages/ExpensePage.tsx` — registro e histórico.
- `client/src/contexts/ExpenseContext.tsx` — consultar e preservar a API; só alterar se a implementação visual revelar um bloqueio real e documentado.

## Critérios de conclusão

- As quatro rotas e todas as ações anotadas no inventário continuam acessíveis e operacionais.
- Dados, fórmulas, validações, importação/exportação e persistência mantêm o comportamento anterior.
- Desktop e mobile seguem a navegação e composição correspondentes do Figma.
- Estilo respeita tokens e regras do documento de identidade; nenhum valor de demonstração do Figma substitui dados reais.
- Conferir manualmente telas e fluxos existentes antes de encerrar, sem alterar comportamentos fora do escopo visual.
