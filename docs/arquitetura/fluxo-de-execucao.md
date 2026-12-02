---
sidebar_position: 3
title: Fluxo de execução
description: Como a Syl alterna implementação, Gates e revisão e decide quando encerrar um Run.
---

`syl implement N` coordena um Run a partir de um ticket existente. O planejamento é uma sessão interativa anterior e independente. A revisão avulsa com `syl review` aciona apenas o revisor.

## Ciclo de implementação

```mermaid
flowchart TD
    Start[Resolver ticket e preparar branch] --> Implement[Role implement]
    Implement --> Gates[Executar Gates do ponto de partida]
    Gates --> GateOK{Gates permitem revisão?}
    GateOK -->|Não| GateLimit{Restam tentativas de Gate?}
    GateLimit -->|Sim| Implement
    GateLimit -->|Não| Exhausted[Encerrar como exhausted]
    GateOK -->|Sim| Review[Role review]
    Review --> Accepted{approve dentro do Nit budget?}
    Accepted -->|Sim| Approved[Encerrar como approved]
    Accepted -->|Não| Iterations{Restam iterações?}
    Iterations -->|Não| Exhausted
    Iterations -->|Sim| Rollover[Handoff se Rollover estiver habilitado]
    Rollover --> Implement
    Approved --> Publish{pr-on-approve solicitado?}
    Publish -->|Sim| PR[Commit, push e PR em rascunho]
    Publish -->|Não| Summary[Resumo e artefatos]
    PR --> Summary
```

O diagrama representa o caminho principal. Erros e cancelamentos também podem encerrar o Run como `failed` ou `cancelled`. Uma pergunta do Harness suspende o avanço enquanto a Activity é `awaiting-answer`.

## Gate attempt e iteração

Uma **iteração** envolve um turno de implementação e um de revisão. Uma **Gate attempt** conta a passagem pelos Gates depois de um turno de implementação. Gate vermelho devolve o trabalho ao implementador antes de consumir uma nova revisão; a contagem de tentativas é separada da de iterações e reinicia quando os Gates ficam verdes.

Os limites padrão são três iterações e três tentativas de Gate. Ambos são ajustáveis em [Configuração](../guia-do-usuario/configuracao.md).

Os sete Gates do script gerado são `format`, `vet`, `style`, `complexity`, `coverage`, `tests` e `architecture`. A orquestração executa a cópia do script obtida do ponto de partida da branch, com `QUALITY_BASE_REF` apontando para esse ponto. Quando o projeto não tem script no ponto de partida, o Run registra a ausência e pode seguir para revisão.

:::warning[Configure os comandos de verificação]
Gates gerados como stubs produzem `SKIP not configured`. Um Run sem verificação configurada não passa a testar o software automaticamente.
:::

## Aprovação e findings

Um Verdict `revise` fornece findings para a próxima iteração. Um Verdict `approve` precisa respeitar o `loop.nit_budget`, cujo padrão é cinco nits. Uma aprovação acima desse orçamento é tratada como necessidade de revisão adicional, respeitando o limite de iterações.

O resumo registra o resultado final e os findings restantes. Consulte também `run-state.json`, especialmente a razão de `exhausted`. Não use apenas o fato de o processo ter encerrado para concluir que o trabalho foi aprovado.

## Sessões e Rollover

O padrão `loop.rollover = "off"` retoma a sessão de implementação entre iterações. Com `iteration-boundary`, a Syl pede um documento `handoff-<N>.md` à sessão que terminou e usa esse conteúdo para iniciar uma sessão nova na iteração seguinte.

Não há Rollover entre tentativas de Gate nem quando o ciclo termina. Handoff ausente ou falho gera um aviso e não é, por si só, uma falha do Run. A regra vale para os Harnesses suportados.

## Publicação opcional

Com `--pr-on-approve`, um Run aprovado pode criar commit, enviar a branch e abrir um PR em rascunho usando Tracker GitHub ou GitLab. Sem alterações para publicar, a etapa pode ser omitida. O resultado da publicação é registrado separadamente: falhar ao enviar uma branch não altera retroativamente o Verdict do revisor.

Fontes: [ADR 0007 sobre Gates](https://github.com/igorrochap/syl/blob/5dd6cabfd4f7b23033c04fbad994f2e969623440/docs/adr/0007-orchestrator-runs-branch-point-gate.md), [ADR 0008 sobre Rollover](https://github.com/igorrochap/syl/blob/5dd6cabfd4f7b23033c04fbad994f2e969623440/docs/adr/0008-rollover-at-every-iteration-boundary.md) e [orquestração](https://github.com/igorrochap/syl/blob/5dd6cabfd4f7b23033c04fbad994f2e969623440/internal/orchestration/implement.go).
