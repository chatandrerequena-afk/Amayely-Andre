(function () {
"use strict";
const $ = id => document.getElementById(id), TAU = Math.PI * 2;
const RM = matchMedia("(prefers-reduced-motion: reduce)").matches;
const el = (tag, attrs, text) => { const e = Object.assign(document.createElement(tag), attrs || {}); if (text) e.textContent = text; return e; };
const rnd = (a, b) => { const v = Math.sin(a * 127.1 + b * 311.7) * 43758.5453; return v - Math.floor(v); };

/* ---------- Tema navideño ---------- */
document.head.appendChild(el("style", {}, `
:root{--night:#07140f;--rose:#ff5d6c;--blush:#ffd1d1;--gold:#ffd77a;--violet:#1f8a5b}
.aurora{background:radial-gradient(120% 80% at 50% 0%,#123a2b,#07140f 70%)!important}
.aurora i:nth-child(1){background:radial-gradient(closest-side,#d7263d,transparent)}
.aurora i:nth-child(2){background:radial-gradient(closest-side,#1f8a5b,transparent)}
#snow{position:fixed;inset:0;width:100%;height:100%;z-index:45;pointer-events:none}
#luces{position:fixed;top:0;left:0;right:0;z-index:46;display:flex;justify-content:space-around;pointer-events:none;border-top:2px solid #234}
#luces i{width:9px;height:13px;border-radius:50%;background:var(--c);box-shadow:0 0 12px 3px var(--c);animation:luz 1.6s ease-in-out infinite alternate;animation-delay:var(--d)}
@keyframes luz{to{opacity:.25}}
.nv{display:grid;grid-template-columns:repeat(auto-fit,minmax(230px,1fr));gap:16px;max-width:640px;margin:0 auto 24px}
.nv div,.chat,.soon{border:1px solid rgba(255,215,122,.35);border-radius:24px;padding:22px;background:rgba(255,246,241,.06)}
.nv b{display:block;font-size:4.5rem;line-height:1;color:var(--gold)}
.btn{font:inherit;color:#fff;border:1px solid var(--gold);border-radius:99px;padding:11px 20px;margin:5px;background:#9d1f32;cursor:pointer;text-decoration:none;display:inline-block}
.chat{max-width:520px;margin:0 auto}
.log{max-height:380px;overflow-y:auto;display:flex;flex-direction:column;gap:9px;margin-bottom:12px}
.log p{max-width:85%;padding:10px 15px;border-radius:18px;text-align:left;overflow-wrap:anywhere}
.log .el{background:#1f6b49;align-self:flex-start}.log .ella{background:#9d1f32;align-self:flex-end}
.chat input,#ed textarea,#ed input{font:inherit;font-size:16px;width:100%;padding:12px 15px;border-radius:16px;border:1px solid #567;background:#0d2019;color:#fff;margin:5px 0}
.soon{position:absolute;inset:0;display:grid;place-content:center}
.soon b{font-size:clamp(2rem,9vw,4rem);color:var(--gold);letter-spacing:.1em;animation:luz 1.4s ease-in-out infinite alternate}
#cine{position:fixed;inset:0;z-index:150;background:#050807;touch-action:none}
#cine canvas{display:block;width:100%;height:100%}
#cine button{position:absolute;top:calc(12px + env(safe-area-inset-top,0px));right:12px}
#cine pre{position:absolute;left:0;right:0;bottom:0;height:28%;overflow:hidden;margin:0;padding:10px 14px;border-top:1px solid #222;background:#030203;color:#9a9a9a;font:11px/1.5 ui-monospace,Menlo,monospace;text-align:left}
#ed{position:fixed;inset:0;z-index:200;overflow:auto;background:#07140f;padding:24px;text-align:center}
`));

/* ---------- Luces y nieve ---------- */
const luces = el("div", { id: "luces" });
for (let i = 0; i < 18; i++) { const l = el("i"); l.style.setProperty("--c", ["#ff4d5e", "#ffd77a", "#3ddc84", "#59b7ff"][i % 4]); l.style.setProperty("--d", -(i % 5) * .35 + "s"); luces.appendChild(l); }
document.body.appendChild(luces);
if (!RM) {
  const c = document.body.appendChild(el("canvas", { id: "snow" })), x = c.getContext("2d");
  const fl = Array.from({ length: innerWidth < 700 ? 45 : 90 }, (_, i) => ({ x: rnd(i, 1), y: rnd(i, 2), r: 1 + rnd(i, 3) * 2.2 }));
  const size = () => { c.width = innerWidth; c.height = innerHeight; }; size(); addEventListener("resize", size);
  (function snow(t) { x.clearRect(0, 0, c.width, c.height); x.fillStyle = "rgba(255,255,255,.7)"; x.beginPath();
    fl.forEach((f, i) => { f.y = (f.y + f.r * .00045) % 1; const px = f.x * c.width + Math.sin((t || 0) / 900 + i) * 12, py = f.y * c.height; x.moveTo(px + f.r, py); x.arc(px, py, f.r, 0, TAU); });
    x.fill();
    requestAnimationFrame(snow); })();
}

/* ---------- Película hecha de letras ---------- */
let cine = null, skew = 0;
/* Sonido de cada animacion (los mp3 van junto a index.html) */
const au = document.body.appendChild(el("audio", { id: "au", preload: "auto" }));
const XMAS = Date.UTC(2026, 11, 25, 5); // 12:00 a.m. del 25, hora de Perú
/* Evento: desde las 11:00 p.m. del 24 hasta las 3:00 a.m. del 25 (Perú) */
const INICIO = Date.UTC(2026, 11, 25, 4), FIN = Date.UTC(2026, 11, 25, 8);
const nochebuena = () => { const p = new Date(Date.now() - 5 * 3600e3), d = p.getUTCDate(), h = p.getUTCHours();
  return p.getUTCMonth() === 11 && (((d === 24 || d === 25) && [0, 1, 2, 11, 12, 23].includes(h)) || (d === 26 && h < 3)); };
const cl = v => Math.max(0, Math.min(1, v));
const oval = (a, x, y, rx, ry, col, rot) => { a.fillStyle = col; a.beginPath(); a.ellipse(x, y, Math.max(0, rx), Math.max(0, ry), rot || 0, 0, TAU); a.fill(); };
const poly = (a, pts, col) => { a.fillStyle = col; a.beginPath(); pts.forEach((p, i) => i ? a.lineTo(p[0], p[1]) : a.moveTo(p[0], p[1])); a.fill(); };
const grad = (a, y0, y1, c0, c1) => { const g = a.createLinearGradient(0, y0, 0, y1); g.addColorStop(0, c0); g.addColorStop(1, c1); return g; };
const petalos = (a, t) => { for (let i = 0; i < 46; i++) oval(a, rnd(i, 1) * 140 - 20 + Math.sin(t + i) * 3, (rnd(i, 2) * 110 + t * (3 + i % 5)) % 110 - 5, 1.3, .8, "#8a1030", t + i); };

function carta(a, t, m) {
  const up = cl((t - 2.3) / 1.4), y = 36 + up * 18, split = cl((t - 1.5) / .8);
  petalos(a, t);
  m.textAlign = "center";
  if (t < 2.4) { m.fillStyle = "#999"; m.font = "3.6px monospace"; m.fillText("hice una carta de amor para ti", 50, 14); }
  if (up) {
    const py = 44 - up * 38; m.fillStyle = "#f1e9d6"; m.fillRect(22, py, 56, 56);
    let n = Math.floor(Math.max(0, t - 3.4) * 15); m.font = "3.3px monospace";
    ["Si pudiera darte algo,", "te daria mis ojitos,", "pa q te veas", "como yo te veo amor."].forEach((s, i) => { m.fillStyle = i > 1 ? "#a3122f" : "#555048"; if (n > 0) m.fillText(s.slice(0, n), 50, py + 11 + i * 7); n -= s.length; });
  }
  m.fillStyle = "#2a2823"; m.fillRect(16, y, 68, 45);
  a.fillStyle = "#827d70"; a.fillRect(16, y, 68, 45);
  a.strokeStyle = "#ded7c2"; a.lineWidth = 1; a.strokeRect(16, y, 68, 45); a.beginPath();
  a.moveTo(16, y); a.lineTo(50, y + 26); a.lineTo(84, y); a.moveTo(16, y + 45); a.lineTo(43, y + 21); a.moveTo(84, y + 45); a.lineTo(57, y + 21); a.stroke();
  [-1, 1].forEach(s => {
    a.save(); a.globalAlpha = 1 - cl(t - 2.3); a.translate(50 + s * split * 10, y + 24 + split * split * 12); a.rotate(s * split * .6);
    a.beginPath(); a.rect(s < 0 ? -20 : 0, -20, 20, 40); a.clip();
    const g = a.createRadialGradient(-4, -5, 1, 0, 0, 14); g.addColorStop(0, "#ff6b80"); g.addColorStop(.5, "#b8132f"); g.addColorStop(1, "#5c0617");
    a.fillStyle = g; a.beginPath(); a.moveTo(0, 10); a.bezierCurveTo(-18, -2, -9, -15, 0, -6); a.bezierCurveTo(9, -15, 18, -2, 0, 10); a.fill(); a.restore();
  });
}

/* ---------- Flores 3D (nube de puntos con profundidad) ---------- */
const V = document.body.appendChild(el("video", { muted: true, loop: true, playsInline: true, preload: "auto", src: "video.mp4" }));
V.muted = true; V.setAttribute("playsinline", ""); V.style.cssText = "position:fixed;width:1px;height:1px;opacity:0;pointer-events:none";
const norm = v => { const l = Math.hypot(v[0], v[1], v[2]) || 1; return [v[0] / l, v[1] / l, v[2] / l]; };
/* superficie f(u,v) con luz horneada; col(u,v) da el color */
const surf = (out, f, col, nu, nv) => { for (let i = 0; i <= nu; i++) for (let j = 0; j <= nv; j++) {
  const u = i / nu, v = j / nv, p = f(u, v), q = f(u + .01, v), r = f(u, v + .01), e = [q[0] - p[0], q[1] - p[1], q[2] - p[2]], g = [r[0] - p[0], r[1] - p[1], r[2] - p[2]];
  const n = norm([e[1] * g[2] - e[2] * g[1], e[2] * g[0] - e[0] * g[2], e[0] * g[1] - e[1] * g[0]]);
  const l = .5 + .62 * Math.abs(n[0] * -.35 + n[1] * .75 + n[2] * .56), c = col(u, v);
  out.push(p[0], p[1], p[2], c[0] * l, c[1] * l, c[2] * l); } };
const mix = (a, b, k) => a.map((v, i) => v + (b[i] - v) * cl(k));
const TONOS = [[[70, 2, 18], [196, 14, 62], [255, 96, 140]], [[140, 35, 70], [232, 92, 128], [255, 190, 205]], [[150, 125, 118], [236, 222, 208], [255, 250, 240]]];
const cache3 = {};
function cabeza(open, tono, n, res) {
  const o = Math.round(open * 24) / 24, key = [o, tono, n].join(); if (cache3[key]) return cache3[key];
  const out = [], [deep, mid, rim] = TONOS[tono];
  for (let k = 0; k < n; k++) {
    const f = k / (n - 1), th0 = k * 2.39996, rad = .12 + .9 * f * (.4 + .6 * o), h = 1.02 - .5 * f * o + .1 * rnd(k, 5);
    surf(out, (u, v) => { const w = (1.15 + .25 * (1 - f)) * Math.pow(Math.sin(Math.PI * Math.min(1, v * .72 + .12)), .6), th = th0 + (u * 2 - 1) * w;
      const r = rad * Math.sin(v * 1.45) + .3 * o * f * Math.pow(v, 4) + .025 * Math.sin(u * 9 + k) * v;
      const y = h * (1 - Math.cos(v * 1.45)) / .88 - .42 * o * f * f * Math.pow(v, 5) + .07 * Math.sin(u * Math.PI) * v * v;
      return [r * Math.cos(th), y - .4, r * Math.sin(th)]; },
      (u, v) => v > .93 || (v > .8 && Math.abs(u - .5) > .47) ? mix(mid, rim, .75) : mix(deep, mid, v * v * (.75 + .35 * f) + (k % 2) * .12), res, res);
    if (n < 20) for (let q = out.length - (res + 1) * (res + 1) * 6; q < out.length; q++) if (q % 6 > 2) { const j = (q / 6 | 0) % (res + 1) / res; out[q] *= j > .88 ? 1.18 : .28 + .8 * j * j; }
  }
  return cache3[key] = new Float32Array(out);
}
const hojaS = (out, base, dir, L, W, c0, c1) => { const d = norm(dir), s = norm([-d[2], 0, d[0]]);
  surf(out, (u, v) => { const w = (u * 2 - 1) * W * Math.sin(Math.PI * Math.pow(v, .8)) * (1 + .08 * Math.sin(v * 40)), bend = -.25 * L * v * v + Math.abs(u - .5) * W * .5;
    return [base[0] + d[0] * L * v + s[0] * w, base[1] + d[1] * L * v + bend, base[2] + d[2] * L * v + s[2] * w]; },
    u => Math.abs(u - .5) < .04 ? c1 : mix(c0, c1, Math.abs(u - .5) * .5), 26, 46); };
/* z-buffer del tamaño de la rejilla de letras */
let G = null;
function lienzo(a) {
  const w = a.canvas.width, h = a.canvas.height;
  if (!G || G.c.width !== w || G.c.height !== h) { const c = el("canvas", { width: w, height: h }), x = c.getContext("2d"); G = { c, x, im: x.createImageData(w, h), z: new Float32Array(w * h) }; }
  G.im.data.fill(0); G.z.fill(-1e9); G.m = a.getTransform(); return G;
}
function puntos(g, pts, o) {
  const { s, cx, cy, yaw = 0, tilt = .45, k = 1, pos = [0, 0, 0], up } = o, M = g.m, d = g.im.data, W = g.c.width, H = g.c.height;
  const cy1 = Math.cos(yaw), sy = Math.sin(yaw), ct = Math.cos(tilt), st = Math.sin(tilt);
  let X, Y, Z; if (up) { Y = norm(up); X = norm([Y[1], -Y[0], 0]); Z = [X[1] * Y[2] - X[2] * Y[1], X[2] * Y[0] - X[0] * Y[2], X[0] * Y[1] - X[1] * Y[0]]; }
  for (let i = 0; i < pts.length; i += 6) {
    let x = pts[i] * k, y = pts[i + 1] * k, z = pts[i + 2] * k;
    if (up) { const a = x, b = y, c = z; x = a * X[0] + b * Y[0] + c * Z[0]; y = a * X[1] + b * Y[1] + c * Z[1]; z = a * X[2] + b * Y[2] + c * Z[2]; }
    x += pos[0]; y += pos[1]; z += pos[2];
    const rx = x * cy1 + z * sy, rz = z * cy1 - x * sy, ry = y * ct - rz * st, dz = y * st + rz * ct;
    const px = (M.a * (cx + rx * s) + M.e) | 0, py = (M.d * (cy - ry * s) + M.f) | 0; if (px < 0 || py < 0 || px >= W || py >= H) continue;
    const n = py * W + px; if (dz <= g.z[n]) continue; g.z[n] = dz;
    const l = .8 + .25 * cl(dz * .5 + .5), q = n * 4; d[q] = pts[i + 3] * l; d[q + 1] = pts[i + 4] * l; d[q + 2] = pts[i + 5] * l; d[q + 3] = 255;
  }
}
const volcar = (a, g) => { g.x.putImageData(g.im, 0, 0); a.save(); a.setTransform(1, 0, 0, 1, 0, 0); a.drawImage(g.c, 0, 0); a.restore(); };

let tallo = null;
function rosa(a, t, m) {
  const open = cl((t - .9) / 4.6);
  petalos(a, t);
  if (!tallo) { tallo = [];
    surf(tallo, (u, v) => [Math.sin(v * 2.6) * .09 + Math.cos(u * TAU) * .05, -3.1 + v * 2.75, Math.sin(u * TAU) * .05], () => [52, 118, 62], 16, 260);
    [[-1, -1.75, .25], [1, -2.15, .15], [-1, -2.45, -.2]].forEach(([s, y, z]) => { hojaS(tallo, [0, y, 0], [s, .25, z], 1.05, .34, [34, 92, 50], [112, 168, 104]); }); }
  const g = lienzo(a), o = { s: 23 + 3 * open, cx: 50, cy: 37, yaw: Math.sin(t * .5) * .25, tilt: .42 };
  puntos(g, tallo, o); puntos(g, cabeza(open, 0, 22, 54), Object.assign({ k: .8 + .45 * open }, o)); volcar(a, g);
  if (t < 1.7) { m.globalAlpha = 1 - t / 1.7; for (let i = 0; i < 2600; i++) { const s = (rnd(i, 3) - .5) * (16 + t * 70 * rnd(i, 4)); m.fillStyle = i % 3 ? "#ff1f66" : "#ffd5e2"; m.fillRect(50 + s, 6 + rnd(i, 5) * 72 + Math.sin(i + t * 9) * 2, .55, .55); } m.globalAlpha = 1; }
}

let ramoBase = null;
const FL = Array.from({ length: 15 }, (_, i) => { const th = i * 2.39996, ph = Math.sqrt((i + .3) / 15) * 1.2, n = [Math.sin(ph) * Math.cos(th), Math.cos(ph), Math.sin(ph) * Math.sin(th)];
  return { n, p: [n[0] * 1.9, n[1] * 1.3 - .35, n[2] * 1.9], tono: [0, 2, 1, 0, 1, 0, 2][i % 7] }; });
function ramo(a, t, m) {
  for (let i = 0; i < 150; i++) { m.globalAlpha = .25 + .75 * Math.abs(Math.sin(t * 2 + i)); m.fillStyle = "#e8ecff"; const s = i % 11 ? .35 : .9; m.fillRect(rnd(i, 13) * 160 - 30, rnd(i, 14) * 115 - 8, s, s); } m.globalAlpha = 1;
  if (!ramoBase) { const b = ramoBase = [];
    for (let i = 0; i < 34; i++) { const th = i * 2.39996, r = .7 + rnd(i, 21) * .7; hojaS(b, [Math.cos(th) * r, .15 + rnd(i, 22) * .5 - r * .25, Math.sin(th) * r], [Math.cos(th), .15, Math.sin(th)], .75, .2, [40, 92, 66], [126, 176, 142]); }
    const cono = (y0, y1, r0, r1, col, nv) => surf(b, (u, v) => { const th = u * TAU, r = (r0 + (r1 - r0) * v) * (1 + .05 * Math.sin(th * 11)); return [r * Math.cos(th), y0 + (y1 - y0) * v, r * Math.sin(th)]; }, col, 300, nv);
    cono(.12, -2.1, 1.5, .24, (u, v) => v < .04 ? [255, 244, 220] : mix([226, 206, 168], [190, 168, 132], (Math.sin(u * 70) + 1) / 3), 130);
    cono(-2.1, -2.85, .24, .55, () => [224, 206, 172], 50);
    cono(-1.95, -2.2, .34, .34, () => [214, 22, 52], 26);
    [-1, 1].forEach(s => { hojaS(b, [0, -2.05, .4], [s, .15, .5], .75, .22, [190, 14, 44], [255, 80, 100]); surf(b, (u, v) => [s * (.08 + v * .55) + (u - .5) * .22, -2.15 - v * 1.05, .42 + .08 * Math.sin(v * 5)], () => [200, 18, 48], 20, 80); }); }
  const g = lienzo(a), grow = cl(t / 1.6), o = { s: 18, cx: 50, cy: 46, yaw: Math.sin(t * .45) * .35, tilt: .7 };
  puntos(g, ramoBase, o);
  FL.forEach((f, i) => { const e = cl((t - .5 - i * .11) / 1.1); if (e > 0) puntos(g, cabeza(.25 + .5 * e, f.tono, 11, 32), Object.assign({ k: .56 * (.3 + .7 * e) * grow, pos: f.p, up: f.n }, o)); });
  volcar(a, g);
  if (t > 3) { m.fillStyle = "#ffd1d8"; m.textAlign = "center"; m.font = "bold 5px monospace"; m.fillText("Te amo, Amayely", 50, 4); }
}

/* escena del video: se dibuja nítido, sin volver a convertirlo en letras */
function girasoles(a, t, m) {
  if (V.paused) V.play().catch(() => {});
  if (Math.abs(V.currentTime - t) > .4 && V.readyState) V.currentTime = Math.min(t, 30);
  if (V.readyState < 2) return;
  const k = Math.min(100 / V.videoHeight, 118 / V.videoWidth), w = V.videoWidth * k, h = V.videoHeight * k;
  m.imageSmoothingQuality = "high"; m.drawImage(V, 50 - w / 2, 50 - h / 2, w, h);
}

/* rejilla de letras: cada celda toma el color de la escena y un símbolo según su brillo */
const RAMPA = ".:-=+*oxe%#&8@";
const atlas = (cw, ch) => Array.from(RAMPA, g => { const c = el("canvas", { width: cw, height: ch }), x = c.getContext("2d");
  x.fillStyle = "rgba(255,255,255,.22)"; x.fillRect(0, 0, cw, ch); x.fillStyle = "#fff"; x.font = `bold ${Math.round(ch * 1.05)}px ui-monospace,Menlo,monospace`; x.textAlign = "center"; x.textBaseline = "middle"; x.fillText(g, cw / 2, ch / 2); return c; });

function movie(after) {
  if (cine) return;
  /* funcion, segundos, titulo, audio, inicio del audio, velocidad del dibujo */
  const sc = [[carta, 8.5, "carta.py", "carta.mp3", 0, 1], [rosa, 6.66, "rosa.py", "carta.mp3", 8.5, 1], [girasoles, 30.1, "girasoles.js", "girasoles.mp3", 0, 1], [ramo, 20.1, "ramo.py", "ramo.mp3", 0, .55]];
  const box = cine = document.body.appendChild(el("div", { id: "cine" })), c = box.appendChild(el("canvas")), x = c.getContext("2d");
  const layer = el("canvas"), k = layer.getContext("2d"), low = el("canvas"), a = low.getContext("2d", { willReadFrequently: true }), pre = box.appendChild(el("pre"));
  let W, H, d, cw, ch, glifos, i = 0, t0 = performance.now(), raf, timer, ultimo = 0, spot = false;
  const size = () => { d = Math.min(devicePixelRatio || 1, 1.75); W = box.clientWidth; H = box.clientHeight; c.width = layer.width = W * d; c.height = layer.height = H * d;
    const u = Math.max(3.4, Math.min(W, H * .7 - 110) / 112); cw = Math.max(4, Math.round(u * d)); ch = Math.round(cw * 1.4); glifos = atlas(cw, ch);
    low.width = Math.ceil(c.width / cw); low.height = Math.ceil(c.height / ch); };
  const end = () => { au.pause(); V.pause(); document.removeEventListener("visibilitychange", hidden); if (spot && SONG.ctl) SONG.ctl.play(); cancelAnimationFrame(raf); clearInterval(timer); removeEventListener("resize", size); box.remove(); cine = null;
    document.querySelectorAll("main,#intro,#nav").forEach(e => e.inert = false); if ($("snow")) $("snow").hidden = false; };
  if ($("snow")) $("snow").hidden = true;
  size(); addEventListener("resize", size);
  const play = t => {
    const [, , , file, off] = sc[i], at = off + t;
    if (au.getAttribute("src") !== file) { au.src = file; au.currentTime = at; }
    else if (Math.abs(au.currentTime - at) > .4) au.currentTime = at;
    au.play().catch(() => {});
  };
  const go2 = k => { i = k; t0 = performance.now(); play(0); };
  const hidden = () => { if (document.hidden) au.pause(); else play((performance.now() - t0) / 1000); };
  document.addEventListener("visibilitychange", hidden);
  c.onclick = () => { if (au.paused) play((performance.now() - t0) / 1000); else go2((i + 1) % sc.length); };
  /* que no se mezcle con Spotify ni con los efectos de la pagina */
  ["pointerdown", "touchstart"].forEach(ev => box.addEventListener(ev, e => e.stopPropagation(), { passive: true }));
  play(0);
  const b = box.appendChild(el("button", { className: "btn" }, "Cerrar ✕")); b.onclick = () => { end(); if (after) after(); };
  const cd = box.appendChild(el("div", { id: "cd" })), lbl = cd.appendChild(el("span")), num = cd.appendChild(el("b"));
  const tick = () => { const f = Math.max(0, Math.ceil((XMAS - Date.now() - skew) / 1000)), p = n => String(n).padStart(2, "0");
    lbl.textContent = f ? "Falta para Navidad, amor" : "¡Ya es Navidad!"; num.textContent = f ? `${p(f / 3600 | 0)}:${p(f / 60 % 60 | 0)}:${p(f % 60)}` : "Feliz Navidad 🎄"; };
  tick(); timer = setInterval(tick, 500);
  (function frame(now) {
    let t = Math.max(0, ((now || t0) - t0) / 1000);
    if (t > sc[i][1]) { if (i === sc.length - 1) { end(); if (after) after(); return; } go2(i + 1); t = 0; }
    if (now - ultimo > 1000) { ultimo = now; if (typeof SONG !== "undefined" && SONG.ctl && !SONG.paused) { spot = true; SONG.ctl.pause(); } }
    const solo = sc[i][0] === girasoles; pre.hidden = solo;
    const top = 110, area = (solo ? H - 12 : H * .7) - top, S = Math.min(W, area) / 100, ox = (W - 100 * S) / 2, oy = top + (area - 100 * S) / 2;
    x.setTransform(d, 0, 0, d, 0, 0); x.fillStyle = "#030203"; x.fillRect(0, 0, W, H);
    a.setTransform(1, 0, 0, 1, 0, 0); a.clearRect(0, 0, low.width, low.height);
    a.setTransform(d * S / cw, 0, 0, d * S / ch, d * ox / cw, d * oy / ch);
    x.save(); x.beginPath(); x.rect(0, top - 8, W, area + 8); x.clip(); x.translate(ox, oy); x.scale(S, S);
    sc[i][0](a, t * sc[i][5], x);
    x.restore();
    if (sc[i][0] !== girasoles) {
      V.pause();
      const px = a.getImageData(0, 0, low.width, low.height).data;
      k.globalCompositeOperation = "source-over"; k.clearRect(0, 0, layer.width, layer.height);
      for (let n = 0, q = 0; n < low.width * low.height; n++, q += 4) if (px[q + 3] > 40) {
        const l = (px[q] * .4 + px[q + 1] * .45 + px[q + 2] * .15) / 255;
        k.drawImage(glifos[Math.min(RAMPA.length - 1, Math.sqrt(l) * RAMPA.length | 0)], n % low.width * cw, (n / low.width | 0) * ch);
      }
      k.globalCompositeOperation = "source-in"; k.imageSmoothingEnabled = false; k.drawImage(low, 0, 0, low.width * cw, low.height * ch);
      x.save(); x.beginPath(); x.rect(0, top - 8, W, area + 8); x.clip(); x.drawImage(layer, 0, 0, W, H); x.restore();
    }
    const src = sc[i][0].toString().split("\n"), n = Math.floor(t * 6) + 3, from = Math.max(0, n - Math.floor(H * .3 / 15) + 2);
    pre.textContent = `andre.dev  ·  ${sc[i][2]}\n` + Array.from({ length: n - from }, (_, k) => `${String(from + k + 1).padStart(4)}  ${src[(from + k) % src.length]}`).join("\n") + "▌";
    raf = requestAnimationFrame(frame);
  })();
}

/* ---------- Cuentas regresivas ---------- */
const main = document.querySelector("main"), hero = $("hero");
const sec = el("section", { id: "navidad" });
sec.innerHTML = `<h2>Se viene lo bonito</h2><div class="nv"><div><span>Faltan</span><b id="dm"></b><span id="tm"></span></div><div><span id="x1"></span><b id="dx"></b><span id="x2"></span></div></div><button class="btn" id="ver">▶ Ver nuestra película de Navidad</button>`;
main.insertBefore(sec, hero.nextSibling);
$("ver").onclick = () => movie();
const dia = ms => Math.floor((ms - 5 * 3600e3) / 864e5);
function count() {
  const now = Date.now(); let k = 1, next;
  while ((next = Date.UTC(2026, 9 + k, 5, 12, 26)) <= now) k++;
  const d = dia(next) - dia(now);
  $("dm").textContent = d; $("tm").textContent = `${d === 1 ? "día" : "días"} para cumplir ${k} ${k === 1 ? "mes" : "meses"} juntos`;
  const p = new Date(now - 5 * 3600e3), hoy = p.getUTCMonth() === 11 && p.getUTCDate() === 25;
  let y = p.getUTCFullYear(); if (Date.UTC(y, 11, 25, 5) <= now) y++;
  const s = Math.floor((Date.UTC(y, 11, 25, 5) - now) / 1000), two = n => String(n).padStart(2, "0");
  $("x1").textContent = hoy ? "¡Hoy es!" : "Navidad llega en";
  $("dx").textContent = hoy ? "🎄" : s >= 86400 ? Math.ceil(s / 86400) : `${two(s / 3600 | 0)}:${two(s / 60 % 60 | 0)}`;
  $("x2").textContent = hoy ? "Feliz Navidad, mi amor" : s >= 86400 ? "días" : `horas y minutos (${two(s % 60)} s)`;
}
count(); setInterval(count, 1000);

/* ---------- Video: próximamente ---------- */
if ($("vid")) $("vid").innerHTML = `<div class="soon"><b>COMING SOON</b><p>Nuestro video llega muy pronto ♥</p></div>`;

/* ---------- Chat en vivo, cifrado ---------- */
document.head.appendChild(el("style", {}, `
#snow[hidden]{display:none}#cine [hidden]{display:none!important}#snow{z-index:160!important}
#cd{position:absolute;top:calc(8px + env(safe-area-inset-top,0px));left:0;right:0;text-align:center;color:#bbb;pointer-events:none}
#cd b{display:block;font:600 2.6rem ui-monospace,monospace;color:#ffd1d8}
#cd{top:calc(58px + env(safe-area-inset-top,0px))!important}#cd b{font-size:2rem!important}
#intro.cerrado #enter{display:none}
#evt{margin:14px auto 0;max-width:90vw;color:#ffd77a;font-size:.95rem}#evt[hidden]{display:none}
#evt b{display:block;font-size:2.4rem;color:#fff6f1;font-variant-numeric:tabular-nums}
#mini{display:none;margin:8px auto 0;width:30px;height:30px;border-radius:50%;border:1px solid #ff5d6c;background:none;color:#ff5d6c;cursor:pointer;font-size:14px}
#intro.cerrado #mini.ver{display:block}
@media (hover:hover) and (pointer:fine){#intro.cerrado #mini{display:block}}
.log p small{display:block;font-size:.65rem;opacity:.6}.chips{display:flex;gap:6px;overflow-x:auto;padding-bottom:6px}.chips .btn{flex:none;font-size:.8rem;padding:7px 12px}
`));
const enc = new TextEncoder(), dec = new TextDecoder();
const b64 = u => btoa(Array.from(u, v => String.fromCharCode(v)).join("")), unb = s => Uint8Array.from(atob(s), v => v.charCodeAt(0));
const keep = (k, v) => { try { if (v === undefined) return localStorage.getItem(k); localStorage.setItem(k, v); } catch (e) {} return null; };
const found = location.hash.match(/^#k=([\w-]{16,})$/);
if (found) { keep("aa-k", found[1]); history.replaceState(null, "", location.pathname + location.search); }
const SECRET = found ? found[1] : keep("aa-k");
/* Mensajes de Andre, con su forma de hablar */
const MIOS = ["Hola", "Amor", "Feliz navidaaad", "JSSKAJAJSJAJAJJSJJAJSSJA", "Te hice una cosita", "Tu sonrisa me hace feliz", "Contigo me siento muyy feliz",
  "Me haces quererte cada dia mucho maas q ayer JJSJDAJS", "Tu forma de entenderme es unica", "Eres mi calma y mi razon de vivir", "Lo mejor que me paso en la vida: estar contigo", "Te ves tan hermosa amor", "Escribeme si? JSSJAJ"];

const chat = el("section", { id: "chat" });
chat.innerHTML = `<h2>Nuestro chat</h2><div class="chat"><p id="est"></p><div class="log" id="log" aria-live="polite"></div><div id="ctl"><p>Pista: el día q nos conocimos (solo el número)</p><input id="pw" inputmode="numeric" maxlength="2" placeholder="dia" autocomplete="off"><button class="btn" id="go">Abrir</button><p id="err"></p></div></div>`;
main.insertBefore(chat, sec.nextSibling);
if ($("nav")) $("nav").appendChild(el("a", { href: "#chat" }, "Chat"));

async function unlock() {
  const day = $("pw").value.trim().padStart(2, "0"), err = $("err");
  if (day !== "05") { err.textContent = "Nooo, ese dia no es 🙈"; return; }
  if (!SECRET) { err.textContent = "Abre la pagina con el enlace privado q te mando Andre, amor"; return; }
  if (!window.crypto || !crypto.subtle) { err.textContent = "Abre la pagina con https://"; return; }
  err.textContent = "Abriendo…";
  const base = await crypto.subtle.importKey("raw", enc.encode(SECRET + ":" + day), "PBKDF2", false, ["deriveKey"]);
  const key = await crypto.subtle.deriveKey({ name: "PBKDF2", salt: enc.encode("andre-amayely"), iterations: 200000, hash: "SHA-256" }, base, { name: "AES-GCM", length: 256 }, false, ["encrypt", "decrypt"]);
  const hash = new Uint8Array(await crypto.subtle.digest("SHA-256", enc.encode("sala:" + SECRET)));
  const url = "https://ntfy.sh/aa-" + Array.from(hash.slice(0, 16), v => v.toString(16).padStart(2, "0")).join("");
  const ctl = $("ctl");
  const start = yo => {
    keep("aa-yo", yo); ctl.textContent = "";
    const log = $("log"), est = $("est"), seen = new Set(); let hist = [];
    try { hist = JSON.parse(keep("aa-h") || "[]"); } catch (e) {}
    const bub = (w, s, ts) => { const b = el("p", { className: w === yo ? "ella" : "el" }, s); b.appendChild(el("small", {}, (w === "andre" ? "Andre" : "Amayely") + (ts ? " · " + new Date(ts).toLocaleTimeString("es-PE", { hour: "numeric", minute: "2-digit" }) : ""))); log.appendChild(b); log.scrollTop = log.scrollHeight; };
    MIOS.slice(0, 3).concat(MIOS.slice(4, 7), MIOS[12]).forEach(s => bub("andre", s));
    let queue = Promise.resolve();
    const take = (raw, save) => { queue = queue.then(async () => {
      if (seen.has(raw)) return; seen.add(raw);
      try { const u = unb(raw), m = JSON.parse(dec.decode(await crypto.subtle.decrypt({ name: "AES-GCM", iv: u.slice(0, 12) }, key, u.slice(12))));
        bub(m.w, m.s, m.ts); if (save) { hist.push(raw); hist = hist.slice(-300); keep("aa-h", JSON.stringify(hist)); } } catch (e) {}
    }); };
    hist.forEach(r => take(r, false));
    const es = new EventSource(url + "/sse?since=all");
    es.onopen = () => est.textContent = "🟢 en vivo";
    es.onerror = () => est.textContent = "🟡 reconectando…";
    es.onmessage = e => { try { const j = JSON.parse(e.data); if (j.message) take(j.message, true); } catch (x) {} };
    const inp = el("input", { placeholder: "Escribe un mensaje…", maxLength: 500 }), ok = el("button", { className: "btn" }, "Enviar"), fail = el("p");
    const send = async text => {
      const s = text.trim(); if (!s) return false;
      const iv = crypto.getRandomValues(new Uint8Array(12)), ct = new Uint8Array(await crypto.subtle.encrypt({ name: "AES-GCM", iv }, key, enc.encode(JSON.stringify({ w: yo, s, ts: Date.now() }))));
      const raw = b64(Uint8Array.from([...iv, ...ct]));
      try { const r = await fetch(url, { method: "POST", body: raw }); if (!r.ok) throw 0; } catch (e) { fail.textContent = "No se envio, intenta otra vez"; return false; }
      fail.textContent = ""; take(raw, true); return true;
    };
    const write = async () => { const v = inp.value; inp.value = ""; if (!(await send(v))) inp.value = v; };
    ok.onclick = write; inp.onkeydown = e => { if (e.key === "Enter") write(); };
    if (yo === "andre") { const chips = el("div", { className: "chips" }); MIOS.forEach(s => { const b = el("button", { className: "btn" }, s); b.onclick = () => send(s); chips.appendChild(b); }); ctl.appendChild(chips); }
    const other = el("button", { className: "btn" }, "Cambiar quien soy"); other.onclick = () => { es.close(); keep("aa-yo", ""); log.textContent = ""; est.textContent = ""; who(); };
    ctl.append(inp, ok, other, fail);
  };
  const who = () => { ctl.textContent = ""; ctl.appendChild(el("p", {}, "¿Quien eres?")); [["andre", "Soy Andre"], ["amayely", "Soy Amayely"]].forEach(([v, n]) => { const b = el("button", { className: "btn" }, n); b.onclick = () => start(v); ctl.appendChild(b); }); };
  const saved = keep("aa-yo"); saved ? start(saved) : who();
}
$("go").onclick = unlock; $("pw").onkeydown = e => { if (e.key === "Enter") unlock(); };

window.pelicula = movie;
})();
