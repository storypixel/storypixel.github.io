# DBN -- Dodgeball Notation (v0.2)

A compact, human-writable, machine-feedable notation for dodgeball plays, in
the spirit of chess algebraic notation. A play written in DBN compiles to the
play JSON the animator consumes, so anything you can write, the animator can
render -- and anyone can embed.

Two design rules, and they bind every future capability:

1. Borrowed from chess: **you write intent; the engine owns aesthetics.** The
   default setup is implied, positions are lane-relative words, and
   ball-flight curves are computed.
2. **No magic -- notation for literally everything.** Anything the animator can
   draw must be writable in DBN, and every named word's behavior must be
   specified in this document with exact semantics (a `huddle` is not "roughly
   a huddle"; it is the layout defined below). New engine abilities ship in
   three parts or not at all: the notation token, the spec entry here, and a
   test. If a behavior can't be written, overridden, or escaped by hand
   (`(x,y)` always works), it doesn't belong in the engine.

A full play is a handful of speakable lines:

```
[Play "Home"]
[Badge "defense"]
[Call "Home"]
[Balls "U:45 T:2468"]

1. {They bring it up to the line} :1  T2468-line T4?
2. {Home -- pre-counter beats their throw} :1  T4@U5% U5@T4!
```

Read it aloud and it's a coach talking: *"They bring two-four-six-eight to the
line, four pump-fakes. Four throws at our five -- dodged; five pre-counters
four. Out."*

---

## 1. The court

Top-down "chess diagram." THEM on top, US on the bottom, center line across
the middle.

- **Lanes.** Each player owns the column they start in: `U4`'s lane is the 4th
  from the left on our side. Lanes use the full playable width, with the first
  and last players close to their respective sidelines. They are parametric to
  team size (default 8 a side; set `[Players "10"]` for 10s).
- **Depths.** Five named depths, symmetric for both teams, each measured from
  that team's own point of view:

  | word | meaning | distance from center line |
  |------|---------|--------------------------|
  | `line` | up at the center line with a standard small margin -- the player circle (and a fully cocked pump-fake ball) always stays visibly behind the line | 8 |
  | `mid`  | throwing range, stepped up | 15 |
  | `half` | stepped up about halfway, to press or counter | 25 |
  | `deep` | fallen back after an attack | 25 |
  | `back` | own back line (the default start) | 45 |

  `half` and `deep` are the same spot reached from opposite directions. Write
  `half` when players step up to it and `deep` when they fall back to it.

- **Huddle.** `huddle` is how you write the **parley**, where the ball-holders
  gather to hear the call. It is a single shoulder-to-shoulder rank in the horizontal
  middle of a team's side, just forward of its own back line: the movers stand
  touching (one player diameter apart, a hair of daylight), in left-to-right
  order, centered on midcourt. A set offense gathers only its ball-holders
  there (`U1458-huddle`). Players without balls stay back. Defensive calls and
  the opening rush skip the parley. A LONE huddle
  mover (`U4-huddle`) takes the parley spot at midcourt -- the "player
  in the middle" position -- and its beat caption reads `to the middle`.

- **Group formations.** When several players move together to a named depth
  (`U1458-line`), they do NOT keep their starting lanes -- the group spreads
  evenly around midcourt, in left-to-right order (paths never cross), and how
  wide depends on the depth:
  - `line` (the attacking formation): MEDIUM spread, across the middle half of
    the width (25..75) -- different angles on the target, but close enough
    that teammates can protect the thrower after the release.
  - `mid` / `half` / `deep` / `back` (defensive postures): WIDE spread (10..90) --
    clearly wider than the attack so a counter throw can threaten only one
    holder, but not pinned to the sidelines.
  - `huddle`: shoulder-to-shoulder (see above).
  A lone mover (`U3-line`) goes straight down its own lane.
  **Players fall straight back:** a move to a DEEPER named depth keeps each
  player's current x -- you fall back from where you stood, you don't re-fan.
  Formations apply when a group advances (or gathers to the parley). Need
  bespoke spacing? Use the escapes below -- every formation the engine can
  draw is writable by hand.

- **Escapes**, rarely needed: a bare number is an exact depth in your own lane
  (`U5-68`), and `(x,y)` is a fixed point in the animator's 0..100 space
  (`U4-(48,65)`), x left to right, y 0 = their back line, 100 = ours.

## 2. Pieces

- **US players** `U1`...`Un` left to right; **THEM players** `T1`...`Tn`, also
  numbered from OUR left, so `T1` stands opposite `U1`.
- **Groups**: run player digits together to fan one action across them --
  `T2468-line`, `U45?`, `U78-line`. (A number that names a real roster player,
  like `T10` in a 10-a-side play, is always that single player.)

## 3. Setup -- usually one tag, sometimes zero

The default needs no writing at all: both teams on their back lines, one per
lane, no balls held.

- `[Balls "U:45 T:2468"]` -- who starts loaded. Digits per team; use commas for
  double-digit rosters (`U:4,5,10`).
- `[Setup "rush"]` -- the opening-rush position: nobody holds; three of our
  balls sit on the center line right, three of theirs left.
- `DBF "U:... / T:... / B:..."` -- the full explicit setup string (v0.1) still
  parses, for arbitrary mid-game positions. `[Balls]` overrides its held-ball
  flags if both are present.

## 4. Actions -- the move vocabulary

One token per action; the verb is a single symbol.

| verb | token | meaning |
|------|-------|---------|
| run | `U3-line` / `U1458-huddle` / `U3-68` / `U3-(48,65)` | move (named formation/depth, exact depth in lane, fixed point) |
| grab | `U9*` / `U9*2` | pick up the nearest loose ball / the two nearest |
| run + grab | `U8-line*2` | move there and grab in one beat |
| pass | `U8>U5` | toss to a teammate |
| throw | `U1@T3` | throw at T3 (outcome suffix below) |
| fake | `U3?` / `U3?2` | pump-fake once / twice in the beat, no release (any count works) |
| block | `T3#` | deflect an incoming throw with a held ball |
| catch | `T3^` | catch an incoming throw |
| dodge | `T3%` | evade an incoming throw |
| out | `T3X` | eliminated (any reason not from a tracked throw) |
| return | `+U4` | a catch brings a teammate back in |

All of these distribute over groups except `@` and `>` (one thrower, one
passer per token). `U9*bU(88,50)` still grabs one specific ball when nearest
isn't what you mean.

### Throw outcomes (suffix on the throw)

A throw with no suffix counts as a hit. Write the `!` anyway so the reader knows
you meant it.

| suffix | token | result |
|--------|-------|--------|
| hit | `U1@T3!` | connects -- T3 is out |
| caught | `U1@T3^` | T3 catches -- thrower U1 is out, THEM returns one |
| dodged | `U1@T3%` | T3 evades -- nobody out |
| blocked | `U1@T3#` | T3 blocks with a ball -- nobody out |

**Dodges are visible.** A dodged ball (`%`) overshoots straight through where
the target stood and keeps going, while the target sidesteps about a
player-width and settles back -- the miss reads BEFORE any counter fires.

**Curves are automatic.** Simultaneous throws at one target fan apart so both
balls read; a dodged throw bows so the miss reads. Append `~<deg>` only to
override the engine's choice (`U6@T2!~-20`).

## 5. Movetext -- the beats

Numbered like chess moves; each number is a **beat** and actions inside a beat
are **simultaneous**. Optional `{label}` (shown under the court) and `:dur`
seconds (default 1).

```
<n>. {label} :dur  <action> <action> ...
```

**Beat captions.** Each beat also compiles a terse `summary` string derived
strictly from its actions -- `to the line`, `1 pump fake`, `throw at 5` --
joined with a centered-dot separator (Unicode U+00B7) when a beat mixes kinds.
For example, `to the line [dot] grab` represents the displayed mixed summary.
Named-formation moves use the formation word (`huddle` maps to
`parley: call play and choose target`, `half` maps to `to halfway`, `back` maps
to `fall back`); moves to exact
depths or `(x,y)` points summarize as `move`. The widget shows these as
numbered STATES in a plain text strip above the court: `1. starting position`
before anything runs, then `2. parley: call play and choose target`,
`3. to the line`, ... as each beat plays or lands. The `{label}` stays the long,
human-authored form; hand-written play JSON can set `summary` on any step
directly.

## 6. Worked example -- the opening rush

Note the rush is written as LONE movers (`U7-line U8-line`), not a group
(`U78-line`): rushers are fetching balls down their own lanes, not forming an
attack, so the group spread must not apply. After the grab they fall back
straight home (`U78-deep`, then `U78-back`).

```
[Play "Pitch Back"]
[Badge "opening rush"]
[Call "Pitch back"]
[Setup "rush"]

1. {Rush -- the two on the right grab our three (2 + 1)} :1.3  U7-line U8-line U8*2 U7* T1-line T2-line T1*2 T2*
2. {Pitch back -- rushers fall back as the attacker steps up} :0.9  U8>U5 U78-deep U5-68 T12-deep
3. {Free look -- hit a rusher falling back} :1  U5@T2! U78-back T12-back
```

## 7. Tags

`[Play "..."]` is the only required tag. `[Id]` is derived from the name
(slugified) unless you set it. `[Call "Home"]` needs no escaped quotes -- a
call is something you shout, so the renderer adds them. `[Badge]`, `[Desc]`,
`[Players]`, `[Balls]`, `[Setup]` as above.

**Numbers in a call.** In a call like `Kill left 2, 2`, the first number is the
target (their player, counted from our left) and the second is how many pump
fakes come before the throw. So `Inside 5, 1` means throw at their 5 after one
fake, which the beats write as `U1458?` then `U4@T5! U5@T5!`. A named defensive
call (`Home, Dana`) names our thrower instead, because numbers count their line.
The call is only text: the parser does not check it against the beats, so make
them agree.

### Play conditions

Conditions say when a play is usable. They do not change the illustrated
setup or the actions. In particular, `[Players "8"]` draws eight per side;
`[RequiresPlayers "U:4+"]` requires at least four live players on our side.
It does not require all eight to remain alive, or renumber the survivors.

```dbn
[Play "Cover and Retreat"]
[Players "6"]
[Ruleset "usad-foam-2026"]
[AdaptedFrom "british-cloth-5ball"]
[RequiresPlayers "U:4-6 T:1-6"]
[RequiresBalls "U:4 T:0-2"]
[Burden "us"]
[ThrowClock "3+"]
[Blocking "allowed"]
[OpponentState "holding"]
[Balls "U:2346 T:15"]

1. {Loaded players take the line} :1 U2346-line
2. {Two throw; two hold as cover} :1 U2@T5% U4@T5% U36?
3. {Throwers fall back under cover} :1 U24-back U36?
4. {Cover players fall back with their balls} :1 U36-back
```

This is an authored training adaptation, not an official named play or a
recorded team possession. The three-second threshold is an author-selected
entry condition, not an official throw-clock duration. It leaves time for
the illustrated advance and release. The source cover concept is from
[British Dodgeball coaching](https://britishdodgeball.org/dodgeball-tactics/).
A complete file is in `examples/conditions/cover-and-retreat.dbn`.
Existing eight-player plays and defaults are unchanged.

| Tag | Meaning and compiled field |
|-----|----------------------------|
| `[Ruleset "usad-foam-2026"]` | Target ruleset identifier, `play.ruleset` |
| `[AdaptedFrom "wdbf-cloth-2026"]` | Source-format identifier, `play.adaptedFrom`; provenance, not an alternative eligible ruleset |
| `[RequiresPlayers "U:4+ T:1-6"]` | Live players remaining, `play.conditions.livePlayers.us/them` |
| `[RequiresBalls "U:4 T:0-2"]` | Balls currently held by live players on each team, `play.conditions.balls.us/them` |
| `[PlayerAdvantage "us"]` | Which team has more live players: `us`, `them`, or `even`; `conditions.playerAdvantage` |
| `[Burden "them"]` | Which team must throw: `us` or `them`; `conditions.burden` |
| `[ThrowClock "3+"]` | Remaining throw-clock seconds at entry, `conditions.throwClock` |
| `[Blocking "allowed"]` | `allowed` or `no-blocking`; `conditions.blocking` |
| `[OpponentState "retreating"]` | Opponent trigger: `holding`, `attacking`, or `retreating`; `conditions.opponentState` |

All tags are optional. Omitted fields mean unrestricted, not zero. Conditions
combine with AND. Tag names, enum values, and ruleset IDs are case-insensitive;
IDs compile to lowercase and use hyphen-separated ASCII letters/digits.
IDs are open labels, not a built-in registry: an event-specific ID is valid.
Include a version/year when rules change. Adaptation provenance alone does not
impose a target ruleset requirement.

Counts are whole numbers: `4` means exactly four, `4+` means at least four,
and `2-4` means two through four inclusive. Player bounds start at 1; ball
bounds may be 0. A team tag may contain `U:...`, `T:...`, or both, separated
by whitespace. Here `U:4` is a count, unlike `[Balls "U:4"]`, which names
player 4. Clock bounds also accept fractional seconds, such as `1.5-3`.
Ranges compile to `{ min: number, max: number | null }`; `null` is unbounded.
Values above `Number.MAX_SAFE_INTEGER`, reversed ranges, unknown enum values,
duplicate condition tags/teams, and impossible player-advantage ranges fail
with a DBN parse error. Older unrelated metadata behavior is unchanged.

Opponent states describe the opponent or group the play targets: `holding`
means retaining a ball without starting an attack; `attacking` means advancing
or throwing; `retreating` means falling back after an attack.
The caller supplies this observation. These are entry conditions, not claims
that every opponent must stay in that state throughout the animation.

**Scope of checking.** Counts alone do not guarantee that four distinct
players hold the four balls or can fill the required roles. Held-ball counts
exclude loose balls and retriever-held balls, so they are not a substitute for
official burden possession. Ruleset tags do not enforce roster caps, set ball
counts, alter the court, calculate burden, or certify legal choreography.
Apply the event's rules and supply its current burden and phase. USA and WDBF
remain separate labels; the checker does not equate them. Official references:
[USA rules](https://usadodgeball.com/rules), [WDBF rules](https://worlddodgeballfederation.com/rules/).

The checker does not guess conditions from the diagram, derive the throw clock
from animation durations, or track live conditions beat by beat. Recheck when
players, balls, phase or trigger change. Existing plays with no tags compile
to the same JSON as before (no empty `conditions` object).

## 8. Compiling and embedding

`DBN.parse(text)` returns the play object the engine eats:

```js
const play = DBN.parse(dbnString);
DodgeballPlay.mount(el, play, { autoplay: true });
```

Check a parsed play against an explicit live-game snapshot:

```js
const result = DBN.checkConditions(play, {
  ruleset: "usad-foam-2026",
  livePlayers: { us: 4, them: 2 },
  balls: { us: 4, them: 2 },
  burden: "us",
  throwClock: 3,
  blocking: "allowed",
  opponentState: "holding"
});
// { matches: true, unmet: [], unknown: [] }
```

`matches` is `false` when any known condition fails, `null` when none fail but
required facts are missing, and `true` only when every declared condition is
satisfied. `unmet` and `unknown` contain field paths, e.g. `livePlayers.us` or
`burden`. Missing/`null` values are unknown. Malformed supplied values for
required fields throw; numeric strings are not counts. State live-player
counts may be zero, even though a playable condition requires at least one.
Extra, unneeded snapshot fields are ignored. Neither argument is mutated.
No declared conditions means `true`, not a guarantee of legal or effective play.

The headless module exports `checkConditions(playOrText, state)` with the same
result. CLI `json` preserves the typed fields; `describe`, `show` and `validate`
display them. `validate` checks syntax, not live-state eligibility.

Or drop notation straight into a page -- `dbn.js` auto-mounts any
`data-db-play-dbn` element:

```html
<div data-db-play-dbn='
  [Play "Home"] [Balls "U:45 T:2468"]
  1. {They bring it up} T2468-line T4?
  2. {Pre-counter} T4@U5% U5@T4!
'></div>
<script src="play-animator.js"></script>
<script src="dbn.js"></script>
```

## 9. Grammar (EBNF sketch)

```
play      := { tag } [ dbf ] { beat }
tag       := "[" WORD STRING "]"
dbf       := "DBF" STRING
beat      := INT "." [ label ] [ ":" NUMBER ] { action }
label     := "{" TEXT "}"
action    := actors ( run | grab | pass | throw | fake | block | catch | dodge | out )
           | "+" player
fake      := "?" [ COUNT ]
block     := "#"
catch     := "^"
dodge     := "%"
out       := "X"
actors    := ("U"|"T") DIGITS          (digits fan to a group when not a roster number)
run       := "-" dest [ "*" [COUNT] ]
dest      := "huddle" | "line" | "mid" | "half" | "deep" | "back" | NUMBER | "(" NUMBER "," NUMBER ")" | FILE RANK
grab      := "*" [ COUNT | ball ]
pass      := ">" player
throw     := "@" player [ outcome ] [ "~" SIGNED_INT ]
outcome   := "!" | "^" | "%" | "#"
player    := ("U"|"T") INT
ball      := ("bU"|"bT"|"bN") square
```

---

**Status:** v0.2. Everything v0.1 accepted -- explicit `DBF` setups, raw
`(x,y)` moves, `file+rank` squares, per-player tokens, manual `~deg` curves --
still parses. v0.2 is a strict superset that makes the elegant form the short
form.
