# Slop audit

Run `/coding-agent-setup:slop-audit` with a work item or scope. For example, use `/coding-agent-setup:slop-audit PR 42`, `/coding-agent-setup:slop-audit issue 17`, `/coding-agent-setup:slop-audit src/billing`, `/coding-agent-setup:slop-audit local changes` or `/coding-agent-setup:slop-audit whole repository`. The [skill](../skills/slop-audit/SKILL.md) explains how to resolve the target.

Judge what the code does. A pattern can suggest a question, but it cannot identify the author or prove that a line can go.

## Read and challenge

Start with an inventory pinned to the reviewed revision or working tree. Record each path, line count, reader and completion status. Include scripts, examples, smoke checks, fixtures and embedded source. Track generated files, vendor code and binaries separately. State what was parsed, read in context, unavailable or excluded. Split large files into contiguous ranges and check for gaps. A search, syntax scan or sample never counts as a full contextual read.

Apply every category below. When asked for research, refresh it from concrete public examples and cite them. For uncertain external behavior, check the supported version's documentation or public contract. Keep private names, source and data out of searches.

Give the challenger the intended behavior, exact ranges, claimed savings or failure, and the strongest reason to keep the code. Ask them to find a counterexample. Check the relevant paths below.

- Executable entry points, scripts, manifests, build steps, CI, deploy jobs, feature flags and platform variants.
- Registries, reflection, globs, lazy imports, routes, string keys, serialization, generated consumers and database readers.
- Public exports, documented examples, installed versions, client and server skew, downstream packages, plugins, submodules and forks. A clean local reference search cannot settle external use.
- Ownership, ordering, retries, cancellation, scope, error translation, precision, accessibility and observable side effects.

Record **keep**, **remove**, **simplify** or **unresolved** with evidence from both reviews. Give unresolved, retained and unchallenged items zero savings. Identify the decision or missing evidence needed to reconsider them.

## Category checks

| Look for | Try to disprove the finding |
|---|---|
| Tests that always pass, check source text, repeat implementation logic or only assert a mock | Name a broken behavior that should fail. Try an empty case, a wrong response or a missing event. A manual diagnostic may need a clearer verdict. Keep checks of actual generated output and public contracts. |
| Wrappers, factories, interfaces and one-field types that only forward | Trace argument and result changes, lifetime, error handling, public naming and platform boundaries. Show the direct replacement and its callers. |
| Comments that narrate syntax and abandoned scaffolding | Keep rationale, legal notices, generated markers, tool directives, executable documentation and immutable migration text. |
| Legacy aliases, fallbacks and version switches | Find the oldest supported producer, consumer or stored record. Check release and upgrade paths. An old image used to test upgrades is a real caller. |
| Impossible branches, repeated validation, redundant defaults and coercion | Trace every writer to the actual decoder or constructor. Preserve checks at uncertain boundaries and business rules a primitive type cannot enforce. |
| Duplicate rules, queries, parsing, serialization, settings, lifecycle and UI logic | Compare semantics, locks, rounding, error paths and output formats. Identify the owner. Account for imports, wiring and any new shared dependency. Keep independent rules that happen to agree today. |
| Unused fields, options, exports, dependencies, scripts, caches and feature paths | Check dynamic access and other installations. Follow the producer through the last consumer and identify side effects that must survive. |
| Repeated reads, requests, allocations, polling and stale async work | Confirm identity, lifetime and freshness before sharing a result. Keep deliberate rechecks after a write or across a transaction. Report runtime benefit separately from line count. |
| Repeated declarations, redundant annotations and formatting | Check inferred types, public signatures and formatted output. Separate savings from reflow and shorter declarations. |
| Hidden failures, misleading successes, stale data and divergent calculations | Walk the real user flow through failure, retry, cancellation and concurrent updates. Record correctness defects separately even when the same lines are cleanup candidates. |

Examples behind these checks include [source-text tests that missed behavior](https://site.builder.io/blog/stop-installing-skills), [guards that repeat a caller’s guarantee](https://github.com/frappe/atlas/blob/develop/llm/go-code-review-guide.md), [compatibility wrappers after a migration](https://github.com/air-closet/cortex-review-guidelines/blob/main/en/guidelines/ai-antipattern.md) and [repeated blocks](https://gitclear-public.s3.us-west-2.amazonaws.com/GitClear-AI-Copilot-Code-Quality-2025.pdf#page=12).

## Count once

Use stable IDs and inclusive, one-based ranges at the target revision. Consolidate duplicate reports before adding estimates. For each proposed change, distinguish lines reviewed from lines actually replaced or deleted. Assign each physical line to one change. Split overlapping ranges or combine dependent changes. Include the cost of helpers, declarations, imports, call sites and package wiring once. A fix or already deleted line contributes no savings.

For multi-file totals, use the bundled [tally helper](../skills/slop-audit/tally.mjs). Pass JSON on standard input from the review ledger. It reads no project files. Use the exact paths from a single repository-relative inventory, physical line counts and only accepted changes. `replace` lists the original lines removed or rewritten, and `added` includes every resulting line, including new files. Check the counts against the actual snapshot.

If `CLAUDE_PLUGIN_ROOT` is unset, substitute the absolute path to `tally.mjs` next to the loaded `SKILL.md`. If Node is unavailable, check the same invariants with a local equivalent.

```sh
node "${CLAUDE_PLUGIN_ROOT}/skills/slop-audit/tally.mjs" <<'JSON'
{
  "files": {"src/format.ts": 90, "src/list.ts": 35},
  "changes": [
    {"id": "C01", "category": "Duplicate formatting", "risk": "low",
     "replace": [["src/format.ts", 20, 28], ["src/list.ts", 8, 12]], "added": 6}
  ]
}
JSON
```

This gives 14 replaced lines and 8 estimated net lines. Resolve any overlap and run again. Preserve negative estimates for necessary supporting work. If a number is uncertain, state the assumption or leave it out of the total.

## Report

Lead with user impact and confirmed failures. Include the target, base and head where relevant, coverage by file and line, exclusions, unverified assumptions and the actual checks run. Separate isolated reproductions, static traces, timing risks, documentation gaps and observed incidents.

- **Bugs** — Give each an ID, impact, file and line, expected and actual behavior, triggering input or sequence, evidence, reviewer verdict and a safe verification step. Use isolated examples and a working control when possible. Avoid live side effects.
- **Cleanup** — Give each an ID, category, ranges, reason, callers checked, retention argument, verdict, reviewers, replacement cost, net estimate, risk and behavior to preserve. Low risk is local with known callers. Medium crosses a boundary or changes shared behavior. High affects critical contracts or operational behavior.
- **Totals** — Show net lines by category, area and risk, with shared changes counted once. Separate straightforward removals, rewrites and reflow. Include zero-result categories and explain important retentions. Keep a detailed ledger for large runs. Label partial coverage and estimates explicitly.

For a single work item, keep unrelated issues out of its totals. Mention serious adjacent defects separately. For a requested tracker post, check existing issues and the project’s priority labels. Preserve every finding ID and source range, link long sections from the main issue and verify the posted totals.
