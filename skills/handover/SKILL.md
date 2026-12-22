---
name: handover
description: Re-explain finished work to the user as a handover published as a Claude artifact; for a pull request, a walkthrough of its code. Use at the end of an implementation session, when opening a pull request, or when asked for a handover, work summary, or PR walkthrough.
---

# Handover

Explain what was done, from the final code; do not change code.

Start with what changes for the people who use it, in everyday words, with at least one step-by-step real-world example and a diagram of the flow. Then cover the problem, the solution, the technical approach and the code structure. Every handover also has:

- **Changes:** every change made, including small ones such as tests and docs.
- **Verified:** each check that was run and its result.
- **Remaining:** unfinished work, limitations, untested paths, deferred edge cases, and open proposals.
- **Decisions:** each choice a reviewer could want done differently.

For a pull request, follow [`${CLAUDE_PLUGIN_ROOT}/skills/handover/PR-PAGE.md`](PR-PAGE.md) instead of this order.

Always publish the handover as a Claude artifact and share its link. If publishing fails, save it to Git-ignored `tmp/handover-<topic>.md` and say so. The page is private, so never add its link to a pull request.

## Decisions

A pull request description's `## Decisions` section uses the same format:

```markdown
- **<choice>** (implicit) — Why: <reason>. Trade-off: <what it accepts>. Alternatives: <options and why not>.
```

Write "(implicit)" when the choice was made while implementing, without the user; otherwise name where it was agreed.
