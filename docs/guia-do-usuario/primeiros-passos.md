---
sidebar_position: 2
title: Primeiros passos
description: Inicialize um projeto, configure os Gates e execute seu primeiro fluxo com a Syl.
---

Este roteiro parte de um repositório Git existente e de um Harness já instalado e autenticado. Execute os comandos na raiz do projeto que você quer desenvolver.

## 1. Inicializar o projeto

```bash title="Preparar o projeto"
git status
syl init
```

O assistente pergunta quais skills opcionais instalar, onde armazenar issues e revisões e quais Harnesses, modelos e níveis de esforço usar em cada Role. `Esc` ou seta para a esquerda volta à pergunta anterior; `Ctrl+C` cancela.

Para começar sem um Tracker remoto, escolha `local` tanto para issues quanto para revisões. Para GitHub, tenha `gh` autenticado e um `origin` válido; para GitLab, use `glab`. O Review log remoto precisa usar o mesmo Tracker das issues.

A Syl apresenta as alterações antes da confirmação. Ao concluir, grava `.syl/config.toml`, instala o Skill set, registra seus hashes em `skills-lock.json`, adiciona `.syl/runs/` ao `.gitignore` e cria `scripts/quality.sh` quando ele ainda não existe. A integração com Claude Code é vinculada quando esse Harness está configurado.

## 2. Configurar a verificação do projeto

O script gerado oferece os Gates `format`, `vet`, `style`, `complexity`, `coverage`, `tests` e `architecture`. Inicialmente, seus comandos ficam como `SKIP not configured`. Substitua os stubs pelos comandos reais do projeto.

```bash title="Inspecionar os Gates"
scripts/quality.sh --list
scripts/quality.sh
```

:::warning[Versione a configuração antes de implementar]
A Syl executa o `scripts/quality.sh` da revisão Git usada como ponto de partida da branch. Revise e faça commit da inicialização e dos Gates antes do primeiro `syl implement`; um script criado apenas no diretório de trabalho não passa a integrar esse ponto de partida.
:::

Use `git status` para revisar os arquivos criados e versione os arquivos de configuração, skills e scripts adequados ao projeto. Os artefatos de `.syl/runs/` ficam fora do versionamento.

## 3. Planejar uma alteração

```bash title="Criar tickets"
syl plan "Adicionar validação dos campos obrigatórios do formulário"
```

O Role `plan` abre uma sessão interativa no Harness configurado. Defina com ele o escopo e os critérios de aceitação. Ao encerrar a sessão, confira os tickets criados no Tracker. No modo local, eles ficam em `.scratch/<funcionalidade>/issues/`.

## 4. Implementar um ticket

No exemplo, `42` representa um ticket que **já existe**. Substitua pelo número gerado no seu projeto:

```bash title="Implementar e revisar uma issue"
syl implement 42
```

A Syl resolve o ticket, prepara a branch e aciona o Role `implement`. Depois executa os Gates e, quando eles permitem, o Role `review`. Um Gate que falha devolve o trabalho à implementação antes da revisão. Um Verdict `revise` ou uma aprovação acima do Nit budget pode iniciar outra iteração.

:::tip[Trabalhar em outro checkout]
Use `syl implement 42 --worktree` para criar um checkout dedicado. Configure a instalação das dependências em `worktree.setup` conforme o projeto; veja [Configuração](./configuracao.md).
:::

Se aparecer uma `QUESTION`, digite sua resposta e envie uma linha vazia ou `Ctrl+D`. Evite alterar `HEAD` no mesmo checkout durante o Run.

## 5. Conferir o resultado

Leia o resumo do terminal e os arquivos em `.syl/runs/`. Confira o Verdict, o diff e as evidências antes de integrar as alterações. Atingir um limite produz `exhausted`, o que não equivale a uma aprovação.

```bash title="Inspecionar alterações e consumo"
git diff --stat
syl usage
syl ui --no-open
```

O painel usa `http://127.0.0.1:7777` e permanece ativo até `Ctrl+C`. Se usou `--worktree`, o diff está no Work root mostrado no resumo; entre nesse diretório para inspecionar as alterações.

O comando `implement` sem `--pr-on-approve` não solicita a publicação automática de PR. Para revisar mudanças avulsas, retomar uma sessão ou consultar opções de publicação, siga para a [Referência de comandos](./comandos.md).
