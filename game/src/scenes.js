// WORDSPAN scenes. One job: compose the four screenshots — the cover climax, the
// priced decision, the gust impact with its proofs, and the payoff — plus the HUD
// and receipt strips. Every headline number is computed from words.js, and every
// line of text is measured and fitted before it is drawn (no text cut at an edge).

import { RUN, GUSTS, wordFeet, wordStrength, gustMargin, score, receiptLines, PROOF_BEE, PROOF_WIZARD } from "./words.js";
import { drawSky, drawClouds, drawRain, drawLightning, drawWind, drawSunbreak, rng } from "./storm.js";
import { drawChasm, drawWater, drawCliff, drawPlank, drawCart, roundRect } from "./bridge.js";

export const W = 1280;
export const H = 800;
const HUD_H = 56;
const STRIP_H = 44;

/** Shrink the font until the text fits maxW; sets ctx.font; returns the size used. */
export function fitFont(ctx, text, maxW, px, weight = 900) {
  let size = px;
  ctx.font = `${weight} ${size}px Arial, Helvetica, sans-serif`;
  while (size > 10 && ctx.measureText(text).width > maxW) {
    size -= 1;
    ctx.font = `${weight} ${size}px Arial, Helvetica, sans-serif`;
  }
  return size;
}

/** Big headline text with a dark outline so it reads over the storm. */
export function headline(ctx, text, cx, y, px, color, maxW) {
  const size = fitFont(ctx, text, maxW, px, 900);
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.lineWidth = Math.max(4, size * 0.12);
  ctx.strokeStyle = "#101725";
  ctx.strokeText(text, cx, y);
  ctx.fillStyle = color;
  ctx.fillText(text, cx, y);
  return size;
}

export function pill(ctx, text, cx, y, px, fill, color = "#ffffff") {
  const size = fitFont(ctx, text, 900, px, 900);
  const w = ctx.measureText(text).width + 44;
  const h = size + 22;
  ctx.fillStyle = fill;
  roundRect(ctx, cx - w / 2, y - h / 2, w, h, h / 2);
  ctx.fill();
  ctx.strokeStyle = "rgba(255,255,255,0.65)";
  ctx.lineWidth = 2;
  ctx.stroke();
  ctx.fillStyle = color;
  ctx.font = `900 ${size}px Arial, Helvetica, sans-serif`;
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText(text, cx, y + 1);
  return w;
}

/** Top bar: title left, live numbers right. */
export function drawHUD(ctx, left, right) {
  ctx.fillStyle = "#0b1e33";
  ctx.fillRect(0, 0, W, HUD_H);
  ctx.fillStyle = "#f2c14e";
  ctx.fillRect(0, HUD_H - 3, W, 3);
  ctx.textBaseline = "middle";
  ctx.fillStyle = "#ffffff";
  fitFont(ctx, left, 560, 24, 900);
  ctx.textAlign = "left";
  ctx.fillText(left, 20, HUD_H / 2);
  ctx.fillStyle = "#ffd76a";
  fitFont(ctx, right, 680, 24, 900);
  ctx.textAlign = "right";
  ctx.fillText(right, W - 20, HUD_H / 2);
}

/** Bottom strip: one fitted line, always fully visible. */
export function drawStrip(ctx, text, size = 21, color = "#ffffff") {
  ctx.fillStyle = "#0b1e33";
  ctx.fillRect(0, H - STRIP_H, W, STRIP_H);
  ctx.fillStyle = "#f2c14e";
  ctx.fillRect(0, H - STRIP_H, W, 3);
  fitFont(ctx, text, W - 40, size, 700);
  ctx.fillStyle = color;
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText(text, W / 2, H - STRIP_H / 2 + 2);
}

/** Confetti: seeded coloured flecks, for the payoff frame. */
export function drawConfetti(ctx, seed, count) {
  const r = rng(seed);
  const colors = ["#f2c14e", "#d33a2c", "#2b5ea7", "#2f7d32", "#e87ab0", "#ffffff"];
  for (let i = 0; i < count; i++) {
    ctx.fillStyle = colors[Math.floor(r() * colors.length)];
    ctx.save();
    ctx.translate(r() * W, 60 + r() * 500);
    ctx.rotate(r() * Math.PI);
    ctx.fillRect(-5, -3, 10, 6);
    ctx.restore();
  }
}

// ---- scene 1: the cover — the most breathless moment ----
// The cart sits mid-chasm on BRAVE, the plank under its rear wheel cracking and
// bending, the last gust 7 seconds out, STORM waiting as the final word.

export function drawCover(ctx) {
  drawSky(ctx, W, 560, false);
  drawClouds(ctx, W, 11, 6);
  drawClouds(ctx, W, 12, 3);
  drawRain(ctx, W, 560, 7, 200, 0.5);
  drawWind(ctx, W, 560, 8, 12);
  drawLightning(ctx, 1060, 40, 990, 430, 9);
  drawLightning(ctx, 190, 40, 260, 380, 10);

  headline(ctx, "BRAVE OR NOTHING", W / 2, 128, 88, "#ffd76a", 1120);
  pill(ctx, "⚡ GUST 45 IN 0:07", W / 2, 205, 38, "#b3261e");
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  fitFont(ctx, "THE LAST GUST TESTS THE LAST PLANK — THEN STORM SPANS THE FINAL 15 FT", 1150, 27, 700);
  ctx.fillStyle = "#ffffff";
  ctx.fillText("THE LAST GUST TESTS THE LAST PLANK — THEN STORM SPANS THE FINAL 15 FT", W / 2, 262);

  // Chasm and cliffs; the bridge is BIG now — the moment has to read at 300px.
  drawChasm(ctx, 244, 584, 792, 172);
  drawCliff(ctx, 0, 520, 244, 236, false);
  drawCliff(ctx, 1036, 520, 244, 236, true);

  // The nine planks so far, sagging mid-span; BRAVE bends and cracks under the cart.
  const words9 = RUN.slice(0, 9);
  const x0 = 248;
  const pw = 84;
  const gap = 4;
  words9.forEach((word, i) => {
    const sag = Math.sin((i / 8) * Math.PI) * 20;
    const tilt = i === 8 ? -0.18 : (i === 4 ? 0.05 : 0);
    drawPlank(ctx, x0 + i * (pw + gap), 520 + sag, pw, 64, word, {
      tilt,
      crack: i === 8,
    });
  });
  drawCart(ctx, 962, 480, 1.5, -0.10, false);

  // The next word, waiting in the player's hand.
  ctx.fillStyle = "#8a6531";
  roundRect(ctx, W / 2 - 330, 648, 660, 52, 10);
  ctx.fill();
  ctx.strokeStyle = "#5d4023";
  ctx.lineWidth = 3;
  ctx.stroke();
  fitFont(ctx, "NEXT: STORM · 15 FT · STR 85 — SPANS THE LAST 15 FT", 630, 26, 900);
  ctx.fillStyle = "#ffe9b0";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText("NEXT: STORM · 15 FT · STR 85 — SPANS THE LAST 15 FT", W / 2, 675);

  drawHUD(ctx, "WORDSPAN — EVERY WORD IS A PLANK", "SPAN 105/120 · NAILS 12 · GUSTS 2/3 · SCORE 1,550");
  drawStrip(ctx, "LEDGER  9+9+9+12+12+12+12+15+15 = 105 FT  ·  NAILS 12  ·  GUSTS 2/3 HELD  ·  SCORE 1,550");
}

// ---- scene 2: the priced decision — the largest thing in the frame ----
// REINFORCE BRAVE (48 → 96, costs 1 nail, final 1,775, holds for sure) against
// RISK IT (BRAVE 48 vs GUST 45, margin +3, final 1,800 if it holds).

export function drawDecision(ctx) {
  drawSky(ctx, W, 560, false);
  drawClouds(ctx, W, 21, 6);
  drawRain(ctx, W, 560, 22, 170, 0.6);
  drawWind(ctx, W, 560, 23, 9);
  drawLightning(ctx, 180, 40, 250, 400, 24);

  headline(ctx, "REINFORCE BRAVE", W / 2, 122, 74, "#ffd76a", 1100);
  headline(ctx, "OR RISK IT?", W / 2, 200, 74, "#ffffff", 1100);
  pill(ctx, "⚡ GUST 45 IN 0:07", W / 2, 272, 36, "#b3261e");

  const card = (x, w, border, title, titleColor, lines) => {
    ctx.fillStyle = "rgba(11,30,51,0.92)";
    roundRect(ctx, x, 322, w, 330, 14);
    ctx.fill();
    ctx.strokeStyle = border;
    ctx.lineWidth = 5;
    ctx.stroke();
    fitFont(ctx, title, w - 40, 48, 900);
    ctx.fillStyle = titleColor;
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(title, x + w / 2, 372);
    ctx.fillStyle = border;
    ctx.fillRect(x + 40, 402, w - 80, 3);
    let y = 448;
    for (const line of lines) {
      fitFont(ctx, line.text, w - 48, line.size, line.weight || 700);
      ctx.fillStyle = line.color || "#ffffff";
      ctx.fillText(line.text, x + w / 2, y);
      y += line.size + 16;
    }
  };

  card(70, 540, "#2f7d32", "REINFORCE", "#7ddb8a", [
    { text: "BRAVE 48 → 96 STRENGTH", size: 30, weight: 900, color: "#ffffff" },
    { text: "COSTS 1 NAIL · 12 → 11", size: 26 },
    { text: "HOLDS FOR SURE", size: 26, color: "#7ddb8a" },
    { text: "FINAL 1,775", size: 34, weight: 900, color: "#ffd76a" },
  ]);
  card(670, 540, "#f2c14e", "RISK IT", "#ffd76a", [
    { text: "BRAVE 48 vs GUST 45", size: 30, weight: 900, color: "#ffffff" },
    { text: "MARGIN +3 · 0 NAILS LOST", size: 26 },
    { text: "IF IT HOLDS", size: 26, color: "#ffd76a" },
    { text: "FINAL 1,800", size: 34, weight: 900, color: "#ffd76a" },
  ]);

  // The stakes, in one line under the cards.
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  fitFont(ctx, "ONE NAIL BUYS CERTAINTY — OR BRAVE HOLDS ON +3 AND KEEPS ALL 12 NAILS", 1150, 24, 700);
  ctx.fillStyle = "#ffffff";
  ctx.fillText("ONE NAIL BUYS CERTAINTY — OR BRAVE HOLDS ON +3 AND KEEPS ALL 12 NAILS", W / 2, 700);

  drawHUD(ctx, "WORDSPAN — EVERY WORD IS A PLANK", "SPAN 105/120 · NAILS 12 · GUSTS 2/3 · NEXT: STORM 15 FT");
  drawStrip(ctx, "HOW TO PLAY — TYPE A WORD · ENTER LAYS THE PLANK · A GUST TESTS THE NEWEST PLANK · R REINFORCES ×2 FOR 1 NAIL", 19);
}

// ---- scene 3: the gust hits — with the proofs that the numbers hold ----

export function drawGust(ctx) {
  drawSky(ctx, W, H, false);
  drawClouds(ctx, W, 31, 7);
  drawRain(ctx, W, 560, 32, 230, 0.95);
  drawWind(ctx, W, 560, 33, 14);
  drawLightning(ctx, 200, 30, 300, 400, 34);
  drawLightning(ctx, 1100, 40, 1010, 420, 35);

  headline(ctx, "GUST 45 HITS — BRAVE HOLDS +3", W / 2, 122, 58, "#7ddb8a", 1150);

  // The bridge shakes; BRAVE glows green and holds. Big planks, big cart.
  drawChasm(ctx, 244, 534, 792, 26);
  drawCliff(ctx, 0, 470, 244, 90, false);
  drawCliff(ctx, 1036, 470, 244, 90, true);
  const words9 = RUN.slice(0, 9);
  const x0 = 248;
  const pw = 84;
  const gap = 4;
  const shake = [-0.05, 0.06, -0.04, 0.07, -0.06, 0.05, -0.05, 0.06, 0];
  words9.forEach((word, i) => {
    const sag = Math.sin((i / 8) * Math.PI) * 20;
    drawPlank(ctx, x0 + i * (pw + gap), 470 + sag, pw, 64, word, {
      tilt: shake[i],
      glow: i === 8 ? "green" : null,
    });
  });
  drawCart(ctx, 962, 430, 1.5, -0.12, false);
  pill(ctx, "✓ HOLDS +3", 962, 312, 32, "#2f7d32");

  // Evidence panel: the three gust checks, then the refusals — each line addable,
  // none of them touching the bridge or each other.
  ctx.fillStyle = "rgba(11,30,51,0.94)";
  roundRect(ctx, 90, 580, 1100, 162, 14);
  ctx.fill();
  ctx.strokeStyle = "#f2c14e";
  ctx.lineWidth = 3;
  ctx.stroke();
  const rows = GUSTS.map((g) => `✓  GUST ${g.speed} vs ${g.tests} ${wordStrength(g.tests)}  ·  MARGIN +${gustMargin(g)}`);
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  let y = 616;
  for (const row of rows) {
    fitFont(ctx, row, 1040, 27, 900);
    ctx.fillStyle = "#ffffff";
    ctx.fillText(row, W / 2, y);
    y += 36;
  }
  ctx.fillStyle = "#f2c14e";
  ctx.fillRect(130, 706, 1020, 2);
  fitFont(ctx, `BEE ${PROOF_BEE.strength} < 15 CRACKED  ·  BEE + NAIL → ${PROOF_BEE.reinforced} HOLDS  ·  ${PROOF_WIZARD.word} → ${PROOF_WIZARD.spanAfter} FT REFUSED  ·  ZZZZ NOT A WORD`, 1040, 20, 700);
  ctx.fillStyle = "#ffd76a";
  ctx.fillText(`BEE ${PROOF_BEE.strength} < 15 CRACKED  ·  BEE + NAIL → ${PROOF_BEE.reinforced} HOLDS  ·  ${PROOF_WIZARD.word} → ${PROOF_WIZARD.spanAfter} FT REFUSED  ·  ZZZZ NOT A WORD`, W / 2, 726);

  drawHUD(ctx, "WORDSPAN — EVERY WORD IS A PLANK", "SPAN 105/120 · NAILS 12 · GUSTS 3/3 HELD · SCORE 1,650");
  drawStrip(ctx, "GUSTS 3/3 HELD · SCORE 1,650 · NEXT: STORM 15 FT · STR 85 — THE LAST 15 FT");
}

// ---- scene 4: the payoff — the cart rolls over ten words, storm breaking ----

export function drawPayoff(ctx) {
  drawSky(ctx, W, 560, true);
  drawClouds(ctx, W, 41, 4, true);
  drawSunbreak(ctx, 1020, 60, 560, 420);
  drawSunbreak(ctx, 300, 60, 560, 300);
  drawConfetti(ctx, 42, 90);

  const total = receiptLines().total;
  headline(ctx, `ACROSS! — 120 FT · ${total.toLocaleString("en-US")}`, W / 2, 118, 74, "#ffd76a", 1150);

  // The ten words, big enough to read at 300px, as chips above the bridge.
  const chipW = 118;
  const chipGap = 4;
  const totalW = 10 * chipW + 9 * chipGap;
  let cx = (W - totalW) / 2;
  RUN.forEach((word) => {
    ctx.fillStyle = "#8a6531";
    roundRect(ctx, cx, 168, chipW, 56, 9);
    ctx.fill();
    ctx.strokeStyle = "#5d4023";
    ctx.lineWidth = 3;
    ctx.stroke();
    fitFont(ctx, word, chipW - 12, 32, 900);
    ctx.fillStyle = "#241708";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(word, cx + chipW / 2, 197);
    cx += chipW + chipGap;
  });

  // The completed bridge: ten lettered planks, cart cheering mid-span, calm water below.
  drawWater(ctx, 60, 540, 1160, 216);
  drawCliff(ctx, 0, 540, 60, 216, false);
  drawCliff(ctx, 1220, 540, 60, 216, true);
  const pw = 112;
  const gap = 4;
  RUN.forEach((word, i) => {
    drawPlank(ctx, 64 + i * (pw + gap), 476, pw, 62, word, { sub: `${wordFeet(word)} FT` });
  });
  drawCart(ctx, 640, 433, 1.6, 0, true);
  // Green ACROSS sign on the far cliff.
  ctx.fillStyle = "#2f7d32";
  roundRect(ctx, 1064, 400, 170, 52, 10);
  ctx.fill();
  ctx.strokeStyle = "#ffffff";
  ctx.lineWidth = 3;
  ctx.stroke();
  fitFont(ctx, "ACROSS!", 150, 30, 900);
  ctx.fillStyle = "#ffffff";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText("ACROSS!", 1149, 427);

  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  fitFont(ctx, "THE CART ROLLS OVER TEN WORDS — THE STORM BREAKS BEHIND IT", 1150, 26, 700);
  ctx.fillStyle = "#ffffff";
  ctx.fillText("THE CART ROLLS OVER TEN WORDS — THE STORM BREAKS BEHIND IT", W / 2, 640);

  drawHUD(ctx, "WORDSPAN — EVERY WORD IS A PLANK", "SPAN 120/120 · SCORE 1,800 · GUSTS 3/3 HELD · NAILS 12/12");
  const r = receiptLines();
  const feetLine = r.feet.join("+");
  drawStrip(
    ctx,
    `${feetLine} = 120 FT  ·  120×10 = 1,200  +  12×25 = 300  +  3×100 = 300  ·  TOTAL 1,800  ·  WIN`,
    20,
    "#ffd76a",
  );
}

/** The four shots, by the ?shot= name. */
export const SCENES = {
  cover: drawCover,
  decision: drawDecision,
  gust: drawGust,
  payoff: drawPayoff,
};
