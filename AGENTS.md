# Contexto do projeto

## Propósito

O Expense Tracker é uma aplicação pessoal para controlar gastos dentro de uma
meta de orçamento. O usuário cria uma meta com valor total e período, registra
as despesas realizadas e acompanha quanto ainda pode gastar por dia para
permanecer dentro da meta. O limite diário é recalculado conforme o total já
gasto e os dias restantes do período.

## Stack e execução

- Frontend: React 19 com TypeScript, construído por Vite 7.
- Roteamento: `wouter`; as rotas principais são `/`, `/mes`, `/analise` e
  `/gastos`.
- UI: Tailwind CSS 4, Radix UI, `lucide-react`, `framer-motion` e `recharts`.
- Formulários e validação: `react-hook-form` e Zod.
- Persistência: `StorageAdapter`, com implementação padrão em
  `localStorage` e implementação opcional em Firebase Firestore.
- Servidor: Express 4, usado principalmente para servir os arquivos estáticos
  gerados pelo build e encaminhar rotas da SPA para `index.html`.
- Testes: Vitest, com `fast-check` para testes baseados em propriedades.
- Gerenciador de pacotes: pnpm (`packageManager` no `package.json`).

Comandos principais:

- `pnpm dev`: inicia o Vite em modo de desenvolvimento.
- `pnpm check`: executa a checagem de tipos TypeScript.
- `pnpm build`: gera o frontend em `dist/public` e empacota o servidor em
  `dist/index.js`.
- `pnpm start`: executa o build de produção.
- `pnpm exec vitest run`: executa os testes existentes.

## Organização arquitetural

- `client/src/pages`: telas da aplicação.
- `client/src/components`: componentes reutilizáveis e componentes de UI.
- `client/src/contexts/ExpenseContext.tsx`: estado global da aplicação e
  operações de negócio consumidas pelas telas.
- `client/src/storage`: tipos persistidos, adaptadores e repositórios de
  orçamento/despesas.
- `server/index.ts`: servidor Express de produção.
- `shared`: constantes e código compartilhado entre cliente e servidor.

O frontend depende das interfaces `StorageAdapter`, `BudgetRepository` e
`ExpenseRepository`, e não diretamente de uma tecnologia de armazenamento. O
backend é escolhido por `VITE_STORAGE_BACKEND`: `local` (ou variável ausente)
usa `localStorage`; `firebase` usa Firestore. As operações são expostas como
assíncronas mesmo quando o armazenamento local é síncrono, mantendo os dois
backends intercambiáveis.

## Modelo de domínio e invariantes

- `BudgetGoal` representa uma meta: nome, valor total, data inicial e final,
  gasto inicial opcional e limites opcionais por categoria.
- `Expense` representa um gasto e sempre pertence a um orçamento por meio de
  `budgetId`. Possui valor, descrição, data, categoria e indicador de gasto
  essencial.
- `StorageData` é o estado persistido completo: `budgets`, `expenses` e
  `activeBudgetId`.
- Excluir um orçamento deve excluir também todas as despesas vinculadas a ele.
- O orçamento ativo é o contexto usado pelos cálculos e pela maior parte das
  telas; ao criar uma meta, ela se torna ativa.
- O limite diário ajustado é o orçamento restante dividido pela quantidade de
  dias restantes, incluindo o dia corrente no período. O gasto inicial também
  entra no total consumido.
- O valor restante exibido nunca deve ser negativo: quando o orçamento é
  excedido, o restante é tratado como zero.
- Dados importados devem manter o formato de `StorageData` e são validados com
  Zod antes de serem aplicados ao estado e persistidos.

## Persistência e compatibilidade

O backend local armazena um único JSON em `localStorage` sob a chave
`expense_tracker_data_v2`. Alterações nos tipos persistidos ou nessa chave
podem exigir migração e precisam preservar importação/exportação e dados já
existentes.

O backend Firebase usa as coleções `budgets` e `expenses`, com o ID da entidade
como ID do documento, e o documento `metadata/activeBudget` para o orçamento
ativo. Escritas no Firebase são agrupadas/debounced quando apropriado; novos
adaptadores devem implementar integralmente o contrato de `StorageAdapter`.

## Convenções para mudanças

- Preserve os aliases de importação `@/` para `client/src` e `@shared/` para
  `shared`.
- Mantenha regras de cálculo e tipos de domínio centralizados no contexto e em
  `client/src/storage/types.ts`; não replique a lógica nas páginas.
- Ao alterar a forma dos dados, atualize os dois adaptadores, os schemas de
  importação/exportação e os testes de persistência/migração.
- Prefira atualizações otimistas já usadas pelo contexto, com rollback e
  mensagem de erro quando a persistência falhar.
