# Card do avatar MetaBuddy

Este documento descreve o card exibido na tela **Hoje**, com o avatar do MetaBuddy e uma mensagem que muda conforme o preenchimento do limite diário. Ele serve como referência para reproduzir o comportamento na versão web.

## O que o card representa

Apesar de aparecer junto do nome e do total da meta, o card não usa diretamente o percentual total já gasto da meta. O estado do avatar é calculado pelo consumo do limite disponível para o dia atual:

```text
usoDoDia = gastoDoDia / limiteDiarioAjustado
```

Os mesmos dois valores também alimentam a barra de progresso e o percentual “usado” do card **Disponível hoje**. Portanto, avatar e barra sempre devem estar no mesmo estado.

## Dados necessários

Para a meta ativa e a data de hoje:

- `gastoDoDia`: soma dos valores das despesas cuja `budgetId` é a meta ativa e cuja `date` é a data atual.
- `gastoTotal`: `initialSpent` da meta, mais a soma das despesas vinculadas a ela.
- `saldoDaMeta`: máximo entre zero e `totalAmount - gastoTotal`.
- `diasRestantes`: quantidade de dias restantes no período da meta, calculada a partir de `startDate`, `endDate` e da data consultada.
- `limiteDiarioAjustado`: `saldoDaMeta / diasRestantes`, quando há dias restantes; caso contrário, zero.

Em pseudocódigo:

```ts
const gastoDoDia = despesas
  .filter((item) => item.budgetId === metaAtiva.id && item.date === hoje)
  .reduce((total, item) => total + item.amount, 0);

const gastoTotal = (metaAtiva.initialSpent ?? 0) + somaDespesasDaMeta;
const saldoDaMeta = Math.max(0, metaAtiva.totalAmount - gastoTotal);
const limiteDiarioAjustado = diasRestantes > 0
  ? saldoDaMeta / diasRestantes
  : 0;

const percentualUso = limiteDiarioAjustado > 0
  ? gastoDoDia / limiteDiarioAjustado
  : gastoDoDia > 0 ? Infinity : 0;
```

As despesas precisam continuar vinculadas à meta por `budgetId`. Despesas de outras metas não podem alterar o avatar da meta ativa.

## Estados do avatar

A função de estado é:

```ts
if (limiteDiarioAjustado <= 0) {
  return gastoDoDia > 0 ? "danger" : "positive";
}
if (percentualUso <= 0.5) return "positive";
if (percentualUso <= 1) return "attention";
return "danger";
```

| Estado | Condição | Asset atual | Mensagem padrão | Fundo |
|---|---|---|---|---|
| `positive` | até 50% do limite diário | `assets/images/metabuddy/default.png` | “Boa! Tá tudo sob controle” | `success` |
| `attention` | acima de 50% até 100% | `assets/images/metabuddy/warning.png` | “Opa! Cuidado, tá chegando no limite” | `warning` |
| `danger` | acima de 100% | `assets/images/metabuddy/danger.png` | “Ih! É bom pensar antes de fazer um próximo gasto hein” | `error` |

Os limites são inclusivos: exatamente 50% ainda é `positive`; exatamente 100% é `attention`; somente valores acima de 100% são `danger`.

## Estrutura visual

- Card ocupa toda a largura disponível.
- Fundo muda conforme o estado (`success`, `warning` ou `error`).
- Borda escura de 2 px, cantos arredondados de 16 px e sombra deslocada de 3 px por 3 px.
- Conteúdo em uma linha: avatar à esquerda e mensagem à direita.
- Padding interno de 16 px e espaço de 16 px entre avatar e texto.
- Avatar fica em um quadrado branco de 72 × 72 px, com borda escura de 2 px, cantos de 12 px e `object-fit: contain`.
- Imagem do mascote tem 64 × 64 px.
- Mensagem usa o texto de foreground correspondente ao fundo e pode ocupar no máximo duas linhas.

## Fallback do asset

Se uma imagem não estiver disponível, o card não deve quebrar. Renderize o avatar no mesmo quadrado branco e use um ícone:

- `positive`: ícone `smile`;
- `attention` e `danger`: ícone `alert-triangle`.

## Atualização e estados especiais

- O card deve reagir imediatamente quando uma despesa é adicionada, editada ou removida, sem recarregar a página.
- Sem meta ativa, o card não é exibido; a tela mostra o convite para criar uma meta.
- Enquanto os dados ainda carregam, a tela mostra o estado de carregamento.
- Se o armazenamento falhar, preserve o card com os dados disponíveis e mostre o aviso de sincronização/carregamento da aplicação.
- Quando `limiteDiarioAjustado` for zero e não houver gasto no dia, o estado é `positive`.
- Quando o limite for zero e houver qualquer gasto no dia, o estado é `danger`.

## Acessibilidade

O card e a imagem devem ter um rótulo que inclua o estado e a mensagem, por exemplo:

- `MetaBuddy: Boa! Tá tudo sob controle`
- `MetaBuddy, atenção: Opa! Cuidado, tá chegando no limite`
- `MetaBuddy, alerta: Ih! É bom pensar antes de fazer um próximo gasto hein`

A barra correspondente deve ser exposta como progressbar, com mínimo 0, máximo 100 e valor atual arredondado. Visualmente, a largura deve ser limitada entre 0% e 100%, mesmo quando o consumo ultrapassar o limite; o estado do avatar, porém, continua sendo `danger` acima de 100%.

## Referências no código mobile

- Regra de estado e mensagens: `components/metabuddy/mascotAssets.ts`
- Card e layout do avatar: `components/metabuddy/MascotSticker.tsx`
- Cálculo de gasto diário e limite ajustado: `contexts/ExpenseContext.tsx`
- Uso na tela e barra de progresso: `app/(tabs)/index.tsx`
- Testes dos estados: `tests/metabuddy.mascot.test.ts`
