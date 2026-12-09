# public — Static Micro-Sites, Assets & Submodules

One job: host static assets (`CNAME`, `404.html`, images, fonts, 3D models, videos), standalone static pages, and mounted git submodules copied directly into `dist/`.

## Inputs
- Reference (every run): `../CONTEXT.md`
- Working (this run): `../.gitmodules`
- Working (this run): `CNAME`
- Working (this run): `404.html`

Do NOT load: `../dist/` or modify files inside pinned submodule checkouts (`dodgeball-plays/`, `dodgeball-play-notation/`, `svhapes/`) as part of parent-repo changes.

## Process
1. Preserve `CNAME` (`iamnotsam.com`) and `404.html` SPA fallback behavior.
2. Treat `dodgeball-plays/`, `dodgeball-play-notation/`, and `svhapes/` as external git submodules; make changes in their upstream repositories and update submodule pointers explicitly when intended.
3. Keep static micro-site asset paths relative to their mount prefix so GitHub Pages serves them cleanly.

## Outputs
- Static assets and micro-sites under `public/`

## Check
`npm run build` completes cleanly and any modified micro-site loads without 404s under `npm run preview` (and passes `../tests/callbook.browser.test.cjs` when touching `callbook/`).
