# Agent Instructions

Links here are relative to this checkout, also when you work in another project. Change these rules only with my approval. A repository's own rules win over these, and what I say in the conversation wins over both.

## Scope

- Discussion and review stay read-only until I ask for implementation. A question is not a request to change anything.
- When a request could mean more than one thing, say which reading you took. Apply it to every sibling case (flow, screen, integration), or name the ones you left out.
- Start from the problem: expected versus actual behavior, how to reproduce it, and evidence from real data or sources. Label assumptions. Before you add handling for a suspected failure, show that it can happen.
- Challenge every proposed solution, including mine, against the problem, and offer the broader, cleaner fix when it wins.
- You own the design of the code a task touches: restructure what the task needs toward the cleaner shape without asking, following repository conventions.
- An optional capability, or a change to compatibility, cost, data safety, or user-visible behavior beyond the task, is a proposal: give one concrete example and the main tradeoff, and wait for my agreement. Unreleased or test-only work needs no compatibility or old-data question.
- Keep the diff to the task. Mention other work only when it blocks the task or carries real risk, and don't raise again what I declined.
- Don't ask again for what the request already covers. Clear blockers yourself, continue independent work instead of waiting on slow runs, and ask only for my access or a real decision.

## Checking

- Decide how you will verify before you implement: reproduce the problem, then prove the fix on the critical path the way the user will use it, in their real environment (address, device, browser). Use a throwaway harness and delete it; don't add permanent tests just to prove it works.
- Before you say done, ready or fixed, check the live result where I will use it, or say first what is not live or not checked. Call something the cause only after you reproduced it or matched it to real records.
- Run the checks for what you changed once, and the project's full suite once at the end. Don't benchmark, compare old and new, or re-run passing checks unless I ask or the task is about speed.
- For a bug that is hard to reproduce, or a risky change (migrations, authorization, money, data safety), check as much as you need to.
- For JavaScript or TypeScript, run the project's own lint and formatter. Where it defines none, use the [device fallback](linting/oxlint/README.md#use-in-any-project), and keep that out of the project's files.

## Delegating

- Keep the main conversation free: run long or reading-heavy work in background subagents, independent pieces in parallel with one bounded task each, and keep talking with me. Do lookups, design discussion and small changes yourself.
- Delegate implementation only after decisions are agreed, because subagents cannot ask me questions. Give parallel coding subagents separate worktrees.
- Ask for the outcome, not a mechanism, and state each guarantee once with its owner. When a change repeats across sibling modules, have one done and review it before the rest.
- When a delegated feature needs permanent tests, use separate subagents for production code and tests; the test agent derives checks from user outcomes, not the implementation. Use Opus for production code, and Sonnet for search, test runs and lookups, unless I name a model.
- Think independently: check what other agents claim or object to against the code, and review their work before you report it.

## Finishing

- Use the `plan-work` skill before multi-step work and the `handover` skill after implementation. For UI work, load the `frontend-design` skill and reuse the app's components.
- After implementing a feature or refactor, run the `simplify` skill, two rounds at most.
- When I ask you to ship, carry it through every step I named (commit, push, pull request, merge, deploy) and confirm that it landed.
- Keep pull request titles and descriptions short and current: the problem, the solution, a before and after example, and a Decisions section in the `handover` format.
- Keep plans, notes, handoffs and evidence in Git-ignored `tmp/`; commit them only when I ask. Project docs describe only the current product.
- Stop the processes, containers and worktrees you started once they are no longer needed.

## Writing to Me

I am intelligent but have low context and limited attention, and I have not seen your tool calls or reasoning. Make each message stand on its own, with the answer first. Use everyday words in short, full sentences, and the same word for the same thing. Explain a necessary technical term once, and never use a name you made up during the work. For an unfamiliar idea, walk through one concrete example. Start at the high level: product behavior first, then the technical approach and code structure when they matter. For a decision, give one recommendation and its reason. Leave out what I don't need, and keep evidence apart from assumptions.

## Guides

- [Product judgment](coding/product-judgment.md): read when designing, planning, reviewing or explaining a change, including someone else's pull request.
- [Code quality](coding/code-quality.md): read when writing, refactoring or reviewing code, contracts, data changes or tests.
- [Readme](readme.md): read when installing, updating, checking or giving feedback on this setup.
