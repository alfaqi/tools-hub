# Tools Hub

A collection of small tools in one web app, built with Next.js, React, TypeScript, Tailwind CSS, and shadcn/ui.

| Route                 | Tool                                                        |
| --------------------- | ----------------------------------------------------------- |
| `/simple-text-diff`   | [Simple Text Diff](apps/web/src/tools/simple-text-diff)           |
| `/password-generator` | [Password Generator](apps/web/src/tools/password-generator)       |
| `/xfa-extractor`      | [XFA PDF Extractor](apps/web/src/tools/xfa-extractor)             |

The password generator, simple text diff, and XFA extractor run entirely in the browser.

## Getting started

Requires Node.js 22.22 or newer.

```bash
npm install
npm run dev      # http://localhost:3000
npm test         # unit tests
npm run build    # production build into apps/web/.next
npm start        # serve the production build
```

## Structure

This is an npm workspaces monorepo. A backend (Express or NestJS) can be added later as `apps/api`.

```
apps/web/src/
├── app/             Next.js App Router (routes, layout, metadata)
├── components/ui/   shadcn/ui components
├── hooks/  lib/     shared code
├── layouts/         header, navigation, theme toggle
└── tools/
    ├── registry.ts  list of tools; drives navigation and the home page
    └── <tool>/      page.tsx plus the tool's own components and logic
```

## Adding a tool

1. Create `apps/web/src/tools/<name>/page.tsx` with a default-exported client component.
2. Add a route at `apps/web/src/app/<name>/page.tsx` that re-exports it (and sets metadata).
3. Add an entry to `apps/web/src/tools/registry.ts`.

## Deployment

Build with `npm run build`, then run `npm start` (or deploy the Next.js app to a host that supports the App Router).
