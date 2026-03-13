---
name: ticket-templates
description: Issue body templates for the ticket-creator agent. Provides structured formats for bug, feature, refactor, and tech-debt GitHub issues. Read this skill after classifying the issue type — use only the section that matches the type, ignore the others.
---

# Ticket Templates

Use the section matching the classified issue type. Fill each subsection with the content gathered from the user and from reading the codebase. Replace all placeholder text in `_italics_`.

---

## Bug

```markdown
## Description
_What is broken. One or two sentences stating the problem clearly — avoid diagnosis here._

## Steps to Reproduce
1. _First step_
2. _Second step_
3. _Continue until the bug manifests_

## Expected Behavior
_What should happen when following the steps above._

## Actual Behavior
_What actually happens. Include error messages, status codes, or visible symptoms verbatim._

## Code References
_Relevant file paths, line numbers, function names, or stack trace excerpts that help locate the bug._

## Environment
_Runtime version, framework version, OS, or any other context needed to reproduce. Omit if not relevant._
```

---

## Feature

```markdown
## Goal
_What this feature enables and why it matters. One or two sentences from the user's perspective._

## Acceptance Criteria
- [ ] _Condition that must be true for this feature to be considered done_
- [ ] _Add one item per distinct, testable outcome_

## Technical Notes
_Relevant architectural constraints, patterns to follow, or areas of the codebase this touches. Leave blank if unknown._

## Code References
_Existing files, components, or services this feature builds on or extends._
```

---

## Refactor

```markdown
## Current State
_Describe what exists today and why it is problematic (e.g., hard to test, violates a boundary, duplicated logic)._

## Desired State
_Describe what the code should look like after the refactor. Focus on structure and behavior, not implementation details._

## Motivation
_Why this refactor is happening now. What pain does it address, or what future work does it unblock._

## Affected Files
_List the files or modules that will change. Be as specific as possible._
```

---

## Tech-debt

```markdown
## Description
_What the debt is. Name the specific shortcut, workaround, or degradation._

## Impact
_What it costs to leave it as-is: fragility, slower velocity, elevated risk, poor developer experience, etc._

## Suggested Approach
_How the debt should be addressed. High-level is fine if the full solution is not yet known._

## Priority Justification
_Why this debt item deserves attention now over other items. Reference incidents, blocked work, or risk signals._
```
