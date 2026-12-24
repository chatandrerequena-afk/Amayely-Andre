(function () {
"use strict";
const $ = id => document.getElementById(id), TAU = Math.PI * 2;
/* Horario (hora de Perú): animaciones desde las 11:00 p.m. del 24 hasta las 3:00 a.m. del 25 */
const INICIO = Date.UTC(2026, 11, 25, 4), NAVIDAD = Date.UTC(2026, 11, 25, 5), FIN = Date.UTC(2026, 11, 25, 8);

document.head.appendChild(document.createElement("style")).textContent = `
#pt{position:fixed;inset:0;z-index:140;color:#fff6f1;background:radial-gradient(120% 80% at 50% 0,#14402f,#07140f 70%);user-select:none;-webkit-user-select:none;-webkit-touch-callout:none}
#pt-c{position:absolute;inset:0;width:100%;height:100%;touch-action:none;cursor:grab}
#pt header{position:absolute;left:0;right:0;top:calc(5vh + env(safe-area-inset-top,0px));text-align:center;pointer-events:none;padding:0 12px}
#pt-arco{width:min(78vw,340px);max-height:16vh;overflow:visible;margin:0 auto}
#pt h1{font:400 clamp(2rem,8vw,3.2rem) "Great Vibes",cursive;color:#ffd1d1;margin-top:1vh}
#pt p{color:#ffd77a}
#pt-reloj{font-size:clamp(2.6rem,12vw,5rem);font-weight:600;font-variant-numeric:tabular-nums;line-height:1.2}
#pt-ayuda{font-size:.85rem;opacity:.75}
#pt-entrar{pointer-events:auto;margin-top:12px;padding:13px 30px;border-radius:99px;border:1px solid #ffd77a;background:#9d1f32;font-weight:600}
#pt-cora{position:absolute;right:16px;bottom:16px;width:56px;height:56px;border-radius:50%;border:1px solid #ffd77a;background:#9d1f32;font-size:24px}
#pt [hidden]{display:none}
#luces{z-index:141}`;
const capa = document.body.appendChild(document.createElement("div")); capa.id = "pt";
capa.innerHTML = `<canvas id="pt-c"></canvas><header><svg id="pt-arco" viewBox="0 0 340 120" aria-hidden="true">
    <path d="M42 10C58 14 66 36 62 60C66 84 58 106 42 110" fill="none" stroke="#c98b4a" stroke-width="5" stroke-linecap="round"/>
    <path id="pt-cuerda" fill="none" stroke="#fff1dc" stroke-width="1.4"/>
    <g id="pt-flecha" stroke="#ffd77a" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="M0 60H82M70 51L82 60L70 69M0 60L-8 51M0 60L-8 69M8 60L0 51M8 60L0 69"/></g>
    <circle id="pt-onda" cx="222" cy="60" r="30" fill="none" stroke="#ff5d6c" stroke-width="2"/>
    <g transform="translate(222 60)"><g id="pt-latido"><path transform="scale(4) translate(-12 -12)" fill="#ff5d6c" d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54z"/></g></g>
  </svg><h1>Feliz Navidad, Amayely</h1><p id="pt-lbl"></p><div id="pt-reloj"></div>
<p id="pt-ayuda">Mantén presionada la nieve para hacer una bola. Pon una sobre otra y arma un muñeco ⛄</p><button id="pt-entrar" hidden></button></header><button id="pt-cora" aria-label="Iniciar animación" hidden>♥</button>`;
/* los toques en la portada no deben encender la música de la página */
["pointerdown", "touchstart", "keydown"].forEach(ev => capa.addEventListener(ev, e => e.stopPropagation(), { passive: true }));
const cerrar = si => { document.documentElement.style.overflow = si ? "hidden" : ""; document.querySelectorAll("main,#nav,#intro").forEach(e => e.inert = si); if ($("snow")) $("snow").hidden = si; };
cerrar(true);
const entrar = () => { if (!capa.isConnected) return; capa.remove(); cerrar(false); $("enter").onclick(); };

/* ---- Corazón secreto: solo en TU PC. Abre una vez con #andre-corazon (#salir lo quita) ---- */
const clave = () => {
  const h = location.hash; let yo = h === "#andre-corazon";
  try { if (yo) localStorage.setItem("aa-andre", "1"); if (h === "#salir") localStorage.removeItem("aa-andre"); yo = h !== "#salir" && (yo || localStorage.getItem("aa-andre") === "1"); } catch (e) {}
  if (h === "#andre-corazon" || h === "#salir") history.replaceState(null, "", location.pathname + location.search);
  $("pt-cora").hidden = !(yo && matchMedia("(hover: hover) and (pointer: fine)").matches);
};
clave(); addEventListener("hashchange", clave);
$("pt-cora").onclick = () => window.pelicula(() => cerrar(true));

/* ---- Contador y horario ---- */
let skew = 0;
const tick = () => {
  if (!capa.isConnected) return;
  const t = Date.now() + skew, antes = t < INICIO, show = t >= INICIO && t < FIN;
  const meta = antes ? INICIO : NAVIDAD, f = Math.max(0, Math.ceil((meta - t) / 1000)), p = n => String(n).padStart(2, "0");
  $("pt-lbl").textContent = antes ? "Nuestra sorpresa empieza a las 11:00 p.m." : f ? "¡Ya empezó! Falta para Navidad" : "¡Ya es Navidad!";
  $("pt-reloj").textContent = f ? `${p(f / 3600 | 0)}:${p(f / 60 % 60 | 0)}:${p(f % 60)}` : "🎄❤️🎄";
  const b = $("pt-entrar"); b.hidden = antes; b.textContent = show ? "Abrir mi regalo ♥" : "Entrar ♥";
  b.onclick = () => show ? window.pelicula(entrar) : entrar();
};
tick(); setInterval(tick, 250);
if (location.protocol.startsWith("http")) fetch(location.pathname, { method: "HEAD", cache: "no-store" }).then(r => { const s = Date.parse(r.headers.get("date")); if (s) { skew = s - Date.now(); tick(); } }).catch(() => {});


/* ---- Santa en su trineo ---- */
const elipse = (cx, cy, rx, ry, col, rot) => { x.fillStyle = col; x.beginPath(); x.ellipse(cx, cy, rx, ry, rot || 0, 0, TAU); x.fill(); };
const forma = (d, col) => { x.fillStyle = col; x.fill(new Path2D(d)); };
const trazo = (d, w, col) => { x.strokeStyle = col; x.lineWidth = w; x.lineCap = x.lineJoin = "round"; x.stroke(new Path2D(d)); };
function reno(px, py, fase, guia) {
  x.save(); x.translate(px, py + Math.sin(fase) * 4);
  const p = Math.sin(fase) * 11;
  trazo(`M-14 6Q${-22 - p} 18 ${-26 - p} 30M-8 8Q${-12 - p * .6} 20 ${-12 - p} 32`, 3.4, "#6f4526");
  trazo(`M12 6Q${20 + p} 16 ${28 + p} 24M17 5Q${24 + p * .6} 18 ${22 + p} 31`, 3.4, "#8a5a33");
  elipse(0, 0, 24, 12, "#9a6739"); elipse(2, 5, 17, 6, "#c79a6b"); elipse(-23, -5, 6, 4, "#f3e3cf", -.6);
  forma("M12 -4Q22 -10 26 -24L36 -20Q32 -4 22 5Z", "#9a6739");
  elipse(34, -26, 11, 8, "#a8713f", .35); elipse(43, -22, 6, 4.5, "#c79a6b", .35);
  elipse(27, -33, 3, 7, "#8a5a33", -.8);
  trazo("M30 -33Q26 -50 14 -52M25 -44L28 -53M21 -49L14 -59M36 -33Q40 -48 52 -50M40 -43L37 -53M46 -48L52 -58", 2.6, "#e2c48f");
  elipse(37, -28, 1.8, 2, "#1a0f08"); elipse(37.6, -28.6, .6, .6, "#fff");
  if (guia) { x.shadowColor = "#ff2d3f"; x.shadowBlur = 16; elipse(49, -21, 4.2, 4.2, "#ff2d3f"); x.shadowBlur = 0; } else elipse(48.5, -21, 2.6, 2.6, "#2a170c");
  trazo("M13 -2Q22 6 28 -8", 3.5, "#c81d33"); elipse(21, 2, 2.6, 2.6, "#ffd24a");
  x.restore();
}
function santa(now) {
  const T = 13000, ciclo = now % T, dur = 10000; if (ciclo > dur) return;
  const vuelta = Math.floor(now / T) % 2, q = ciclo / dur, s = Math.max(.55, Math.min(1.25, W / 820)), ancho = 440 * s;
  const px = -ancho + q * (W + ancho * 2), py = H * .66 + Math.sin(q * 9) * 20 - q * H * .06;
  x.save(); if (vuelta) { x.translate(W, 0); x.scale(-1, 1); }
  for (let i = 0; i < 46; i++) { const a = i / 46; x.globalAlpha = (1 - a) * (.5 + .5 * Math.sin(now / 90 + i * 2)); elipse(px - 70 * s - a * 260 * s, py + 14 * s + Math.sin(i * 7.3 + now / 300) * 18 * a * s, 2.6 * (1 - a) + .5, 2.6 * (1 - a) + .5, "#ffe58a"); }
  x.globalAlpha = 1; x.translate(px, py); x.scale(s, s);
  trazo("M10 -2Q80 26 130 -6Q190 20 236 -10", 1.6, "#ffd24a");
  [[140, 6, 0, 0], [240, -4, 1.7, 1]].forEach(([a, b, f, g]) => { reno(a - 14, b - 9, now / 95 + f + 1.2, 0); reno(a, b, now / 95 + f, g); });
  /* trineo, saco y Santa */
  trazo("M-92 38H8Q34 38 34 20M-68 28L-74 38M-14 28L-8 38", 4.5, "#ffd24a");
  elipse(-64, -16, 25, 28, "#7a4a24", -.25); trazo("M-76 -38Q-66 -32 -54 -42", 4, "#ffd24a");
  forma("M-80 -48h15v15h-15z", "#2e9e62"); trazo("M-72.5 -48v15", 3, "#ffd24a");
  forma("M-62 -50h13v14h-13z", "#2f6fd0"); trazo("M-55.5 -50v14", 3, "#fff");
  elipse(-20, -10, 19, 23, "#d7263d"); trazo("M-21 -28V8", 6, "#fff"); trazo("M-38 2H-2", 7, "#1d1d22"); forma("M-24 -2h9v8h-9z", "#ffd24a");
  trazo("M-17 -18Q2 -8 14 -16", 9, "#c81d33"); trazo("M11 -15l4 -2", 10, "#fff"); elipse(19, -18, 5.5, 5, "#1f6b49");
  elipse(-16, -39, 11, 11, "#f2bd96");
  forma("M-28 -36Q-31 -12 -15 -13Q1 -11 -3 -36Q-9 -29 -16 -33Q-22 -29 -28 -36Z", "#fff");
  elipse(-12, -33, 7, 3.2, "#fff", .2); elipse(-20, -33, 6, 3, "#fff", -.25); elipse(-10, -38, 3, 2.7, "#e8827a");
  elipse(-19, -42, 1.6, 2, "#22140d"); elipse(-9, -43, 1.6, 2, "#22140d");
  forma("M-29 -46Q-18 -72 -40 -68Q-52 -64 -55 -50Q-40 -60 -30 -46L-3 -47Q-7 -62 -22 -64Z", "#d7263d");
  trazo("M-29 -47Q-16 -53 -3 -47", 7, "#fff"); elipse(-56, -49, 6, 6, "#fff");
  forma("M-90 -12Q-78 -2 -52 -2Q-20 14 -6 -4Q6 -20 20 -8Q30 4 16 14Q28 12 30 6Q30 30 2 30H-70Q-92 24 -90 -12Z", "#b3162c");
  trazo("M-90 -12Q-78 -2 -52 -2Q-20 14 -6 -4Q6 -20 20 -8Q30 4 16 14", 4, "#ffd24a");
  trazo("M-74 14Q-50 24 -26 17T8 16", 2.5, "#ffd24a");
  x.restore();
  if (q > .3 && q < .6) { x.fillStyle = "#ffd77a"; x.font = "600 18px system-ui"; x.textAlign = "center"; x.fillText("¡Jo, jo, jo!", Math.max(60, Math.min(W - 60, vuelta ? W - px : px)), py - 85 * s); }
}
/* ---- Arco y flecha ---- */
function tiro(now) {
  const f = (now % 2600) / 2600, tenso = Math.min(1, f / .42), vuelo = Math.max(0, (f - .46) / .34);
  const x = vuelo ? 42 + (vuelo < .3 ? Math.sin(vuelo * 60) * 5 * (1 - vuelo / .3) : 0) : 42 - 30 * (1 - (1 - tenso) ** 3);
  $("pt-cuerda").setAttribute("d", `M42 10L${x} 60L42 110`);
  $("pt-flecha").setAttribute("transform", `translate(${vuelo ? 12 + vuelo * 330 : x} 0)`);
  $("pt-flecha").style.opacity = f < .08 ? f / .08 : vuelo > .75 ? Math.max(0, (1 - vuelo) * 4) : 1;
  const g = Math.max(0, Math.min(1, (f - .57) / .35)), on = g > 0 && g < 1;
  $("pt-latido").setAttribute("transform", `scale(${1 + (on ? Math.sin(g * Math.PI * 3) * .2 * (1 - g) : 0)})`);
  $("pt-onda").setAttribute("r", 30 + g * 55); $("pt-onda").style.opacity = on ? 1 - g : 0;
}

/* ---- Nieve que cae, se acumula y se puede agarrar ---- */
const c = $("pt-c"), x = c.getContext("2d"), N = 8;
let W, H, suelo = [], balls = [], held = null, mx = 0, my = 0;
const copos = Array.from({ length: innerWidth < 700 ? 110 : 220 }, () => ({ x: Math.random(), y: Math.random(), r: 1 + Math.random() * 2.6, f: Math.random() * TAU }));
function size() { if (!capa.isConnected) return; const d = Math.min(devicePixelRatio || 1, 2); W = innerWidth; H = innerHeight; c.width = W * d; c.height = H * d; x.setTransform(d, 0, 0, d, 0, 0);
  suelo = Array.from({ length: Math.ceil(W / N) + 1 }, (_, i) => suelo[i] || 26 + Math.sin(i / 7) * 7);
  balls.forEach(b => { b.x = Math.min(W - b.r, b.x); b.y = Math.min(H - b.r, b.y); }); }
addEventListener("resize", size); size();
const piso = px => H - (suelo[Math.max(0, Math.min(suelo.length - 1, Math.round(px / N)))] || 0);

c.addEventListener("pointerdown", e => { if (e.button) return; c.setPointerCapture(e.pointerId); mx = e.clientX; my = e.clientY;
  const i = balls.findLastIndex(b => Math.hypot(b.x - mx, b.y - my) < b.r * 1.1);
  if (i >= 0) { held = balls.splice(i, 1)[0]; held.grow = false; } else held = { x: mx, y: my, r: 12, vy: 0, grow: true };
  balls.push(held); if (balls.length > 24) balls.shift(); c.style.cursor = "grabbing"; });
c.addEventListener("pointermove", e => { mx = e.clientX; my = e.clientY; });
const soltar = () => { if (held) { held.vy = 0; held.grow = false; held = null; } c.style.cursor = "grab"; };
c.addEventListener("pointerup", soltar); c.addEventListener("pointercancel", soltar); addEventListener("blur", soltar);
c.addEventListener("contextmenu", e => e.preventDefault());

const circ = (cx, cy, r, col) => { x.fillStyle = col; x.beginPath(); x.arc(cx, cy, r, 0, TAU); x.fill(); };
const linea = (pts, w, col) => { x.strokeStyle = col; x.lineWidth = w; x.lineCap = x.lineJoin = "round"; x.beginPath(); pts.forEach((p, i) => i ? x.lineTo(...p) : x.moveTo(...p)); x.stroke(); };

function fisica(k) {
  /* de abajo hacia arriba, para que cada bola se apoye en las que ya están quietas */
  const orden = balls.filter(b => b !== held).sort((a, b) => b.y - a.y), listos = [];
  for (const b of orden) {
    b.vy += .6 * k; b.y += b.vy * k; b.base = null;
    let y = piso(b.x) - b.r * .85, base = null;
    for (const o of listos) if (!o.tapa && Math.abs(o.x - b.x) < o.r * .9 && b.r <= o.r * 1.15 && b.y < o.y) { const t = o.y - o.r * .8 - b.r * .7; if (t < y) { y = t; base = o; } }
    b.tapa = false;
    if (b.y >= y) { b.y = y; b.vy = 0; b.base = base; if (base) { base.tapa = true; b.x += (base.x - b.x) * Math.min(1, .2 * k); } }
    listos.push(b);
    /* una bola admite solo otra encima */
    listos.forEach(o => o.tapa = listos.some(q => q.base === o));
  }
}
function munecos() {
  for (const b of balls) circ(b.x, b.y, b.r, sombra(b));
  for (const top of balls) {
    if (!top.base || balls.some(q => q.base === top) || top === held) continue;
    const { x: cx, y, r } = top, cuerpo = top.base;
    circ(cx - r * .32, y - r * .2, r * .11, "#18212b"); circ(cx + r * .32, y - r * .2, r * .11, "#18212b");
    x.fillStyle = "#ff8a1f"; x.beginPath(); x.moveTo(cx, y - r * .02); x.lineTo(cx + r * .9, y + r * .14); x.lineTo(cx, y + r * .22); x.fill();
    for (let i = -2; i <= 2; i++) circ(cx + i * r * .18, y + r * (.52 - i * i * .04), r * .06, "#18212b");
    linea([[cx - r * .75, y + r * .7], [cx, y + r * .9], [cx + r * .75, y + r * .7]], r * .28, "#d7263d");
    linea([[cx + r * .45, y + r * .85], [cx + r * .62, y + r * 1.55]], r * .25, "#d7263d");
    x.fillStyle = "#b81d33"; x.beginPath(); x.moveTo(cx - r * .8, y - r * .65); x.quadraticCurveTo(cx - r * .2, y - r * 2.2, cx + r * 1.05, y - r * 1.35); x.lineTo(cx + r * .8, y - r * .65); x.fill();
    linea([[cx - r * .8, y - r * .68], [cx + r * .8, y - r * .68]], r * .3, "#fff"); circ(cx + r * 1.08, y - r * 1.33, r * .22, "#fff");
    const R = cuerpo.r;
    [-1, 1].forEach(s => linea([[cuerpo.x + s * R * .85, cuerpo.y - R * .15], [cuerpo.x + s * R * 1.65, cuerpo.y - R * .65], [cuerpo.x + s * R * 1.95, cuerpo.y - R * .6]], Math.max(2, R * .09), "#8a5a33"));
    for (let i = 0; i < 3; i++) circ(cuerpo.x, cuerpo.y - R * .3 + i * R * .3, R * .08, "#18212b");
  }
}
const sombra = b => { const g = x.createRadialGradient(b.x - b.r * .35, b.y - b.r * .4, b.r * .1, b.x, b.y, b.r); g.addColorStop(0, "#fff"); g.addColorStop(.7, "#e6f0fa"); g.addColorStop(1, "#a9c1d8"); return g; };

let antes = 0;
function frame(now) {
  if (capa.isConnected) requestAnimationFrame(frame);
  const k = Math.min(3, (now - antes) / 16.7 || 1); antes = now;
  if (!capa.isConnected) return;
  if ($("cine")) return;
  tiro(now);
  if (held) { held.x += (mx - held.x) * Math.min(1, .5 * k); held.y += (my - held.y) * Math.min(1, .5 * k);
    if (held.grow) held.r = Math.min(Math.min(70, W * .16), held.r + .35 * k); }
  fisica(k);
  x.clearRect(0, 0, W, H);
  x.fillStyle = "rgba(255,255,255,.85)";
  for (const f of copos) {
    let px = f.x * W + Math.sin(now / 900 + f.f) * 14, py = f.y * H + f.r * .45 * k;
    if (held && held.grow) { const dx = held.x - px, dy = held.y - py, d = Math.hypot(dx, dy);
      if (d < held.r + 90) { f.x += dx / W * .08 * k; py += dy * .08 * k; if (d < held.r) { py = -5; f.x = Math.random(); held.r = Math.min(Math.min(70, W * .16), held.r + .5); } } }
    if (py > piso(px)) { const i = Math.round(px / N); if (suelo[i] < Math.min(90, H * .11)) for (let j = -2; j <= 2; j++) if (suelo[i + j] !== undefined) suelo[i + j] += .35 / (1 + Math.abs(j)); py = -5; f.x = Math.random(); }
    f.y = py / H; circ(px, py, f.r, "rgba(255,255,255,.85)");
  }
  x.fillStyle = "#e8f1fa"; x.beginPath(); x.moveTo(0, H); suelo.forEach((h, i) => x.lineTo(i * N, H - h)); x.lineTo(W, H); x.fill();
  santa(now);
  munecos();
}
requestAnimationFrame(frame);
})();
