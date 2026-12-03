---
sidebar_position: 1
title: Architecture overview
description: Components of Syl's Go CLI, their dependencies, and integrations with Harnesses and Trackers.
---

Syl is a command-line application written in Go. The entry point wires up dependencies, the CLI parses commands, and the orchestration layer coordinates Roles through Harness and Tracker interfaces. A local HTTP dashboard provides access to registered Projects and Runs.

## Components and integrations {/* #componentes-e-integrações */}

```mermaid
flowchart TD
    User[Developer] --> CLI[Syl CLI / Cobra]
    CLI --> Init[Initialization and Skill set]
    CLI --> Config[TOML configuration]
    CLI --> Orch[Run orchestration]
    Orch --> HP[Harness interface]
    HP --> Claude[Claude Code adapter]
    HP --> Codex[Codex adapter]
    Orch --> TP[Tracker interface]
    TP --> GH[GitHub / gh]
    TP --> GL[GitLab / glab]
    TP --> Local[Local Markdown]
    Orch --> Git[Git operations and Worktrees]
    Orch --> Gates[Gates from the branch point]
    Orch --> Record[Run record in the Origin root]
    CLI --> Web[Local HTTP dashboard]
    Web --> Read[Read models and presentation]
    Read --> Record
    Read --> Home[Syl home / Project registry]
```

The diagram summarizes responsibilities and interactions. [ADR 0003](https://github.com/igorrochap/syl/blob/5dd6cabfd4f7b23033c04fbad994f2e969623440/docs/adr/0003-package-layers-and-dependencies.md) defines the exact import rules between packages.

## Code organization {/* #organização-do-código */}

| Component | Location | Responsibility |
| --- | --- | --- |
| Composition | `cmd/syl` | Wires up adapters and dependencies for the executable. |
| Commands | `internal/cli` | Defines Cobra commands, options, and initial validation, then invokes the application. |
| Application | `internal/orchestration` | Coordinates implementation, Gates, review, Worktrees, and optional publication. |
| Configuration | `internal/config` | Reads, validates, and writes `.syl/config.toml`. |
| Harness | `internal/harness` and subpackages | Defines the interface and adapts Claude Code and Codex. |
| Tracker | `internal/tracker`, `internal/adapters/gh`, and `glab` | Resolves tickets and records changes in local or remote backends. |
| Persistence | `internal/runrecord` and `internal/sylhome` | Stores Run data and state spanning multiple Projects. |
| Read models and presentation | `internal/readmodel`, `pageview`, `configview`, `configedit`, `web`, and `ui` | Prepares data for the terminal and dashboard and adapts configuration editing. |
| Embedded assets | `skills` and `scripts` | Distributes the skills and scripts used for initialization and maintenance. |

The interfaces let you swap implementations and exercise the application with injected dependencies. Architecture checks enforce dependency direction for production code. Tests follow their own rules.

## Three roots and their responsibilities {/* #três-raízes-com-funções-distintas */}

- **Origin root** is the checkout from which you invoked Syl. It holds configuration, the local Tracker, and Run artifacts.
- **Work root** is the checkout where Git and the Harnesses operate. It is the same as the Origin root unless the Run uses `--worktree`.
- **Syl home** is the user directory, `~/.syl` by default. It holds the Project registry and Live-run markers.

:::info[History stays outside the Worktree]
When implementation takes place in another checkout, Run records stay in the Origin root. Removing a Worktree leaves that history intact.
:::

## Gates and reviewer decisions {/* #gates-e-decisões-do-revisor */}

Syl runs the copy of the Gates script taken from the branch's starting revision, independently of what the implementer reports. It flags changes to protected paths for the reviewer.

The `review` Role returns a structured Verdict. A `revise` Verdict provides findings for the next iteration. An `approve` Verdict must also satisfy the Nit budget for the Run to finish as approved. The [execution flow](./fluxo-de-execucao.md) describes these paths.

## Persistence and the dashboard {/* #persistência-e-painel */}

Syl stores durable state in TOML, JSON, text, and Markdown files, as described in the [data model](./modelo-de-dados.md). It operates without a relational database. The dashboard reads those records and derives conditions such as Project health and interrupted Runs.

Sources: [Application composition](https://github.com/igorrochap/syl/blob/5dd6cabfd4f7b23033c04fbad994f2e969623440/cmd/syl/main.go), [ADR 0002](https://github.com/igorrochap/syl/blob/5dd6cabfd4f7b23033c04fbad994f2e969623440/docs/adr/0002-origin-and-work-root-split.md), and [ADR 0007](https://github.com/igorrochap/syl/blob/5dd6cabfd4f7b23033c04fbad994f2e969623440/docs/adr/0007-orchestrator-runs-branch-point-gate.md).
