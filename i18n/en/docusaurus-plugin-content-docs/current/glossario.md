---
sidebar_position: 4
title: Glossary
description: Syl's terminology for Roles, Harnesses, Trackers, Runs, and verification.
---

These terms follow the vocabulary used in Syl's CLI and source code.

| Term | Meaning |
| --- | --- |
| **Harness** | An agent CLI that Syl invokes, such as Claude Code or Codex. |
| **Role** | A workflow responsibility: `plan`, `implement`, or `review`, each with its own Harness, model, and effort level. |
| **Skill set** | The collection of skills Syl distributes and installs in the Project. |
| **Tracker** | Where tickets live: GitHub, GitLab, or local Markdown files. |
| **Review log** | Where review documents, with their Verdicts and findings, are stored. |
| **Verdict** | The reviewer's structured result: `approve` or `revise`. |
| **Finding** | An observation from the review, classified as `blocking` or `nit`. |
| **Nit budget** | The maximum number of nits an `approve` Verdict can carry for the Run to finish as approved. |
| **Gate** | An automated check run through the project's quality script. |
| **Gate attempt** | A pass through the Gates within an iteration, with its own limit. |
| **Evidence** | A record of what was exercised, how it was exercised, the result, and any supporting files. |
| **Worktree** | A dedicated Git checkout for an issue, created with `--worktree`. |
| **Sandbox mode** | The Codex execution policy, configured independently of the Git checkout. |
| **Origin root** | The checkout where Syl was invoked. It holds configuration and Run artifacts. |
| **Work root** | The directory where Harnesses and Git operations work during a Run. |
| **Syl home** | A user directory, `~/.syl` by default, holding records across Projects. |
| **Project** | A directory initialized with a valid Syl configuration. |
| **Project health** | A condition derived for a registered Project: `ok`, `missing`, `uninitialized`, or `invalid`. |
| **Run** | A recorded invocation of `implement` or a standalone review. Planning sessions are tracked separately. |
| **Run record** | The durable content of a Run, including metadata, sessions, artifacts, state, and summary. |
| **Activity** | Work currently in progress, such as `gating` or `reviewing`, tracked separately from Role and status. |
| **Activity span** | An occurrence of an Activity with a recorded duration and possible child spans. |
| **Live-run marker** | A reference in Syl home that locates an active Run. |
| **Interrupted** | A Run recorded as `running` whose process is no longer active. |
| **resume** | Reopens an existing Harness session with its history. |
| **attach** | Starts a new interactive Harness session. |
| **Rollover** | An optional switch to a fresh implementation session between iterations, using a handoff document. |
| **Session transcript** | A durable record of a Harness session, including messages and operations. |

To apply these concepts, follow [Getting started](./guia-do-usuario/primeiros-passos.md) or see the [execution flow](./arquitetura/fluxo-de-execucao.md).

Source: [Syl domain vocabulary](https://github.com/igorrochap/syl/blob/5dd6cabfd4f7b23033c04fbad994f2e969623440/CONTEXT.md).
