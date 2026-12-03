---
sidebar_position: 4
title: Command reference
description: Syl commands and options for initialization, planning, implementation, review, and inspection.
---

Run `syl --help` to see the commands supported by your installed binary. Use `syl <command> --help` for command-specific help. Replace the example ticket numbers below with tickets in your Tracker.

## Initialization and maintenance {/* #inicialização-e-manutenção */}

| Command | Use |
| --- | --- |
| `syl init` | Configures the Project and installs the Skill set through an interactive wizard. |
| `syl sync --dry-run` | Reports differences between installed skills and the versions bundled with the binary without writing files. |
| `syl sync` | Reviews and synchronizes installed skills. |
| `syl sync --all` | Applies safe updates. Locally modified skills still require confirmation. |
| `syl version` | Shows the binary version. |
| `syl update` | Updates the binary from the published release and verifies its checksum. |

Use `init` to add optional skills that are missing from the project. The scope of `sync` is limited to installed skills and excludes the Gates script.

## Plan {/* #planejar */}

```bash title="Planning options"
syl plan "Add CSV export"
syl plan --spec "Add CSV export"
syl plan --grill --with-docs "Add CSV export"
```

| Option | Effect |
| --- | --- |
| `--spec` | Guides the session to produce a specification before creating tickets. |
| `--grill` | Asks detailed questions to refine the scope before producing output. |
| `--with-docs` | Uses the documentation-backed variant of the detailed questioning session. Requires `--grill`. |
| `--no-remote` | Allows planning to start without an `origin` for remote Trackers. CLI authentication and remote operations still have their own requirements. |

Planning always uses an interactive session and runs independently of implementation and review Runs.

## Implement {/* #implementar */}

```bash title="Implementation in a dedicated checkout"
syl implement 42 --worktree --base main
```

| Option | Effect |
| --- | --- |
| `--implement-context "text"` | Adds context to the `implement` Role, including on later passes. |
| `--review-context "text"` | Adds context to the `review` Role. |
| `--worktree` | Runs in a dedicated checkout. |
| `--base REF` | Selects the starting ref for the Worktree. Requires `--worktree`. Defaults to `HEAD`. |
| `--verbose` | Shows Harness prose and operations under the terminal Activities. |
| `--raw` | Shows unprocessed Harness output. Mutually exclusive with `--verbose`. |
| `--pr-on-approve` | After approval, requests a commit, push, and draft GitHub PR or GitLab equivalent. Requires a remote Tracker and `origin`. |

:::warning[Publishing changes]
`--pr-on-approve` writes to the remote repository after the Run is approved. Publication failures are recorded separately from the Verdict. Check the summary to see which operation failed.
:::

The Worktree remains after the Run. Review its files and use the cleanup command shown in the summary when you are ready to discard the checkout.

## Review existing changes {/* #revisar-alterações-avulsas */}

```bash title="Review with context"
syl review 42 --context "Check the empty-input cases"
```

`syl review` invokes the reviewer once on the current changes. The ticket number is optional for a local Review log and required for a remote one. The mutually exclusive `--raw` and `--verbose` options also apply. Use `implement` for the workflow that includes implementation and Gates.

## Resume a session {/* #retomar-uma-sessão */}

```bash title="Resume recorded sessions"
syl resume implement
syl resume review 42
syl resume review 42 --iteration 0
```

Syl selects the latest Run with a session for the requested Role, filtered by ticket if provided. Within the Run, it uses the highest iteration for that Role, or the one specified by `--iteration`. Iteration `0` is used for standalone reviews.

Syl reads the Harness and Work root from `metadata.txt`. Resuming reopens the Harness with its history. To resume, the recorded Work root must still exist and be present in the metadata. The orchestration workflow must be started separately.

## Inspect Runs and usage {/* #inspecionar-runs-e-consumo */}

```bash title="Local dashboard and token usage"
syl ui --port 8123 --no-open
syl usage
```

`ui` starts the dashboard on the loopback interface, `127.0.0.1` by default. `--port` accepts ports from 1 to 65535. Use `--no-open` to skip opening the browser, and press `Ctrl+C` to stop the server.

`usage` reads the latest Run under `.syl/runs/`. To select another, pass its exact directory name as an argument. The output groups tokens by Role and iteration. See `usage.json` for the stored data and the provider's billing records for charges.

See also [Troubleshooting](./solucao-de-problemas.md) and the [data model](../arquitetura/modelo-de-dados.md).

Source: [CLI definition](https://github.com/igorrochap/syl/blob/5dd6cabfd4f7b23033c04fbad994f2e969623440/internal/cli/cli.go).
