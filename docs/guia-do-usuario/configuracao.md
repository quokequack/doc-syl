---
sidebar_position: 3
title: Configuração
description: Referência do config.toml da Syl, com Trackers, Roles, limites de execução e Worktrees.
---

A configuração de cada Project fica em `.syl/config.toml`. Gere o arquivo com `syl init` e depois ajuste os valores diretamente. A Syl rejeita chaves desconhecidas e valores inválidos ao carregar o arquivo.

## Exemplo de configuração

Este exemplo usa Tracker local e o mesmo Harness nos três Roles. Os nomes dos modelos são exemplos presentes no projeto de origem; escolha modelos disponíveis no seu Harness e na sua conta.

```toml title=".syl/config.toml" {2-3,24-26}
[tracker]
issues = "local"
reviews = "local"

[roles.plan]
harness = "codex"
model = "gpt-5.6-luna"
effort = "high"
sandbox = "workspace-write"

[roles.implement]
harness = "codex"
model = "gpt-5.6-luna"
effort = "xhigh"
sandbox = "workspace-write"

[roles.review]
harness = "codex"
model = "gpt-5.6-luna"
effort = "high"
sandbox = "workspace-write"

[loop]
max_iterations = 3
max_gate_attempts = 3
nit_budget = 5
rollover = "off"

[notifications]
enabled = true

[worktree]
root = "~/.syl/worktrees"
setup = ""
copy = []
```

## Trackers e Roles

| Chave | Valores | Comportamento |
| --- | --- | --- |
| `tracker.issues` | `github`, `gitlab`, `local` | Local dos tickets usados pelo planejamento e pela implementação. |
| `tracker.reviews` | `github`, `gitlab`, `local` | Destino do Review log; quando remoto, deve coincidir com o Tracker das issues. |
| `roles.<role>.harness` | `claude`, `codex`, `opencode` | Harness do Role. Nesta revisão, use `claude` ou `codex`; `opencode` é aceito na configuração, mas não tem adapter operacional. |
| `roles.<role>.model` | String não vazia | Identificador enviado ao Harness; a disponibilidade depende da conta. |
| `roles.<role>.effort` | `low`, `medium`, `high`, `xhigh` | Nível de esforço enviado ao Harness. |
| `roles.<role>.sandbox` | `full-access`, `workspace-write`, `read-only` | Política aplicada ao Codex; padrão `full-access`. Claude ignora o campo. |
| `roles.<role>.mcp` | Booleano | Claude herda a configuração MCP quando `true`; padrões: `true` em `plan` e `implement`, `false` em `review`. Codex ignora o campo. |

Substitua `<role>` por `plan`, `implement` ou `review`. Worktree e sandbox têm funções distintas: o primeiro escolhe o checkout, enquanto o segundo define a política de execução do Harness.

## Limites e controles

| Chave | Padrão | Efeito |
| --- | --- | --- |
| `loop.max_iterations` | `3` | Inteiro positivo; limita as iterações de implementação e revisão. |
| `loop.max_gate_attempts` | `3` | Inteiro positivo; limita tentativas de Gate com falha, contadas separadamente das iterações. |
| `loop.nit_budget` | `5` | Inteiro não negativo; máximo de findings `nit` aceitos em um Verdict `approve` para encerrar como aprovado. |
| `loop.rollover` | `off` | `off` reutiliza a sessão de implementação; `iteration-boundary` solicita um handoff e abre uma sessão nova quando há outra iteração. |
| `notifications.enabled` | `true` na configuração inicial | Habilita notificação de conclusão ou pergunta. |
| `gate.protected_paths` | Lista adicional vazia | Acrescenta caminhos que devem ser sinalizados ao revisor quando alterados. |
| `publish.language` | Omitido | Idioma enviado ao gerador de mensagens de commit e texto de PR. |

`scripts/quality.sh`, `.agents/skills/` e `.syl/verify.md` são sempre caminhos protegidos. As entradas de `gate.protected_paths` acrescentam caminhos a essa lista.

O Rollover é opcional e não ocorre entre tentativas de Gate. Se o handoff falhar ou não produzir o arquivo esperado, a Syl avisa e tenta continuar com a sessão anterior. O [fluxo de execução](../arquitetura/fluxo-de-execucao.md) explica a diferença entre tentativa e iteração.

## Preparar um Worktree

Um checkout novo começa com os arquivos versionados. Para um projeto Node.js cujo lockfile já esteja versionado, por exemplo:

```toml title="Trecho de .syl/config.toml para um projeto Node.js"
[worktree]
root = "~/.syl/worktrees"
setup = "npm ci"
copy = []
```

`worktree.setup` executa no checkout recém-criado. Troque `npm ci` pelo comando de instalação do seu projeto. `worktree.copy` recebe caminhos relativos de arquivos adicionais não reproduzíveis que precisam ser copiados do Origin root. Arquivos que chegariam como não rastreados e não ignorados são recusados.

:::warning[Arquivos com credenciais]
Incluir `.env` em `worktree.copy` coloca suas credenciais também no diretório do Worktree. Copie apenas o necessário e não use essa opção para dependências reproduzíveis, como `node_modules`, `vendor` ou `.venv`.
:::

Essas opções só se aplicam a `syl implement --worktree`. Consulte a [referência de comandos](./comandos.md) para escolher a base da branch.

Fonte: [validação e padrões de configuração](https://github.com/igorrochap/syl/blob/5dd6cabfd4f7b23033c04fbad994f2e969623440/internal/config/config.go).
