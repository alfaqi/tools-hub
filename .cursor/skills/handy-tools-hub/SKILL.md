---
name: handy-tools-hub
description: >-
  Applies Tools Hub workflows—issue/branch naming, adding tools via registry.ts,
  apps/web layout, and npm verify steps. Use when working in handy-tools-hub or apps/web.
---

# Tools Hub

Edit this file (machine config under `.cursor/`) when project workflows change.

## Feature workflow

Do these steps for each change. Do not wait for the user to ask again for the issue, branch, commit, or push.

1. **Issue** — Create a GitHub issue in the browser. Do not use `gh`. Stop and ask if login is needed.
2. **Branch** — From `main`: `{issue-number}-{short-slug}`.
3. **Implement** — Small diff; match existing patterns.
4. **Verify** — `npm run build`, `npm test`; browser check for UI changes.
5. **Commit and push** — Commit on that branch and push it. Open a pull request only when the user asks.

## Add a tool

1. `apps/web/src/tools/<name>/page.tsx` (default export, `"use client"` when interactive).
2. `apps/web/src/app/<name>/page.tsx` re-export plus `metadata.title`.
3. Entry in `apps/web/src/tools/registry.ts` (path, name, description, icon).
4. Privacy copy: runs **in the browser**, **not sent or saved** when accurate for that tool.

## Layout

| Area | Path |
|------|------|
| Root layout, metadata | `apps/web/src/app/layout.tsx` |
| Shell, nav, title | `apps/web/src/layouts/app-shell.tsx` |
| Routes | `apps/web/src/app/**/page.tsx` |
| Favicon | `apps/web/public/` |
| UI | `apps/web/src/components/ui/` |

## Commands

From repo root: `npm install`, `npm run dev`, `npm test`, `npm run build` (Node.js 22.22+). Dev server: http://localhost:3000.

## Custom workflows

Fill in below when needed.

### Before starting work

- Create the GitHub issue, then branch from `main` as `{issue-number}-{short-slug}`.

### Definition of done

- The change is verified, committed, and pushed on the issue branch.

### PR description template

- Summary of the change
- How it was verified
