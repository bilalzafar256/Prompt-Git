---
name: sync-docs
description: Keeps the docs/ folder in sync with code changes. Use this skill whenever code is added, modified, or deleted — including new API routes, Server Actions, components, database schema, environment variables, AI features, auth flows, tests, or structural refactors. Also triggers when the user says "sync docs", "update the docs", "docs are out of date", "keep docs updated", or anything similar. At the end of any meaningful coding task, offer to run this if you haven't already. The skill identifies exactly which docs are affected, reads them, and performs surgical edits — updating in place, appending new sections, or removing stale references. Never blanket-update every doc on a minor change.
---

# sync-docs

Keep `docs/` accurate. When code changes, some docs go stale — this skill finds the right ones and fixes them precisely.

## When you're invoked

You may be invoked in three ways:

1. **Explicit request** — user says "sync the docs", "update the docs", "docs are out of date", etc.
2. **After a code task** — you just finished adding/modifying/deleting code in this session and the user wants docs updated
3. **End of session** — user says "we're done, sync the docs before we wrap up"

The process is the same in all three cases. What differs is how you discover what changed (Step 1).

## Step 1: Identify what changed

Use the most precise signal available:

- **Files you edited this session**: You already know — list them directly and skip any shell commands.
- **Explicit user request with no session edits**: Run `git diff --name-only HEAD` and `git status --short`. If nothing uncommitted, check `git diff --name-only HEAD~1` for the last commit.
- **User describes a change verbally** ("I just added a payments module"): Ask for the relevant file paths, or scan recent modifications with:
  ```bash
  find . -newer docs/README.md -name "*.ts" -not -path "*/node_modules/*" -not -path "*/.git/*" | head -30
  ```

Produce a concrete list of changed paths before moving on.

## Step 2: Map changed files to affected docs

One change can affect multiple docs. One doc can be affected by multiple changes. Work through every changed path.

| Changed area | Affected doc(s) |
|---|---|
| `app/api/**`, `actions/**` | `docs/api.md` |
| `supabase/migrations/**`, `lib/db/**`, schema types | `docs/database.md` |
| `lib/auth/**`, `app/(auth)/**`, `middleware.ts` | `docs/auth.md` |
| `lib/ai/**`, `app/api/ai/**`, AI model/prompt changes | `docs/ai-features.md` |
| `components/**`, `app/**` (UI pages/layouts) | `docs/ui-components.md` |
| `.env.example`, new `process.env.` references | `docs/env-vars.md` |
| `vercel.json`, `.github/workflows/**` | `docs/deployment.md` |
| RLS policy changes, API key handling, security config | `docs/security.md` |
| `**/*.test.ts`, `**/*.spec.ts`, `playwright/**`, `vitest.config.*` | `docs/testing.md` |
| `package.json` (new/removed dependencies) | `docs/tech-stack.md` |
| New top-level folders, major structural moves | `docs/architecture.md` |
| Prompt versioning logic (`lib/versioning/**`, `app/prompts/**`) | `docs/prompt-versioning.md` |
| Significant new feature added (not a bug fix) | `docs/roadmap.md` |
| Major architectural decision made this session | `docs/decisions.md` |

If a changed file doesn't match any row, skip it — not every code change warrants a doc update.

## Step 3: Decide the update type per doc

Read the current state of each affected doc, then classify:

- **In-place update**: A section already covers this area. Edit it to reflect what changed — remove stale details, add new ones.
- **Append new section**: Entirely new functionality with no existing coverage. Add it in the right place following the doc's existing structure.
- **Remove**: Something was deleted. Remove or strike references to it. If the deletion is significant (e.g., a whole feature removed), add a brief note.

## Step 4: Make the edits

- **Match the existing style**: Each doc has a formatting convention. Follow it exactly — don't introduce new patterns or reformat unrelated sections.
- **Be concise**: Docs are orientation tools, not code mirrors. Capture the essential shape of something, not every detail.
- **Verify before writing**: Don't guess. If you're unsure about a detail, read the actual source file to confirm before documenting it.
- **Surgical scope**: Only touch sections related to the change. Don't clean up or reorganize the rest of the file.

### Per-doc format conventions

**`docs/api.md`** — each endpoint:
```
### `METHOD /path`
One-line description.
- **Auth:** Required / None / Service-role only
- **Rate limit:** N req/min per user (Upstash)
- **Body:** (TypeScript type in code block)
- **Response:** (shape or stream protocol)
```

**`docs/database.md`** — each table: purpose, key columns, RLS policy summary.

**`docs/env-vars.md`** — each variable: name, what it's for, where to get it, required vs optional.

**`docs/tech-stack.md`** — each dependency: name, version, why it was chosen.

**`docs/decisions.md`** — each ADR: context, decision, rationale, consequences.

## Step 5: Report what changed

After finishing, produce a short summary:

```
Updated docs/:
- api.md — added POST /api/payments/checkout
- env-vars.md — added STRIPE_SECRET_KEY and STRIPE_WEBHOOK_SECRET
- database.md — added payments table with RLS policy
```

One line per doc. If nothing needed updating, say "docs already up to date."

## Boundaries

- Don't update `docs/README.md` unless you added or removed a whole doc file
- Don't update `docs/roadmap.md` for bug fixes or minor changes — meaningful new features only
- Don't update `docs/decisions.md` unless a genuine architectural decision was made
- Don't regenerate from scratch — always start from the existing doc content
- Don't speculate about future behavior or add placeholder sections
