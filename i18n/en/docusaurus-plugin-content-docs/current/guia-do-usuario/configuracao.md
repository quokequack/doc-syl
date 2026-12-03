---
sidebar_position: 3
title: Configuration
description: Syl's config.toml reference for Trackers, Roles, Run limits, and Worktrees.
---

Each Project stores its configuration in `.syl/config.toml`. Generate the file with `syl init`, then edit the values directly. Syl rejects unknown keys and invalid values when it loads the file.

## Example configuration {/* #exemplo-de-configuração */}

This example uses a local Tracker and the same Harness for all three Roles. The model names come from the source project. Choose models available in your Harness and account.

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

## Trackers and Roles {/* #trackers-e-roles */}

| Key | Values | Behavior |
| --- | --- | --- |
| `tracker.issues` | `github`, `gitlab`, `local` | Where planning and implementation tickets live. |
| `tracker.reviews` | `github`, `gitlab`, `local` | Where the Review log is stored. A remote Review log must use the same Tracker as the issues. |
| `roles.<role>.harness` | `claude`, `codex`, `opencode` | The Role's Harness. Syl can run `claude` and `codex` at this revision. The configuration accepts `opencode`, but there is no working adapter for it. |
| `roles.<role>.model` | Nonempty string | Model identifier sent to the Harness. Availability depends on your account. |
| `roles.<role>.effort` | `low`, `medium`, `high`, `xhigh` | Effort level sent to the Harness. |
| `roles.<role>.sandbox` | `full-access`, `workspace-write`, `read-only` | Codex execution policy. Defaults to `full-access`. Claude ignores this field. |
| `roles.<role>.mcp` | Boolean | Claude inherits MCP configuration when `true`. Defaults to `true` for `plan` and `implement`, and `false` for `review`. Codex ignores this field. |

Replace `<role>` with `plan`, `implement`, or `review`. Worktree settings select the checkout. Sandbox settings define the Harness execution policy.

## Limits and controls {/* #limites-e-controles */}

| Key | Default | Effect |
| --- | --- | --- |
| `loop.max_iterations` | `3` | Positive integer. Limits implementation and review iterations. |
| `loop.max_gate_attempts` | `3` | Positive integer. Limits failed Gate attempts, counted separately from iterations. |
| `loop.nit_budget` | `5` | Nonnegative integer. Maximum number of `nit` findings an `approve` Verdict can carry for the Run to finish as approved. |
| `loop.rollover` | `off` | `off` reuses the implementation session. `iteration-boundary` requests a handoff and opens a fresh session when another iteration is needed. |
| `notifications.enabled` | `true` in the initial configuration | Enables notifications when a Run finishes or asks a question. |
| `gate.protected_paths` | Empty list | Adds paths whose changes should be flagged for the reviewer. |
| `publish.language` | Omitted | Language passed to the generator for commit messages and PR text. |

`scripts/quality.sh`, `.agents/skills/`, and `.syl/verify.md` are always protected. Entries in `gate.protected_paths` extend that list.

Rollover is optional and occurs only between iterations. If the handoff fails or omits the expected file, Syl warns and tries to continue with the previous session. The [execution flow](../arquitetura/fluxo-de-execucao.md) explains Gate attempts and iterations.

## Prepare a Worktree {/* #preparar-um-worktree */}

A new checkout starts with tracked files. For example, a Node.js project with a tracked lockfile can use this setup:

```toml title=".syl/config.toml excerpt for a Node.js project"
[worktree]
root = "~/.syl/worktrees"
setup = "npm ci"
copy = []
```

`worktree.setup` runs in the new checkout. Replace `npm ci` with your project's installation command. `worktree.copy` takes relative paths to additional files you need to copy from the Origin root because they cannot be reproduced. Syl rejects files that would arrive untracked and unignored.

:::warning[Files containing credentials]
Adding `.env` to `worktree.copy` also places your credentials in the Worktree. Copy only what you need. Regenerate dependency directories such as `node_modules`, `vendor`, and `.venv` through setup.
:::

These settings apply only to `syl implement --worktree`. See the [command reference](./comandos.md) for choosing the branch's starting ref.

Source: [Configuration validation and defaults](https://github.com/igorrochap/syl/blob/5dd6cabfd4f7b23033c04fbad994f2e969623440/internal/config/config.go).
