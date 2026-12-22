# Code Quality

## Simplicity

- Build the smallest design that does the job. Every option, field, endpoint, layer, file, check and cache answers a need that exists today; otherwise leave it out. Question existing limits, waits and checks the same way, and remove one that protects nothing.
- First find how the repository already solves the problem (shared helpers, sibling modules, an installed library) and follow it. Deviate only for a reason that still holds. If the existing way is bad, propose changing it everywhere instead of adding a second way.
- Handle failures that are proven or likely in normal use, and never hide one. Name a rare case and leave it out, and fix bad data at its source.
- A new feature uses the error path the code already has, without extra states or fields for failures. When the task itself is a failure or outage, one bad item or integration must not take the rest down: show what works, name what is missing in one place, and don't make the user wait it out.
- Unreleased work gets no backward compatibility, version switches or old-data handling.
- Finished code reads as if the final decision had been made first: no leftovers, dead code, old names, or test-only settings. When something is replaced or removed, trace what only the old version used and delete it in the same change.

## Structure

- Prefer readability over compactness. A module has one obvious entry point whose main flow shows inputs, business steps and outputs, with callers above callees and blank lines between logical steps.
- Organize by domain, with high cohesion and low coupling. Keep types, constants and database queries in their own files within the domain. Add a layer only when the code needs it.
- Use plain, specific names that say what a thing does; no jargon and no generic names such as `tracking.worker`.
- Give each rule one owner, so a policy, vendor or formula change touches that owner and its callers only. A runtime guarantee, such as ordering, idempotency or no callback after a stop, is a rule too: enforce it once, in the component that relies on it.
- Don't write code comments; put the reason in a name, a type or a test. Tool directives and license notices are fine, and a repository that documents in comments keeps its style.

## Contracts and Validation

- Decode external data once, at its input boundary; downstream code trusts the result. Keep database and vendor I/O apart from business rules.
- Keep guaranteed fields required and model genuine absence. Avoid defaults, fallbacks or coercion that disguise invalid data.
- Each runtime check answers a named uncertainty or business rule. Verify the producer's guarantee before removing one, and never drop positivity, precision, authorization or funds checks because a value has a primitive type.
- Use exact decimal arithmetic for money and quantities.

## External Systems and Speed

- Never assume how an API, chain, library or service behaves (limits, units, scopes, fields, errors, timing). Prove it with its documentation or a real response, using a read-only check when one exists. Ask me only what needs my account or the vendor.
- Treat network calls as a design cost: fetch once and share, batch, prefer events or stored data to polling, and avoid N+1 queries. When a change touches a hot path, report calls and latency before and after.

## Data Changes

- Before changing an API contract or schema, show realistic request and response examples, optional and nullable fields, validation, errors, and what happens to existing data. Settle compatibility and data safety before coding.
- Generate migrations with the project's tool, one per pull request: regenerate rather than stack or hand-edit. Hand-written SQL, such as a backfill, goes in a script. Never edit a migration that has run anywhere shared.

## Tests

Keep few tests: the critical user journey and high-impact failures, through observable behavior, in the project's style and Given–When–Then. Delete duplicates and tests of trivia. Prove an integration with real data, a sandbox or a testnet, not a fake version of the service; unit tests on sample payloads are fine.
