# src — React Portfolio Application

One job: implement routes, 3D scenes, promos, experiments, client prototypes, and structured content data for `iamnotsam.com`.

## Inputs
- Reference (every run): `../CONTEXT.md`
- Working (this run): `../package.json`
- Working (this run): `App.jsx`
- Working (this run): `data/projects.js`

Do NOT load: `../dist/`, `../node_modules/`, or external submodule trees under `../public/`.

## Process
1. Register new routes in `App.jsx` and keep portfolio entries, blog posts, and experiments in `data/projects.js`, `data/posts.js`, and `data/experiments.js`.
2. Place shared/page components in `components/`, interactive demos in `components/experiments/`, and client prototypes in `components/clients/`.
3. Verify no route collides with static directories mounted in `../public/`.
4. Run `npm run lint` and `npm run build` from the repository root.

## Outputs
- Source modules in `src/` (`App.jsx`, `components/`, `data/`, `utils/`, `index.css`)

## Check
`npm run lint` passes with zero errors and `npm run build` succeeds cleanly.
