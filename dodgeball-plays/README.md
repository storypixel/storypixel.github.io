# Dodgeball Play Animator

Animated, overhead **chess-diagram** view of dodgeball plays. Built for the
TPSL "Dodging All Night, All Summer" team — each team call is rendered as a
self-contained, looping animation on a top-down court (THEM on top, US on the
bottom, center line across the middle).

One engine, mounted as many times as you like: a full standalone app **and**
embeddable inline "insets" inside any page.

## Run it

The gallery is static. Serve this checkout and the sibling
`dodgeball-play-notation` checkout from their common parent so the gallery
can load `/dodgeball-play-notation/examples/*.dbn`. From this checkout:

```bash
python3 -m http.server 8777 --bind 127.0.0.1 --directory ..
# open http://localhost:8777/dodgeball-play-animator/
```

Run the notation tests with `node test-dbn.js`.

## Files

| File | What |
|------|------|
| `play-animator.js` | The engine. `DodgeballPlay.mount(el, play, opts)` + auto-mounts any `<div data-db-play="id">`. Vanilla JS, injects its own CSS. SVG court, requestAnimationFrame tweening, throw arcs. |
| `dbn.js` | DBN notation compiler + auto-mount. `DBN.parse(text)` -> play object; auto-mounts any `<div data-db-play-dbn>`. See `NOTATION.md`. |
| `plays.js` | Hand-written plays as JavaScript data (`window.DB_PLAYS`), used by the `data-db-play` embed path and as the `test-dbn.js` fixture. The gallery renders `.dbn` files instead. |
| `index.html` | Standalone gallery app (fetches the canonical `.dbn` files). |
| `NOTATION.md` | The DBN spec. |
| `generate.html` + `server.js` + `gen-play.js` | Local authoring tool: plain-English description -> DBN (validated against `dbn.js`) -> copy-paste embed. Generation needs `GEMINI_API_KEY`. |
| `test-dbn.js` | `node test-dbn.js` — compiler tests. |

## Embed an inset

```html
<div data-db-play="kill-left"></div>
<script src="play-animator.js"></script>
<script src="plays.js"></script>
```

Use `data-autoplay` to play once and `data-speed="1.5"` to set the playback rate. For continuous playback, call `loop()` on the controller returned by `DodgeballPlay.mount()`.

## Authoring a play

A play is plain JSON. Coordinates: `x` left→right `0..100`, `y` depth
`0` (their back line) .. `50` (center) .. `100` (our back line). Players are
numbered `1` = far left.

```js
"kill-left": {
  id: "kill-left", name: "Kill Left", badge: "4-ball offense",
  call: '"Kill left on 3"',
  desc: "The two left-side throwers commit to the same target.",
  setup: {
    us:   [{ n:1, x:14, y:88, ball:true }, /* ... */],
    them: [{ n:1, x:14, y:12 }, /* ... */],
  },
  steps: [
    { label:"Set — fakes", dur:0.8, fakes:[{team:"us",n:3}] },
    { label:"Kill left on 3", dur:1.1,
      throws:[{ from:{team:"us",n:1}, to:{team:"them",n:3} }] },
  ],
}
```

Step actions: `moves` (glide to `to:[x,y]` by step end), `throws` (ball flies →
target eliminated), `passes` (hand a ball to a teammate), `fakes` (pump-fake
wiggle). Each accepts an optional `curve` for the throw arc.

## Source

Plays mirror the team playbook (`/dodging-playbook` on iamnotsam.com), which
auto-syncs from the shared Google Doc. The gallery reads the corresponding
notation files in `dodgeball-play-notation/examples/`.

Served on the site at `iamnotsam.com/dodgeball-plays/` (this repo is embedded
there as a git submodule).
