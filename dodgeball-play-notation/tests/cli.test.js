// CLI smoke tests — the agent authoring loop must keep working.
"use strict";
const { execFileSync } = require("child_process");
const path = require("path");
const assert = require("assert");

const CLI = path.join(__dirname, "..", "bin", "dbn.js");
const run = (args, input) =>
  execFileSync("node", [CLI, ...args], { input, encoding: "utf8", stdio: ["pipe", "pipe", "pipe"] });
const runFail = (args, input) => {
  try { execFileSync("node", [CLI, ...args], { input, encoding: "utf8", stdio: ["pipe", "pipe", "pipe"] }); return null; }
  catch (e) { return e; }
};

let pass = 0;
const ok = (cond, msg) => { assert.ok(cond, msg); console.log("  ✓ " + msg); pass++; };

ok(run(["examples"]).includes("kill-left"), "examples lists bundled plays");
ok(run(["validate", "kill-left"]).includes("valid"), "validate accepts a good play");
ok(runFail(["validate", "-"], '[Play "X"]\n1. {b} U9@Z9!\n') !== null, "validate exits non-zero on a bad play");

const show = run(["show", "kill-left"]);
ok(/Beat 1\/4/.test(show) && show.includes("pump-fake"), "show renders beats + actions");
ok(/\bx\b/.test(show.split("Beat 4")[1] || ""), "show marks an out player (x) after the throw");

ok(run(["describe", "away"]).includes("throws at us 2"), "describe summarizes throws in words");

// the read-back must say where players really go: an agent checks its play by
// reading these words, so "to the line" for a retreat hides a wrong play
const says = (id, line, msg) => ok(run(["describe", id]).includes("- " + line + "\n"), msg);
says("away", "them 2,4,6 step up to the line", "describe says when attackers take the line");
says("away", "us 4,5,6 step up about halfway", "describe says when our holders press halfway");
says("away", "them 2,4,6 fall back about halfway", "describe says when attackers fall back");
says("kill-left", "us 3,4,5,6 gather in the parley", "describe names the parley");
says("middle", "us 4 takes the middle", "describe names the lone player in the middle");
says("pitch-back", "us 5 steps up to throwing range", "describe reads a bare-number depth in words");
says("pitch-back", "us 7,8 fall back to their back line", "describe says when players go home");
says("pitch-back", "us 8 grabs 2 balls", "describe counts the balls a player grabs");
const odd = run(["describe", "-"], '[Play "X"]\n1. U1-line U2-(48,62)\n2. T3# T4^ T5% T6X\n3. +T6 U1-line\n');
ok(odd.includes("us 2 steps up to (48, 62)"), "describe gives a fixed point as its position");
ok(["them 3 blocks", "them 4 catches", "them 5 dodges", "them 6 is out"].every((w) => odd.includes("- " + w + "\n")),
  "describe reports standalone blocks, catches, dodges and outs");
ok(odd.includes("- them 6 comes back in\n") && odd.includes("- us 1 stays at the line\n"), "describe reports returns and players who hold position");
ok(!/U\d.*blocks/.test(run(["describe", "-"], '[Play "X"] [Balls "U:1"]\n1. U1@T3#\n')) &&
  (run(["describe", "-"], '[Play "X"] [Balls "U:1"]\n1. U1@T3#\n').match(/block/g) || []).length === 1,
  "a throw's own outcome is reported once, not twice");

// the authoring loop: scaffold on stdout must itself be a valid play
const scaffold = run(["new", "Loop Test"]);
ok(scaffold.trim().startsWith("[Play"), "new writes a clean play to stdout");
ok(run(["validate", "-"], scaffold).includes("valid"), "the scaffold round-trips through validate");
ok(run(["describe", "-"], scaffold).includes("pump-fake"), "the scaffold describes cleanly");

ok(run(["link", "kill-left"]).startsWith("https://iamnotsam.com/"), "link emits a live preview URL");

const conditions = `[Play "Condition test"]
[Ruleset "usad-foam-2026"] [AdaptedFrom "wdbf-cloth-2026"]
[RequiresPlayers "U:4+ T:1-6"] [RequiresBalls "U:4 T:0-2"]
[PlayerAdvantage "us"] [Burden "us"] [ThrowClock "3+"]
[Blocking "allowed"] [OpponentState "holding"]
1. U1?
`;
const description = run(["describe", "-"], conditions);
ok(description.includes("Requires live players: us 4+, them 1-6") &&
  description.includes("Requires held balls: us 4, them 0-2"), "describe shows typed player and ball requirements");
ok(description.includes("Ruleset: usad-foam-2026") && description.includes("Adapted from: wdbf-cloth-2026") &&
  description.includes("Player advantage: us") && description.includes("Burden: us") &&
  description.includes("Throw clock: 3+ seconds remaining") && description.includes("Blocking: allowed") &&
  description.includes("Opponent state: holding"), "describe shows ruleset and situation conditions");
ok(run(["validate", "-"], conditions).includes("tournament legality not checked"), "validate distinguishes syntax from live eligibility");
ok(run(["show", "-"], conditions).includes("Requires live players:"), "show retains conditions beside the diagram");
ok(JSON.parse(run(["json", "-"], conditions)).conditions.livePlayers.us.min === 4, "json exports machine-readable conditions");
ok(runFail(["validate", "-"], '[Play "X"] [RequiresPlayers "U:3-1"]') !== null, "validate rejects malformed condition ranges");

console.log(`\n${pass} CLI checks passed.`);
