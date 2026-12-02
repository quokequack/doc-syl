---
sidebar_position: 2
title: Modelo de dados
description: Entidades, formatos e arquivos persistidos pela Syl no Project e no diretório do usuário.
---

A Syl guarda configuração e registros em arquivos e pode usar Trackers remotos para tickets e revisões. O modelo abaixo descreve essas entidades e sua persistência; não representa tabelas de um banco SQL.

## Entidades do domínio

| Entidade | Campos principais | Persistência e relação |
| --- | --- | --- |
| Project registrado | `path`, `first_seen`, `last_seen` | Entrada de `~/.syl/projects.json`; identifica o Origin root por caminho absoluto resolvido. |
| Configuração | `tracker`, `roles`, `loop`, `notifications`, `publish`, `worktree`, `gate` | `.syl/config.toml`; configura um Project. |
| Role | `harness`, `model`, `effort`, `sandbox`, `mcp` | Seções `roles.plan`, `roles.implement` e `roles.review`. |
| Ticket | `Number`, `Title`, `Body`, `Status`, `State`, `Labels` | Contrato comum dos Trackers; campos disponíveis variam conforme o backend. |
| Run | Tipo, ticket, metadados, estado, sessões, artefatos e resumo | Diretório em `.syl/runs/` no Origin root. Os tipos são `implement` e `review`. |
| Estado do Run | `status`, `activity`, `iteration`, `max_iterations`, `pid`, `hostname`, datas e ticket | `run-state.json`; mantém o ciclo de vida e a Activity atual. |
| Sessão | Iteração, Role, identificador do Harness | `sessions.txt`; permite selecionar uma sessão para `resume`. |
| Verdict | `Status`, `Summary`, `Findings` | Texto estruturado de revisão e registro interpretado pelo módulo `verdict`. |
| Finding | `Kind`, `Location`, `Issue` | Pertence ao Verdict; o tipo é `blocking` ou `nit`. |
| Activity span | Activity, tempos e relação com outros spans | Registro append-only do Activity log, em `activities.jsonl`. |
| Live-run marker | Referência a um Run | Diretório `~/.syl/active/`; aponta para o Run, sem duplicar seu estado. |

Os nomes de campos Go na tabela identificam os contratos internos, não chaves JSON universais. Consulte a implementação ao construir integrações que leiam os arquivos diretamente.

## Organização dos arquivos

```text title="Arquivos de um Project e estado do usuário"
<origin-root>/
  .syl/
    config.toml
    runs/
      <timestamp>-<ticket>/
        metadata.txt
        sessions.txt
        run-state.json
        activities.jsonl
        iteration-01-implement.feed
        iteration-01-implement.transcript
        iteration-01-review.feed
        iteration-01-review.transcript
        iteration-01-verdict.txt
        usage.json
        summary.txt
  .scratch/
    <funcionalidade>/
      issues/
        <numero>-<titulo>.md

~/.syl/
  projects.json
  active/
  worktrees/
```

Essa árvore mostra os arquivos principais. Outros artefatos dependem do que ocorreu no Run: saídas de Gate, evidências, falhas e documentos de handoff podem ser acrescentados. O diretório padrão dos Worktrees pode ser alterado em `worktree.root`.

## Metadados e retomada

`metadata.txt` registra a branch ou ticket, o ponto de partida, o Work root e os Harnesses usados. Contextos adicionais de implementação e revisão também podem ser registrados. `sessions.txt` relaciona sessões a Roles e iterações.

Na revisão avulsa, a sessão fica associada à iteração `0`. Em `syl resume`, o Work root e o Harness vêm do Run selecionado, enquanto a configuração MCP do Role é lida da configuração atual.

## Estados e Activities

| `status` | Significado |
| --- | --- |
| `running` | Run iniciado sem resultado final registrado. |
| `approved` | Revisão aceita pelas regras do Run. |
| `exhausted` | Limite de iterações ou de tentativas de Gate atingido; `exhaustion_reason` identifica o motivo. |
| `failed` | Run encerrado por erro. |
| `cancelled` | Contexto de execução cancelado. |

As Activities descrevem o que acontece durante um Run: `preparing`, `implementing`, `gating`, `reviewing`, `awaiting-answer`, `committing`, `pushing` e `publishing`. Uma Activity não substitui o status.

**Interrupted** é uma condição derivada: o estado ainda registra `running`, mas o processo correspondente não está ativo. O painel não grava `interrupted` como novo status no arquivo.

## Verdict estruturado

O parser procura o último bloco iniciado por `VERDICT:`. Um exemplo ilustrativo de revisão com correção obrigatória:

```text title="Exemplo de Verdict"
VERDICT: revise
SUMMARY: A validação não cobre entrada vazia.
FINDINGS:
- [blocking] src/formulario.js:24 — Rejeitar entrada vazia antes do envio.
```

O bloco exige um status válido, `SUMMARY` não vazio e a linha `FINDINGS:`. Os findings usam os tipos `blocking` e `nit`. Veja o [fluxo de execução](./fluxo-de-execucao.md) para o efeito do Nit budget.

:::note[Artefatos locais]
`syl init` adiciona `.syl/runs/` ao `.gitignore`. Preserve os diretórios necessários para auditoria e diagnóstico. Transcripts podem conter código e dados do projeto; revise o conteúdo antes de compartilhar.
:::

Fontes: [Run record](https://github.com/igorrochap/syl/blob/5dd6cabfd4f7b23033c04fbad994f2e969623440/internal/runrecord/record.go), [estado do Run](https://github.com/igorrochap/syl/blob/5dd6cabfd4f7b23033c04fbad994f2e969623440/internal/runrecord/state.go), [contrato do Tracker](https://github.com/igorrochap/syl/blob/5dd6cabfd4f7b23033c04fbad994f2e969623440/internal/tracker/tracker.go) e [parser de Verdict](https://github.com/igorrochap/syl/blob/5dd6cabfd4f7b23033c04fbad994f2e969623440/internal/verdict/verdict.go).
