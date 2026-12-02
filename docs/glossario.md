---
sidebar_position: 4
title: Glossário
description: Termos usados pela Syl para Roles, Harnesses, Trackers, Runs e verificação.
---

Os nomes do domínio seguem o vocabulário do projeto de origem. Mantê-los permite relacionar a documentação em português à CLI e ao código.

| Termo | Significado |
| --- | --- |
| **Harness** | CLI de agente que a Syl aciona, como Claude Code ou Codex. |
| **Role** | Responsabilidade do fluxo: `plan`, `implement` ou `review`, com Harness, modelo e esforço próprios. |
| **Skill set** | Coleção de skills distribuídas com a Syl e instaladas no Project. |
| **Tracker** | Local dos tickets: GitHub, GitLab ou arquivos Markdown locais. |
| **Review log** | Local em que ficam os documentos de revisão, com Verdict e findings. |
| **Verdict** | Resultado estruturado do revisor: `approve` ou `revise`. |
| **Finding** | Apontamento da revisão, classificado como `blocking` ou `nit`. |
| **Nit budget** | Número máximo de nits que um Verdict `approve` pode carregar para encerrar o Run como aprovado. |
| **Gate** | Uma verificação automatizada executada pela entrada de qualidade do projeto. |
| **Gate attempt** | Uma execução dos Gates dentro de uma iteração; possui limite separado. |
| **Evidence** | Registro do que foi exercitado no software, como, com qual resultado e com quais arquivos de apoio. |
| **Worktree** | Checkout Git dedicado a uma issue, criado quando se usa `--worktree`. |
| **Sandbox mode** | Política de execução do Codex; não define o checkout Git. |
| **Origin root** | Checkout de onde a Syl foi invocada; mantém configuração e artefatos do Run. |
| **Work root** | Diretório em que os Harnesses e as operações Git do Run trabalham. |
| **Syl home** | Diretório do usuário, por padrão `~/.syl`, com registros que abrangem vários Projects. |
| **Project** | Diretório inicializado com uma configuração válida da Syl. |
| **Project health** | Condição derivada de um Project registrado: `ok`, `missing`, `uninitialized` ou `invalid`. |
| **Run** | Uma execução registrada de `implement` ou de revisão avulsa; uma sessão de `plan` não é um Run. |
| **Run record** | Conteúdo durável de um Run: metadados, sessões, artefatos, estado e resumo. |
| **Activity** | Trabalho realizado no momento, como `gating` ou `reviewing`; difere do Role e do status. |
| **Activity span** | Ocorrência de uma Activity com duração registrada e possível relação com spans filhos. |
| **Live-run marker** | Referência no Syl home que permite localizar um Run ativo. |
| **Interrupted** | Run que ainda registra `running`, mas cujo processo já não está ativo. |
| **resume** | Reabre uma sessão existente do Harness, preservando seu histórico. |
| **attach** | Inicia uma sessão interativa nova do Harness. |
| **Rollover** | Troca opcional da sessão de implementação por outra, entre iterações, com um documento de handoff. |
| **Session transcript** | Registro durável de uma sessão do Harness, incluindo mensagens e operações realizadas. |

Para aplicar esses conceitos, siga [Primeiros passos](./guia-do-usuario/primeiros-passos.md) ou consulte o [fluxo de execução](./arquitetura/fluxo-de-execucao.md).

Fonte: [vocabulário do domínio da Syl](https://github.com/igorrochap/syl/blob/5dd6cabfd4f7b23033c04fbad994f2e969623440/CONTEXT.md).
