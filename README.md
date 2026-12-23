# KYRONIQ · Homepage concept

[Open the website](https://badcool-dev.github.io/kyroniq-web/)

Independent design concept by Baljeet Singh. For the official product, visit [KYRONIQ](https://kyroniq.ai/en-us/).

V13 includes English, Greek and Bulgarian versions, the product tour, workflow simulator, integration explorer and ROI calculator. Approval and deployment controls use sample data.

## Preview and build

The site in `docs/` is ready to serve. For a local preview run `python -m http.server 4173 --bind 127.0.0.1 --directory docs` and open [localhost](http://127.0.0.1:4173/).

Edit the static website in `docs/` and React controls in `controls.tsx`. Run `npm ci`, then `npm run build` to regenerate the controls. Keep the installed Liquid Glass components unchanged. GitHub Pages serves the main branch from `docs/`.

Brand assets and product screenshots belong to their respective owners. Third-party notices are included alongside the code and assets.
