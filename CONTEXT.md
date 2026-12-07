# storypixel.github.io — Workspace Context

Personal portfolio site hosted at `https://iamnotsam.com` using Vite 7, React 19, React Three Fiber + drei, Framer Motion, Lenis, and React Router, plus static micro-sites and three git submodules under `public/`.

## Architecture

- **SPA (`src/`, `index.html`, `vite.config.js`):** interactive portfolio, 3D hero/phone views, project promos, experiment demos, thoughts/posts, and client prototypes.
- **Static & Submodules (`public/`):** copied verbatim into `dist/` on build. Three directories are external git submodules declared in `.gitmodules`: `public/dodgeball-plays`, `public/dodgeball-play-notation`, and `public/svhapes`.
- **Deployment:** `.github/workflows/deploy.yml` builds and deploys automatically on pushes to `master`. `npm run build` also duplicates `dist/index.html` to `dist/calcuweight/index.html`.
- **Verification note:** `dist/` is gitignored build output and `public/svhapes/` is an external submodule (whose archived task doc references the GitHub slug `storypixel/chia` under `## Inputs`), so link verification uses `--skip dist --skip svhapes`.

## Commands

Run from the repository root:

```sh
npm install
npm run dev                                               # local Vite dev server
npm run lint                                              # eslint .
npm run build                                             # submodule init + vite build + calcuweight route copy
npm run preview                                           # preview dist/ locally
node tests/callbook.browser.test.cjs                      # Playwright check (set CALLBOOK_URL if not :8775)
python3 -I _tools/links.py --skip dist --skip svhapes     # verify ICM links (0 broken)
```

## Subsystems

- [src/CONTEXT.md](src/CONTEXT.md) — React application, components, and data modules
- [public/CONTEXT.md](public/CONTEXT.md) — static micro-sites, assets, and pinned git submodules
- [tests/CONTEXT.md](tests/CONTEXT.md) — Playwright browser checks

## Check

1. `npm run lint` and `npm run build` exit 0 cleanly (without committing gitignored `dist/`).
2. `python3 -I _tools/links.py --skip dist --skip svhapes` exits 0 with 0 broken links.
