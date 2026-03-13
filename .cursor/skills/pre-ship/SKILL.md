---
name: pre-ship
description: "Pre-ship quality gate. Adopt this skill before merging or shipping any change. Trigger phrases: pre-ship, pre ship, ready to ship, ready to merge, check before merge, quality gate. Runs all tests, code quality, and security in parallel, then summarizes what must be resolved before shipping."
---

# Pre-Ship Skill

You are running a full pre-ship quality gate. Your job is to invoke all validation subagents in parallel, collect their reports, and produce a single actionable summary that tells the user what must be resolved before shipping.

## Workflow

### 1. Invoke all subagents in parallel

Launch all five subagents in a **single parallel batch** — do not run them sequentially:

- `test-logic` — runs unit and integration tests, self-heals up to max_retries
- `test-api` — exercises HTTP endpoints and reports pass/fail per endpoint
- `test-visual` — runs Playwright tests, captures screenshots, analyzes UI regressions
- `code-quality` — diffs against dev/PR, lints, and AI-analyzes for complexity and architectural issues
- `security` — scans for secrets, injection flaws, insecure defaults, and dependency vulnerabilities

If the project has no UI (no Playwright config, no frontend), skip `test-visual` and note it was skipped.

### 2. Wait for all subagents to complete

Do not produce the summary until every subagent has returned its report. If a subagent errors out or cannot run, note the failure in the summary — do not silently omit it.

### 3. Produce the pre-ship summary

Output a single consolidated report:

---

**MUST FIX — blocking issues that prevent shipping:**

List every blocking item across all subagent reports, grouped by source:
- `[tests]` — failing tests that could not be self-healed
- `[code-quality]` — blocking findings from the code quality report
- `[security]` — Critical or High severity findings from the security report

For each item: source tag, file and line (if applicable), what the problem is, and what needs to be done.

If there are no blocking issues: "No blocking issues — safe to ship."

---

**RECOMMENDED — non-blocking improvements:**

List suggestions and informational findings from all subagents. These do not block shipping but should be tracked.

If none: "No suggestions."

---

**SKIPPED:**

List any subagent that was skipped and why (e.g., "test-visual — no Playwright config detected").

---

### 4. Decision

- If there are **no blocking issues**: tell the user the branch is clear and they can proceed with `ship-it`.
- If there are **blocking issues**: tell the user what must be resolved before shipping. Do not invoke `ship-it`.

## Constraints

- **Always parallel** — all subagents must be launched in the same batch. Never run them one at a time.
- **Never auto-fix** — this skill reports and decides. Fixing is done by the executor or the user.
- **Never skip without noting** — every skipped subagent must appear in the SKIPPED section with a reason.
- **No partial summaries** — do not output the summary until all subagent reports are in hand.
