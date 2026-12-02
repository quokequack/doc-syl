---
sidebar_position: 5
title: Fontes e escopo
description: Revisão de referência e fontes do código usadas na documentação da Syl.
---

Esta documentação em português descreve a Syl na revisão [`5dd6cab`](https://github.com/igorrochap/syl/tree/5dd6cabfd4f7b23033c04fbad994f2e969623440), consultada em **1 de dezembro de 2026**. Uma release instalada antes ou depois dessa revisão pode ter opções diferentes; use `syl version` e `syl <comando> --help` para identificar seu ambiente.

## Fontes por assunto

| Assunto | Fonte primária |
| --- | --- |
| Instalação e uso | [README](https://github.com/igorrochap/syl/blob/5dd6cabfd4f7b23033c04fbad994f2e969623440/README.md) e [instalador](https://github.com/igorrochap/syl/blob/5dd6cabfd4f7b23033c04fbad994f2e969623440/scripts/install.sh) |
| Vocabulário | [CONTEXT.md](https://github.com/igorrochap/syl/blob/5dd6cabfd4f7b23033c04fbad994f2e969623440/CONTEXT.md) |
| Comandos e opções | [CLI](https://github.com/igorrochap/syl/blob/5dd6cabfd4f7b23033c04fbad994f2e969623440/internal/cli/cli.go) e [retomada](https://github.com/igorrochap/syl/blob/5dd6cabfd4f7b23033c04fbad994f2e969623440/internal/cli/resume.go) |
| Configuração e valores padrão | [internal/config/config.go](https://github.com/igorrochap/syl/blob/5dd6cabfd4f7b23033c04fbad994f2e969623440/internal/config/config.go) |
| Camadas e dependências | [ADR 0003](https://github.com/igorrochap/syl/blob/5dd6cabfd4f7b23033c04fbad994f2e969623440/docs/adr/0003-package-layers-and-dependencies.md) |
| Separação entre raízes | [ADR 0002](https://github.com/igorrochap/syl/blob/5dd6cabfd4f7b23033c04fbad994f2e969623440/docs/adr/0002-origin-and-work-root-split.md) e [ADR 0006](https://github.com/igorrochap/syl/blob/5dd6cabfd4f7b23033c04fbad994f2e969623440/docs/adr/0006-syl-home-as-an-injected-root.md) |
| Gates | [ADR 0007](https://github.com/igorrochap/syl/blob/5dd6cabfd4f7b23033c04fbad994f2e969623440/docs/adr/0007-orchestrator-runs-branch-point-gate.md) |
| Rollover | [ADR 0008](https://github.com/igorrochap/syl/blob/5dd6cabfd4f7b23033c04fbad994f2e969623440/docs/adr/0008-rollover-at-every-iteration-boundary.md) |
| Dados de Runs | [internal/runrecord](https://github.com/igorrochap/syl/tree/5dd6cabfd4f7b23033c04fbad994f2e969623440/internal/runrecord) |

## Como os exemplos devem ser usados

Os números de tickets, os caminhos de código nos Verdicts e os temas de planejamento são ilustrativos. Substitua-os pelos dados do seu projeto. Os identificadores de modelo não garantem acesso no provedor; configure modelos disponíveis no Harness utilizado.

Os diagramas sintetizam a arquitetura e o fluxo principal. As tabelas de dados descrevem arquivos e contratos do código, sem propor um banco relacional novo para a ferramenta.

## Manter a documentação

Ao atualizar a revisão de referência, confira primeiro os comandos, os padrões e validações da configuração e os ADRs. Ajuste os exemplos e os links para a nova revisão e execute `npm run build` no repositório deste site para validar as páginas e os links internos.

O site usa [Docusaurus](https://docusaurus.io/), com publicação prevista no GitHub Pages pelo [workflow descrito na documentação oficial](https://docusaurus.io/docs/deployment#triggering-deployment-with-github-actions). A [página Sobre](/sobre) apresenta o contexto acadêmico e a autoria.
