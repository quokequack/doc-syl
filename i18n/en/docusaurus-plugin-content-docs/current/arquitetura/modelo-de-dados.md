---
sidebar_position: 2
title: Data model
description: Entities, formats, and files Syl stores in the Project and user directories.
---

Syl stores configuration and records in files and can use remote Trackers for tickets and reviews. The model below describes those entities and how they are stored.

## Domain entities {/* #entidades-do-domínio */}

| Entity | Main fields | Storage and relationships |
| --- | --- | --- |
| Registered Project | `path`, `first_seen`, `last_seen` | Entry in `~/.syl/projects.json`. Identifies the Origin root by its resolved absolute path. |
| Configuration | `tracker`, `roles`, `loop`, `notifications`, `publish`, `worktree`, `gate` | `.syl/config.toml`. Configures one Project. |
| Role | `harness`, `model`, `effort`, `sandbox`, `mcp` | Sections `roles.plan`, `roles.implement`, and `roles.review`. |
| Ticket | `Number`, `Title`, `Body`, `Status`, `State`, `Labels` | Shared Tracker contract. Available fields vary by backend. |
| Run | Type, ticket, metadata, state, sessions, artifacts, and summary | Directory under `.syl/runs/` in the Origin root. Run types are `implement` and `review`. |
| Run state | `status`, `activity`, `iteration`, `max_iterations`, `pid`, `hostname`, timestamps, and ticket | `run-state.json`. Tracks the lifecycle and current Activity. |
| Session | Iteration, Role, Harness identifier | `sessions.txt`. Used to select a session for `resume`. |
| Verdict | `Status`, `Summary`, `Findings` | Structured review text and record interpreted by the `verdict` package. |
| Finding | `Kind`, `Location`, `Issue` | Part of a Verdict. The kind is `blocking` or `nit`. |
| Activity span | Activity, timing, and relationships to other spans | Append-only entry in the Activity log, `activities.jsonl`. |
| Live-run marker | Reference to a Run | Directory `~/.syl/active/`. Points to the Run, which holds its own state. |

The Go field names in the table describe internal contracts. Consult the implementation for the exact file format when building integrations that read these files directly.

## File layout {/* #organização-dos-arquivos */}

```text title="Project files and user state"
<origin-root>/
  .syl/
    config.toml
    runs/
      <timestamp>-<ticket>/
        metadata.txt
        sessions.txt
        run-state.json
        activities.jsonl
        iteration-01-implement.feed
        iteration-01-implement.transcript
        iteration-01-review.feed
        iteration-01-review.transcript
        iteration-01-verdict.txt
        usage.json
        summary.txt
  .scratch/
    <feature>/
      issues/
        <number>-<title>.md

~/.syl/
  projects.json
  active/
  worktrees/
```

This tree shows the main files. Other artifacts depend on the Run and may include Gate output, evidence, failures, and handoff documents. Change the default Worktree directory in `worktree.root`.

## Metadata and resuming {/* #metadados-e-retomada */}

`metadata.txt` records the branch or ticket, starting revision, Work root, and Harnesses used. It can also record additional implementation and review context. `sessions.txt` associates sessions with Roles and iterations.

For a standalone review, the session is associated with iteration `0`. When you run `syl resume`, Syl takes the Work root and Harness from the selected Run and reads the Role's MCP settings from the current configuration.

## States and Activities {/* #estados-e-activities */}

| `status` | Meaning |
| --- | --- |
| `running` | Run started and has yet to record a final outcome. |
| `approved` | Review accepted according to the Run's rules. |
| `exhausted` | Iteration or Gate attempt limit reached. `exhaustion_reason` identifies which limit. |
| `failed` | Run ended because of an error. |
| `cancelled` | Execution context was cancelled. |

Activities describe what is happening during a Run. The values are `preparing`, `implementing`, `gating`, `reviewing`, `awaiting-answer`, `committing`, `pushing`, and `publishing`. Activity and status are tracked separately.

The dashboard derives **Interrupted** when the stored state is still `running` and the corresponding process is no longer active. The recorded status remains `running`.

## Structured Verdict {/* #verdict-estruturado */}

The parser looks for the last block beginning with `VERDICT:`. This example shows a review that requires a correction.

```text title="Example Verdict"
VERDICT: revise
SUMMARY: Validation does not cover empty input.
FINDINGS:
- [blocking] src/form.js:24 — Reject empty input before submitting.
```

The block requires a valid status, a nonempty `SUMMARY`, and a `FINDINGS:` line. Findings use the kinds `blocking` and `nit`. See the [execution flow](./fluxo-de-execucao.md) for how the Nit budget applies.

:::note[Local artifacts]
`syl init` adds `.syl/runs/` to `.gitignore`. Keep the directories needed for auditing and troubleshooting. Transcripts can contain project code and data, so review them before sharing.
:::

Sources: [Run record](https://github.com/igorrochap/syl/blob/5dd6cabfd4f7b23033c04fbad994f2e969623440/internal/runrecord/record.go), [Run state](https://github.com/igorrochap/syl/blob/5dd6cabfd4f7b23033c04fbad994f2e969623440/internal/runrecord/state.go), [Tracker contract](https://github.com/igorrochap/syl/blob/5dd6cabfd4f7b23033c04fbad994f2e969623440/internal/tracker/tracker.go), and [Verdict parser](https://github.com/igorrochap/syl/blob/5dd6cabfd4f7b23033c04fbad994f2e969623440/internal/verdict/verdict.go).
