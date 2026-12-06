// WORDSPAN entry point. One job: put a scene on the canvas and let a person play.
// ?shot=cover|decision|gust|payoff renders one fixed scene (how the screenshots
// are taken); with no query the game opens on the climax and plays by keyboard:
// type a word, Enter lays it as a plank, R reinforces the newest plank for 1 nail.

import { W, H, SCENES, drawHUD, drawStrip, headline, pill, fitFont } from "./scenes.js";
import { drawSky, drawClouds, drawRain, drawLightning, drawWind, rng } from "./storm.js";
import { drawChasm, drawCliff, drawPlank, drawCart, roundRect } from "./bridge.js";
import {
  RUN, GUSTS, CHASM_FT, NAILS_START, inBook, wordFeet, wordStrength,
  gustMargin, score, spanAfter, reinforceStrength, runChecks,
} from "./words.js";

const canvas = document.getElementById("game");
const ctx = canvas.getContext("2d");
const statusEl = document.getElementById("status");
const params = new URLSearchParams(location.search);
const shot = params.get("shot");

/** Render one named scene, deterministically. */
export function renderShot(name) {
  const draw = SCENES[name] || SCENES.cover;
  ctx.clearRect(0, 0, W, H);
  draw(ctx);
}

/** Announce a line for screen readers. */
function announce(text) {
  if (statusEl) statusEl.textContent = text;
}

// ---- interactive play: the same sim the screenshots prove ----

const state = {
  placed: [],
  current: "",
  nails: NAILS_START,
  gustsHeld: 0,
  reinforced: new Set(),
  message: "TYPE A WORD — ENTER LAYS IT AS A PLANK. THE FIRST GUST COMES AFTER 4 PLANKS.",
  over: false,
  won: false,
};

// A gust is due after the 4th, 7th and 9th plank (the run's WIND, QUAY, BRAVE).
const GUST_AFTER = [4, 7, 9];

function spanNow() {
  return state.placed.reduce((s, w) => s + wordFeet(w), 0);
}

function liveScore() {
  return score(spanNow(), state.nails, state.gustsHeld);
}

function newestStrength() {
  const w = state.placed[state.placed.length - 1];
  const base = wordStrength(w);
  return state.reinforced.has(state.placed.length - 1) ? base * 2 : base;
}

function layWord() {
  const word = state.current.toUpperCase();
  state.current = "";
  if (state.over) return;
  if (word.length < 3 || word.length > 5) {
    state.message = `"${word}" — TOO SHORT OR TOO LONG. WORDS ARE 3 TO 5 LETTERS.`;
    drawPlay();
    return;
  }
  if (!inBook(word)) {
    state.message = `"${word}" IS NOT IN THE BOOK — REFUSED. TRY A REAL WORD.`;
    drawPlay();
    return;
  }
  if (spanNow() + wordFeet(word) > CHASM_FT) {
    state.message = `"${word}" IS ${wordFeet(word)} FT — ${spanNow() + wordFeet(word)} FT OVERSHOOTS 120. REFUSED.`;
    drawPlay();
    return;
  }
  state.placed.push(word);
  const idx = state.placed.length;
  if (GUST_AFTER.includes(idx)) {
    const gust = GUSTS[state.gustsHeld];
    const str = newestStrength();
    if (str >= gust.speed) {
      state.gustsHeld++;
      state.message = `GUST ${gust.speed} vs ${word} ${str} — HOLDS +${str - gust.speed}!`;
    } else {
      state.placed.pop();
      state.nails--;
      state.message = `GUST ${gust.speed} vs ${word} ${str} — CRACKS! THE PLANK IS LOST, AND A NAIL.`;
      if (state.nails < 0) {
        state.over = true;
        state.message = "OUT OF NAILS — THE BRIDGE FALLS. PRESS R TO START AGAIN.";
      }
    }
  } else {
    state.message = `"${word}" LAID — ${wordFeet(word)} FT, STRENGTH ${wordStrength(word)}. SPAN ${spanNow()}/120 FT.`;
  }
  if (spanNow() === CHASM_FT) {
    state.over = true;
    state.won = true;
    state.message = `ACROSS! 120 FT — FINAL ${liveScore().toLocaleString("en-US")}.`;
  }
  announce(state.message);
  drawPlay();
}

function reinforce() {
  if (state.over || state.placed.length === 0) return;
  if (state.nails < 1) {
    state.message = "NO NAILS LEFT TO REINFORCE WITH.";
    drawPlay();
    return;
  }
  const i = state.placed.length - 1;
  if (state.reinforced.has(i)) {
    state.message = `"${state.placed[i]}" IS ALREADY REINFORCED.`;
    drawPlay();
    return;
  }
  state.reinforced.add(i);
  state.nails--;
  state.message = `"${state.placed[i]}" REINFORCED ${wordStrength(state.placed[i])} → ${reinforceStrength(state.placed[i])} FOR 1 NAIL.`;
  announce(state.message);
  drawPlay();
}

/** The live table: storm above, the bridge so far below, the typed word as a plank. */
export function drawPlay() {
  ctx.clearRect(0, 0, W, H);
  drawSky(ctx, W, 560, state.won);
  drawClouds(ctx, W, 51, 5);
  drawRain(ctx, W, 560, 52, state.won ? 40 : 150, 0.5);
  if (!state.won) drawLightning(ctx, 1060, 40, 990, 430, 53);
  drawChasm(ctx, 244, 584, 792, 172);
  drawCliff(ctx, 0, 520, 244, 236, false);
  drawCliff(ctx, 1036, 520, 244, 236, true);

  const x0 = 248;
  const pw = 84;
  const gap = 4;
  state.placed.forEach((word, i) => {
    const sag = Math.sin((i / 8) * Math.PI) * 20;
    drawPlank(ctx, x0 + i * (pw + gap), 520 + sag, pw, 64, word, {
      glow: state.reinforced.has(i) ? "green" : null,
    });
  });
  // The word being typed, as the next plank in hand.
  if (!state.over && state.current) {
    const nextX = x0 + state.placed.length * (pw + gap);
    if (nextX + pw <= 1036) {
      drawPlank(ctx, nextX, 520, pw, 64, state.current.toUpperCase(), {});
    }
  }
  if (state.placed.length > 0) {
    const li = state.placed.length - 1;
    const lastX = x0 + li * (pw + gap) + pw / 2;
    const lastSag = Math.sin((li / 8) * Math.PI) * 20;
    drawCart(ctx, lastX, 480 + lastSag, 1.5, 0, state.won);
  }

  if (state.won) {
    headline(ctx, `ACROSS! — 120 FT · ${liveScore().toLocaleString("en-US")}`, W / 2, 128, 76, "#ffd76a", 1150);
  } else {
    const nextGust = GUSTS[state.gustsHeld];
    headline(ctx, `SPAN ${spanNow()}/120 FT`, W / 2, 128, 64, "#ffd76a", 1100);
    if (nextGust) pill(ctx, `NEXT GUST ${nextGust.speed} AFTER ${GUST_AFTER[state.gustsHeld]} PLANKS`, W / 2, 200, 30, "#7a4a12");
  }
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  fitFont(ctx, state.message, 1180, 25, 700);
  ctx.fillStyle = "#ffffff";
  ctx.fillText(state.message, W / 2, 700);

  drawHUD(ctx, "WORDSPAN — EVERY WORD IS A PLANK", `SPAN ${spanNow()}/120 · NAILS ${state.nails} · GUSTS ${state.gustsHeld}/3 · SCORE ${liveScore().toLocaleString("en-US")}`);
  drawStrip(ctx, "TYPE A WORD · ENTER LAYS THE PLANK · A GUST TESTS THE NEWEST PLANK · R REINFORCES ×2 FOR 1 NAIL · CLICK THE NEWEST PLANK TO REINFORCE IT", 19);
}

window.addEventListener("keydown", (e) => {
  if (shot) return;
  if (e.key === "Enter") layWord();
  else if (e.key === "Backspace") { state.current = state.current.slice(0, -1); drawPlay(); }
  else if (e.key === "r" || e.key === "R") reinforce();
  else if (/^[a-zA-Z]$/.test(e.key) && state.current.length < 5 && !state.over) {
    state.current += e.key.toUpperCase();
    drawPlay();
  }
});

canvas.addEventListener("click", () => {
  if (!shot) reinforce();
});

// Self-checks on load: the count the frames print comes from this run, not a claim.
const checks = runChecks();
const passed = checks.filter((c) => c.ok).length;
console.log(`WORDSPAN checks ${passed}/${checks.length} pass`);
if (passed !== checks.length) {
  console.warn("failing checks:", checks.filter((c) => !c.ok).map((c) => c.name).join("; "));
}

if (shot) renderShot(shot);
else drawPlay();
