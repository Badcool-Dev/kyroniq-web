# KYRONIQ · Homepage concept V20

[Open the website](https://badcool-dev.github.io/kyroniq-web/)

Independent design concept by Baljeet Singh. For the official product, visit [KYRONIQ](https://kyroniq.ai/en-us/).

Explore 13 technical guides, six product modules and sample workflows in [English](https://badcool-dev.github.io/kyroniq-web/), [Greek](https://badcool-dev.github.io/kyroniq-web/?lang=el) or [Bulgarian](https://badcool-dev.github.io/kyroniq-web/?lang=bg). Main demo buttons open the existing company form. The planner, approval, model routing and deployment examples run locally. There are no pricing or savings estimates.

## Run locally

GitHub Pages serves `docs/` on the main branch. The checked-in preview can run with any static HTTP server. For example, run `python -m http.server 4173 --bind 127.0.0.1 --directory docs` and open [the preview](http://127.0.0.1:4173/).

## Build and verify

Use Node.js 24 and run `npm ci` once. The server only needs to serve static files.

| Command | Result |
| --- | --- |
| `npm run build` | Rebuilds the glass controls, styles and notices in `docs/` |
| `npm run check` | Checks TypeScript and runs offline DOM tests of the preview and packaged pages |
| `npm run stage` | Generates the three test pages in `out/staging/` using the current bundles |
| `npm run handoff` | Rebuilds, checks and packages `out/KYRONIQ-V20-<hash>.zip` with staging and production builds |

Use the [migration guide](MIGRATION.md) for staging, exact routes, acceptance checks and rollback. The build never uploads files. The archive is generated from current inputs so earlier assets on disk stay out of subsequent releases.

## Editing guide

| File | Responsibility |
| --- | --- |
| `docs/index.html` | Page structure, stylesheet cascade and deferred script order |
| `docs/site.js` | Language selection, URLs, translated text bindings and asset paths |
| `docs/content.js` | Homepage copy for all three languages |
| `docs/horizon.js` | Star field, horizon playback and motion preferences |
| `docs/topics.js`, `docs/guides.js` | Technical content, module images, official sources and the detail reader |
| `docs/app.js`, `docs/showcase.js` | Navigation, approvals, product tour and integration explorer |
| `docs/enterprise.js`, `docs/planner.js` | Solution examples, enterprise controls and the local demo brief |
| `components/header/PrimaryNav.tsx`, `docs/navigation.css` | Desktop toolbar, keyboard and pointer interactions, glass fallback and mobile transitions |
| `controls.tsx`, `build.mjs` | React integration and bundling. Keep `components/liquid-glass/` unchanged |
| `scripts/handoff.cjs`, `test/homepage.test.cjs` | Build and test the homepage package |

The desktop header uses [Liquid Glass UI's Button Group](https://github.com/bilalgursen/liquid-glass/blob/abf6129e6c55a6ebc569ea86c5a877a23ba138b3/src/components/liquid-glass/glass-button-group.tsx) from v3.4.25 under the existing MIT license. The pinned source in `components/header/` points its imports at the shared engine in `components/liquid-glass/`. Keep its version aligned with that engine. The toolbar reads labels and URLs from the native mobile links. Test both header layouts when adding a destination.

Commit regenerated bundles alongside changes to the React integration. Review publication changes in a local browser before updating the preview. Keep `out/` out of Git.

Brand assets and product screenshots belong to their respective owners. Third-party notices are included alongside the code and assets.
