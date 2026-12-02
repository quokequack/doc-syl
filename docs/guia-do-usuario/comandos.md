---
sidebar_position: 4
title: Referência de comandos
description: Comandos e opções da Syl para inicialização, planejamento, implementação, revisão e inspeção.
---

Execute `syl --help` para conferir os comandos do binário instalado ou `syl <comando> --help` para a ajuda específica. Os números de ticket abaixo são exemplos: substitua por tickets existentes no seu Tracker.

## Inicialização e manutenção

| Comando | Uso |
| --- | --- |
| `syl init` | Configura o Project e instala o Skill set por um assistente interativo. |
| `syl sync --dry-run` | Relata diferenças entre as skills instaladas e a versão incluída no binário, sem escrever arquivos. |
| `syl sync` | Revisa e sincroniza skills já instaladas. |
| `syl sync --all` | Aplica atualizações seguras; skills modificadas localmente continuam exigindo confirmação. |
| `syl version` | Mostra a versão do binário. |
| `syl update` | Atualiza o binário pela release publicada, com verificação de checksum. |

`sync` não instala skills opcionais que ainda não existem no projeto e não gerencia o script de Gates. Use `init` para acrescentar skills opcionais.

## Planejar

```bash title="Variações de planejamento"
syl plan "Adicionar exportação CSV"
syl plan --spec "Adicionar exportação CSV"
syl plan --grill --with-docs "Adicionar exportação CSV"
```

| Opção | Efeito |
| --- | --- |
| `--spec` | Orienta a produção de uma especificação antes dos tickets. |
| `--grill` | Questiona e detalha o escopo antes de produzir a saída. |
| `--with-docs` | Usa a variante de aprofundamento apoiada em documentação; exige `--grill`. |
| `--no-remote` | Permite iniciar o planejamento sem `origin` em Trackers remotos. Não autentica a CLI nem garante operações remotas sem repositório. |

O planejamento sempre usa uma sessão interativa. Ele não gera um Run de implementação ou revisão.

## Implementar

```bash title="Implementação em checkout dedicado"
syl implement 42 --worktree --base main
```

| Opção | Efeito |
| --- | --- |
| `--implement-context "texto"` | Acrescenta contexto ao Role `implement`, inclusive nas revisões seguintes. |
| `--review-context "texto"` | Acrescenta contexto ao Role `review`. |
| `--worktree` | Executa em um checkout dedicado. |
| `--base REF` | Escolhe a referência inicial do Worktree; exige `--worktree`. Sem a opção, usa `HEAD`. |
| `--verbose` | Exibe prosa e operações do Harness sob as Activities do terminal. |
| `--raw` | Exibe a saída do Harness sem a apresentação interpretada. Não pode ser combinado com `--verbose`. |
| `--pr-on-approve` | Após aprovação, solicita commit, push e criação de um PR em rascunho no GitHub ou equivalente no GitLab. Exige Tracker remoto e `origin`. |

:::warning[Publicação de alterações]
`--pr-on-approve` escreve no repositório remoto depois da aprovação do Run. Use a opção quando quiser esse comportamento. Uma falha na publicação é registrada separadamente do Verdict; confira o resumo para saber qual operação falhou.
:::

O Worktree fica disponível depois do Run. Revise os arquivos e use o comando de remoção informado no resumo apenas quando puder descartar esse checkout.

## Revisar alterações avulsas

```bash title="Revisão com contexto"
syl review 42 --context "Verifique os casos de entrada vazia"
```

`syl review` aciona o revisor uma vez sobre as alterações atuais. O número do ticket é opcional quando o Review log é local e obrigatório quando é remoto. As opções `--raw` e `--verbose` também estão disponíveis e são mutuamente exclusivas. A revisão avulsa não executa o ciclo de implementação e Gates de `implement`.

## Retomar uma sessão

```bash title="Retomar sessões registradas"
syl resume implement
syl resume review 42
syl resume review 42 --iteration 0
```

A Syl seleciona o Run mais recente que tenha uma sessão do Role solicitado; o ticket opcional filtra a seleção. Dentro do Run, usa a maior iteração desse Role, ou a indicada por `--iteration`. A iteração `0` corresponde à revisão avulsa.

O Harness e o Work root vêm de `metadata.txt`. Retomar uma sessão reabre o Harness com seu histórico; não reinicia automaticamente o ciclo de orquestração. Um Worktree removido ou metadados antigos sem Work root impedem essa retomada.

## Inspecionar Runs e consumo

```bash title="Painel local e consumo de tokens"
syl ui --port 8123 --no-open
syl usage
```

`ui` inicia o painel na interface de loopback, por padrão em `127.0.0.1:7777`. `--port` aceita portas de 1 a 65535; `--no-open` evita abrir o navegador. Encerre o servidor com `Ctrl+C`.

`usage` lê o Run mais recente em `.syl/runs/`. Para selecionar outro, passe o nome exato do diretório como argumento. A saída agrupa tokens por Role e iteração; `usage.json` permite inspecionar os dados persistidos. Tokens não representam, por si só, o preço cobrado pelo provedor.

Veja também [Solução de problemas](./solucao-de-problemas.md) e [Modelo de dados](../arquitetura/modelo-de-dados.md).

Fonte: [definição da CLI](https://github.com/igorrochap/syl/blob/5dd6cabfd4f7b23033c04fbad994f2e969623440/internal/cli/cli.go).
