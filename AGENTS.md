# storypixel.github.io

Sam Wilson's personal site (`iamnotsam.com`) — Vite + React + React Three Fiber portfolio plus hosted static micro-sites and embedded submodules under `public/`.

## Sources of truth

- [CONTEXT.md](CONTEXT.md) — stack, commands, submodule boundaries, and GitHub Pages deployment
- [README.md](README.md) — quickstart develop/build instructions

## Where things live

| Path | Role | Contract |
|---|---|---|
| `src/` | React app (`App.jsx`, `components/`, `data/`, `utils/`) | [CONTEXT.md](src/CONTEXT.md) |
| `public/` | Static micro-sites, assets, `CNAME`, `404.html`, and 3 git submodules | [CONTEXT.md](public/CONTEXT.md) |
| `tests/` | Playwright browser verification (`callbook.browser.test.cjs`) | [CONTEXT.md](tests/CONTEXT.md) |
| `docs/` | Feature orchestration notes (`docs/orchestration/utter-marketing-site/`) | — |
| `_tools/` | Workspace verification (`links.py`) | — |

## Route by task

| If you are | Read first |
|---|---|
| Editing React pages, 3D scene, client demos, or portfolio data | [src/CONTEXT.md](src/CONTEXT.md) |
| Adding or updating static micro-sites or submodule mounts | [public/CONTEXT.md](public/CONTEXT.md) |
| Running browser checks or verifying build/lint | [tests/CONTEXT.md](tests/CONTEXT.md) and [CONTEXT.md](CONTEXT.md) |

## Guardrails

- Pushes to `master` auto-deploy to GitHub Pages via `.github/workflows/deploy.yml`; never push without explicit authorization.
- Do not edit inside `public/dodgeball-plays`, `public/dodgeball-play-notation`, or `public/svhapes` from parent commits — those are pinned git submodules (`.gitmodules`); `dist/` is gitignored build output.
- Before finishing edits: update the affected CONTEXT.md if layout/contracts changed and run `python3 -I _tools/links.py --skip dist --skip svhapes` (0 broken).
