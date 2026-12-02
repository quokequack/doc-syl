---
sidebar_position: 5
title: Solução de problemas
description: Diagnóstico de instalação, configuração, Trackers, Gates e sessões da Syl.
---

Comece por `syl version`, pela mensagem completa do terminal e pelo resumo do Run. Os [artefatos de execução](../arquitetura/modelo-de-dados.md) ajudam a identificar o Role e a tentativa envolvidos.

| Sintoma | O que verificar | Como resolver |
| --- | --- | --- |
| `syl: command not found` | Diretório do binário ausente no `PATH`. | Inclua o destino da instalação no `PATH` e abra um novo terminal. Veja [Instalação](./instalacao.mdx). |
| Configuração não encontrada | Comando executado fora do Project inicializado. | Entre na raiz correta e execute `syl init` se ainda não houver `.syl/config.toml`. |
| Chave desconhecida na configuração | Campo obsoleto, erro de digitação ou seção incorreta. | Compare com a [referência de configuração](./configuracao.md); remova ou corrija a chave indicada. |
| Falha ao acessar GitHub ou GitLab | CLI não autenticada ou `origin` ausente/incorreto. | Confira `gh auth status` ou `glab auth status` e `git remote -v`. |
| `--base requires --worktree` | Uso da base no checkout atual. | Adicione `--worktree` ou remova `--base`. |
| `--with-docs` recusado | Falta de `--grill`. | Use `syl plan --grill --with-docs "tema"`. |
| Harness pede confiança no diretório | O Work root ainda não foi aceito no Harness. | Execute o comando interativo indicado no erro a partir daquele diretório, examine a pergunta de confiança e tente novamente. |
| Claude não inicia em `implement` ou `review` | Syl executada dentro de outra sessão Claude Code. | Execute a Syl diretamente em um terminal; sessões aninhadas não persistem o transcript necessário. |
| Dependências ausentes no Worktree | O checkout novo só contém a árvore versionada e cópias configuradas. | Configure `worktree.setup` para instalar as dependências. |
| Run termina como `exhausted` | Limite de iterações ou tentativas de Gate atingido. | Leia a razão em `run-state.json`, corrija a causa e reveja o escopo do ticket antes de iniciar outro Run. |
| `syl review` exige ticket | Review log remoto. | Informe o número da issue ou configure Review log local. |
| `resume` não encontra sessão utilizável | Role/ticket incorreto, Worktree removido ou metadados sem Work root. | Confira `sessions.txt` e `metadata.txt`; selecione um Run que mantenha os dados necessários. |
| Alterações não aparecem no checkout atual | Run executado com `--worktree`. | Abra o Work root informado no resumo. |
| Porta do painel ocupada | Outro processo usa a porta 7777. | Execute `syl ui --port 8123 --no-open`. |

## Quando um Gate falha

Leia a saída da tentativa em `.syl/runs/` e reproduza o comando do projeto. A Syl usa a cópia de `scripts/quality.sh` do ponto de partida da branch; alterar apenas o script atual não troca a regra aplicada ao Run.

:::note[SKIP não demonstra verificação]
Um Gate como `SKIP not configured` não executou uma verificação. Preencha os comandos relevantes antes de depender dos Gates para validar suas alterações.
:::

## Quando o Run parece parado

Verifique se há uma `QUESTION` aguardando resposta. Para continuar, digite a resposta no terminal da Syl e finalize com uma linha vazia ou `Ctrl+D`.

O painel pode mostrar **Interrupted** quando o Run ainda registra `running`, mas o processo não está mais ativo. Essa condição é derivada na leitura e não reescreve o estado persistido. Consulte os transcripts antes de escolher entre retomar a sessão e iniciar outro Run.

## Preservar informações para diagnóstico

Registre a versão da Syl, o comando usado, o sistema operacional e a mensagem de erro. Confira se os transcripts e configurações contêm dados privados antes de compartilhar arquivos em uma issue.

Fontes: [README da Syl](https://github.com/igorrochap/syl/blob/5dd6cabfd4f7b23033c04fbad994f2e969623440/README.md) e [diagnósticos do Harness](https://github.com/igorrochap/syl/blob/5dd6cabfd4f7b23033c04fbad994f2e969623440/internal/harness/harness.go).
