---
name: five-monkeys
description: Stress-test any product, workflow, or system through five adversarial personas grounded in real state.
disable-model-invocation: true
---

# Five Monkeys

Break the target's state transitions and interface seams, not just its happy path. Take the target and authorization boundary from the conversation. Default to a QA report; fix issues only when fixes are already requested.

## Establish the playground

Map the target, environment, expected behavior, interface seams, and safe test data before attacking. Each worker establishes its own real access rather than assuming shared cookies or env. For Quantum web QA, authenticate with `quantum-qa-auth` (`scripts/quantum-qa-auth.mjs local` for mutating localhost runs; `in` / `out` for read-only live `quantum.loan` runs). Use disposable local or test records for mutations; real sends, purchases, deletes, or production changes require explicit authorization.

Walk one normal flow (or trace the live happy path) to establish a baseline, then select five adversarial personas:

- **Web UI or screen target:** cover the five default user lenses:

| Persona | Attack |
| --- | --- |
| Expert power user | Keyboard shortcuts, bulk ops, unusual order, rapid mode switches. |
| First-time user | Empty states, unclear labels, defaults, missing context, recovery. |
| Low-confidence user | Plain-language clarity, keyboard-only navigation, zoom, mistake recovery. |
| Impatient user | Rapid clicks, double submit, acting mid-load, back/forward mid-flow. |
| Interrupted user | Abandon/resume, refresh, two tabs, stale state, session expiry or offline recovery. |

- **System, CLI, API, workflow, or multi-surface target:** inventory the real **actors** and **interface seams** (external senders, operators, autonomous agents/hooks, queues/failover, rollback/config), then derive five domain-specific adversarial personas across the same five tensions: **impatient bursts**, **interruption/stale state**, **first-time or wrong-context operator**, **power-user/concurrency**, and **failure/split-brain recovery**.

Delegate independent personas to parallel report-only workers within the worker limit and run remaining personas sequentially. Give every worker the same target, expected behavior, and distinct disposable records. A single agent can cover all five. Name every uncovered persona explicitly.

## Attack and verify

For each persona, exercise high-value deviations along its seams: partial or messy input, burst timing, concurrent writes, cancellation, retry, stale tokens/config, cross-channel jumps, and abandon/resume. Verify visible or HTTP 200 outcomes against persistence, readback, or live config.

Ground every suspected failure before calling it a bug: reproduce live, or cite exact `file:line` plus read-only runtime receipts (logs, snapshots, screenshots, config). Split findings strictly into **verified failures**, **friction**, and **untested hypotheses**. When access or mutation limits prevent live execution, label the run a code and read-only review rather than executed QA.

Deduplicate by root cause. When fixing is in scope, finish discovery first, inspect every caller of shared code, apply the smallest root-cause fix, rerun the reproducer, and leave one focused regression check for durable logic.

## Deliver

Write a fresh numbered report in the project's scratch area (for example `.notes/qa-01.md`, or a scratch/artifact report when the project has no scratch convention), keeping prior runs intact.

Include:
- Target, credential-free environment context, and persona/seam coverage.
- Findings deduplicated by root cause and ordered by impact, each with reproducer, evidence, and status (`fixed`, `open`, or `unverified`).
- Adversarial user stories to cut our teeth on: actor, realistic trigger, current failure, and a binary pass condition.
- One short manual QA walkthrough with exact link or command, input, and binary expected result.
- Material coverage gaps (zero findings covers only the tested paths).

End the reply with the report link and the few top findings or blockers needing action.
