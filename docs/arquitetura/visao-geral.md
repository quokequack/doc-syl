---
sidebar_position: 1
title: Visão geral da arquitetura
description: Componentes da CLI Go da Syl, suas dependências e integrações com Harnesses e Trackers.
---

A Syl é uma aplicação de linha de comando escrita em Go. O ponto de entrada monta as dependências, a CLI interpreta os comandos e a orquestração coordena os Roles por interfaces de Harness e Tracker. Um painel HTTP local oferece acesso aos Projects e Runs registrados.

## Componentes e integrações

```mermaid
flowchart TD
    User[Pessoa desenvolvedora] --> CLI[CLI Syl / Cobra]
    CLI --> Init[Inicialização e Skill set]
    CLI --> Config[Configuração TOML]
    CLI --> Orch[Orquestração dos Runs]
    Orch --> HP[Porta Harness]
    HP --> Claude[Adapter Claude Code]
    HP --> Codex[Adapter Codex]
    Orch --> TP[Porta Tracker]
    TP --> GH[GitHub / gh]
    TP --> GL[GitLab / glab]
    TP --> Local[Markdown local]
    Orch --> Git[Operações Git e Worktrees]
    Orch --> Gates[Gates do ponto de partida]
    Orch --> Record[Run record no Origin root]
    CLI --> Web[Painel HTTP local]
    Web --> Read[Modelos de leitura e apresentação]
    Read --> Record
    Read --> Home[Syl home / registro de Projects]
```

O diagrama resume responsabilidades e interações. As regras exatas de importação entre pacotes ficam no [ADR 0003](https://github.com/igorrochap/syl/blob/5dd6cabfd4f7b23033c04fbad994f2e969623440/docs/adr/0003-package-layers-and-dependencies.md).

## Organização do código

| Componente | Localização | Responsabilidade |
| --- | --- | --- |
| Composição | `cmd/syl` | Monta adapters e dependências do executável. |
| Comandos | `internal/cli` | Define comandos Cobra, opções, validações iniciais e acionamento da aplicação. |
| Aplicação | `internal/orchestration` | Coordena implementação, Gates, revisão, Worktree e publicação opcional. |
| Configuração | `internal/config` | Lê, valida e grava `.syl/config.toml`. |
| Harness | `internal/harness` e subpacotes | Define o contrato e adapta Claude Code e Codex. |
| Tracker | `internal/tracker`, `internal/adapters/gh` e `glab` | Resolve tickets e registra alterações em backends locais ou remotos. |
| Persistência | `internal/runrecord` e `internal/sylhome` | Mantém os dados de Runs e o estado que abrange vários Projects. |
| Leitura e apresentação | `internal/readmodel`, `pageview`, `configview`, `configedit`, `web` e `ui` | Prepara dados e apresenta a interface de terminal e o painel local; adapta a edição de configuração. |
| Recursos incorporados | `skills` e `scripts` | Distribui as skills e os scripts usados na inicialização e manutenção. |

As portas permitem trocar colaboradores concretos e exercitar a aplicação com dependências injetadas. As regras de arquitetura verificam a direção das dependências de produção; os testes têm regras próprias.

## Três raízes com funções distintas

- **Origin root:** checkout de onde você invocou a Syl. Guarda configuração, Tracker local e os artefatos dos Runs.
- **Work root:** checkout em que Git e Harnesses operam. Coincide com o Origin root, exceto quando o Run usa `--worktree`.
- **Syl home:** diretório do usuário, por padrão `~/.syl`, que mantém o registro de Projects e os Live-run markers.

:::info[Histórico fora do Worktree]
Mesmo quando a implementação ocorre em outro checkout, os registros ficam no Origin root. Remover um Worktree não remove o histórico de Runs guardado ali.
:::

## Gates e decisões do revisor

A Syl executa a cópia do script de Gates extraída do ponto de partida da branch. O relato de sucesso do implementador não substitui essa execução. Mudanças em caminhos protegidos são sinalizadas ao revisor.

O Role `review` retorna um Verdict estruturado. `revise` carrega findings para correção; `approve` só encerra como aprovado quando cumpre também o Nit budget. O [fluxo de execução](./fluxo-de-execucao.md) detalha esses desvios.

## Persistência e painel

O estado durável usa arquivos TOML, JSON, texto e Markdown, conforme o [modelo de dados](./modelo-de-dados.md). Não há requisito de um banco de dados relacional para operar a Syl. O painel lê esses registros e deriva condições como Project health e Runs interrompidos.

Fontes: [composição da aplicação](https://github.com/igorrochap/syl/blob/5dd6cabfd4f7b23033c04fbad994f2e969623440/cmd/syl/main.go), [ADR 0002](https://github.com/igorrochap/syl/blob/5dd6cabfd4f7b23033c04fbad994f2e969623440/docs/adr/0002-origin-and-work-root-split.md) e [ADR 0007](https://github.com/igorrochap/syl/blob/5dd6cabfd4f7b23033c04fbad994f2e969623440/docs/adr/0007-orchestrator-runs-branch-point-gate.md).
