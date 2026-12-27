/* Satin ribbon bow for the opening envelope, drawn as SVG.
   Every point is measured from the middle of the knot: x goes outwards (the two
   sides are mirrored), y goes down. release() then unties it, see further down. */
(function () {
  "use strict";

  // [part, look, path]. "clip" is the outline that the soft folds are kept inside.
  const TAIL = "M8 10C14 118 68 238 151 356L181 237Q248 233 314 259C238 188 188 88 140 44Z";
  const LOOP = "M36 -40C44 -95 95 -176 195 -179C236 -130 268 -55 277 10C225 10 172 52 115 50C80 48 55 38 36 24Z";
  const KNOT = "M-43 -42C-22 -37 22 -37 43 -42C39 -15 39 12 42 42C27 47 14 32 0 33C-14 32 -26 46 -42 41C-39 12 -39 -15 -43 -42Z";
  const SIDE = {
    tail: { clip: TAIL, base: "tail", folds: [
      ["dark", "M0 10L170 40C160 78 110 92 24 92Z"],
      ["deep", "M196 122C150 128 112 176 50 166C80 196 130 196 226 176Z"],
      ["lite", "M60 110C100 112 130 104 160 92C172 112 170 124 130 134C100 140 74 132 60 110Z"],
      ["lite", "M112 226C150 214 200 208 246 214L190 226L154 320Z"],
      ["edge", "M4 40C14 128 62 236 151 356L143 356C40 240 -6 120 -4 40Z"]
    ], sharp: [
      ["crease", "M26 46C48 112 88 168 128 208C82 174 40 118 26 46Z"],
      ["crease", "M66 50C98 104 142 146 190 174C136 154 88 112 66 50Z"],
      ["shine", "M46 62C74 122 122 182 172 222C116 188 66 130 46 62Z"]
    ] },
    loop: { clip: LOOP, base: "loop", folds: [
      ["edge", "M195 -179C236 -130 268 -55 277 10L256 14C244 -58 216 -126 178 -176Z"],
      ["deep", "M34 -22C76 -34 112 -74 158 -92C176 -72 160 -34 120 -20C86 -10 60 -10 34 -8Z"],
      ["dark", "M34 -34C58 -58 84 -86 120 -104C98 -72 74 -42 34 -20Z"],
      ["lite", "M64 -78C92 -128 134 -156 176 -158C150 -132 108 -112 74 -66Z"],
      ["lite", "M70 14C120 14 170 -2 214 -40C226 -20 196 14 150 28C116 34 88 28 70 14Z"],
      ["dark", "M34 0C62 6 90 26 128 44L110 54C76 50 50 40 34 26Z"]
    ], sharp: [
      ["crease", "M36 -14C72 -26 108 -60 154 -88C112 -50 76 -16 36 -8Z"],
      ["crease", "M38 -26C58 -48 80 -74 98 -104C86 -70 64 -40 38 -21Z"],
      ["crease", "M38 2C70 2 104 -2 142 -20C108 6 72 10 38 7Z"],
      ["shine", "M60 -66C88 -116 126 -152 172 -160C132 -142 96 -108 60 -66Z"]
    ] }
  };
  // The inside of the ribbon, seen under the front edge of each loop.
  const UNDER = "M277 10C270 42 196 62 128 53L100 40C172 46 225 8 277 10Z";

  const mirror = (d) => d.replace(/(-?[\d.]+) (-?[\d.]+)/g, (_, x, y) => `${-x} ${y}`);

  function html() {
    const probe = document.createElement("i");
    probe.style.cssText = "position:absolute;visibility:hidden;background-color:var(--bow)";
    document.documentElement.append(probe);
    const computed = getComputedStyle(probe).backgroundColor;
    const canvas = document.createElement("canvas");
    canvas.width = canvas.height = 1;
    const ctx = canvas.getContext("2d", { willReadFrequently: true });
    let base = [223, 190, 120];
    if (ctx) {
      ctx.fillStyle = "#dfbe78";
      ctx.fillStyle = computed;
      ctx.fillRect(0, 0, 1, 1);
      base = [...ctx.getImageData(0, 0, 1, 1).data].slice(0, 3);
    }
    probe.remove();
    const mix = (a, b, amount) => Math.round(a + (b - a) * amount);
    const hex = (v) => "#" + v.map((n) => Math.max(0, Math.min(255, n)).toString(16).padStart(2, "0")).join("");
    const deep = base.map((n) => mix(n, 122, 0.55));
    const light = base.map((n) => mix(n, 255, 0.78));
    const palette = {
      c0: "#fffdf6",
      c1: hex(light),
      c2: hex(base),
      c3: hex(deep),
      c4: hex(deep.map((n) => mix(n, 122, 0.18)))
    };
    const stops = (list) => list.map(([o, c]) => `<stop offset="${o}" stop-color="${palette[c] || c}"/>`).join("");
    const side = (part, s, k) => {
      const S = SIDE[part], id = `bwClip-${part}-${k}`; // must differ from the gradient ids below: Safari drops the fill when they match
      const path = (d, cls) => `<path class="${cls}" d="${s < 0 ? mirror(d) : d}"/>`;
      return `<g class="bw-${part} bw-${k}">${part === "loop" ? path(UNDER, "bw-under") : ""}
        <clipPath id="${id}">${path(S.clip, "")}</clipPath>${path(S.clip, `bw-f-${S.base}-${k}`)}
        <g clip-path="url(#${id})"><g filter="url(#bwBlur)">${S.folds.map(([c, d]) => path(d, `bw-fold-${c}`)).join("")}</g>${S.sharp.map(([c, d]) => path(d, `bw-${c}`)).join("")}</g>${path(S.clip, "bw-line")}</g>`;
    };
    const shade = [TAIL, UNDER, LOOP].map((d) => `<path d="${d}"/><path d="${mirror(d)}"/>`).join("");
    const knot = (d, cls) => `<path class="${cls}" d="${d}"/>`;
    const grad = (id, x1, y1, x2, y2, list) => `<linearGradient id="${id}" x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}">${stops(list)}</linearGradient>`;
    const loopStops = [[0, "c3"], [0.14, "c2"], [0.42, "c1"], [0.78, "c2"], [1, "c4"]];
    const tailStops = [[0, "c4"], [0.3, "c2"], [0.6, "c1"], [1, "c2"]];
    return `<svg class="bow" viewBox="0 0 660 580" aria-hidden="true" focusable="false"><defs>
      <filter id="bwBlur" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="5"/></filter>
      <filter id="bwShade" x="-20%" y="-20%" width="140%" height="150%"><feGaussianBlur stdDeviation="8"/></filter>
      ${grad("bwloopl", 0, 0.2, 1, 0.7, loopStops)}${grad("bwloopr", 1, 0.2, 0, 0.7, loopStops)}
      ${grad("bwtaill", 0.8, 0, 0.35, 1, tailStops)}${grad("bwtailr", 0.2, 0, 0.65, 1, tailStops)}
      ${grad("bwknot", 0, 0, 0.12, 1, [[0, "c3"], [0.2, "c2"], [0.42, "c0"], [0.66, "c2"], [1, "c4"]])}
      <clipPath id="bwKnotClip">${knot(KNOT, "")}</clipPath></defs>
      <g transform="translate(330 202)"><g class="bw-all"><g class="bw-shadow" transform="translate(4 14)" filter="url(#bwShade)">${shade}</g>${side("tail", -1, "l")}${side("tail", 1, "r")}${side("loop", -1, "l")}${side("loop", 1, "r")}
      <g class="bw-knot">${knot(KNOT, "bw-f-knot")}<g clip-path="url(#bwKnotClip)"><g filter="url(#bwBlur)">
        ${knot("M-50 -44L-26 -44C-32 -10 -30 20 -26 46L-50 46Z", "bw-fold-dark")}${knot("M50 -44L30 -44C34 -10 34 20 30 46L50 46Z", "bw-fold-dark")}
        ${knot("M-12 40C-8 16 6 4 26 -4C16 14 10 26 8 42Z", "bw-fold-deep")}</g>${knot("M-20 -36C-12 -12 -14 14 -20 34C-8 12 -8 -14 -20 -36Z", "bw-crease")}${knot("M22 -36C14 -12 16 14 24 38C10 14 10 -14 22 -36Z", "bw-crease")}</g>${knot(KNOT, "bw-line")}</g></g></g></svg>`;
  }

  /* ---------- untying ----------
     The ribbon is a strip of small quads on a canvas, lit like satin.
     1. The ends are pulled: the loops slip through the knot, the tails grow longer.
     2. The knot pops: the ribbon is one loose length (a chain of points) that is
        swept away in a wave, while the bands slip off the edges of the envelope. */
  const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
  const ease = (t) => t * t * (3 - 2 * t);
  const mix = (a, b, t) => a + (b - a) * t;
  const bez = (a, b, c, d, t) => { const m = 1 - t, A = m * m * m, B = 3 * m * m * t, D = 3 * m * t * t, E = t * t * t; return [A * a[0] + B * b[0] + D * c[0] + E * d[0], A * a[1] + B * b[1] + D * c[1] + E * d[1]]; };
  const bump = (x, y, cx, cy, rx, ry) => Math.exp(-((x - cx) * (x - cx)) / (rx * rx) - ((y - cy) * (y - cy)) / (ry * ry));
  const PULL = 1.0, SWEEP = 1.15; // seconds

  // 160 steps from deep fold to highlight, made from the ribbon colour.
  function satin(root) {
    const probe = document.createElement("i");
    probe.style.cssText = "position:absolute;visibility:hidden;background-color:var(--bow)";
    root.append(probe);
    const c = document.createElement("canvas"); c.width = c.height = 1;
    const g = c.getContext("2d", { willReadFrequently: true });
    g.fillStyle = "#dcbf92"; g.fillStyle = getComputedStyle(probe).backgroundColor; g.fillRect(0, 0, 1, 1);
    probe.remove();
    const base = [...g.getImageData(0, 0, 1, 1).data].slice(0, 3), deep = base.map((v, i) => mix(v, [92, 50, 12][i], 0.55)), lite = base.map((v, i) => mix(v, [255, 252, 244][i], 0.78));
    return Array.from({ length: 160 }, (_, i) => { const t = i / 159; return "rgb(" + base.map((v, n) => Math.round(t < 0.5 ? mix(deep[n], v, t * 2) : mix(v, lite[n], t * 2 - 1))).join() + ")"; });
  }

  // root = the bow button, bands = ribbon pieces { el, side }. Calls popped() when the knot gives way.
  function release(root, bands, popped) {
    const svgEl = root.querySelector(".bow");
    if (!svgEl) return;
    svgEl.classList.add("untie"); // stops the idle sway
    const ios = /iPad|iPhone|iPod/.test(navigator.userAgent) ||
      (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
    const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (ios || reduced) {
      const parts = {
        leftLoop: svgEl.querySelector(".bw-loop.bw-l"),
        rightLoop: svgEl.querySelector(".bw-loop.bw-r"),
        leftTail: svgEl.querySelector(".bw-tail.bw-l"),
        rightTail: svgEl.querySelector(".bw-tail.bw-r"),
        knot: svgEl.querySelector(".bw-knot")
      };
      if (Object.values(parts).some((part) => !part)) {
        console.error("Bow release artwork is missing an animated part.");
        return;
      }
      const duration = reduced ? 420 : 1100;
      const loopDistance = reduced ? 24 : 64, tailDistance = reduced ? 32 : 78;
      const loopRotation = reduced ? 28 : 72, tailDrop = reduced ? 40 : 105;
      const tailRotation = reduced ? 22 : 48;
      let start, poppedOnce = false;
      const frame = (now) => {
        start = start || now;
        const p = clamp((now - start) / duration), e = ease(p);
        const loops = ease(clamp(p / 0.82)), tails = ease(clamp((p - 0.08) / 0.76));
        const looseOpacity = 1 - ease(clamp((p - 0.82) / 0.18));
        const set = (part, transform, opacity) => {
          part.setAttribute("transform", transform);
          part.setAttribute("opacity", String(opacity));
        };
        set(parts.leftLoop, `translate(${-loopDistance * loops} ${8 * loops}) rotate(${-loopRotation * loops}) scale(${1 - 0.18 * loops})`, looseOpacity);
        set(parts.rightLoop, `translate(${loopDistance * loops} ${8 * loops}) rotate(${loopRotation * loops}) scale(${1 - 0.18 * loops})`, looseOpacity);
        set(parts.leftTail, `translate(${-tailDistance * tails} ${tailDrop * tails}) rotate(${-tailRotation * tails})`, looseOpacity);
        set(parts.rightTail, `translate(${tailDistance * tails} ${tailDrop * tails}) rotate(${tailRotation * tails})`, looseOpacity);
        const knotScale = p < 0.25 ? 1 + 0.22 * ease(p / 0.25) :
          p < 0.55 ? 1.22 - 0.12 * ease((p - 0.25) / 0.3) :
            1.1 - 0.7 * ease((p - 0.55) / 0.4);
        set(parts.knot, `rotate(${-8 * e}) scale(${knotScale})`, 1 - ease(clamp((p - 0.65) / 0.25)));
        svgEl.style.opacity = String(1 - ease(clamp((p - 0.92) / 0.08)));
        if (!poppedOnce && p >= 0.65) {
          poppedOnce = true;
          const b = root.getBoundingClientRect();
          popped(b.left + b.width / 2, b.top + b.height / 2);
        }
        if (p < 1) requestAnimationFrame(frame);
        else {
          svgEl.style.visibility = "hidden";
          bands.forEach((b) => { b.el.style.visibility = "hidden"; });
        }
      };
      requestAnimationFrame(frame);
      bands.forEach((b) => { b.el.style.visibility = "hidden"; });
      return;
    }
    const box = root.getBoundingClientRect(), U = box.width / 660, KX = box.left + 330 * U, KY = box.top + 202 * U;
    const dpr = Math.min(2, window.devicePixelRatio || 1), VW = innerWidth, VH = innerHeight;
    const cv = document.createElement("canvas");
    cv.className = "bow-fx"; cv.width = VW * dpr; cv.height = VH * dpr;
    const ctx = cv.getContext("2d"), tones = satin(root), rim = tones[0];
    if (!ctx) return;
    bands = bands.map((b) => { const r = b.el.getBoundingClientRect(); return { el: b.el, side: b.side, l: (r.left - KX) / U, r: (r.right - KX) / U, t: (r.top - KY) / U, b: (r.bottom - KY) / U }; });
    root.closest(".env").append(cv);
    bands.forEach((b) => { b.el.style.animation = "none"; });

    // Draws a sheet: P(i, j) gives a corner, light(u, w) its brightness from 0 to 1.
    function sheet(n, m, P, light, shadow) {
      const pts = [];
      for (let i = 0; i <= n; i++) { const row = []; for (let j = 0; j <= m; j++) row.push(P(i / n, j / m)); pts.push(row); }
      if (shadow) {
        ctx.fillStyle = "rgba(84,54,20,.15)";
        [[4, 10]].forEach(([dx, dy]) => {
          ctx.beginPath();
          pts.forEach((r, i) => ctx[i ? "lineTo" : "moveTo"](r[0][0] + dx, r[0][1] + dy));
          pts[n].forEach((q) => ctx.lineTo(q[0] + dx, q[1] + dy));
          for (let i = n; i >= 0; i--) ctx.lineTo(pts[i][m][0] + dx, pts[i][m][1] + dy);
          for (let j = m - 1; j > 0; j--) ctx.lineTo(pts[0][j][0] + dx, pts[0][j][1] + dy);
          ctx.fill();
        });
      }
      ctx.lineWidth = 0.9;
      // One slice at a time, each with a smooth gradient from edge to edge.
      for (let i = 0; i < n; i++) {
        const a = pts[i], b = pts[i + 1], g = ctx.createLinearGradient((a[0][0] + b[0][0]) / 2, (a[0][1] + b[0][1]) / 2, (a[m][0] + b[m][0]) / 2, (a[m][1] + b[m][1]) / 2);
        for (let j = 0; j <= m; j++) g.addColorStop(j / m, tones[Math.round(clamp(light((i + 0.5) / n, j / m)) * (tones.length - 1))]);
        ctx.fillStyle = ctx.strokeStyle = g;
        ctx.beginPath();
        a.forEach((q, j) => ctx[j ? "lineTo" : "moveTo"](q[0], q[1]));
        for (let j = m; j >= 0; j--) ctx.lineTo(b[j][0], b[j][1]);
        ctx.closePath(); ctx.fill(); ctx.stroke();
      }
      ctx.strokeStyle = rim; ctx.lineWidth = 0.9 / U; ctx.lineJoin = "round";
      ctx.beginPath();
      pts.forEach((r, i) => ctx[i ? "lineTo" : "moveTo"](r[0][0], r[0][1]));
      for (let j = 1; j <= m; j++) ctx.lineTo(pts[n][j][0], pts[n][j][1]);
      for (let i = n - 1; i >= 0; i--) ctx.lineTo(pts[i][m][0], pts[i][m][1]);
      for (let j = m - 1; j >= 0; j--) ctx.lineTo(pts[0][j][0], pts[0][j][1]);
      ctx.stroke();
    }

    // Draws a ribbon along sections { x, y, nx, ny, hw, tw }. tw is the twist: it narrows and shades the ribbon.
    function ribbon(S, notchA, notchB) {
      const n = S.length - 1;
      const len = [0]; for (let i = 1; i <= n; i++) len.push(len[i - 1] + Math.hypot(S[i].x - S[i - 1].x, S[i].y - S[i - 1].y));
      sheet(n, 4, (u, w) => {
        const i = Math.round(u * n), q = S[i], v = 1 - 2 * w, c = Math.cos(q.tw) * q.hw, mid = 1 - Math.abs(v);
        // The V cut at the ends: the middle of the ribbon stops earlier than its edges.
        const a = notchA ? clamp(1 - len[i] / 130) * 62 * mid : 0, b = notchB ? clamp(1 - (len[n] - len[i]) / 130) * 62 * mid : 0;
        const p = S[Math.max(0, i - 1)], r = S[Math.min(n, i + 1)], L = Math.hypot(r.x - p.x, r.y - p.y) || 1, along = (a - b) / L;
        return [q.x + q.nx * c * v + (r.x - p.x) * along, q.y + q.ny * c * v + (r.y - p.y) * along];
      }, (u, w) => {
        const q = S[Math.round(u * n)], c = Math.cos(q.tw);
        return 0.56 + 0.3 * Math.sin(q.tw * 1.7 + 0.5) + 0.12 * Math.cos((w - 0.4) * 5) - (c < 0 ? 0.3 : 0) + q.shade - (w < 0.1 || w > 0.9 ? 0.08 : 0);
      }, true);
    }

    /* --- 1: pulled --- */
    // Sections of one tail, from the knot to its tip. e: 0 = tied, 1 = loop used up.
    function tail(s, e, time) {
      const n = 30, out = [], L = mix(345, 800, e), blend = ease(clamp(e * 1.5));
      const turn = mix(0.98, 0.5, ease(e));
      let px = 0, py = 14;
      for (let i = 0; i <= n; i++) {
        const u = i / n;
        const A = bez([140, 44], [188, 88], [238, 188], [314, 259], u), B = bez([8, 10], [14, 118], [68, 238], [151, 356], u);
        const ang = turn + 0.42 * (1 - u) * (1 - 0.5 * e) + 0.2 * Math.sin(u * 7 - time * 11 + s) * u * (1 - e * 0.75) * blend;
        if (i) { px += Math.cos(ang) * L / n; py += Math.sin(ang) * L / n; }
        const hw = mix(26, 62, ease(clamp((u * L) / 190)));
        const cx = mix((A[0] + B[0]) / 2, px, blend), cy = mix((A[1] + B[1]) / 2, py, blend);
        const hx = mix((A[0] - B[0]) / 2, Math.sin(ang) * hw, blend), hy = mix((A[1] - B[1]) / 2, -Math.cos(ang) * hw, blend), h = Math.hypot(hx, hy);
        const fold = 0.28 * bump(u, 0, 0.16, 0, 0.1, 1) - 0.4 * bump(u, 0, 0, 0, 0.1, 1) - 0.3 * bump(u, 0, 0.42, 0, 0.1, 1) + 0.22 * bump(u, 0, 0.68, 0, 0.14, 1);
        out.push({ x: s * cx, y: cy, nx: (s * hx) / h, ny: hy / h, hw: h, tw: 0.55 * blend * Math.sin(u * 6 - time * 9 + s * 1.3), shade: fold * (1 - blend * 0.6) });
      }
      return out;
    }
    function loop(s, e, time) {
      const k = Math.max(0.02, 1 - e), kx = k, ky = Math.pow(k, 0.62), a = 0.5 * e + 0.05 * Math.sin(time * 20 + s) * e, ca = Math.cos(a), sa = Math.sin(a);
      const put = ([x, y]) => { x = 20 + (x - 20) * kx; y *= ky; return [s * (x * ca - y * sa), x * sa + y * ca]; };
      const top = (u) => bez([30, -38], [44, -95], [95, -176], [195, -179], u), low = (u) => bez([30, 24], [80, 60], [186, 46], [277, 10], u);
      const under = (u) => bez([90, 40], [150, 62], [262, 46], [277, 10], u);
      sheet(8, 1, (u, w) => { const p = low(0.2 + 0.8 * u), q = under(u); return put([mix(p[0], q[0], w), mix(p[1], q[1], w)]); }, () => 0.04, true);
      sheet(18, 9, (u, w) => {
        const p = top(u), q = low(u), b = 4 * w * (1 - w) * u * u;
        return put([mix(p[0], q[0], w) + 13 * b, mix(p[1], q[1], w) - 6 * b]);
      }, (u, w) => 0.6 - 0.42 * bump(u, w, 0.02, 0.5, 0.16, 0.9) - 0.42 * bump(u, w, 0.42, 0.52, 0.2, 0.13) - 0.3 * bump(u, w, 0.24, 0.26, 0.14, 0.1) + 0.32 * bump(u, w, 0.55, 0.16, 0.24, 0.14) + 0.3 * bump(u, w, 0.58, 0.82, 0.22, 0.12) - 0.22 * bump(u, 0, 1, 0, 0.1, 1));
    }
    function knot(e, time) {
      const sx = 1 - 0.12 * e, sy = 1 - 0.18 * e, a = 0.12 * Math.sin(time * 16) * e, ca = Math.cos(a), sa = Math.sin(a);
      sheet(9, 8, (u, w) => {
        const x = (u - 0.5) * 86 * sx * (1 - 0.1 * Math.sin(w * Math.PI)), y = mix(-41 + 4 * Math.sin(u * Math.PI), 42 - 9 * Math.sin(u * Math.PI) + 5 * Math.sin(u * 9), w) * sy;
        return [x * ca - y * sa, x * sa + y * ca];
      }, (u, w) => 0.55 + 0.4 * bump(0, w, 0, 0.36, 1, 0.16) - 0.3 * bump(u, 0, 0, 0, 0.14, 1) - 0.3 * bump(u, 0, 1, 0, 0.14, 1) - 0.35 * bump(0, w, 0, 1, 1, 0.16) - 0.2 * bump(u, w, 0.45, 0.8, 0.12, 0.25), true);
    }
    const pullL = (t) => Math.pow(clamp(t / PULL), 1.7), pullR = (t) => Math.pow(clamp(t / PULL), 2.1);

    /* --- 2: swept away --- */
    let chain, rest, simT = 0;
    function pop() {
      const l = tail(-1, 1, PULL).reverse(), r = tail(1, 1, PULL), raw = l.concat(r.slice(1)), d = [0];
      for (let i = 1; i < raw.length; i++) d.push(d[i - 1] + Math.hypot(raw[i].x - raw[i - 1].x, raw[i].y - raw[i - 1].y));
      const N = 50, total = d[d.length - 1]; rest = total / N; chain = [];
      for (let i = 0, j = 0; i <= N; i++) {
        const at = Math.min(total, i * rest);
        while (j < raw.length - 2 && d[j + 1] < at) j++;
        const f = (at - d[j]) / (d[j + 1] - d[j] || 1), a = raw[j], b = raw[j + 1], q = (z) => mix(a[z], b[z], f);
        chain.push({ x: q("x"), y: q("y"), ox: q("x"), oy: q("y"), hw: q("hw"), tw0: q("tw"), shade: 0 });
      }
      // The two tails twist differently: blend them where they meet.
      for (let r = 0; r < 20; r++) for (let i = 1; i < N; i++) ["tw0", "hw"].forEach((k) => { chain[i][k] = (chain[i - 1][k] + chain[i + 1][k]) / 2; });
    }
    function step(dt) {
      simT += dt;
      const N = chain.length - 1, end = chain[N];
      chain.forEach((c, i) => {
        if (i === N) return;
        const vx = (c.x - c.ox) * 0.992, vy = (c.y - c.oy) * 0.992, flow = Math.sin(i * 0.245 - simT * 13);
        c.ox = c.x; c.oy = c.y;
        c.x += vx - 260 * dt * dt * (1 - i / N); c.y += vy + (520 + 2300 * flow * Math.min(1, simT * 3)) * dt * dt;
      });
      // An unseen hand draws the right end away, with a flourish.
      const speed = mix(500, 3600, ease(clamp(simT / 0.75)));
      end.ox = end.x; end.oy = end.y;
      end.x += speed * dt; end.y += (Math.cos(simT * 8.5) * 900 - 380) * dt;
      for (let r = 0; r < 14; r++) for (let i = N; i > 0; i--) {
        const a = chain[i], b = chain[i - 1], dx = b.x - a.x, dy = b.y - a.y, L = Math.hypot(dx, dy) || 1, f = (L - rest) / L;
        if (i === N) { b.x -= dx * f; b.y -= dy * f; } else { a.x += dx * f / 2; a.y += dy * f / 2; b.x -= dx * f / 2; b.y -= dy * f / 2; }
      }
    }
    function loose() {
      const N = chain.length - 1, open = ease(clamp(simT / 0.3));
      ribbon(chain.map((c, i) => {
        // Smoothed direction, so the ribbon bends and never creases.
        const a = chain[Math.max(0, i - 2)], b = chain[Math.min(N, i + 2)], L = Math.hypot(b.x - a.x, b.y - a.y) || 1, dx = (b.x - a.x) / L, dy = (b.y - a.y) / L;
        return { x: c.x, y: c.y, nx: dy, ny: -dx, hw: mix(c.hw, 58, open), tw: c.tw0 * (1 - open) + open * (0.95 * Math.sin(i * 0.23 - simT * 7) + 0.25), shade: -0.3 * (1 - open) * bump(i, 0, N / 2, 0, 3.5, 1) };
      }), true, true);
    }
    // One band: its free end slips from under the bow and runs off over the envelope's edge.
    function band(b, q) {
      const flat = b.side === "l" || b.side === "r", from = flat ? (b.side === "l" ? b.l : b.r) : b.side === "t" ? b.t : b.b, dir = b.side === "l" || b.side === "t" ? 1 : -1;
      const full = (flat ? b.r - b.l : b.b - b.t) * (1 - q), hw = (flat ? b.b - b.t : b.r - b.l) / 2, mid = flat ? (b.t + b.b) / 2 : (b.l + b.r) / 2, S = [];
      if (full < 6) return;
      for (let i = 0; i <= 14; i++) {
        const u = i / 14, lift = Math.sin(u * 5 - q * 9) * 46 * u * Math.sin(Math.PI * clamp(q * 1.15)), a = from + dir * full * u;
        S.push({ x: flat ? a : mid + lift, y: flat ? mid + lift : a, nx: flat ? 0 : dir, ny: flat ? -dir : 0, hw, tw: 0.9 * u * Math.sin(u * 4 - q * 8) * Math.min(1, q * 4), shade: -0.12 * (1 - clamp(q * 3)) });
      }
      ribbon(S, false, false);
    }

    let from, last, done = false;
    const frame = (now) => {
      from = from || now;
      const t = (now - from) / 1000, sweep = t - PULL;
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.clearRect(0, 0, cv.width, cv.height);
      ctx.setTransform(dpr * U, 0, 0, dpr * U, KX * dpr, KY * dpr);
      const show = clamp(t / 0.12);
      ctx.globalAlpha = 1;
      cv.style.opacity = sweep > SWEEP - 0.3 ? clamp((SWEEP - sweep) / 0.3) : show;
      if (show >= 1) svgEl.style.visibility = "hidden";
      if (sweep < 0) {
        const eL = pullL(t), eR = pullR(t), tug = 1 + 0.045 * Math.sin(clamp(t / 0.3) * Math.PI);
        ctx.scale(tug, tug);
        ribbon(tail(-1, eL, t), false, true); ribbon(tail(1, eR, t), false, true);
        if (eL < 0.95) loop(-1, eL, t);
        if (eR < 0.95) loop(1, eR, t);
        knot((eL + eR) / 2, t);
      } else {
        if (!done) { done = true; pop(); last = now; bands.forEach((b) => { b.el.style.visibility = "hidden"; }); popped(KX, KY); }
        for (let left = Math.min(0.05, (now - last) / 1000); left > 0; left -= 1 / 120) step(Math.min(left, 1 / 120));
        last = now;
        bands.forEach((b) => { const wait = b.side === "l" || b.side === "r" ? 0.14 : 0.04; band(b, Math.pow(clamp((sweep - wait) / 0.6), 1.6)); });
        loose();
      }
      if (sweep < SWEEP) requestAnimationFrame(frame); else cv.remove();
    };
    requestAnimationFrame(frame);
  }

  window.BOW = { html, release };
})();
