// WORDSPAN bridge painter. One job: draw the chasm, the cliffs, the plank bridge
// and the cart — the things the player is trying to get across, with the words
// ON the planks in big bold system letters (a real S, never a lookalike 6).

/** The chasm: a dark abyss with mist at the bottom. */
export function drawChasm(ctx, x, y, w, h) {
  const g = ctx.createLinearGradient(0, y, 0, y + h);
  g.addColorStop(0, "#101725");
  g.addColorStop(0.6, "#0a0f1c");
  g.addColorStop(1, "#05070d");
  ctx.fillStyle = g;
  ctx.fillRect(x, y, w, h);
  ctx.fillStyle = "rgba(150,180,220,0.10)";
  for (let i = 0; i < 5; i++) {
    ctx.beginPath();
    ctx.ellipse(x + w * (0.15 + i * 0.18), y + h - 24 - i * 7, 90, 14, 0, 0, Math.PI * 2);
    ctx.fill();
  }
}

/** A cliff edge: dark wet rock with a grass lip on top. */
export function drawCliff(ctx, x, y, w, h, flip) {
  ctx.fillStyle = "#4a3220";
  ctx.fillRect(x, y, w, h);
  ctx.fillStyle = "#5d4028";
  ctx.beginPath();
  ctx.moveTo(x, y);
  ctx.lineTo(x + w, y);
  ctx.lineTo(x + w - (flip ? 26 : 10), y + 46);
  ctx.lineTo(x + (flip ? 10 : 26), y + 30);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = "#3d6b35";
  ctx.fillRect(x, y, w, 12);
  ctx.fillStyle = "rgba(255,255,255,0.10)";
  ctx.fillRect(x, y + 12, w, 3);
}

/**
 * One plank. `label` is drawn in large bold system type, fitted to the plank width
 * before it is drawn, so no text is ever cut at an edge. System type on purpose:
 * a hand-drawn S once read as a 6 on this bounty (v2 frame 4, STORM); the system
 * font draws a real S every time.
 */
export function drawPlank(ctx, x, y, w, h, label, opts = {}) {
  const { tilt = 0, crack = false, glow = null, sub = "" } = opts;
  ctx.save();
  ctx.translate(x + w / 2, y + h / 2);
  ctx.rotate(tilt);
  ctx.translate(-w / 2, -h / 2);
  ctx.fillStyle = glow === "green" ? "#7a5a28" : "#8a6531";
  roundRect(ctx, 0, 0, w, h, 8);
  ctx.fill();
  ctx.strokeStyle = glow === "green" ? "#2f7d32" : "#5d4023";
  ctx.lineWidth = glow === "green" ? 5 : 3;
  ctx.stroke();
  ctx.fillStyle = "rgba(255,235,180,0.25)";
  ctx.fillRect(4, 4, w - 8, 7);
  if (crack) {
    ctx.strokeStyle = "#2e1c0c";
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(w * 0.62, 2);
    ctx.lineTo(w * 0.52, h * 0.35);
    ctx.lineTo(w * 0.68, h * 0.6);
    ctx.lineTo(w * 0.55, h - 2);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(w * 0.52, h * 0.35);
    ctx.lineTo(w * 0.36, h * 0.45);
    ctx.stroke();
  }
  // Word, fitted: shrink the font until the whole word fits the plank.
  let size = Math.min(h * 0.62, (w - 14) / (label.length * 0.62));
  size = Math.max(13, size);
  ctx.fillStyle = "#241708";
  ctx.font = `900 ${size.toFixed(0)}px Arial, Helvetica, sans-serif`;
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText(label, w / 2, h / 2 - (sub ? size * 0.18 : 0));
  if (sub) {
    ctx.fillStyle = "#4a3010";
    ctx.font = `700 ${(size * 0.34).toFixed(0)}px Arial, Helvetica, sans-serif`;
    ctx.fillText(sub, w / 2, h / 2 + size * 0.42);
  }
  ctx.restore();
}

/** The cart: wooden wagon, two wheels, driver with blue cap, red flag. */
export function drawCart(ctx, x, y, s, lean = 0, cheer = false) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(lean);
  ctx.scale(s, s);
  // wheels
  ctx.fillStyle = "#241708";
  ctx.beginPath();
  ctx.arc(-26, 14, 13, 0, Math.PI * 2);
  ctx.arc(26, 14, 13, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = "#d8c9a3";
  ctx.beginPath();
  ctx.arc(-26, 14, 5, 0, Math.PI * 2);
  ctx.arc(26, 14, 5, 0, Math.PI * 2);
  ctx.fill();
  // wagon body
  ctx.fillStyle = "#8a6531";
  roundRect(ctx, -42, -12, 84, 24, 5);
  ctx.fill();
  ctx.strokeStyle = "#5d4023";
  ctx.lineWidth = 3;
  ctx.stroke();
  // driver
  ctx.fillStyle = "#f2c14e";
  ctx.beginPath();
  ctx.arc(0, -26, 12, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = "#2b5ea7";
  ctx.beginPath();
  ctx.arc(0, -30, 12, Math.PI, 0);
  ctx.fill();
  ctx.fillRect(-13, -31, 26, 4);
  if (cheer) {
    ctx.strokeStyle = "#f2c14e";
    ctx.lineWidth = 5;
    ctx.lineCap = "round";
    ctx.beginPath();
    ctx.moveTo(10, -20);
    ctx.lineTo(26, -44);
    ctx.stroke();
  }
  // flag
  ctx.strokeStyle = "#5d4023";
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(38, -12);
  ctx.lineTo(38, -46);
  ctx.stroke();
  ctx.fillStyle = "#d33a2c";
  ctx.beginPath();
  ctx.moveTo(38, -46);
  ctx.lineTo(62, -39);
  ctx.lineTo(38, -32);
  ctx.closePath();
  ctx.fill();
  ctx.restore();
}

/** Rounded-rectangle path helper (no Path2D dependency). */
export function roundRect(ctx, x, y, w, h, r) {
  const rr = Math.min(r, w / 2, h / 2);
  ctx.beginPath();
  ctx.moveTo(x + rr, y);
  ctx.arcTo(x + w, y, x + w, y + h, rr);
  ctx.arcTo(x + w, y + h, x, y + h, rr);
  ctx.arcTo(x, y + h, x, y, rr);
  ctx.arcTo(x, y, x + w, y, rr);
  ctx.closePath();
}

/** Calm water under the finished bridge: blue gradient, sun glints, soft ripples. */
export function drawWater(ctx, x, y, w, h, seed = 61) {
  const g = ctx.createLinearGradient(0, y, 0, y + h);
  g.addColorStop(0, "#2b5ea7");
  g.addColorStop(0.5, "#1d4068");
  g.addColorStop(1, "#12263f");
  ctx.fillStyle = g;
  ctx.fillRect(x, y, w, h);
  const r = (function (s) {
    let a = s >>> 0;
    return function () {
      a |= 0;
      a = (a + 0x6d2b79f5) | 0;
      let t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  })(seed);
  for (let i = 0; i < 26; i++) {
    const ry = y + 12 + r() * (h - 24);
    const rx = x + r() * w;
    const len = 30 + r() * 90;
    ctx.strokeStyle = `rgba(255,230,160,${(0.12 + r() * 0.22).toFixed(2)})`;
    ctx.lineWidth = 2 + r() * 2;
    ctx.beginPath();
    ctx.moveTo(rx, ry);
    ctx.lineTo(rx + len, ry);
    ctx.stroke();
  }
}
