// WORDSPAN storm painter. One job: draw the storm — sky, clouds, rain, lightning,
// wind — so the danger is something the player SEES happening, not a backdrop.
// All randomness is seeded, so every screenshot is byte-identical between runs.

/** Deterministic PRNG (mulberry32). */
export function rng(seed) {
  let a = seed >>> 0;
  return function () {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** Storm sky: dark slate-indigo gradient with a bruised purple band near the horizon.
 * The `light` variant is the storm breaking (payoff frame): the same sky, paler,
 * so the golden light has somewhere to break through. */
export function drawSky(ctx, w, h, light) {
  const g = ctx.createLinearGradient(0, 0, 0, h);
  g.addColorStop(0, light ? "#1d2f4d" : "#131c33");
  g.addColorStop(0.55, light ? "#2c3d5e" : "#1a2440");
  g.addColorStop(0.8, light ? "#4a3a55" : "#33284a");
  g.addColorStop(1, light ? "#6b4a3d" : "#3d2c33");
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, w, h);
}

/** Low, fast storm clouds: dark bellies with pale lit rims. `light` = the storm
 * breaking: pale clouds instead of dark ones. */
export function drawClouds(ctx, w, seed, count, light = false) {
  const r = rng(seed);
  for (let i = 0; i < count; i++) {
    const cx = r() * w;
    const cy = 30 + r() * 130;
    const cw = 180 + r() * 260;
    const ch = 34 + r() * 30;
    ctx.fillStyle = light ? "rgba(255,255,255,0.55)" : "rgba(12,16,32,0.85)";
    ctx.beginPath();
    ctx.ellipse(cx, cy, cw / 2, ch / 2, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = light ? "rgba(255,255,255,0.75)" : "rgba(120,130,170,0.35)";
    ctx.beginPath();
    ctx.ellipse(cx - cw * 0.12, cy - ch * 0.32, cw * 0.34, ch * 0.3, 0, 0, Math.PI * 2);
    ctx.fill();
  }
}

/** Slanted rain. `slant` leans the drops with the wind; `count` sets the density. */
export function drawRain(ctx, w, h, seed, count, slant) {
  const r = rng(seed);
  ctx.lineCap = "round";
  for (let i = 0; i < count; i++) {
    const x = r() * (w + 120) - 60;
    const y = r() * h;
    const len = 14 + r() * 22;
    const a = 0.12 + r() * 0.25;
    ctx.strokeStyle = `rgba(170,200,235,${a.toFixed(2)})`;
    ctx.lineWidth = 1 + r() * 1.4;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x - slant * len, y + len);
    ctx.stroke();
  }
}

/** A jagged lightning bolt from the clouds toward the chasm, with a glow pass. */
export function drawLightning(ctx, x0, y0, x1, y1, seed) {
  const r = rng(seed);
  const pts = [[x0, y0]];
  const segs = 9;
  for (let i = 1; i < segs; i++) {
    const t = i / segs;
    pts.push([x0 + (x1 - x0) * t + (r() - 0.5) * 70, y0 + (y1 - y0) * t]);
  }
  pts.push([x1, y1]);
  const trace = (width, style) => {
    ctx.strokeStyle = style;
    ctx.lineWidth = width;
    ctx.lineJoin = "round";
    ctx.beginPath();
    pts.forEach(([x, y], i) => (i === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y)));
    ctx.stroke();
  };
  trace(10, "rgba(255,240,170,0.30)");
  trace(4, "rgba(255,246,200,0.85)");
  trace(1.6, "#ffffff");
}

/** Wind streaks: long translucent arcs blowing across the frame. */
export function drawWind(ctx, w, h, seed, count) {
  const r = rng(seed);
  for (let i = 0; i < count; i++) {
    const y = 120 + r() * (h - 220);
    const x = r() * w;
    const len = 90 + r() * 190;
    ctx.strokeStyle = `rgba(220,235,255,${(0.10 + r() * 0.16).toFixed(2)})`;
    ctx.lineWidth = 2 + r() * 3;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.quadraticCurveTo(x + len * 0.5, y - 14 - r() * 20, x + len, y - 4);
    ctx.stroke();
  }
}

/** A shaft of golden light breaking through the clouds (payoff frame). */
export function drawSunbreak(ctx, x, top, bottom, w) {
  const g = ctx.createLinearGradient(x - w / 2, top, x + w / 2, bottom);
  g.addColorStop(0, "rgba(255,214,120,0.38)");
  g.addColorStop(1, "rgba(255,214,120,0.02)");
  ctx.fillStyle = g;
  ctx.beginPath();
  ctx.moveTo(x - w * 0.18, top);
  ctx.lineTo(x + w * 0.18, top);
  ctx.lineTo(x + w * 0.5, bottom);
  ctx.lineTo(x - w * 0.5, bottom);
  ctx.closePath();
  ctx.fill();
}
