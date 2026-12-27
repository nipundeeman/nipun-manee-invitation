(function () {
  "use strict";
  const C = window.INVITATION, app = document.getElementById("app");
  if (!C) {
    app.innerHTML = '<p class="boot">config.js has a typing mistake. Check for a missing quote or comma near your last change.</p>';
    return;
  }

  /* ---------- helpers ---------- */
  const $ = (s, r) => (r || document).querySelector(s);
  const $$ = (s, r) => [...(r || document).querySelectorAll(s)];
  const esc = (v) => String(v == null ? "" : v).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const params = new URLSearchParams(location.search);
  const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const on = (k) => !C.sections || C.sections[k] !== false;
  const A = C.animations || {};
  const guestName = (params.get("to") || C.guest.defaultName).trim().slice(0, 80);
  const maxGuests = Math.min(20, Math.max(1, parseInt(params.get("guests"), 10) || C.guest.maxGuests || 5));
  const start = new Date(C.wedding.start), end = new Date(C.wedding.end);
  const fmt = (o) => new Intl.DateTimeFormat(C.wedding.language || "en-GB", Object.assign({ timeZone: C.wedding.timeZone }, o)).format(start);
  const names = `${C.couple.first.name} & ${C.couple.second.name}`;
  const dateParts = Object.fromEntries(new Intl.DateTimeFormat("en-GB", { timeZone: C.wedding.timeZone, day: "2-digit", month: "2-digit", year: "numeric" }).formatToParts(start).map((p) => [p.type, p.value]));

  const icon = (d) => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
  const I = {
    rings: '<circle cx="9" cy="13" r="5.500"/><circle cx="15" cy="13" r="5.500"/><path d="M7.500 5h3L9 7.500z"/>',
    pen: '<path d="m14 5 5 5M4 20l4.500-1 10-10a2.121 2.121 0 0 0-3-3l-10 10L4 20zM13.500 6.500l4 4"/>',
    dinner: '<path d="M7 3v18M4.500 3v5a2.500 2.500 0 0 0 5 0V3M17 21V3c-3 1.500-4 5-4 9h4"/>',
    music: '<path d="M9 18V6l10-2v12"/><circle cx="6.500" cy="18" r="2.500"/><circle cx="16.500" cy="16" r="2.500"/>',
    camera: '<path d="M4 8h3l2-3h6l2 3h3v11H4z"/><circle cx="12" cy="13" r="3.500"/>',
    glass: '<path d="M8 3h8c.5 6-1 10-4 10S7.500 9 8 3zM12 13v7M8.500 20.500h7M8 7h8"/>',
    heart: '<path d="M12 20S4 15 4 9a4 4 0 0 1 8-1 4 4 0 0 1 8 1c0 6-8 11-8 11z"/>',
    cal: '<rect x="4" y="5" width="16" height="15" rx="2"/><path d="M4 10h16M8 3v4M16 3v4"/>',
    prev: '<path d="M14.500 6l-6 6 6 6"/>', next: '<path d="M9.500 6l6 6-6 6"/>', down: '<path d="M6 9.500l6 6 6-6"/>', close: '<path d="M6 6l12 12M18 6L6 18"/>',
    sound: '<path d="M4 10v4h3l5 4V6L7 10zM15.500 9a4 4 0 0 1 0 6M18 6.500a8 8 0 0 1 0 11"/>',
    mute: '<path d="M4 10v4h3l5 4V6L7 10zM16 10l5 5M21 10l-5 5"/>'
  };

  function media(item, art, alt) {
    if (item && item.video) return `<video class="media" src="${esc(item.video)}" ${item.image ? `poster="${esc(item.image)}"` : ""} autoplay muted loop playsinline aria-label="${esc(alt)}"></video>`;
    if (item && item.image) return `<img class="media ${A.photoSlowZoom === false ? "" : "kenburns"}" src="${esc(item.image)}" alt="${esc(alt)}">`;
    return art();
  }
  function heading(label, title) {
    const w = title.trim().split(/\s+/), first = w.shift();
    return `<header class="head rv"><p class="label">${esc(label)}</p><h2><span>${esc(first)}</span> ${esc(w.join(" "))}</h2><div class="rule"><i></i></div></header>`;
  }

  /* ---------- theme ---------- */
  const T = C.theme || {}, root = document.documentElement;
  ["paper", "envelope", "primary", "accent", "text"].forEach((k) => T[k] && root.style.setProperty("--" + k, T[k]));
  [["headingFont", "--f-head", "serif"], ["bodyFont", "--f-body", "serif"], ["labelFont", "--f-label", "sans-serif"], ["scriptFont", "--f-script", "cursive"]]
    .forEach(([k, v, fb]) => T[k] && root.style.setProperty(v, `"${T[k]}", ${fb}`));
  // One request per font, so a font without a certain weight cannot break the others.
  [[T.headingFont, ":wght@400;600"], [T.bodyFont, ":ital,wght@0,400;0,600;1,400;1,500"], [T.labelFont, ":wght@400;500"], [T.scriptFont, ""]].forEach(([n, spec]) => {
    if (!n) return;
    const add = (s, retry) => {
      const l = document.createElement("link");
      l.rel = "stylesheet";
      l.href = `https://fonts.googleapis.com/css2?family=${encodeURIComponent(n).replace(/%20/g, "+")}${s}&display=swap`;
      if (retry) l.onerror = () => add("", false);
      document.head.append(l);
    };
    add(spec, !!spec);
  });
  document.title = `${names} | Wedding Invitation`;
  root.lang = (C.wedding.language || "en").slice(0, 2);

  /* ---------- sections ---------- */
  const mono = `<img src="assets/monogram.png" alt="${esc(C.couple.monogram)}">`;
  const HEART = "M150 262C60 196 14 150 14 90 14 44 46 16 84 16 114 16 138 34 150 62 162 34 186 16 216 16 254 16 286 44 286 90 286 150 240 196 150 262Z";
  // Names use the lettering pictures from config.js, or the script font when there is none.
  const written = (text, image) => (image ? `<img class="lettering" src="${esc(image)}" alt="${esc(text)}">` : `<span>${esc(text)}</span>`);
  const person = (p) => `<h1 class="name">${written(p.name, p.nameImage)}</h1><p class="rel">${esc(p.relation)}</p><p class="parents">${esc(p.parents)}</p>`;

  const O = C.opening;
  if (O.bowColor) root.style.setProperty("--bow", O.bowColor);
  const tied = !O.sealImage; // tied with the satin bow, or closed with your own seal picture
  const sealArt = tied ? BOW.html() : `<img src="${esc(O.sealImage)}" alt="">`;
  const sealBtn = (cls) => `<button class="env-seal ${tied ? "is-bow" : "is-seal"} ${cls}" type="button" aria-label="${esc(O.hint)}"><span>${sealArt}</span></button>`;
  const envText = `<div class="env-text"><p class="dear">${esc(C.guest.greeting)} ${esc(guestName)}</p><div class="rule small"><i></i></div><p class="label">${esc(O.hint)}</p></div>`;

  const petalsHtml = (n) => Array.from({ length: n }, (_, i) => {
    const r = Math.random, d = 11 + r() * 12;
    return `<i class="${i % 4 ? "" : "pearl"}" style="left:${r() * 100}%;--s:${7 + r() * 8}px;--d:${d}s;--w:${-r() * d}s;--x:${r() * 80 - 40}px"></i>`;
  }).join("");
  // Everything around the envelope: soft light, frame, flowers, falling petals and your names.
  const scenery = () => `<div class="env-scene" aria-hidden="true"><i class="env-glow"></i><i class="env-frame"></i>${["tl", "br"].map((k) => `<div class="env-flowers ${k}">${ART.garland()}</div>`).join("")}<div class="petals">${calm ? "" : petalsHtml(14)}</div></div>
    ${O.topText ? `<div class="env-names"><p class="label">${esc(O.topText)}</p><p class="script">${written(names, C.couple.namesImage)}</p></div>` : ""}`;

  // Three opening designs. enter = when the page starts, gone = when the opening is removed.
  const classic = () => `<div class="env s-classic" id="env">${scenery()}<div class="env-stage"><div class="env-idle">
      <div class="env-back"></div>
      <div class="env-liner"></div>
      <div class="env-card">${C.hero.image ? `<img src="${esc(C.hero.image)}" alt="">` : ""}<div><span class="mono">${mono}</span><div class="rule small"><i></i></div><span class="label">${esc(O.cardText || "")}</span></div></div>
      <svg class="env-front" viewBox="0 0 100 70" preserveAspectRatio="none" aria-hidden="true">
        <defs>${["L", "R"].map((k) => `<linearGradient id="envS${k}" x1="${k === "L" ? 0 : 1}" x2="${k === "L" ? 1 : 0}"><stop stop-color="#fff" stop-opacity=".22"/><stop offset="1" stop-color="#7a532a" stop-opacity=".2"/></linearGradient>`).join("")}
        <linearGradient id="envSB" x1="0" x2="0" y1="0" y2="1"><stop stop-color="#fff" stop-opacity=".4"/><stop offset="1" stop-color="#7a532a" stop-opacity=".07"/></linearGradient></defs>
        ${[["M0 0L52 40 0 70Z", "L"], ["M100 0L48 40 100 70Z", "R"], ["M0 70L46 34.500Q50 31.500 54 34.500L100 70Z", "B"]].map(([d, k]) => `<path class="paper" d="${d}"/><path d="${d}" fill="url(#envS${k})" stroke="#a98455" stroke-opacity=".38" stroke-width=".25"/>`).join("")}</svg>
      <div class="env-flap"><i></i></div>
      ${sealBtn("")}
    </div></div>${envText}</div>`;

  // One flap shape, turned to each side. Sizes match the 100 x 130 envelope, so patterns are not stretched.
  const FLAP = "M0 0C.08 .3 .3 .74 .44 .95Q.5 1.02 .56 .95C.7 .74 .92 .3 1 0Z";
  const FLAPS = {
    t: [100, 67.6, (u, v) => [u, v]], b: [100, 67.6, (u, v) => [u, 1 - v]],
    l: [52, 130, (u, v) => [v, u]], r: [52, 130, (u, v) => [1 - v, u]]
  };
  const flap = (k, side) => {
    const [w, h, turn] = FLAPS[k], d = FLAP.replace(/([\d.]+) ([\d.]+)/g, (_, u, v) => { const [x, y] = turn(+u, +v); return `${(x * w).toFixed(2)} ${(y * h).toFixed(2)}`; });
    const [cx, cy] = turn(0.5, 0.36), x = cx * w, y = cy * h, inset = (s) => `transform="translate(${x} ${y}) scale(${s}) translate(${-x} ${-y})"`;
    return `<svg class="pf-flap pf-${k} ${side}" viewBox="0 0 ${w} ${h}" preserveAspectRatio="none" aria-hidden="true"><path class="base" d="${d}"/><path d="${d}" fill="url(#${side === "in" ? "pfLining" : "pfEmboss"})" ${inset(side === "in" ? 0.88 : 1)}/>${side === "in" ? "" : `<path d="${d}" fill="url(#pfS${k})"/>`}<path class="gold" d="${d}" ${inset(0.99)}/><path class="gold thin" d="${d}" ${inset(0.88)}/></svg>`;
  };
  // Small leaf sprigs: pressed into the paper outside, gold on the lining.
  const sprig = (cls) => ["translate(4 7.500)", "translate(11 15.500) rotate(180 0 -3)"].map((t) => `<g class="${cls}" transform="${t}"><path class="st" d="M0 0V-6"/><path d="M0-6.200C-1.100-7.300-.7-8.400 0-9 .7-8.400 1.100-7.300 0-6.200ZM0-1C-.4-2.700-1.700-3.300-2.800-3.200-2.500-1.900-1.400-1 0-1ZM0-1C.4-2.700 1.700-3.300 2.800-3.200 2.500-1.900 1.400-1 0-1ZM0-3.300C-.3-4.700-1.300-5.300-2.200-5.300-2-4.100-1.100-3.400 0-3.300ZM0-3.300C.3-4.700 1.300-5.300 2.200-5.300 2-4.100 1.100-3.400 0-3.300Z"/></g>`).join("");
  const petal = () => `<div class="env s-petal" id="env">${scenery()}<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs>
      <pattern id="pfEmboss" width="15" height="19" patternUnits="userSpaceOnUse"><g transform="translate(.25 .3)">${sprig("em-lo")}</g>${sprig("em-hi")}</pattern><pattern id="pfLining" width="11.250" height="14.250" patternUnits="userSpaceOnUse"><g transform="scale(.75)">${sprig("em-gold")}</g></pattern>
      ${[["l", 0, 0, 1, 0], ["r", 1, 0, 0, 0], ["t", 0, 0, 0, 1], ["b", 0, 1, 0, 0]].map(([k, a, b, c, d]) => `<linearGradient id="pfS${k}" x1="${a}" y1="${b}" x2="${c}" y2="${d}"><stop stop-color="#8a6233" stop-opacity="${k === "t" ? 0.02 : 0.2}"/><stop offset="1" stop-color="#fff" stop-opacity="${k === "t" ? 0.45 : 0.25}"/></linearGradient>`).join("")}</defs></svg>
    <div class="env-stage pf-stage"><div class="env-idle"><div class="pf-base"></div>
      ${["l", "r", "b", "t"].map((k) => flap(k, "in")).join("")}
      <div class="pf-card">${C.hero.image ? `<img src="${esc(C.hero.image)}" alt="">` : ""}<span class="mono">${mono}</span><span class="label">${esc(O.cardText || "")}</span></div>
      ${["l", "r", "b", "t"].map((k) => flap(k, "out")).join("")}
      ${tied ? "" : ["t", "b", "l", "r"].map((k) => `<i class="pf-rib ${k}"></i>`).join("")}${sealBtn("pf-seal")}</div></div>${envText}</div>`;

  const door = (k) => `<div class="dr dr-${k}"><div class="dr-face"><i class="cc c1">${ART.corner(true)}</i><i class="cc c3">${ART.corner(true)}</i><b></b></div></div>`;
  const doors = () => `<div class="env s-doors" id="env">${door("l")}${door("r")}<p class="mono dr-mono">${mono}</p>${sealBtn("dr-seal")}${envText}</div>`;

  const OPENINGS = { fourfold: { html: petal, enter: 4050, gone: 4800 }, doors: { html: doors, enter: 1100, gone: 3300 }, classic: { html: classic, enter: 4100, gone: 5200 } };
  const opening = OPENINGS[params.get("opening")] || OPENINGS[O.style] || OPENINGS.fourfold;

  const custom = C.hero.image || C.hero.video;
  const live = C.hero.image && !C.hero.video && !calm && C.hero.motion && C.hero.motion.enabled !== false;
  const hero = `<section class="hero ${custom ? "has-photo" : ""}" id="hero">
    <div class="corner c-l">${ART.corner()}</div><div class="corner c-r">${ART.corner()}</div>
    <div class="hero-text"><p class="label teal">${esc(C.hero.intro)}</p>${person(C.couple.first)}<p class="amp">${written("&", C.couple.andImage)}</p>${person(C.couple.second)}<p class="label teal invite">${esc(C.hero.invite)}</p></div>
    <div class="hero-art ${custom ? "is-photo" : ""}">${live ? `<div class="live ${A.photoSlowZoom === false ? "" : "kenburns"}"><img src="${esc(C.hero.image)}" alt="${esc(names)}"></div>` : media(C.hero, ART.hero, names)}</div>
    ${on("countdown") ? `<div class="count" id="count" role="timer">${["days", "hours", "minutes", "seconds"].map((k) => `<div><b data-k="${k}">00</b><span>${esc(C.countdown[k])}</span></div>`).join("")}</div>` : ""}
  </section>`;

  const S = C.scratchDate;
  const scratch = () => `<section class="scratch" id="date"><p class="script rv">${esc(S.script)}</p><h2 class="shine rv">${esc(S.title)}</h2>
    <p class="dear rv">${esc(C.guest.greeting)} ${esc(guestName)},</p><p class="label teal rv">${esc(S.message)}</p>
    <div class="heart rv"><svg viewBox="0 0 300 278" aria-hidden="true"><path d="${HEART}" fill="#fffaf0" stroke="url(#gGold)" stroke-width="7"/></svg>
      <div class="heart-date" id="heartDate" aria-hidden="true"><span>${esc(fmt({ weekday: "long" }))}</span><b>${esc(fmt({ day: "numeric" }))}</b><span>${esc(fmt({ month: "long", year: "numeric" }))}</span><em>${esc(fmt({ hour: "numeric", minute: "2-digit", hour12: true }).toUpperCase())}</em></div>
      <canvas id="foil" aria-hidden="true"></canvas></div>
    <button class="link" id="showDate" type="button">${esc(S.button)}</button></section>`;

  const St = C.story;
  const story = () => `<section id="story">${heading(St.label, St.title)}
    <div class="book-wrap rv"><div class="book" id="book">
      <div class="book-back"></div><i class="ribbon"></i>
      ${St.chapters.map((c, i) => `<article class="leaf" style="z-index:${St.chapters.length - i}"><div class="page">${c.image ? `<img src="${esc(c.image)}" alt="">` : ""}${c.year ? `<p class="year">${esc(c.year)}</p>` : ""}<div class="rule small"><i></i></div><h3>${esc(c.title)}</h3><p>${esc(c.text)}</p><small>${i + 1} / ${St.chapters.length}</small></div></article>`).join("")}
      <button class="leaf cover" type="button" style="z-index:${St.chapters.length + 1}" aria-label="${esc(St.hint)}"><span class="cover-in"><i class="cc c1">${ART.corner()}</i><i class="cc c2">${ART.corner()}</i><i class="cc c3">${ART.corner()}</i><i class="cc c4">${ART.corner()}</i>
        <span class="cover-art">${St.coverImage ? `<img src="${esc(St.coverImage)}" alt="">` : ART.couple()}</span><span class="mono">${mono}</span><span class="label">${esc(St.title)}</span></span></button>
    </div><p class="label hint" id="bookHint">${esc(St.hint)}</p>
    <div class="nav" id="bookNav" hidden><button type="button" aria-label="Previous page">${icon(I.prev)}</button><span class="dots">${St.chapters.map(() => "<i></i>").join("")}</span><button type="button" aria-label="Next page">${icon(I.next)}</button></div></div></section>`;

  const E = C.events;
  const events = () => `<section id="events">${heading(fmt({ weekday: "long", day: "numeric", month: "long", year: "numeric" }), E.title)}
    <ol class="line">${E.items.map((e, i) => `<li class="rv ${i % 2 ? "flip" : ""}"><div class="what"><h3>${esc(e.title)}</h3><p>${esc(e.place)}</p><em>${esc(e.text)}</em></div><span class="node">${icon(I[e.icon] || I.heart)}</span><p class="time">${esc(e.time)}</p></li>`).join("")}</ol>
    <details class="cal rv"><summary><span class="ico">${icon(I.cal)}</span><span><b>${esc(E.calendarTitle)}</b><small>${esc(E.calendarText)}</small></span><span class="chev">${icon(I.down)}</span></summary>
      <div><a class="btn ghost" id="gcal" target="_blank" rel="noopener">${esc(E.googleButton)}</a><a class="btn ghost" id="ics" download="wedding.ics">${esc(E.fileButton)}</a></div></details></section>`;

  const D = C.dressCode;
  const dress = () => `<section id="dress">${heading(D.label, D.title)}<div class="pic rv">${media(D, ART.attire, D.name)}</div><h3 class="caps rv">${esc(D.name)}</h3><p class="body rv">${esc(D.text)}</p>
    <div class="swatches rv">${D.colors.map((c, i) => `<i style="--i:${i};background:${esc(c)}"></i>`).join("")}</div></section>`;

  const G = C.gallery;
  const gallery = () => `<section id="gallery" class="wide">${heading(G.label, G.title)}<div class="track rv" id="track">${G.items.map((g, i) => `<button class="frame" type="button" aria-label="${esc(g.caption || "Photo " + (i + 1))}"><span class="arched">${media(g, ART.scenes[g.scene] || ART.scenes.sunset, g.caption || "")}</span>${g.caption ? `<em>${esc(g.caption)}</em>` : ""}</button>`).join("")}</div>
    <div class="nav" id="galNav"><button type="button" aria-label="Previous photo">${icon(I.prev)}</button><span class="mid"><b></b><span class="dots">${G.items.map(() => "<i></i>").join("")}</span></span><button type="button" aria-label="Next photo">${icon(I.next)}</button></div></section>`;

  const V = C.venue, q = encodeURIComponent(V.mapQuery);
  const venue = () => `<section id="venue">${heading(V.label, V.title)}<div class="pic rv">${media(V, ART.venue, V.name)}</div><p class="script rv">${esc(V.script)}</p><h3 class="caps rv">${esc(V.name)}</h3><p class="body rv">${esc(V.address)}</p>
    ${V.showMap ? `<div class="map rv"><iframe title="Map" loading="lazy" referrerpolicy="no-referrer-when-downgrade" src="https://www.google.com/maps?q=${q}&output=embed"></iframe></div>` : ""}
    <a class="btn rv" target="_blank" rel="noopener" href="https://www.google.com/maps/search/?api=1&query=${q}">${esc(V.button)}</a></section>`;

  const R = C.rsvp;
  const rsvp = () => `<section id="rsvp">${heading(R.label, R.title)}<p class="body rv">${esc(R.text)}</p><p class="label teal rv">${esc(R.deadline)}</p>
    <form id="form" class="rv"><label class="label" for="fName">${esc(R.nameLabel)}</label><input id="fName" required maxlength="100" autocomplete="name" value="${esc(params.get("to") ? guestName : "")}">
      <fieldset><legend class="label">${esc(R.attendLabel)}</legend><div class="two"><label><input type="radio" name="att" value="yes" required><span>${esc(R.yes)}</span></label><label><input type="radio" name="att" value="no"><span>${esc(R.no)}</span></label></div></fieldset>
      <div id="seats"><p class="label">${esc(R.guestsLabel)}</p><div class="step"><button type="button" aria-label="One guest fewer">&minus;</button><output id="fNum" aria-live="polite">1</output><button type="button" aria-label="One guest more">+</button></div></div>
      <label class="label" for="fMsg">${esc(R.messageLabel)}</label><textarea id="fMsg" rows="3" maxlength="500"></textarea>
      <button class="btn full" type="submit">${esc(R.button)}</button><p class="err" id="err" role="alert"></p></form>
    <div class="thanks" id="thanks" role="status" hidden></div></section>`;

  const F = C.footer;
  const footer = `<footer class="rv"><p class="label">${esc(F.label)}</p><p class="bigdate">${dateParts.day} . ${dateParts.month} . ${dateParts.year}</p><p class="script">${esc(F.script)}</p><p class="mono">${mono}</p><p class="script names">${written(names, C.couple.namesImage)}</p>
    <div class="calls">${(F.contacts || []).map((c) => `<a class="btn ghost" href="tel:${esc(c.phone.replace(/[^+\d]/g, ""))}">${esc(c.label)}</a>`).join("")}</div>${F.note ? `<p class="body">${esc(F.note)}</p>` : ""}</footer>`;

  const parts = [["scratchDate", scratch], ["story", story], ["events", events], ["dressCode", dress], ["gallery", gallery], ["venue", venue], ["rsvp", rsvp]];
  app.innerHTML = ART.defs() + `<main id="main">${hero}${parts.map(([k, fn]) => (on(k) ? fn() : "")).join("")}${footer}</main>
    <div class="petals" aria-hidden="true"></div>${C.music.enabled ? `<button class="sound" id="sound" type="button" aria-label="Music" aria-pressed="false">${icon(I.mute)}</button>` : ""}
    <dialog class="box" id="box"><button type="button" aria-label="Close">${icon(I.close)}</button><div></div></dialog>`;

  if (live) livePhoto($(".live"), C.hero.motion);

  /* ---------- petals ---------- */
  if (!calm) {
    const n = Math.min(60, Math.max(0, +A.floatingPetals || 0));
    $(".petals").innerHTML = petalsHtml(n);
  }

  /* ---------- reveal on scroll; pause artwork that is off screen ---------- */
  function startReveal() {
    const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }), { threshold: 0.12 });
    $$(".rv").forEach((e) => io.observe(e));
  }
  const seen = new IntersectionObserver((es) => es.forEach((e) => {
    e.target.classList.toggle("paused", !e.isIntersecting);
    if (e.target.tagName === "VIDEO") e.isIntersecting ? e.target.play().catch(() => {}) : e.target.pause();
  }), { rootMargin: "80px" });
  $$("main .art, main video").forEach((e) => seen.observe(e));

  /* ---------- music ---------- */
  const music = (function () {
    let ctx, gain, timer, audio, fadeTimer, playing = false, step = 0, nextAt = 0;
    const vol = Math.min(1, Math.max(0, C.music.volume == null ? 0.5 : C.music.volume)), btn = $("#sound");
    // Original melody: four soft chords, plucked like a music box.
    const chords = [[261.63, 329.63, 392, 493.88], [220, 261.63, 329.63, 392], [174.61, 220, 261.63, 349.23], [196, 246.94, 293.66, 392]], order = [0, 2, 1, 3, 2, 1, 3, 2];
    function pluck(freq, t, v, len) {
      [1, 2, 3.01].forEach((m, i) => {
        const o = ctx.createOscillator(), g = ctx.createGain();
        o.frequency.value = freq * m;
        g.gain.setValueAtTime(0.0001, t);
        g.gain.exponentialRampToValueAtTime(v / (1 + i * 4), t + 0.015);
        g.gain.exponentialRampToValueAtTime(0.0001, t + len / (i + 1));
        o.connect(g).connect(gain); o.start(t); o.stop(t + len);
      });
    }
    function build() {
      ctx = new (window.AudioContext || window.webkitAudioContext)();
      gain = ctx.createGain(); gain.gain.value = 0; gain.connect(ctx.destination);
      const buf = ctx.createBuffer(1, ctx.sampleRate * 4, ctx.sampleRate), d = buf.getChannelData(0);
      let last = 0;
      for (let i = 0; i < d.length; i++) { last = (last + 0.03 * (Math.random() * 2 - 1)) / 1.03; d[i] = last * 3; }
      const n = ctx.createBufferSource(), lp = ctx.createBiquadFilter(), g = ctx.createGain(), lfo = ctx.createOscillator(), depth = ctx.createGain();
      n.buffer = buf; n.loop = true; lp.type = "lowpass"; lp.frequency.value = 650; g.gain.value = 0.12; lfo.frequency.value = 0.11; depth.gain.value = 0.08;
      lfo.connect(depth).connect(g.gain); n.connect(lp).connect(g).connect(gain); n.start(); lfo.start();
    }
    function tick() {
      while (nextAt < ctx.currentTime + 0.5) {
        const ch = chords[Math.floor(step / 8) % 4], k = step % 8;
        pluck(ch[order[k]] * 2, nextAt, 0.1, 1.9);
        if (k === 0) pluck(ch[0] / 2, nextAt, 0.13, 3.2);
        step++; nextAt += 0.42;
      }
    }
    function show() {
      if (!btn) return;
      btn.innerHTML = icon(playing ? I.sound : I.mute);
      btn.classList.toggle("on", playing);
      btn.setAttribute("aria-pressed", playing);
    }
    function play() {
      if (!C.music.enabled) return;
      if (C.music.file) {
        if (!audio) { audio = new Audio(C.music.file); audio.loop = true; }
        clearInterval(fadeTimer);
        audio.volume = 0;
        const fadeStep = vol / 60;
        fadeTimer = setInterval(() => {
          audio.volume = Math.min(vol, audio.volume + fadeStep);
          if (audio.volume >= vol) clearInterval(fadeTimer);
        }, 50);
        playing = true;
        audio.play().catch((error) => {
          clearInterval(fadeTimer);
          audio.volume = 0;
          playing = false; show();
          console.error("Unable to play the invitation music.", error);
        });
      } else {
        try { if (!ctx) build(); } catch (e) { return; }
        ctx.resume(); playing = true; nextAt = ctx.currentTime + 0.1;
        gain.gain.setTargetAtTime(vol, ctx.currentTime, 0.8);
        clearInterval(timer); timer = setInterval(tick, 120);
      }
      show();
    }
    function stop() {
      playing = false; clearInterval(timer);
      clearInterval(fadeTimer);
      if (audio) audio.pause();
      if (ctx) ctx.suspend();
      show();
    }
    let resume = false;
    document.addEventListener("visibilitychange", () => {
      if (document.hidden) { resume = playing; if (playing) stop(); } else if (resume) play();
    });
    if (btn) btn.onclick = () => (playing ? stop() : play());
    return { play };
  })();

  /* ---------- opening envelope ---------- */
  const enter = () => { document.body.classList.remove("locked"); document.body.classList.add("opened"); $("#main").inert = false; startReveal(); };
  if (A.openingEnvelope !== false && !params.has("open")) {
    app.insertAdjacentHTML("beforeend", opening.html());
    document.body.classList.add("locked");
    $("#main").inert = true;
    if ("scrollRestoration" in history) history.scrollRestoration = "manual";
    scrollTo(0, 0);
    const env = $("#env");
    $(".env-seal").onclick = function () {
      this.disabled = true;
      music.play();
      env.classList.add("go");
      const b = this.getBoundingClientRect();
      // The bow needs time to untie before the envelope moves (same number as --untie in style.css).
      const wait = tied ? 1100 : 0;
      const bands = $$(".pf-rib").map((el) => ({ el, side: el.className.slice(-1) }));
      if (tied) BOW.release(this, bands, (x, y) => burst(x, y, 34));
      if (!tied) setTimeout(() => burst(b.left + b.width / 2, b.top + b.height / 2, 34), 350);
      setTimeout(enter, calm ? (tied ? 400 : 100) : opening.enter + wait);
      setTimeout(() => env.remove(), calm ? (tied ? 1000 : 700) : opening.gone + wait);
    };
  } else enter();

  /* ---------- sparkle burst ---------- */
  function burst(x, y, n) {
    if (calm) return;
    const box = document.createElement("div");
    box.className = "burst"; box.style.left = x + "px"; box.style.top = y + "px";
    const colors = ["#e9cd8c", "#fffaf0", "#a9d6d5", "#f7c9b2"];
    for (let i = 0; i < n; i++) {
      const a = (i / n) * Math.PI * 2 + Math.random() * 0.4, d = 70 + Math.random() * 150, p = document.createElement("i");
      p.style.cssText = `--x:${Math.cos(a) * d}px;--y:${Math.sin(a) * d}px;--c:${colors[i % 4]};--t:${Math.random() * 0.2}s;--s:${4 + Math.random() * 7}px`;
      box.append(p);
    }
    document.body.append(box);
    setTimeout(() => box.remove(), 1900);
  }

  /* ---------- countdown ---------- */
  if (on("countdown")) {
    const box = $("#count");
    let timer;
    const tick = () => {
      const s = Math.floor((start - Date.now()) / 1000);
      if (!(s > 0)) { box.innerHTML = `<p>${esc(C.countdown.finished)}</p>`; clearInterval(timer); return; }
      const v = { days: Math.floor(s / 86400), hours: Math.floor(s / 3600) % 24, minutes: Math.floor(s / 60) % 60, seconds: s % 60 };
      $$("b", box).forEach((b) => {
        const t = String(v[b.dataset.k]).padStart(2, "0");
        if (b.textContent !== t) { b.textContent = t; b.classList.remove("tick"); void b.offsetWidth; b.classList.add("tick"); }
      });
    };
    timer = setInterval(tick, 1000); tick();
  }

  /* ---------- scratch card ---------- */
  if (on("scratchDate")) (function () {
    const cv = $("#foil"), g = cv.getContext("2d", { willReadFrequently: true }), W = 600, H = 556;
    cv.width = W; cv.height = H;
    let total = 0, done = false, last = null, moves = 0;
    function paint() {
      if (done) return;
      g.setTransform(2, 0, 0, 2, 0, 0); g.globalCompositeOperation = "source-over"; g.clearRect(0, 0, 300, 278);
      const p = new Path2D(HEART), gr = g.createLinearGradient(20, 10, 270, 260);
      [[0, "#d9bd80"], [0.3, "#f7ebc8"], [0.5, "#dcc186"], [0.72, "#faf0d4"], [1, "#c9a660"]].forEach(([o, c]) => gr.addColorStop(o, c));
      g.fillStyle = gr; g.fill(p);
      g.save(); g.clip(p); g.globalAlpha = 0.25;
      for (let i = 0; i < 500; i++) { g.fillStyle = i % 2 ? "#fff" : "#a9833c"; g.fillRect(Math.random() * 300, Math.random() * 278, 1.3, 1.3); }
      g.restore();
      const cs = getComputedStyle(root);
      g.textAlign = "center"; g.fillStyle = "#54503f";
      g.font = `italic 500 27px ${cs.getPropertyValue("--f-body")}`; g.fillText(S.coverTitle, 150, 116, 230);
      g.font = `500 10.5px ${cs.getPropertyValue("--f-label")}`; g.fillText(S.coverText.toUpperCase(), 150, 146, 200);
      total = opaque();
    }
    function opaque() {
      const d = g.getImageData(0, 0, W, H).data; let n = 0;
      for (let i = 3; i < d.length; i += 64) if (d[i] > 100) n++;
      return n;
    }
    function reveal() {
      if (done) return; done = true;
      cv.classList.add("gone"); $("#heartDate").removeAttribute("aria-hidden"); $("#showDate").classList.add("hide"); $("#showDate").disabled = true;
      const b = cv.getBoundingClientRect(); burst(b.left + b.width / 2, b.top + b.height / 2, 44);
    }
    const pos = (e) => { const b = cv.getBoundingClientRect(); return [((e.clientX - b.left) / b.width) * 300, ((e.clientY - b.top) / b.height) * 278]; };
    function rub(e) {
      const p = pos(e);
      g.globalCompositeOperation = "destination-out"; g.lineWidth = 42; g.lineCap = "round";
      g.beginPath(); g.moveTo(...(last || p)); g.lineTo(p[0] + 0.01, p[1]); g.stroke(); last = p;
      if (++moves % 8 === 0 && opaque() < total * 0.55) reveal();
    }
    cv.onpointerdown = (e) => { if (done) return; cv.setPointerCapture(e.pointerId); last = null; rub(e); };
    cv.onpointermove = (e) => { if (!done && cv.hasPointerCapture(e.pointerId)) rub(e); };
    cv.onpointerup = cv.onpointercancel = () => { last = null; if (!done && opaque() < total * 0.6) reveal(); };
    $("#showDate").onclick = reveal;
    paint();
    if (document.fonts) document.fonts.ready.then(() => { if (!moves) paint(); });
  })();

  /* ---------- swipe ---------- */
  function swipe(el, fn) {
    let x = null, y;
    el.addEventListener("touchstart", (e) => { x = e.touches[0].clientX; y = e.touches[0].clientY; }, { passive: true });
    el.addEventListener("touchend", (e) => {
      if (x === null) return;
      const dx = e.changedTouches[0].clientX - x, dy = e.changedTouches[0].clientY - y; x = null;
      if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy)) fn(dx < 0 ? 1 : -1);
    }, { passive: true });
  }

  /* ---------- story book ---------- */
  if (on("story")) (function () {
    const book = $("#book"), leaves = [$(".cover", book), ...$$("article", book)], nav = $("#bookNav"), [prev, next] = $$("button", nav), dots = $$(".dots i", nav);
    let at = 0;
    function go(n) {
      at = Math.min(leaves.length - 1, Math.max(0, n));
      leaves.forEach((l, i) => { l.classList.toggle("turned", i < at); l.inert = i !== at; });
      book.classList.toggle("open", at > 0);
      nav.hidden = at === 0; $("#bookHint").hidden = at > 0;
      dots.forEach((d, i) => d.classList.toggle("on", i === at - 1));
      next.disabled = at === leaves.length - 1;
    }
    leaves[0].onclick = () => { go(1); next.focus({ preventScroll: true }); };
    book.onclick = (e) => { if (at > 0 && !e.target.closest(".cover")) go(at + 1); };
    prev.onclick = () => go(at - 1); next.onclick = () => go(at + 1);
    swipe(book, (d) => go(at + d)); go(0);
  })();

  /* ---------- calendar ---------- */
  if (on("events")) (function () {
    const z = (d) => d.toISOString().replace(/[-:]|\.\d{3}/g, ""), title = `${names} - Wedding`, where = `${V.name}, ${V.address}`;
    const t = (s) => s.replace(/([\\;,])/g, "\\$1").replace(/\r?\n/g, "\\n");
    $("#gcal").href = "https://calendar.google.com/calendar/render?" + new URLSearchParams({ action: "TEMPLATE", text: title, dates: `${z(start)}/${z(end)}`, location: where });
    const ics = ["BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//Wedding Invitation//EN", "BEGIN:VEVENT", `UID:${z(start)}@wedding-invitation`, `DTSTAMP:${z(new Date())}`, `DTSTART:${z(start)}`, `DTEND:${z(end)}`, `SUMMARY:${t(title)}`, `LOCATION:${t(where)}`, "BEGIN:VALARM", "TRIGGER:-P1D", "ACTION:DISPLAY", `DESCRIPTION:${t(title)}`, "END:VALARM", "END:VEVENT", "END:VCALENDAR", ""].join("\r\n");
    $("#ics").href = URL.createObjectURL(new Blob([ics], { type: "text/calendar" }));
  })();

  /* ---------- gallery ---------- */
  if (on("gallery") && G.items.length) (function () {
    const tr = $("#track"), fr = $$(".frame", tr), nav = $("#galNav"), [prev, next] = $$("button", nav), dots = $$(".dots i", nav), num = $("b", nav), box = $("#box");
    let at = -1, busy = false, near = false, since = 0, raf;
    const left = (i) => fr[i].offsetLeft - (tr.clientWidth - fr[i].offsetWidth) / 2;
    const go = (i) => tr.scrollTo({ left: left((i + fr.length) % fr.length), behavior: calm ? "auto" : "smooth" });
    function mark() {
      raf = 0;
      let best = 0;
      fr.forEach((_, i) => { if (Math.abs(left(i) - tr.scrollLeft) < Math.abs(left(best) - tr.scrollLeft)) best = i; });
      if (best === at) return; at = best;
      fr.forEach((e, i) => e.classList.toggle("on", i === at)); dots.forEach((e, i) => e.classList.toggle("on", i === at));
      num.textContent = `${String(at + 1).padStart(2, "0")} / ${String(fr.length).padStart(2, "0")}`;
    }
    tr.addEventListener("scroll", () => { raf = raf || requestAnimationFrame(mark); }, { passive: true });
    prev.onclick = () => { busy = true; go(at - 1); }; next.onclick = () => { busy = true; go(at + 1); };
    tr.addEventListener("pointerdown", () => { busy = true; });
    fr.forEach((e, i) => { e.onclick = () => { busy = true; if (i !== at) return go(i); $("div", box).innerHTML = $(".arched", e).innerHTML; box.showModal(); const v = $("video", box); if (v) v.play().catch(() => {}); }; });
    box.onclick = () => box.close();
    box.addEventListener("close", () => { $("div", box).innerHTML = ""; });
    new IntersectionObserver((e) => { near = e[0].isIntersecting; since = Date.now(); }, { threshold: 0.5 }).observe(tr);
    // Autoplay stops as soon as the guest uses the gallery.
    if (A.galleryAutoplaySeconds > 0 && !calm) setInterval(() => { if (near && !busy && !document.hidden && Date.now() - since >= A.galleryAutoplaySeconds * 1000) { since = Date.now(); go(at + 1); } }, 500);
    mark();
  })();

  /* ---------- RSVP ---------- */
  if (on("rsvp")) (function () {
    const form = $("#form"), out = $("#fNum"), [less, more] = $$(".step button"), err = $("#err");
    let n = 1;
    const set = (v) => { n = Math.min(maxGuests, Math.max(1, v)); out.textContent = n; less.disabled = n === 1; more.disabled = n === maxGuests; };
    less.onclick = () => set(n - 1); more.onclick = () => set(n + 1); set(1);
    form.onchange = () => { $("#seats").hidden = form.att.value === "no"; };
    function thanks(msg, link) {
      form.hidden = true;
      const t = $("#thanks"); t.hidden = false;
      t.innerHTML = `${ART.shell()}<h3>${esc(R.thanksTitle)}</h3><p class="body">${esc(msg)}</p>${link ? `<a class="btn ghost" target="_blank" rel="noopener" href="${esc(link)}">WhatsApp</a>` : ""}`;
      const b = t.getBoundingClientRect(); burst(b.left + b.width / 2, b.top + 80, 40);
    }
    form.onsubmit = async (e) => {
      e.preventDefault(); err.textContent = "";
      const name = $("#fName").value.trim(), yes = form.att.value === "yes", msg = $("#fMsg").value.trim(), btn = $("[type=submit]", form);
      if (!name) { $("#fName").focus(); return; }
      if (R.method === "whatsapp") {
        const text = [`${R.title} - ${names}`, "", `${R.nameLabel}: ${name}`, `${R.attendLabel} ${yes ? R.yes : R.no}`, yes ? `${R.guestsLabel}: ${n}` : "", msg ? `\n${msg}` : ""].filter((l, i) => l || i === 1).join("\n");
        const link = `https://wa.me/${R.whatsappNumber.replace(/\D/g, "")}?text=${encodeURIComponent(text)}`;
        window.open(link, "_blank", "noopener");
        return thanks(R.thanksWhatsapp, link);
      }
      btn.disabled = true; btn.textContent = R.sending;
      try {
        const data = new FormData();
        if (R.method === "googleform") {
          const gf = R.googleForm;
          if (!gf.url) throw new Error("googleForm.url is empty in config.js");
          [[gf.nameField, name], [gf.attendingField, yes ? R.yes : R.no], [gf.guestsField, yes ? n : 0], [gf.messageField, msg]].forEach(([k, v]) => k && data.append(k, v));
          await fetch(gf.url, { method: "POST", mode: "no-cors", body: data });
        } else {
          if (!R.formspreeUrl) throw new Error("formspreeUrl is empty in config.js");
          Object.entries({ name, attending: yes ? "Yes" : "No", guests: yes ? n : 0, message: msg }).forEach(([k, v]) => data.append(k, v));
          const r = await fetch(R.formspreeUrl, { method: "POST", body: data, headers: { Accept: "application/json" } });
          if (!r.ok) throw new Error("Formspree answered " + r.status);
        }
        thanks(R.thanksSent);
      } catch (x) {
        console.error(x); err.textContent = R.error; btn.disabled = false; btn.textContent = R.button;
      }
    };
  })();
})();
