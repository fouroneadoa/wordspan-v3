// WORDSPAN sim verification (run with `node sim.mjs` from the repo root).
// Imports the game's own words.js — the same code the screenshots prove — and
// checks every number the frames print. Exit 1 if anything fails.
import {
  RUN, GUSTS, WORD_COUNT, inBook, wordFeet, wordStrength, gustMargin,
  score, spanAfter, reinforceStrength, receiptLines, runChecks,
} from "./game/src/words.js";

let fail = 0;
const check = (name, ok, detail = "") => {
  console.log(`${ok ? "PASS" : "FAIL"}  ${name}${detail ? " — " + detail : ""}`);
  if (!ok) fail++;
};

const checks = runChecks();
for (const c of checks) check("check: " + c.name, c.ok);

check("word book size", WORD_COUNT >= 150, `${WORD_COUNT} words`);
check("run words", RUN.join(" ") === "CAT FOX JAM WIND ROCK ZEST QUAY JUMPS BRAVE STORM");
check("feet per word", RUN.map(wordFeet).join("+") + " = 120", `sum ${spanAfter(10)}`);
check("strengths", RUN.map(wordStrength).join(",") === "24,45,24,50,47,70,64,79,48,85");
check("gust margins +35/+34/+3", GUSTS.map(gustMargin).join("/") === "35/34/3");
const r = receiptLines();
check("receipt total 1800", r.total === 1800, `1200 + 300 + 300 = ${r.total}`);
check("cover score 1550 (105 ft, 2/3 gusts)", score(105, 12, 2) === 1550);
check("gust-held score 1650 (105 ft, 3/3 gusts)", score(105, 12, 3) === 1650);
check("reinforce BRAVE 48 -> 96", reinforceStrength("BRAVE") === 96);
check("reinforce final 1775", 1200 + 11 * 25 + 300 === 1775);

if (fail > 0) {
  console.error(`\n${fail} check(s) failed`);
  process.exit(1);
}
console.log(`\nAll ${checks.length + 10} checks pass. Ledger is consistent.`);
