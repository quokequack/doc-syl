---
sidebar_position: 1
sidebar_label: Overview
title: Syl documentation
description: Install, configure, and use Syl to plan, implement, and review changes with coding agents.
---

**Syl** is a command-line tool that coordinates a development workflow with three **Roles**: `plan`, `implement`, and `review`. Each Role uses a **Harness**, such as Claude Code or Codex, with a configurable model and effort level.

![Syl documentation artwork showing the three Roles in the workflow](/img/syl-social.svg)

Give Syl an issue. It invokes the Harnesses, runs the project's Gates, and uses the review Verdict to decide whether to continue or end the Run.

## Where to start {/* #por-onde-começar */}

| Task | Where to read |
| --- | --- |
| Install Syl | [Installation](./guia-do-usuario/instalacao.mdx) |
| Initialize a project and implement an issue | [Getting started](./guia-do-usuario/primeiros-passos.md) |
| Choose Harnesses, Trackers, and limits | [Configuration](./guia-do-usuario/configuracao.md) |
| Look up command options | [Command reference](./guia-do-usuario/comandos.md) |
| Understand the internals | [Architecture](./arquitetura/visao-geral.md) |

## The workflow {/* #o-fluxo-de-trabalho */}

1. **Plan.** `syl plan` opens an interactive session and guides ticket creation in the Tracker.
2. **Implement.** `syl implement N` resolves the ticket and starts the implementation Role.
3. **Check and review.** Syl runs the Gates and starts the review Role if the Gates allow it. Findings can lead to further attempts or iterations within the configured limits.

:::info[What you need]
Install and authenticate Claude Code or Codex on your computer before using Syl. A local Tracker lets you manage tickets without GitHub or GitLab. The Harness still needs access to its service.
:::

## Who this documentation is for {/* #para-quem-é-esta-documentação */}

- **Users** who work with the terminal and Git can start with the [user guide](./guia-do-usuario/primeiros-passos.md).
- **Contributors** who want to investigate or change the code can read the [architecture overview](./arquitetura/visao-geral.md) and [data model](./arquitetura/modelo-de-dados.md).

See the [glossary](./glossario.md) for Syl's terminology. This edition follows the [Syl source code](https://github.com/igorrochap/syl/tree/5dd6cabfd4f7b23033c04fbad994f2e969623440) as reviewed on December 1, 2026. [Sources and scope](./fontes.md) lists the revision used for the examples.
