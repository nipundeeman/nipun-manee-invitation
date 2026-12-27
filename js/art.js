/* Original animated SVG artwork. Every picture here can be replaced by your own
   photo or video from config.js, so you normally never need to edit this file. */
(function () {
  "use strict";

  // Small seeded random generator, so the artwork looks the same on every visit.
  function rng(seed) {
    return function () {
      seed = (seed * 16807) % 2147483647;
      return (seed - 1) / 2147483646;
    };
  }
  const f = (n) => Math.round(n * 10) / 10;
  const svg = (w, h, body, cls, fit) =>
    `<svg class="art ${cls || ""}" viewBox="0 0 ${w} ${h}" preserveAspectRatio="${fit || "xMidYMid meet"}" aria-hidden="true" focusable="false">${body}</svg>`;

  /* ---------- shared gradients and flowers ---------- */
  const lg = (id, stops, dir) =>
    `<linearGradient id="${id}" ${dir || 'x1="0" y1="0" x2="0" y2="1"'}>${stops
      .map(([o, c, a]) => `<stop offset="${o}" stop-color="${c}"${a === undefined ? "" : ` stop-opacity="${a}"`}/>`)
      .join("")}</linearGradient>`;
  const rg = (id, stops, attrs) =>
    `<radialGradient id="${id}" ${attrs || ""}>${stops
      .map(([o, c, a]) => `<stop offset="${o}" stop-color="${c}"${a === undefined ? "" : ` stop-opacity="${a}"`}/>`)
      .join("")}</radialGradient>`;

  function roseSymbol(id, outer, mid, inner) {
    let s = "";
    for (let i = 0; i < 6; i++) s += `<ellipse cx="0" cy="-8" rx="7.6" ry="8" fill="${outer}" stroke="${mid}" stroke-width=".5" transform="rotate(${i * 60})"/>`;
    for (let i = 0; i < 5; i++) s += `<ellipse cx="0" cy="-4.6" rx="5.4" ry="5.4" fill="${mid}" stroke="${inner}" stroke-width=".45" transform="rotate(${i * 72 + 20})"/>`;
    s += `<circle r="3.6" fill="${inner}"/><path d="M-2 0a2 2 0 1 1 2 2" fill="none" stroke="${outer}" stroke-width=".8"/>`;
    return `<symbol id="${id}" viewBox="-17 -17 34 34" overflow="visible">${s}</symbol>`;
  }

  function defs() {
    return `<svg width="0" height="0" style="position:absolute" aria-hidden="true" focusable="false"><defs>
      ${rg("gShell", [[0, "#c98d3c"], [0.2, "#f0d3a0"], [0.5, "#fff8ea"], [0.8, "#f3d9ac"], [1, "#c98f41"]], 'gradientUnits="userSpaceOnUse" cx="200" cy="336" r="292"')}
      ${rg("gShellIn", [[0, "#e0b26c"], [0.35, "#fffaf0"], [0.72, "#fffdf8"], [1, "#e6bd7d"]], 'gradientUnits="userSpaceOnUse" cx="200" cy="336" r="280"')}
      ${lg("gIris", [[0, "#ffc9d2", 0.5], [0.45, "#ffffff", 0], [0.75, "#a9e3df", 0.42], [1, "#ffd9b0", 0.3]], 'x1="0" y1="0" x2="1" y2="1"')}
      ${rg("gPearl", [[0, "#ffffff"], [0.45, "#fbeedd"], [0.8, "#dfbf97"], [1, "#b98d58"]], 'cx=".35" cy=".3" r=".75"')}
      ${lg("gGold", [[0, "#e9cd8c"], [0.5, "#b98d3e"], [1, "#e2c27c"]], 'x1="0" y1="0" x2="1" y2="1"')}
      ${lg("gSky", [[0, "#fbf3e2", 0], [0.35, "#fdeeda", 0.75], [0.75, "#f9dfc8", 1], [1, "#fbe9d2", 1]])}
      ${lg("gSea", [[0, "#5fb4b6"], [0.5, "#83cfca"], [1, "#c5ebe2"]])}
      ${lg("gSand", [[0, "#f3dcb6"], [0.55, "#f0d7b0"], [1, "#f6ecd9", 0]])}
      ${lg("gTrunk", [[0, "#8a6a48"], [0.5, "#c4a077"], [1, "#94724e"]], 'x1="0" y1="0" x2="1" y2="0"')}
      ${lg("gWood", [[0, "#b98d5d"], [0.5, "#dcb98a"], [1, "#a97c4d"]], 'x1="0" y1="0" x2="1" y2="0"')}
      ${lg("gDrape", [[0, "#ffffff"], [0.5, "#fff6ec"], [1, "#f1dfcd"]])}
      ${lg("gDress", [[0, "#ffffff"], [0.55, "#fdf5ec"], [1, "#efdccb"]])}
      ${lg("gVeil", [[0, "#ffffff", 0.75], [1, "#ffffff", 0.38]])}
      ${lg("gSuit", [[0, "#2c3942"], [0.5, "#1f2a32"], [1, "#151d23"]], 'x1="0" y1="0" x2="1" y2="0"')}
      ${rg("gGlow", [[0, "#ffe6a6", 0.95], [0.4, "#ffd27a", 0.45], [1, "#ffcf7a", 0]])}
      ${lg("gSunset", [[0, "#6fa8b4"], [0.35, "#f3c9a5"], [0.65, "#f7a97e"], [1, "#fbd8a0"]])}
      ${lg("gSunSea", [[0, "#f2b185"], [0.35, "#78b5b4"], [1, "#2f7f86"]])}
      ${lg("gDusk", [[0, "#27475a"], [0.55, "#7a7f96"], [1, "#eebd9b"]])}
      ${lg("gLinen", [[0, "#fbf0df"], [1, "#e9d3b2"]])}
      ${lg("gWine", [[0, "#fbe6b0"], [1, "#e2ae55"]])}
      ${lg("gSage", [[0, "#cfe0c4"], [1, "#94b48e"]])}
      ${lg("gWall", [[0, "#fdf3e0"], [1, "#f1dcb9"]])}
      ${roseSymbol("roseW", "#fffdf8", "#fbeedd", "#efd3b0")}
      ${roseSymbol("roseP", "#fde3d3", "#f7c9b2", "#e9a68b")}
      <symbol id="leaf" viewBox="-6 -20 12 20" overflow="visible"><path d="M0 0C-7-6-6-15 0-20 6-15 7-6 0 0Z" fill="#9fb58c"/><path d="M0 0V-17" stroke="#7f9870" stroke-width=".7"/></symbol>
      <symbol id="leafD" viewBox="-6 -20 12 20" overflow="visible"><path d="M0 0C-7-6-6-15 0-20 6-15 7-6 0 0Z" fill="#7d9a78"/><path d="M0 0V-17" stroke="#5f7d5d" stroke-width=".7"/></symbol>
      <symbol id="star" viewBox="-20 -20 40 40" overflow="visible"><path d="${starPath()}" fill="url(#gGold)" stroke="#b08439" stroke-width=".7" stroke-linejoin="round"/><g fill="#fff3d0" opacity=".8">${[0, 72, 144, 216, 288].map((a) => `<g transform="rotate(${a})"><circle cy="-5" r="1"/><circle cy="-9" r=".8"/><circle cy="-13" r=".6"/></g>`).join("")}</g></symbol>
    </defs></svg>`;
  }

  function starPath() {
    let d = "";
    for (let i = 0; i < 5; i++) {
      const a = (i * 72 - 90) * Math.PI / 180, b = a + 36 * Math.PI / 180, c = a - 36 * Math.PI / 180;
      const p = (r, t) => `${f(r * Math.cos(t))} ${f(r * Math.sin(t))}`;
      d += (i ? "" : `M${p(7, c)}`) + `Q${p(13, a - 0.16)} ${p(18, a)}Q${p(13, a + 0.16)} ${p(7, b)}`;
    }
    return d + "Z";
  }

  function use(id, x, y, size, rot) {
    const w = id[0] === "l" ? size * 0.6 : size;
    return `<g transform="translate(${f(x)} ${f(y)}) rotate(${f(rot || 0)})"><use href="#${id}" x="${f(-w / 2)}" y="${id[0] === "l" ? f(-size) : f(-size / 2)}" width="${f(w)}" height="${f(size)}"/></g>`;
  }

  // Bunch of flowers spread around a list of points.
  function blooms(points, size, seed, spread) {
    const r = rng(seed);
    let leaves = "", roses = "";
    points.forEach(([x, y]) => {
      for (let i = 0; i < 4; i++) leaves += use(r() > 0.5 ? "leaf" : "leafD", x + (r() - 0.5) * size * 0.5, y + (r() - 0.5) * size * 0.5, size * (0.9 + r() * 0.5), r() * 360);
      roses += use(r() > 0.32 ? "roseW" : "roseP", x + (r() - 0.5) * spread, y + (r() - 0.5) * spread, size * (0.75 + r() * 0.45), r() * 360);
    });
    return leaves + roses;
  }
  const line = (x1, y1, x2, y2, n) => Array.from({ length: n }, (_, i) => [x1 + ((x2 - x1) * i) / (n - 1), y1 + ((y2 - y1) * i) / (n - 1)]);

  /* ---------- scallop shell ---------- */
  function shellBody() {
    const N = 13, A = 76, H = [200, 336];
    const R = (deg) => 300 * (0.4 + 0.6 * Math.cos((deg * Math.PI) / 215));
    const P = (deg, k) => {
      const r = R(deg) * k, t = ((deg - 90) * Math.PI) / 180;
      return `${f(H[0] + r * Math.cos(t))} ${f(H[1] + r * Math.sin(t))}`;
    };
    let ribs = "", hi = "", outline = `M${H.join(" ")}L${P(-A, 0.93)}`;
    for (let i = 0; i < N; i++) {
      const a = -A + (i * 2 * A) / N, b = a + (2 * A) / N, m = (a + b) / 2, w = (b - a) * 0.24;
      ribs += `<path d="M${H.join(" ")}L${P(a, 0.93)}Q${P(m, 1.09)} ${P(b, 0.93)}Z" fill="url(#gShell)" stroke="#a8712a" stroke-opacity=".5" stroke-width="1.6" stroke-linejoin="round"/>`;
      hi += `<path d="M${P(m, 0.1)}L${P(m - w, 0.9)}Q${P(m, 0.99)} ${P(m + w, 0.9)}Z" fill="url(#gShellIn)" opacity=".9"/>`;
      outline += `Q${P(m, 1.09)} ${P(b, 0.93)}`;
    }
    let bands = "";
    [0.42, 0.56, 0.68, 0.78, 0.86, 0.92].forEach((k, j) => {
      let d = "";
      for (let i = 0; i < N; i++) {
        const a = -A + (i * 2 * A) / N, b = a + (2 * A) / N;
        d += (i ? "" : `M${P(a, k * 0.94)}`) + `Q${P((a + b) / 2, k * 1.05)} ${P(b, k * 0.94)}`;
      }
      bands += `<path d="${d}" fill="none" stroke="#b77d33" stroke-width="${j > 3 ? 1.6 : 1}" opacity="${0.14 + j * 0.05}"/>`;
    });
    return `<path d="M200 346L128 350 112 312 165 270 235 270 288 312 272 350Z" fill="url(#gShell)" stroke="#a8712a" stroke-opacity=".5" stroke-width="1.6" stroke-linejoin="round"/>
      ${ribs}${hi}${bands}<path d="${outline}Z" fill="url(#gIris)"/><circle cx="200" cy="335" r="15" fill="url(#gPearl)" stroke="#a8712a" stroke-opacity=".35"/><circle cx="195" cy="329" r="4" fill="#fff" opacity=".9"/>`;
  }
  const shell = () => svg(400, 370, shellBody(), "art-shell");

  /* ---------- palm tree ---------- */
  function palm(x, y, h, lean, scale, dark) {
    const tx = x + lean, ty = y - h, c = dark || ["#7fa37c", "#5f8a6b", "#9bb889"];
    let fronds = "";
    [-168, -145, -118, -92, -64, -36, -12, 12].forEach((deg, i) => {
      const t = (deg * Math.PI) / 180, L = 118 * scale, ex = L * Math.cos(t), ey = L * Math.sin(t) * 0.75 + 46 * scale;
      const qx = ex * 0.55, qy = L * Math.sin(t) * 0.85 - 16 * scale;
      let d = `M0 0Q${f(qx)} ${f(qy)} ${f(ex)} ${f(ey)}`;
      for (let k = 1; k <= 15; k++) {
        const u = k / 15.5, v = 1 - u, px = 2 * v * u * qx + u * u * ex, py = 2 * v * u * qy + u * u * ey;
        const dx = 2 * v * qx + 2 * u * (ex - qx), dy = 2 * v * qy + 2 * u * (ey - qy), a = Math.atan2(dy, dx);
        const s = Math.sin(Math.PI * Math.min(1, u + 0.18)) * 30 * scale + 5 * scale;
        d += `M${f(px)} ${f(py)}l${f(s * Math.cos(a + 0.75))} ${f(s * Math.sin(a + 0.75) + 5 * scale)}M${f(px)} ${f(py)}l${f(s * Math.cos(a - 0.75))} ${f(s * Math.sin(a - 0.75) + 5 * scale)}`;
      }
      fronds += `<g class="a-frond" style="--i:${i}"><path d="${d}" fill="none" stroke="${c[i % 3]}" stroke-width="${f(3.6 * scale)}" stroke-linecap="round"/></g>`;
    });
    const w = 9 * scale;
    return `<path d="M${x - w} ${y}Q${f(x + lean * 0.2 - w)} ${f(y - h * 0.5)} ${tx - w * 0.6} ${ty}L${tx + w * 0.6} ${ty}Q${f(x + lean * 0.2 + w)} ${f(y - h * 0.5)} ${x + w * 1.3} ${y}Z" fill="${dark ? dark[1] : "url(#gTrunk)"}"/>
      <g transform="translate(${tx} ${ty})"><g class="a-palm">${fronds}<circle cx="-5" cy="6" r="${6 * scale}" fill="#a67c4e"/><circle cx="7" cy="7" r="${6 * scale}" fill="#8d6640"/></g></g>`;
  }

  /* ---------- lantern ---------- */
  const lantern = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})">
    <circle class="a-glow" cy="-32" r="58" fill="url(#gGlow)"/>
    <path d="M-7-73a7 7 0 0 1 14 0" fill="none" stroke="#a67c3c" stroke-width="2.4"/>
    <path d="M-17-58L0-74 17-58Z" fill="url(#gGold)"/><rect x="-19" y="-59" width="38" height="5" rx="1.5" fill="#b98d3e"/>
    <rect x="-15" y="-54" width="30" height="48" fill="#fff3cf" opacity=".85"/>
    <rect x="-5" y="-28" width="10" height="22" rx="2" fill="#fffaf0"/>
    <path class="a-flame" d="M0-44C6-36 5-29 0-28-5-29-6-36 0-44Z" fill="#ffab40"/>
    <path d="M-15-54V-6M15-54V-6M0-54V-48M-15-30H-9M9-30H15" stroke="#b98d3e" stroke-width="2.6"/><rect x="-20" y="-7" width="40" height="7" rx="2" fill="url(#gGold)"/></g>`;

  /* ---------- bride and groom, drawn in a 260 x 420 box ---------- */
  function couple() {
    const skin = "#d9a27c", skinD = "#c68d67", hair = "#3a2720";
    const face = "M-7-20C5-23 14-15 14-6L18 3 14 5C15 9 15 11 13 14 9 20 2 20-2 18L-6 26-18 24-14 8C-19-6-15-17-7-20Z";
    const folds = [[116, 190, 52, 392], [120, 190, 86, 398], [126, 190, 118, 400], [131, 190, 146, 398]]
      .map(([a, b, c, d]) => `<path d="M${a} ${b}Q${(a * 2 + c) / 3} ${b + 90} ${c} ${d}" fill="none" stroke="#e2c9b3" stroke-width="1.6" opacity=".7"/>`).join("");
    let lace = "";
    for (let i = 0; i < 17; i++) lace += `<circle cx="${f(24 + i * 9)}" cy="${f(392 + Math.sin(i / 16 * Math.PI) * 9)}" r="4.5" fill="#fff" stroke="#e8d2bd" stroke-width=".8"/>`;
    return `<ellipse cx="135" cy="402" rx="128" ry="11" fill="#a87f50" opacity=".24"/>
    <g class="a-groom">
      <path d="M170 205L166 396 189 396 194 250 201 396 225 396 219 205Z" fill="url(#gSuit)"/>
      <path d="M154 401C154 393 166 391 190 393V401ZM194 401C196 393 210 391 228 393V401Z" fill="#11171b"/>
      <path d="M184 88C170 92 163 100 163 118L166 222C185 230 206 230 224 222L227 118C226 101 217 92 200 87Z" fill="url(#gSuit)"/>
      <path d="M181 88L176 150 196 100Z" fill="#fffdf8"/><path d="M181 88L174 156 169 112ZM197 90L176 156 206 116Z" fill="#34434d"/>
      <path d="M177 96l-6-4v9zM177 96l7-4v9z" fill="#10171b"/>
      <use href="#roseW" x="199" y="116" width="15" height="15"/>
      <g transform="translate(184 60) scale(-1 1)"><path d="${face}" fill="${skin}"/>
        <path d="M-15 10C-20-6-19-22-6-26 6-30 18-22 15-12 8-15 2-13-3-10-4-4-7 0-9 2L-10 10Z" fill="#2c1f1a"/>
        <path d="M-9 5C-5 10 4 9 9 7L15 8C16 12 14 18 9 20 0 23-8 17-11 9Z" fill="#33241d"/><path d="M10 10.5q3 .8 5-.6" stroke="#c4806a" stroke-width="1.6" fill="none"/>
        <path d="M7-2q3 2 6 0M6-7q4-2.500 7-.5" stroke="#2c1f1a" stroke-width="1.300" fill="none" stroke-linecap="round"/><circle cx="-9" cy="3" r="3.200" fill="${skinD}"/></g>
    </g>
    <g class="a-bride">
      <path d="M109 178C98 235 62 330 14 394 50 412 150 412 178 396 170 320 146 235 137 178Z" fill="url(#gDress)"/>${folds}${lace}
      <path d="M105 116C112 124 134 124 142 114 144 136 141 160 138 180 128 185 117 185 108 180 106 160 103 136 105 116Z" fill="#fffaf4" stroke="#ead5c2" stroke-width=".8"/>
      <path d="M106 128q17 9 36 0M106 142q17 9 35 0M107 156q16 8 33 0" stroke="#ecd9c6" stroke-width="1.200" fill="none" stroke-dasharray="2 2"/>
      <path d="M108 178q15 7 30 0v5q-15 7-30 0z" fill="url(#gGold)" opacity=".75"/>
      <path d="M118 96L105 117C114 125 134 124 142 114L131 98Z" fill="${skin}"/>
      <path d="M108 112C100 124 105 146 113 158L149 170 152 163 121 149C117 138 119 126 118 116Z" fill="${skin}" stroke="${skinD}" stroke-width=".6"/>
      <g transform="translate(130 76)"><path d="${face}" fill="${skin}"/>
        <path d="M-12 12C-22 0-20-20-7-25 4-29 15-20 13-11 6-14 1-13-3-9-3-3-6 4-9 9Z" fill="${hair}"/><circle cx="-20" cy="2" r="12" fill="${hair}"/>
        <path d="M-28 0q8-8 15-3M-28 5q8-5 14 1" stroke="#5a4034" stroke-width="1.200" fill="none"/>
        <path d="M7-1q3 2.400 6 0" stroke="#3a2720" stroke-width="1.400" fill="none" stroke-linecap="round"/><path d="M11 10q2.500 1 4-.6" stroke="#bf5f5a" stroke-width="2" fill="none" stroke-linecap="round"/>
        <circle cx="6" cy="6" r="4" fill="#ef9f8d" opacity=".4"/><circle cx="-7" cy="10" r="1.800" fill="url(#gPearl)"/></g>
      <g class="a-veil"><path d="M112 52C98 60 92 84 92 112 88 200 50 320-4 392 26 404 60 402 82 396 100 300 112 190 110 104 106 84 108 66 119 53Z" fill="url(#gVeil)" stroke="#fff" stroke-opacity=".8" stroke-width="1"/>
        <path d="M102 90C98 200 70 310 26 394M106 110C106 210 88 310 58 396" stroke="#fff" stroke-width="1" opacity=".7" fill="none"/></g>
      ${[[106, 57, 13], [115, 50, 12], [101, 67, 10]].map(([x, y, s]) => use("roseW", x, y, s, x)).join("")}
      ${blooms([[153, 168], [163, 164], [158, 178], [147, 178], [167, 176], [156, 158]], 17, 31, 5)}
      <path d="M154 188q-3 20-9 34M160 188q1 18 5 30" stroke="#f3dfcd" stroke-width="2.400" fill="none"/>
    </g>
    <path class="a-groom" d="M213 100C230 106 232 140 224 160L176 183 171 172 206 148 203 112Z" fill="#26323a"/><path class="a-groom" d="M177 172l-14 5q-4 7 3 9l15-5z" fill="${skin}"/>`;
  }

  /* ---------- sea with moving waves ---------- */
  function wavePath(y, amp, len, w, depth) {
    let d = `M${-len * 2} ${y}`;
    for (let x = -len * 2; x < w + len * 2; x += len) d += `q${len / 4} ${-amp} ${len / 2} 0t${len / 2} 0`;
    return d + `V${y + depth}H${-len * 2}Z`;
  }
  const waves = (y, w, colors) => colors.map((c, i) =>
    `<g class="a-wave" style="--len:${80 + i * 40}px;--dur:${7 + i * 2}s"><path d="${wavePath(y + i * i * 7 + i * 10, 2 + i * 1.2, 80 + i * 40, w, 60)}" fill="${c}"/></g>`).join("");

  function lights(x1, y1, x2, y2, sag, n) {
    let s = `<path d="M${x1} ${y1}Q${(x1 + x2) / 2} ${(y1 + y2) / 2 + sag * 2} ${x2} ${y2}" fill="none" stroke="#7d6a55" stroke-width="1"/>`;
    for (let i = 1; i < n; i++) {
      const u = i / n, v = 1 - u, x = v * v * x1 + v * u * (x1 + x2) + u * u * x2, y = v * v * y1 + 2 * v * u * ((y1 + y2) / 2 + sag * 2) + u * u * y2;
      s += `<g class="a-twinkle" style="--i:${i}"><circle cx="${f(x)}" cy="${f(y + 4)}" r="11" fill="url(#gGlow)"/><circle cx="${f(x)}" cy="${f(y + 4)}" r="2.6" fill="#fff6d8"/></g>`;
    }
    return s;
  }

  /* ---------- wedding arch, centred on x ---------- */
  function arch(x, y, w, h, seed) {
    const l = x - w / 2, r = x + w / 2;
    return `<rect x="${l - 6}" y="${y}" width="12" height="${h}" fill="url(#gWood)"/><rect x="${r - 6}" y="${y}" width="12" height="${h}" fill="url(#gWood)"/><rect x="${l - 22}" y="${y - 6}" width="${w + 44}" height="12" rx="3" fill="url(#gWood)"/>
      <path d="M${l} ${y}Q${x - w * 0.25} ${y + h * 0.2} ${x} ${y + 6}Q${x + w * 0.25} ${y + h * 0.2} ${r} ${y}Q${x + w * 0.25} ${y + h * 0.1} ${x} ${y}Q${x - w * 0.25} ${y + h * 0.1} ${l} ${y}Z" fill="url(#gDrape)" stroke="#ecd8c4" stroke-width=".8"/>
      <g class="a-drape"><path d="M${l - 16} ${y}C${l - 24} ${y + h * 0.35} ${l + 16} ${y + h * 0.45} ${l - 10} ${y + h * 0.97}H${l + 24}C${l + 12} ${y + h * 0.6} ${l + 52} ${y + h * 0.3} ${l + 46} ${y}Z" fill="url(#gDrape)" opacity=".94"/><path d="M${l + 2} ${y}C${l - 4} ${y + h * 0.4} ${l + 18} ${y + h * 0.5} ${l + 2} ${y + h * 0.95}M${l + 24} ${y}C${l + 24} ${y + h * 0.3} ${l + 14} ${y + h * 0.5} ${l + 14} ${y + h * 0.95}" stroke="#ead4bf" stroke-width="1.6" fill="none"/></g>
      <g class="a-drape a-drape-r"><path d="M${r + 16} ${y}C${r + 24} ${y + h * 0.35} ${r - 16} ${y + h * 0.45} ${r + 10} ${y + h * 0.97}H${r - 24}C${r - 12} ${y + h * 0.6} ${r - 52} ${y + h * 0.3} ${r - 46} ${y}Z" fill="url(#gDrape)" opacity=".94"/><path d="M${r - 2} ${y}C${r + 4} ${y + h * 0.4} ${r - 18} ${y + h * 0.5} ${r - 2} ${y + h * 0.95}M${r - 24} ${y}C${r - 24} ${y + h * 0.3} ${r - 14} ${y + h * 0.5} ${r - 14} ${y + h * 0.95}" stroke="#ead4bf" stroke-width="1.6" fill="none"/></g>
      ${blooms([...line(l - 14, y + 4, x - w * 0.16, y - 4, 6), ...line(x + w * 0.16, y - 4, r + 14, y + 4, 6), ...line(x - w * 0.12, y - 6, x + w * 0.12, y - 6, 5), ...line(l - 8, y + 22, l - 8, y + h * 0.3, 4), ...line(r + 8, y + 22, r + 8, y + h * 0.38, 5)], w * 0.082, seed, w * 0.04)}`;
  }

  /* ---------- hero ---------- */
  function hero() {
    const r = rng(77);
    let petals = "";
    for (let i = 0; i < 38; i++) petals += `<ellipse cx="${f(120 + r() * 400)}" cy="${f(600 + r() * 75)}" rx="${f(3 + r() * 3)}" ry="2" fill="${r() > 0.5 ? "#fffaf2" : "#f8d3c0"}" transform="rotate(${f(r() * 40 - 20)} 320 640)"/>`;
    return svg(640, 720, `
      <rect y="0" width="640" height="345" fill="url(#gSky)"/>
      <circle cx="430" cy="255" r="120" fill="url(#gGlow)" opacity=".7"/>
      <g class="a-cloud" fill="#fff" opacity=".6"><ellipse cx="130" cy="215" rx="70" ry="9"/><ellipse cx="165" cy="206" rx="42" ry="10"/><ellipse cx="500" cy="180" rx="60" ry="7"/><ellipse cx="470" cy="172" rx="34" ry="8"/></g>
      <rect y="336" width="640" height="130" fill="url(#gSea)"/>
      ${waves(352, 640, ["#ffffff30", "#ffffff3d", "#ffffff52"])}
      <path d="M0 432Q160 415 320 432T640 428V720H0Z" fill="url(#gSand)"/>
      <g class="a-foam"><path d="M0 436Q160 419 320 436T640 432V423Q480 424 320 425T0 424Z" fill="#fff" opacity=".85"/></g>
      ${palm(38, 500, 300, 30, 1)}${palm(612, 505, 330, -34, 1.05)}
      ${arch(320, 150, 350, 470, 12)}
      ${blooms([[118, 612], [140, 622], [165, 616], [130, 596], [152, 602], [482, 616], [506, 620], [526, 612], [498, 600], [514, 594]], 31, 5, 14)}
      ${petals}
      ${lantern(84, 655, 1.05)}${lantern(556, 655, 1.05)}${lantern(200, 640, 0.72)}${lantern(446, 640, 0.72)}
      <g transform="translate(168 195) scale(1.13)">${couple()}</g>`, "art-hero");
  }

  /* ---------- gold coral corner; mirrored in CSS ---------- */
  function corner(plain) {
    const r = rng(9);
    let d = "", dots = "";
    const all = [[40, 30, 0.05, 34], [34, 40, 1.52, 34], [44, 44, 0.78, 24], [100, 20, 0.02, 25], [20, 104, 1.55, 25]];
    all.forEach(([x, y, a, l]) => grow(x, y, a, l, 4));
    function grow(x, y, a, len, w) {
      if (len < 7) { dots += `<circle cx="${f(x)}" cy="${f(y)}" r="${f(1.4 + r() * 1.3)}"/>`; return; }
      const x2 = x + len * Math.cos(a), y2 = y + len * Math.sin(a);
      d += `<path d="M${f(x)} ${f(y)}Q${f((x + x2) / 2 + (r() - 0.5) * len * 0.4)} ${f((y + y2) / 2 + (r() - 0.5) * len * 0.4)} ${f(x2)} ${f(y2)}" stroke-width="${f(w)}"/>`;
      grow(x2, y2, a + 0.35 + r() * 0.3, len * 0.72, w * 0.72);
      grow(x2, y2, a - 0.35 - r() * 0.3, len * 0.72, w * 0.72);
    }
    return svg(200, 200, `<g fill="none" stroke="url(#gGold)" stroke-linecap="round">${d}</g><g fill="#d9b771">${dots}</g>
      ${plain ? "" : `<g transform="translate(4 2) rotate(-45 34 34) scale(.17)">${shellBody()}</g>`}${use("star", 112, 30, 26, 20)}${use("star", 28, 116, 24, -14)}
      <circle cx="82" cy="24" r="5" fill="url(#gPearl)"/><circle cx="22" cy="84" r="5" fill="url(#gPearl)"/><circle cx="74" cy="74" r="4" fill="url(#gPearl)"/>`, "art-corner");
  }

  /* ---------- dress code rail ---------- */
  /* ---------- flowers in the corner of the opening page ---------- */
  function garland() {
    const r = rng(23);
    let stems = "", leaves = "", berries = "";
    // Long sprigs that fan out of the corner, with a pair of leaves at each step.
    [[0.04, 250], [0.3, 205], [0.62, 165], [0.95, 165], [1.27, 205], [1.53, 250]].forEach(([a, len], j) => {
      const bend = (j < 3 ? 1 : -1) * 0.16, at = (t) => [26 + len * t * Math.cos(a + bend * t), 26 + len * t * Math.sin(a + bend * t)];
      const [mx, my] = at(0.5), [ex, ey] = at(1), deg = (a * 180) / Math.PI + 90;
      stems += `<path d="M26 26Q${f(mx)} ${f(my)} ${f(ex)} ${f(ey)}"/>`;
      for (let t = 0.34; t < 1; t += 0.11) {
        const [x, y] = at(t), size = 40 * (1.12 - t * 0.6);
        leaves += use(r() > 0.45 ? "leaf" : "leafD", x, y, size, deg - 48 - r() * 14) + use(r() > 0.45 ? "leaf" : "leafD", x, y, size, deg + 48 + r() * 14);
      }
      leaves += use("leaf", ex, ey, 20, deg);
      const [bx, by] = at(0.78);
      [[7, -5], [-6, 6], [3, 10]].forEach(([dx, dy]) => (berries += `<circle class="berry" cx="${f(bx + dx)}" cy="${f(by + dy)}" r="${f(3.4 + r() * 1.6)}"/>`));
    });
    const roses = [[126, 26, 50, "roseW"], [28, 128, 52, "roseP"], [104, 78, 44, "roseP"], [74, 112, 42, "roseW"], [166, 34, 32, "roseP"], [36, 172, 32, "roseW"], [78, 36, 62, "roseP"], [34, 80, 60, "roseW"], [66, 70, 74, "roseW"], [22, 24, 70, "roseP"]];
    return svg(300, 300, `<g fill="none" stroke="#8fa67f" stroke-width="1.6">${stems}</g>${leaves}${berries}${roses.map(([x, y, s, id]) => use(id, x, y, s, r() * 360)).join("")}`, "art-garland");
  }

  function attire() {
    return svg(360, 320, `<ellipse cx="180" cy="300" rx="150" ry="9" fill="#a87f50" opacity=".16"/>
      <g stroke="url(#gWood)" stroke-width="6" stroke-linecap="round" fill="none"><path d="M62 40V298M298 40V298M44 300L62 284 80 300M280 300L298 284 316 300"/></g><path d="M48 40H312" stroke="#c89f63" stroke-width="7" stroke-linecap="round"/>
      <g class="a-hang"><path d="M128 40v-8a5 5 0 1 1 6 5M128 40v10L102 66M128 50L154 66" stroke="#b98d3e" stroke-width="2.6" fill="none"/>
        <path d="M108 62L112 88C116 96 140 96 144 88L148 62 152 90 144 132C158 190 176 246 184 286 150 298 104 298 72 286 82 246 100 190 112 132L104 90Z" fill="url(#gSage)"/><path d="M118 136C112 190 102 240 96 290M128 136V294M138 136C144 190 154 240 160 290" stroke="#83a37e" stroke-width="1.4" fill="none" opacity=".7"/><path d="M111 130q17 7 34 0v7q-17 7-34 0z" fill="#e3cd95"/></g>
      <g class="a-hang" style="--i:1"><path d="M236 40v-8a5 5 0 1 1 6 5M236 40v10L204 64M236 50L268 64" stroke="#b98d3e" stroke-width="2.6" fill="none"/>
        <path d="M212 158H260L264 262H240L236 184 232 262H208Z" fill="#e0c59b"/><path d="M236 164V186" stroke="#bf9f70"/>
        <path d="M224 56L200 66 184 128 200 134 208 104 206 172H266L264 104 272 134 288 128 272 66 248 56 236 70Z" fill="#fffdf8" stroke="#e2d2ba" stroke-width="1.2"/><path d="M236 70V172" stroke="#dcc9ae"/><path d="M224 56L236 70 226 82ZM248 56L236 70 246 82Z" fill="#f4e8d6"/><g fill="#cdb48d"><circle cx="239" cy="92" r="1.6"/><circle cx="239" cy="112" r="1.6"/><circle cx="239" cy="132" r="1.6"/></g></g>
      <g transform="translate(306 48) rotate(24)"><ellipse rx="34" ry="11" fill="#ecd29c" stroke="#cda766"/><path d="M-19-2C-18-27 18-27 19-2 8 4-8 4-19-2Z" fill="#f3deae" stroke="#cda766"/><path d="M-19-5Q0 3 19-5V0Q0 7-19 0Z" fill="#3f8285"/></g>
      ${blooms([[196, 288], [214, 292], [232, 288], [248, 294], [222, 280]], 25, 8, 8)}`, "art-attire");
  }

  /* ---------- venue ---------- */
  function venue() {
    const win = (x, y, w, h) => `<path d="M${x} ${y + h}V${y + w / 2}a${w / 2} ${w / 2} 0 0 1 ${w} 0V${y + h}Z" fill="#ffe7ae" stroke="#c9a263" stroke-width="1.6"/><path d="M${x + w / 2} ${y}V${y + h}M${x} ${y + h * 0.55}H${x + w}" stroke="#c9a263"/>`;
    let w = "";
    [82, 122, 162].forEach((x) => { w += win(x, 150, 20, 34) + win(x, 212, 20, 42) + win(460 - x, 150, 20, 34) + win(460 - x, 212, 20, 42); });
    return svg(480, 330, `<ellipse cx="240" cy="284" rx="226" ry="18" fill="#dcd3ab" opacity=".55"/>
      ${palm(52, 280, 190, -10, 0.62)}${palm(430, 280, 200, 12, 0.66)}
      <rect x="66" y="132" width="348" height="134" fill="url(#gWall)" stroke="#dcc08f"/><path d="M52 134L86 104H394L428 134Z" fill="#cf9b74"/><path d="M60 128H420M70 118H410" stroke="#b98260" opacity=".5"/>
      <rect x="190" y="104" width="100" height="162" fill="#fdf5e5" stroke="#dcc08f"/><path d="M178 108L240 66 302 108Z" fill="#f8e7c9" stroke="#c9a263" stroke-width="2"/>
      <g transform="translate(222 78) scale(.09)">${shellBody()}</g>
      ${w}${win(229, 128, 22, 38)}<path d="M219 266V220a21 21 0 0 1 42 0V266Z" fill="#fff0c4" stroke="#b98d4c" stroke-width="2"/><path d="M240 200V266" stroke="#b98d4c" stroke-width="1.6"/>
      ${[194, 209, 265, 280].map((x) => `<rect x="${x}" y="184" width="7" height="82" fill="#fffdf6" stroke="#dcc08f"/>`).join("")}<rect x="184" y="176" width="112" height="9" fill="#fffaf0" stroke="#dcc08f"/>
      <path d="M66 198H190M290 198H414" stroke="#dcc08f" stroke-width="3"/><path d="M180 266H300L312 276H168ZM168 276H312L324 286H156Z" fill="#faeed8" stroke="#dcc08f"/>
      <circle class="a-glow" cx="240" cy="240" r="44" fill="url(#gGlow)"/>
      ${blooms([...line(72, 272, 160, 282, 8), ...line(320, 282, 408, 272, 8)], 23, 14, 13)}`, "art-venue");
  }

  /* ---------- gallery scenes (360 x 460) ---------- */
  const scene = (body) => svg(360, 460, body, "art-scene", "xMidYMid slice");
  const sunset = `<rect width="360" height="260" fill="url(#gSunset)"/><circle class="a-glow" cx="235" cy="205" r="120" fill="url(#gGlow)"/><circle cx="235" cy="205" r="30" fill="#fff0c2"/>
    <rect y="235" width="360" height="225" fill="url(#gSunSea)"/>${waves(250, 360, ["#ffffff30", "#ffe3bd40", "#ffffff3a"])}<path class="a-twinkle" d="M205 246h60M213 258h44M208 272h54M220 288h32M226 304h20" stroke="#fff3cf" stroke-width="3" stroke-linecap="round" opacity=".8"/>`;
  const ring = (x, y, rx, ry, rot) => `<g transform="translate(${x} ${y}) rotate(${rot})"><ellipse rx="${rx}" ry="${ry}" fill="none" stroke="#a7792c" stroke-width="8"/><ellipse rx="${rx}" ry="${ry}" fill="none" stroke="url(#gGold)" stroke-width="5.500"/></g>`;
  const glass = (x, rot, i) => `<g transform="translate(${x} 250) rotate(${rot})"><path d="M-26-110C-28-40-20-4 0 0 20-4 28-40 26-110Z" fill="#fff" opacity=".42" stroke="#fff" stroke-width="2"/><path d="M-26-78C-25-34-17-7 0-4 17-7 25-34 26-78Z" fill="url(#gWine)" opacity=".92"/>${[0, 1, 2, 3, 4].map((k) => `<circle class="a-bubble" style="--i:${k + i}" cx="${-12 + k * 6}" cy="-14" r="2" fill="#fff"/>`).join("")}<path d="M0 0V88M-24 90Q0 80 24 90" stroke="#fff" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M-17-98Q-18-50-10-26" stroke="#fff" stroke-width="3" opacity=".8" fill="none" stroke-linecap="round"/></g>`;

  const scenes = {
    sunset: () => scene(`${sunset}<path d="M0 395Q90 375 180 392T360 386V460H0Z" fill="#edc896"/><g class="a-foam"><path d="M0 398Q90 378 180 395T360 389V379Q180 380 0 386Z" fill="#fff" opacity=".8"/></g><g transform="translate(62 128) scale(.77)">${couple()}</g>`),
    rings: () => scene(`<rect width="360" height="460" fill="url(#gLinen)"/><g fill="#c79f66" opacity=".35">${(() => { const r = rng(3); let s = ""; for (let i = 0; i < 130; i++) s += `<circle cx="${f(r() * 360)}" cy="${f(r() * 460)}" r="${f(0.6 + r() * 1.6)}"/>`; return s; })()}</g>
      <ellipse cx="180" cy="355" rx="130" ry="20" fill="#9c7440" opacity=".25"/><g transform="translate(35 75) scale(.73)">${shellBody()}</g>${ring(160, 262, 32, 27, -12)}${ring(204, 270, 27, 23, 14)}<g class="a-twinkle"><path d="M158 222l4 10 10 4-10 4-4 10-4-10-10-4 10-4z" fill="#fff"/></g>
      ${use("star", 292, 390, 70, 18)}${use("star", 60, 402, 46, -22)}${blooms([[30, 40], [58, 28], [34, 70], [80, 50], [322, 48], [300, 28], [334, 80]], 46, 21, 16)}`),
    arch: () => scene(`<rect width="360" height="300" fill="url(#gDusk)"/><g fill="#fff">${[[40, 40], [90, 70], [150, 30], [250, 52], [310, 26], [330, 92], [200, 82]].map(([x, y], i) => `<circle class="a-twinkle" style="--i:${i}" cx="${x}" cy="${y}" r="1.8"/>`).join("")}</g><rect y="262" width="360" height="80" fill="#3f7f88"/>${waves(275, 360, ["#ffffff25", "#ffffff30"])}<path d="M0 325Q180 308 360 326V460H0Z" fill="#dfbd90"/><path d="M150 460L168 330H192L210 460Z" fill="#fbf1e2" opacity=".85"/>
      ${arch(180, 130, 190, 225, 44)}${lights(0, 40, 360, 34, 32, 11)}${lantern(106, 420, 0.9)}${lantern(254, 420, 0.9)}${lantern(136, 376, 0.6)}${lantern(224, 376, 0.6)}`),
    bouquet: () => scene(`<rect width="360" height="460" fill="url(#gLinen)"/><path d="M0 330Q180 290 360 335V460H0Z" fill="#fff" opacity=".35"/><g class="a-hang"><path d="M160 250L136 420M175 250L170 430M190 250L204 428M205 250L232 416" stroke="#7d9a78" stroke-width="7" stroke-linecap="round"/><path d="M150 300Q182 316 216 300L220 336Q182 352 146 336Z" fill="#83bfbd"/><path d="M182 320C140 360 130 390 110 430M186 322C222 360 236 380 262 418" stroke="#83bfbd" stroke-width="8" fill="none" stroke-linecap="round"/>
      ${blooms([[90, 180], [115, 120], [170, 88], [230, 104], [272, 160], [270, 220], [98, 238], [140, 270], [220, 268], [130, 170], [190, 140], [236, 190], [150, 220], [198, 218], [182, 176]], 84, 17, 20)}</g>`),
    boat: () => scene(`${sunset}<g class="a-boat"><path d="M170 160V330" stroke="#5d4330" stroke-width="5"/><path d="M174 165C250 200 262 270 250 312L174 316Z" fill="#fff5e4"/><path d="M166 182C120 220 104 272 106 312L166 316Z" fill="#f4d9b8"/><path d="M84 326Q180 346 284 322 262 362 206 364H140Q102 360 84 326Z" fill="#75513a"/><path d="M92 334Q180 354 274 332" stroke="#d9b27a" stroke-width="3" fill="none"/><path d="M110 340Q80 372 58 378M250 344Q288 372 302 376M40 380H320" stroke="#5d4330" stroke-width="4" fill="none" stroke-linecap="round"/></g><path d="M0 390q45-10 90 0t90 0 90 0 90 0V460H0Z" fill="#2f7f86" opacity=".85"/>${palm(18, 480, 330, 24, 1, ["#234b4f", "#1d3f44", "#2c5a5c"])}`),
    toast: () => scene(`<rect width="360" height="460" fill="url(#gDusk)"/><circle class="a-glow" cx="180" cy="210" r="190" fill="url(#gGlow)"/>${lights(0, 30, 360, 60, 26, 10)}${lights(0, 90, 360, 20, 30, 10)}<path d="M0 345Q180 332 360 345V460H0Z" fill="#fbf1e2"/><path d="M0 362Q180 349 360 362" stroke="#e5cfae" stroke-width="2" fill="none"/>${glass(138, 9, 0)}${glass(222, -9, 2)}<g class="a-twinkle"><path d="M180 98l5 13 13 5-13 5-5 13-5-13-13-5 13-5z" fill="#fff"/></g>${blooms([[40, 372], [76, 392], [112, 384], [250, 386], [288, 396], [326, 374], [180, 396]], 54, 63, 18)}`)
  };

  window.ART = {
    defs, shell, hero, corner, garland, attire, venue, scenes,
    couple: () => svg(290, 420, `<g transform="translate(14 0)">${couple()}</g>`, "art-couple")
  };
})();
