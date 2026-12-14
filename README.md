# agent.fun

A playable guide to AI agent workflows and prompt-engineering techniques.
Explore 15 agent skills and 22 prompt techniques through original exercises,
editable prompt templates, workflow puzzles and a parallel-dispatch simulator.

## Run locally

Requires Node.js 22.12+ or a compatible newer release.

```sh
npm ci
npm run dev -- --host 127.0.0.1 --port 4173
```

Open http://127.0.0.1:4173. The site does not require accounts, API keys or a
backend. Inputs remain in browser memory; clipboard access occurs only when
you press a copy button. Editable drafts survive navigation within the open
page, but are cleared by a full reload or closing the tab.

## Check

```sh
npm run typecheck
npm run lint
npm run test -- --run
npm run build
npx playwright install chromium
npm run test:e2e
```

Browser tests exercise every activity on desktop and mobile, filter and route
state, real clipboard operations and failure handling, keyboard interaction,
reduced motion, layout overflow and automated accessibility checks on each
interaction family.

## Deploy

The site is hosted at https://sameerkhan116.github.io/agents-website/.
Pushes to `main` run the native checks, build and deploy to GitHub Pages through
`.github/workflows/deploy.yml`. Select **GitHub Actions** as the Pages source
in the repository settings.

The deployment build sets Vite's base to the repository name. To reproduce it:

```sh
npm run build -- --base=/agents-website/
```

For another static host, publish `dist/` after building with the appropriate
base path. Hash-based routes support direct experiment links and browser
history without a server-side SPA rewrite. Fonts load from Google Fonts, with local sans-serif
fallbacks; the exercises themselves make no network or model calls.

## Content and attribution

The source inventory was captured independently from:

- [Jesse Vincent's Superpowers](https://github.com/obra/superpowers), commit
  `522986dabe61efd8bee711a6ffe30df679cf6195`: 15 `skills/*/SKILL.md` entries.
  [Upstream MIT license](https://github.com/obra/superpowers/blob/522986dabe61efd8bee711a6ffe30df679cf6195/LICENSE).
- [Nir Diamant's Prompt Engineering](https://github.com/NirDiamant/Prompt_Engineering),
  commit `cf3946445a66d86be4638e252ee3e63635c03172`: 22 technique notebooks.
  [Upstream custom license](https://github.com/NirDiamant/Prompt_Engineering/blob/cf3946445a66d86be4638e252ee3e63635c03172/LICENSE).

The explanations, example prompts, fictional scenarios and SVG illustrations
are independently authored, not imported notebook text or model outputs.
Each experiment links to its original skill or lesson. Learner-facing
categories are editorial; upstream grouping and filenames remain searchable.
This project is not affiliated with or endorsed by the source authors or
Neal.fun.

The Prompt Engineering repository restricts commercial reuse of its material
and adaptations without prior written permission. Attribution alone does not
grant commercial rights. Before publishing adaptations, confirm intended use,
obtain any required permission, credit the author, link the source and identify
changes. Preserve upstream notices when reusing substantial MIT-licensed
material. Independent authorship is not a blanket legal clearance.

Exercises demonstrate ideas using authored fixtures. They do not predict model
quality, expose private reasoning, execute Git commands, run agents, or provide
production security controls. Schedule durations are invented time units.

## Content structure

`src/data/catalog.ts` defines the source mapping and discovery metadata.
`src/data/activities.ts` defines the original activities. Each entry must have a
corresponding activity and belong to the independently captured inventory in
`src/data/source-inventory.json`. Focused tests reject missing or inert activity
definitions. Shared interaction components live in `src/components/`.
