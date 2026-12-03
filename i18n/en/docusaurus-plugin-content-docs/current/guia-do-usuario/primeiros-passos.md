---
sidebar_position: 2
title: Getting started
description: Initialize a project, configure its Gates, and run your first Syl workflow.
---

Start with an existing Git repository and an installed, authenticated Harness. Run these commands from the root of the project you want to work on.

## 1. Initialize the project {/* #1-inicializar-o-projeto */}

```bash title="Prepare the project"
git status
syl init
```

The wizard asks which optional skills to install, where to store issues and reviews, and which Harness, model, and effort level to use for each Role. Press `Esc` or the left arrow to go back one question. Press `Ctrl+C` to cancel.

To start with a local Tracker, choose `local` for both issues and reviews. For GitHub, authenticate `gh` and set a valid `origin`. For GitLab, use `glab`. A remote Review log must use the same Tracker as the issues.

Syl shows the proposed changes before asking you to confirm. It writes `.syl/config.toml`, installs the Skill set, records its hashes in `skills-lock.json`, adds `.syl/runs/` to `.gitignore`, and creates `scripts/quality.sh` if it is missing. It also links the Claude Code integration when that Harness is configured.

## 2. Configure project checks {/* #2-configurar-a-verificação-do-projeto */}

The generated script provides the `format`, `vet`, `style`, `complexity`, `coverage`, `tests`, and `architecture` Gates. Each starts as a `SKIP not configured` stub. Replace the stubs with your project's commands.

```bash title="Inspect the Gates"
scripts/quality.sh --list
scripts/quality.sh
```

:::warning[Commit the configuration before implementing]
Syl runs `scripts/quality.sh` from the Git revision where the branch starts. Review and commit the initialization files and Gates before your first `syl implement`. The script must be in that revision.
:::

Use `git status` to review the new files and commit the configuration, skills, and scripts your project needs. The generated `.syl/runs/` artifacts stay outside version control.

## 3. Plan a change {/* #3-planejar-uma-alteração */}

```bash title="Create tickets"
syl plan "Validate required form fields"
```

The `plan` Role opens an interactive session in your configured Harness. Define the scope and acceptance criteria with it. After you end the session, review the tickets in the Tracker. In local mode, they are stored under `.scratch/<feature>/issues/`.

## 4. Implement a ticket {/* #4-implementar-um-ticket */}

The example assumes ticket `42` **already exists**. Replace it with a ticket number from your project.

```bash title="Implement and review an issue"
syl implement 42
```

Syl resolves the ticket, prepares the branch, and invokes the `implement` Role. It then runs the Gates and invokes `review` if they allow it. A Gate failure sends the work back to implementation before review. A `revise` Verdict or an approval above the Nit budget can start another iteration.

:::tip[Work in a separate checkout]
Use `syl implement 42 --worktree` to create a dedicated checkout. Configure dependency installation for your project in `worktree.setup`. See [Configuration](./configuracao.md).
:::

If a `QUESTION` appears, type your answer and submit it with a blank line or `Ctrl+D`. Avoid changing `HEAD` in the same checkout during the Run.

## 5. Check the result {/* #5-conferir-o-resultado */}

Read the terminal summary and the files under `.syl/runs/`. Check the Verdict, diff, and evidence before merging the changes. Reaching a limit ends the Run with status `exhausted`.

```bash title="Inspect changes and usage"
git diff --stat
syl usage
syl ui --no-open
```

The dashboard uses `http://127.0.0.1:7777` and runs until you press `Ctrl+C`. If you used `--worktree`, enter the Work root shown in the summary to inspect the changes.

Automatic PR publication requires `--pr-on-approve`. For standalone reviews, resuming sessions, or publication options, see the [command reference](./comandos.md).
