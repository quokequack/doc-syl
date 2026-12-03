---
sidebar_position: 5
title: Troubleshooting
description: Diagnose Syl installation, configuration, Tracker, Gate, and session problems.
---

Start with `syl version`, the full terminal message, and the Run summary. The [Run artifacts](../arquitetura/modelo-de-dados.md) help identify the Role and attempt involved.

| Symptom | What to check | How to resolve it |
| --- | --- | --- |
| `syl: command not found` | Binary directory missing from `PATH`. | Add the installation directory to `PATH` and open a new terminal. See [Installation](./instalacao.mdx). |
| Configuration file missing | Command run outside the initialized Project. | Change to the correct root and run `syl init` if `.syl/config.toml` is missing. |
| Unknown configuration key | Obsolete field, typo, or wrong section. | Compare with the [configuration reference](./configuracao.md) and remove or correct the indicated key. |
| GitHub or GitLab access fails | Unauthenticated CLI or missing or invalid `origin`. | Check `gh auth status` or `glab auth status` and `git remote -v`. |
| `--base requires --worktree` | Base ref supplied for the current checkout. | Add `--worktree` or remove `--base`. |
| `--with-docs` rejected | Missing `--grill`. | Use `syl plan --grill --with-docs "topic"`. |
| Harness asks whether you trust the directory | The Harness has yet to trust the Work root. | Run the interactive command shown in the error from that directory, review the trust prompt, and try again. |
| Claude fails to start in `implement` or `review` | Syl is running inside another Claude Code session. | Run Syl directly from a terminal. Nested sessions fail to persist the required transcript. |
| Missing dependencies in the Worktree | The fresh checkout contains only tracked files and configured copies. | Configure `worktree.setup` to install dependencies. |
| Run ends as `exhausted` | Iteration or Gate attempt limit reached. | Read the reason in `run-state.json`, address the cause, and review the ticket scope before starting another Run. |
| `syl review` requires a ticket | Remote Review log. | Supply the issue number or configure a local Review log. |
| `resume` finds no usable session | Wrong Role or ticket, removed Worktree, or older metadata with no Work root. | Check `sessions.txt` and `metadata.txt`, then select a Run that still has the required data. |
| Changes are missing from the current checkout | The Run used `--worktree`. | Open the Work root printed in the summary. |
| Dashboard port in use | Another process is listening on port 7777. | Run `syl ui --port 8123 --no-open`. |

## When a Gate fails {/* #quando-um-gate-falha */}

Read the attempt output under `.syl/runs/` and reproduce the project's command. Syl uses the copy of `scripts/quality.sh` from the branch's starting revision. Changes to the current copy leave the rule applied to the Run unchanged.

:::note[SKIP indicates a check was skipped]
`SKIP not configured` means the Gate skipped verification. Configure the relevant commands before relying on Gates to validate changes.
:::

## When a Run seems stalled {/* #quando-o-run-parece-parado */}

Check for a `QUESTION` waiting for a reply. Type your answer in Syl's terminal and submit it with a blank line or `Ctrl+D`.

The dashboard may show **Interrupted** when a Run is still recorded as `running` but the process is no longer active. The reader derives this condition from the records and leaves the stored state intact. Check the transcripts before deciding whether to resume the session or start a new Run.

## Save information for diagnosis {/* #preservar-informações-para-diagnóstico */}

Record the Syl version, command, operating system, and error message. Check transcripts and configuration files for private data before sharing them in an issue.

Sources: [Syl README](https://github.com/igorrochap/syl/blob/5dd6cabfd4f7b23033c04fbad994f2e969623440/README.md) and [Harness diagnostics](https://github.com/igorrochap/syl/blob/5dd6cabfd4f7b23033c04fbad994f2e969623440/internal/harness/harness.go).
