---
name: plan-work
description: Plan work problem-first into a concise plan with a short todo list. Use before multi-step implementation, or when asked to plan, scope, or design a fix or feature.
---

# Plan Work

Planning is read-only. Write a plan of about one screen with these sections, in order; give one line to any that does not apply.

1. **Problem:** expected versus actual behavior, reproduction, and evidence from real data or sources, or labelled as an assumption.
2. **Solution:** one recommended approach, and each rejected alternative with one reason. Challenge the proposed approach, including the user's.
3. **Product behavior:** what users see and do, before and after.
4. **Technical approach:** data, interfaces and dependencies.
5. **Code structure:** a Mermaid flowchart or pseudocode of the main flow, naming the one component that enforces each runtime guarantee.
6. **Edge cases:** each one handled, deferred or unsupported.
7. **Verification:** how the problem is reproduced and the fix proven.
8. **Todo:** tasks in dependency order, one line each with an observable done condition. Mark anything the user did not ask for as optional.

Present the plan in chat, and take open decisions one at a time, each with a concrete example and your recommendation. Save the plan to Git-ignored `tmp/plan-<topic>.md`. Implement only after agreement.
