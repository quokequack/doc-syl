---
sidebar_position: 5
title: Sources and scope
description: The Syl reference revision and source files used in this documentation.
---

This documentation describes Syl at revision [`5dd6cab`](https://github.com/igorrochap/syl/tree/5dd6cabfd4f7b23033c04fbad994f2e969623440), reviewed on **December 1, 2026**. Releases published before or after this revision may offer different options. Use `syl version` and `syl <command> --help` to check your installation.

## Sources by topic {/* #fontes-por-assunto */}

| Topic | Primary source |
| --- | --- |
| Installation and usage | [README](https://github.com/igorrochap/syl/blob/5dd6cabfd4f7b23033c04fbad994f2e969623440/README.md) and [installer](https://github.com/igorrochap/syl/blob/5dd6cabfd4f7b23033c04fbad994f2e969623440/scripts/install.sh) |
| Vocabulary | [CONTEXT.md](https://github.com/igorrochap/syl/blob/5dd6cabfd4f7b23033c04fbad994f2e969623440/CONTEXT.md) |
| Commands and options | [CLI](https://github.com/igorrochap/syl/blob/5dd6cabfd4f7b23033c04fbad994f2e969623440/internal/cli/cli.go) and [session resumption](https://github.com/igorrochap/syl/blob/5dd6cabfd4f7b23033c04fbad994f2e969623440/internal/cli/resume.go) |
| Configuration and defaults | [internal/config/config.go](https://github.com/igorrochap/syl/blob/5dd6cabfd4f7b23033c04fbad994f2e969623440/internal/config/config.go) |
| Layers and dependencies | [ADR 0003](https://github.com/igorrochap/syl/blob/5dd6cabfd4f7b23033c04fbad994f2e969623440/docs/adr/0003-package-layers-and-dependencies.md) |
| Origin root and Work root | [ADR 0002](https://github.com/igorrochap/syl/blob/5dd6cabfd4f7b23033c04fbad994f2e969623440/docs/adr/0002-origin-and-work-root-split.md) and [ADR 0006](https://github.com/igorrochap/syl/blob/5dd6cabfd4f7b23033c04fbad994f2e969623440/docs/adr/0006-syl-home-as-an-injected-root.md) |
| Gates | [ADR 0007](https://github.com/igorrochap/syl/blob/5dd6cabfd4f7b23033c04fbad994f2e969623440/docs/adr/0007-orchestrator-runs-branch-point-gate.md) |
| Rollover | [ADR 0008](https://github.com/igorrochap/syl/blob/5dd6cabfd4f7b23033c04fbad994f2e969623440/docs/adr/0008-rollover-at-every-iteration-boundary.md) |
| Run data | [internal/runrecord](https://github.com/igorrochap/syl/tree/5dd6cabfd4f7b23033c04fbad994f2e969623440/internal/runrecord) |

## Using the examples {/* #como-os-exemplos-devem-ser-usados */}

Ticket numbers, code paths in Verdicts, and planning topics are illustrative. Substitute values from your project. Choose models that are available in your Harness and account.

The diagrams summarize the architecture and main execution flow. The data tables describe the files and contracts used in the implementation.

## Maintaining the documentation {/* #manter-a-documentação */}

When updating the reference revision, check commands, configuration defaults and validation, and ADRs first. Update the examples and links for the new revision, then run `npm run build` in this site's repository to validate the pages and internal links.

The site uses [Docusaurus](https://docusaurus.io/) with GitHub Pages deployment through the [workflow described in the official documentation](https://docusaurus.io/docs/deployment#triggering-deployment-with-github-actions). The [About page](/sobre) covers the academic context and authors.
