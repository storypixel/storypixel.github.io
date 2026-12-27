# Glossary — DBN (Dodgeball Notation)

Every DBN token and what it maps to. The authoritative spec is
[`NOTATION.md`](NOTATION.md) in this repository; this is the quick lookup.

## Court & destinations

| Term | Meaning |
|------|---------|
| **lane** | the column a player starts in — `U4`'s lane is the 4th from our left. The outside lanes sit close to the sidelines; lane-relative moves keep the column. |
| **`huddle`** | how you write the **parley**: the ball-holders gather shoulder to shoulder in one row, in the middle, just forward of their own back line, to hear the call. One player alone (`U4-huddle`) takes the middle. |
| **`line`** | at the center line (attack/grab position), your side of it. |
| **`mid`** | throwing range, stepped up. |
| **`half`** | stepped up about halfway, to press or counter. |
| **`deep`** | fallen back after an attack. Same spot as `half`, reached from the other direction. |
| **`back`** | your own back line — where everyone starts. |
| **bare number** | exact depth in your own lane: `U5-68` → (lane-x, 68). |
| **`(x,y)` escape** | a fixed point in the engine's 0–100 space, e.g. `U4-(48,65)`. |
| **`file`+`rank`** | legacy squares (`f6`) still parse. |

## Words used in the plays

| Word | Meaning |
|------|---------|
| **parley** | the gathering before a set attack, where the call and target are given. Written `huddle`. |
| **holder** | a player with a ball. |
| **take the line** | move up to the center line to attack. |
| **press** | step up together on defense while they fall back. |
| **fall back** | move away from the center line. (Some players say regress.) |
| **counter** | throw at someone who has just thrown. |
| **pre-counter** | throw first, while they are still winding up. |
| **pump fake** | wind up without letting go, to pull a block or a dodge. |

## Pieces & groups

| Token | Meaning |
|-------|---------|
| `U1`…`Un` | US players, left → right **from our left**. `T1`…`Tn` THEM — numbered from **our** left too, not from theirs. The animator uses one shared lane map for both teams with no mirroring, so `T1` stands opposite `U1` on the same side of the court. Team size from setup (default 8; `[Players "10"]`). |
| `T2468` | a **group** — the digits fan one action across players 2, 4, 6, 8. A real roster number (`T10` in 10s) always wins over expansion. |
| `*` (suffix in DBF) | the player is **loaded**, e.g. `U1*`. |
| `bU` / `bT` / `bN` | a loose ball, owner = ours / theirs / neutral. |

## Setup

The default setup is **implied**: both teams close to their back lines, spread
across the full playable width, nobody loaded. State only the diff:

| Tag | Meaning |
|-----|---------|
| `[Balls "U:45 T:2468"]` | who starts loaded (digits per team; commas for 10+: `U:4,5,10`) |
| `[Setup "rush"]` | opening rush: no one loaded; our 3 balls on the line right, their 3 left |
| `DBF "U:… / T:… / B:…"` | full explicit setup (v0.1) for arbitrary positions; `[Balls]` overrides its flags |

Set offenses normally begin with the ball-holders at `huddle`, then send those
same holders to `line`: `U1458-huddle` followed by `U1458-line`. Players
without balls stay back. Defensive calls normally skip that parley, as does an
opening-rush play such as Pitch Back.

## Tags (metadata)

| Tag | Maps to |
|-----|---------|
| `[Play "…"]` | play name — the only required tag |
| `[Id "…"]` | stable id (else slugified from name) |
| `[Badge "…"]` | category tag |
| `[Call "…"]` | the captain's call — no escaped quotes needed, the renderer adds them. In `Kill left 2, 2` the first number is the target (their player, from our left) and the second is how many pump fakes come first |
| `[Desc "…"]` | description |
| `[Players "…"]` | team size for the implied setup (default 8) |

## Play prerequisites

These optional tags describe when to use a play, not which players to draw.
Counts use `4` (exact), `4+` (minimum), or `2-4` (inclusive range).

| Tag | Meaning |
|-----|---------|
| `[Ruleset "usad-foam-2026"]` | target ruleset ID, not automatic rules enforcement |
| `[AdaptedFrom "wdbf-cloth-2026"]` | source-format ID for an adaptation |
| `[RequiresPlayers "U:4+ T:1-6"]` | live players remaining, not roster size or player numbers |
| `[RequiresBalls "U:4 T:0-2"]` | counts of balls held by live players, not loose/retriever balls |
| `[PlayerAdvantage "us"]` | `us`, `them`, or `even` live-player advantage |
| `[Burden "them"]` | side required to throw, `us` or `them` |
| `[ThrowClock "3+"]` | minimum remaining seconds; exact/ranged decimals also work |
| `[Blocking "allowed"]` | `allowed` or `no-blocking` |
| `[OpponentState "retreating"]` | `holding`, `attacking`, or `retreating` (falling back) |

Omit unrestricted fields. All declared conditions must hold at entry.
See [exact semantics and checking API](NOTATION.md#play-conditions).

## Movetext — beats

```
<n>. {label} :dur  <action> <action> …
```

| Part | Meaning |
|------|---------|
| `<n>.` | beat number (a step in the animation) |
| `{label}` | optional caption shown under the court |
| `:dur` | optional duration in seconds (default `1.0`) |
| actions | space-separated; **simultaneous** within the beat |

Separate beats by newline or `;`.

## Action verbs

| Verb | Token | Meaning |
|------|-------|---------|
| run / move | `U3-line` / `U1458-huddle` / `U3-68` / `U3-(48,65)` | named formation/depth, exact depth in lane, or fixed point |
| grab (nearest) | `U9*` | pick up the nearest loose ball → loaded |
| grab (count) | `U9*2` | pick up the two nearest loose balls |
| grab (specific) | `U9*bU(88,50)` | pick up the named loose ball |
| run + grab | `U8-line*2` | move there and grab (two) in one beat |
| pass | `U8>U5` | hand/toss to a teammate |
| throw | `U1@T3` | throw at an opponent |
| fake | `U3?` / `U3?2` | pump-fake once / twice, no release |
| block | `T3#` | deflect an incoming throw with a held ball |
| catch | `T3^` | catch an incoming throw |
| dodge | `T3%` | evade an incoming throw |
| out | `T3X` | eliminated (not from a tracked throw) |
| return | `+U4` | a catch brings a teammate back in |

Everything distributes over a group (`T2468-line`, `U45?`, `U78*`) except
`@` throw and `>` pass — one thrower, one passer per token.

## Throw outcomes (suffix on the throw)

| Token | Result |
|-------|--------|
| `U1@T3!` | hit — T3 is out |
| `U1@T3^` | caught — **thrower U1 is out**, THEM returns one |
| `U1@T3%` | dodged — nobody out |
| `U1@T3#` | blocked — nobody out |

Omit the outcome and the throw counts as a hit, the same as `!`.

**Curves are automatic**: simultaneous throws at one target fan apart, a
dodged throw bows so the miss reads. Append `~<deg>` (signed) only to
override, e.g. `U6@T2!~-20`.
