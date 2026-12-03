---
sidebar_position: 3
title: Execution flow
description: How Syl moves through implementation, Gates, and review and decides when to end a Run.
---

`syl implement N` coordinates a Run for an existing ticket. Planning happens earlier in a separate interactive session. A standalone review with `syl review` invokes only the reviewer.

## Implementation cycle {/* #ciclo-de-implementação */}

```mermaid
flowchart TD
    Start[Resolve ticket and prepare branch] --> Implement[Role implement]
    Implement --> Gates[Run Gates from the branch point]
    Gates --> GateOK{Can review proceed?}
    GateOK -->|No| GateLimit{Any Gate attempts left?}
    GateLimit -->|Yes| Implement
    GateLimit -->|No| Exhausted[Finish as exhausted]
    GateOK -->|Yes| Review[Role review]
    Review --> Accepted{Approve within the Nit budget?}
    Accepted -->|Yes| Approved[Finish as approved]
    Accepted -->|No| Iterations{Any iterations left?}
    Iterations -->|No| Exhausted
    Iterations -->|Yes| Rollover[Handoff if Rollover is enabled]
    Rollover --> Implement
    Approved --> Publish{pr-on-approve requested?}
    Publish -->|Yes| PR[Commit, push, and draft PR]
    Publish -->|No| Summary[Summary and artifacts]
    PR --> Summary
```

The diagram shows the main path. Errors and cancellations can end a Run as `failed` or `cancelled`. A question from the Harness pauses progress while the Activity is `awaiting-answer`.

## Gate attempts and iterations {/* #gate-attempt-e-iteração */}

An **iteration** includes an implementation turn and a review turn. A **Gate attempt** is a pass through the Gates after an implementation turn. A failed Gate sends the work back to the implementer before it consumes a review. Syl counts attempts separately from iterations and resets the attempt count when the Gates pass.

The defaults are three iterations and three Gate attempts. Both are adjustable in [Configuration](../guia-do-usuario/configuracao.md).

The generated script provides seven Gates: `format`, `vet`, `style`, `complexity`, `coverage`, `tests`, and `architecture`. The orchestrator runs the copy of the script from the branch's starting revision, with `QUALITY_BASE_REF` pointing to that revision. If the script is absent at the branch point, Syl records its absence and can proceed to review.

:::warning[Configure the verification commands]
Generated Gate stubs report `SKIP not configured`. Configure their commands before relying on the Run to exercise the software.
:::

## Approval and findings {/* #aprovação-e-findings */}

A `revise` Verdict provides findings for the next iteration. An `approve` Verdict must satisfy `loop.nit_budget`, which defaults to five nits. An approval above that budget requires another review, subject to the iteration limit.

Check the summary for the final outcome and any remaining findings. See `run-state.json` for details, including the reason when the outcome is `exhausted`. A Run can end with several outcomes, so check the recorded status to confirm approval.

## Sessions and Rollover {/* #sessões-e-rollover */}

The default `loop.rollover = "off"` resumes the implementation session between iterations. With `iteration-boundary`, Syl requests a `handoff-<N>.md` document from the session that just ended and uses it to start a new session for the next iteration.

Rollover happens only at an iteration boundary when another iteration follows. A missing or failed handoff produces a warning and Syl can continue with the previous session. This applies to the supported Harnesses.

## Optional publication {/* #publicação-opcional */}

With `--pr-on-approve`, an approved Run can create a commit, push the branch, and open a draft PR using the GitHub or GitLab Tracker. Syl can skip publication when there are no changes to publish. It records the publication outcome separately, so a push failure leaves the reviewer's Verdict intact.

Sources: [ADR 0007 on Gates](https://github.com/igorrochap/syl/blob/5dd6cabfd4f7b23033c04fbad994f2e969623440/docs/adr/0007-orchestrator-runs-branch-point-gate.md), [ADR 0008 on Rollover](https://github.com/igorrochap/syl/blob/5dd6cabfd4f7b23033c04fbad994f2e969623440/docs/adr/0008-rollover-at-every-iteration-boundary.md), and [orchestration](https://github.com/igorrochap/syl/blob/5dd6cabfd4f7b23033c04fbad994f2e969623440/internal/orchestration/implement.go).
