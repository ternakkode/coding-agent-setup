# Coding Agent Setup

My Claude Code setup: shared rules in [CLAUDE.md](CLAUDE.md), coding guides, and a plugin with the `plan-work`, `design-first`, `slop-audit` and `handover` skills plus Context7 documentation lookup.

## Set Up a Device

You need Git, Node.js 22.18+ with npm, the GitHub CLI (`gh`), and Claude Code.

```sh
git clone https://github.com/ternakkode/coding-agent-setup.git ~/agents
echo '@~/agents/CLAUDE.md' >> ~/.claude/CLAUDE.md
claude plugin marketplace add ternakkode/coding-agent-setup
claude plugin install coding-agent-setup@coding-agent-setup
npm --prefix ~/agents/linting/oxlint ci
npm --prefix ~/agents/linting/oxlint run install:device
gh auth login
```

## Design in Sharpner

Optional, for UI work. [Sharpner](https://github.com/ternakkode/sharpner) is a canvas on your own machine where you compare and approve designs before Claude builds them. You need its checkout running (`pnpm start`, Node.js 24+), then connect Claude once:

```sh
claude mcp add --scope user --transport http sharpner http://localhost:5199/mcp
```

1. Select a screen on the canvas and ask for options.
2. Say "watch my comments", then press C on the canvas and write. Claude changes the design a few seconds after each comment. Without watching, say "address my comments" when you are done.
3. Say "approve version 2", then "build the approved version".
4. Claude compares the running app with the design, and saves the changed screens back to the canvas.

The [`design-first`](skills/design-first/SKILL.md) skill holds the steps. Designs live only in the Sharpner checkout, in `.wrangler/state`: back that folder up. Keep the app off the open internet, because it has no sign-in.

## Audit a Work Item

In the target project, run `/coding-agent-setup:slop-audit PR 42` or replace `PR 42` with a ticket, feature, commit, branch, path, `local changes` or `whole repository`. With no argument, the skill uses the active task or local changes.

The [slop audit](coding/slop-audit.md) reviews the full scope, challenges each finding and separates bugs from estimated cleanup savings. It leaves the project unchanged. Ask explicitly to publish an issue.

## Update or Check a Device

Ask Claude: **"Align this device with this repository."** A check-only request changes nothing. Report each step as aligned, changed or blocked, with evidence.

1. **Checkout:** pull only when asked, with `git pull --ff-only`. A dirty or diverged checkout is blocked.
2. **Rules:** `~/.claude/CLAUDE.md` has one line importing this checkout's `CLAUDE.md`. Keep its other content.
3. **Plugin:** `claude plugin marketplace update coding-agent-setup && claude plugin update coding-agent-setup@coding-agent-setup`. Report a second Context7 registration; do not remove it.
4. **Lint fallback:** `~/.local/bin/agent-lint` and `agent-format` point at this checkout; otherwise rerun the two `npm` commands above.
5. **Verify** in a fresh session in another project: `/memory` shows the rules, the plugin's skills are listed, Context7 returns docs, and `agent-lint --help` runs.

## Improve This Setup

Propose a change from a specific incident or a request by the owner: the impact, why the setup fell short, the exact change, and how to verify it. Prefer repairing a rule over adding one; no change is a valid result. Try a changed rule on a small task, old against new, before it becomes the default. Get approval first.

File feedback with `gh issue create --repo ternakkode/coding-agent-setup --body-file <file>` and share the link. This repository is public, so leave out secrets and private project details.

When asked for a retrospective, save the redacted conversation and code changes to `tmp/`, have one Fable and one Opus subagent review them independently without edits, and turn their findings into short proposals.
