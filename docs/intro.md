---
sidebar_position: 1
sidebar_label: Visão geral
title: Documentação da Syl
description: Instale, configure e use a Syl para planejar, implementar e revisar alterações com agentes de programação.
---

A **Syl** é uma ferramenta de linha de comando que coordena um fluxo de desenvolvimento com três **Roles**: `plan`, `implement` e `review`. Cada Role usa um **Harness**, como Claude Code ou Codex, com modelo e nível de esforço configuráveis.

![Identidade da documentação da Syl, com os três Roles do fluxo](/img/syl-social.svg)

Você informa uma issue à Syl. Ela aciona os Harnesses, executa os Gates do projeto e usa o Verdict da revisão para decidir se continua ou encerra o Run.

## Por onde começar

| Sua tarefa | Caminho de leitura |
| --- | --- |
| Instalar a ferramenta | [Instalação](./guia-do-usuario/instalacao.mdx) |
| Inicializar um projeto e implementar uma issue | [Primeiros passos](./guia-do-usuario/primeiros-passos.md) |
| Escolher Harnesses, Trackers e limites | [Configuração](./guia-do-usuario/configuracao.md) |
| Consultar opções de um comando | [Referência de comandos](./guia-do-usuario/comandos.md) |
| Entender os componentes internos | [Arquitetura](./arquitetura/visao-geral.md) |

## O fluxo de trabalho

1. **Planejar:** `syl plan` abre uma sessão interativa e orienta a criação de tickets no Tracker.
2. **Implementar:** `syl implement N` resolve o ticket e inicia o Role de implementação.
3. **Verificar e revisar:** a Syl executa os Gates e, se eles permitirem, inicia o Role de revisão. Findings podem gerar novas tentativas ou iterações, respeitando os limites configurados.

:::info[O que você precisa]
A Syl coordena CLIs de agentes instaladas e autenticadas no seu computador. Instalar a Syl não instala nem autentica Claude Code ou Codex. Usar Tracker local dispensa GitHub e GitLab para os tickets, mas o Harness continua precisando de acesso ao seu serviço.
:::

## Para quem é esta documentação

- **Usuários:** pessoas desenvolvedoras que usam terminal e Git e querem operar a Syl. Comece pelo [Guia do usuário](./guia-do-usuario/primeiros-passos.md).
- **Colaboradores:** quem pretende investigar ou alterar o código. Consulte a [Arquitetura](./arquitetura/visao-geral.md) e o [modelo de dados](./arquitetura/modelo-de-dados.md).

Consulte o [glossário](./glossario.md) para os termos do domínio. Esta edição acompanha o [código-fonte da Syl](https://github.com/igorrochap/syl/tree/5dd6cabfd4f7b23033c04fbad994f2e969623440), consultado em 1 de dezembro de 2026. As [fontes](./fontes.md) identificam a revisão usada nos exemplos.
