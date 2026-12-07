# tests — Browser Verification

One job: run Playwright end-to-end checks verifying live rendering, responsive viewports, and zero console/network errors on hosted micro-sites.

## Inputs
- Reference (every run): `../CONTEXT.md`
- Working (this run): `callbook.browser.test.cjs`

Do NOT load: `../dist/` build output directly into source edits.

## Process
1. Serve the target site locally (default expected URL for Callbook is `http://127.0.0.1:8775/callbook/`, override with `CALLBOOK_URL`).
2. Run `node tests/callbook.browser.test.cjs` (optionally set `PLAYWRIGHT_PATH` and `CHECK_BUILDER=1`).
3. Keep assertions covering console/page errors, HTTP >= 400 responses, and horizontal overflow across responsive viewports.

## Outputs
- Test scripts in `tests/` (screenshots written to `/tmp/` during runs, never committed)

## Check
`node tests/callbook.browser.test.cjs` prints PASS and exits 0 with zero browser or network errors.
