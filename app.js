/* =========================================================
   115万キロのフィルム
   Public build (V14): cassette PIN opening -> playing cards menu
   -> 2026 vertical mobile-invitation scroll (hero -> 2026.08.24 first talk -> calendar) / 2027 coming-soon.
   Clean bundle; no private inner-page data.
   V9/V10 kept: ONE stationary matte backdrop + ONE continuous player that morphs
   from the Screen 1 bottom player into the top slim pill as the cassette exits.
   V13: #topNav is hidden on the 2026 page; the calendar is section 3 of the 2026
   scroll (9 10 11 12 month tabs, display-only dots, lightbox kept).
   V15: the 8.24 notification banner is gone — the pixel-locked iPhone-frame
   talk chatroom (435x920 frame / 415x900 screen, Dynamic Island only,
   liquid-glass header, white/grey bubbles, 3-line composer, dark 2-beolsik
   keyboard) is embedded directly as Section 2 of the 2026 scroll. Swiping into
   it starts the jamo-by-jamo Hangul typing animation automatically; progress is
   kept across peeks at Section 1 / 3; < scrolls back up to Section 1.
   V16: the 2026 archive enter/leave fade on .archive-page is opacity-only
   (archiveFadeIn / archiveFadeOut) so scroll-snap never moves the hero; and the
   chat prefill breath after her reply / after the 8/29 pill is 1000ms.
   V17: Section 4 2026 STATS (Sony BVM stack with live HTML numbers on clean
   static glass + muted looping IMG_7732 on the bottom PVM + all-English IBM Plex
   Mono column, all driven by window.STATS_DATA); one-sided torn paper; preloaded
   profile-ha.jpg avatar; emoji red dot removed; calendar videos removed.
   ========================================================= */

// true: "Good bye 2026" / "Hello 2027" copy for the inner pages
const EVENT_MODE = true;

// true: cassette PIN + two-card menu + coming-soon screen only.
const TWO_PAGE_MODE = true;

// V48 (#45202): after the 4th correct PIN digit the torn paper is gone and the cards deal
// in right away — just a short confirmation beat (0.3s) before Screen 1 slides up.
// The reels spin and the BGM plays from the very first moment of the opening.
const UNLOCK_HOLD_MS = 300;

// Transition windows (kept in sync with styles.css; timers add room for the first animation frame)
// Screen 1 exits: 1000ms slide up, all the way out of frame.
const T_CASSETTE_EXIT_MS = 1000;
// Clean empty matte-black pause after Screen 1 has completely exited (no cards yet).
const T_BLACK_PAUSE_MS = 330;
// Deal from the cassette: card 1 starts at 1330ms (after exit + pause),
// card 2 starts 580ms after card 1; each glides 1300ms -> card 2 ends at 3210ms.
const T_DEAL_START_FROM_CASSETTE_MS = T_CASSETTE_EXIT_MS + T_BLACK_PAUSE_MS; // 1330
const T_DEAL_GAP_MS = 580;
const T_DEAL_GLIDE_MS = 1300;
const T_DEAL_CLEANUP_FROM_CASSETTE_MS = T_DEAL_START_FROM_CASSETTE_MS + T_DEAL_GAP_MS + T_DEAL_GLIDE_MS + 140; // 3350
// Direct deal (same-session reload, no Screen 1): card 1 at 140ms, card 2 580ms later.
const T_DEAL_START_DIRECT_MS = 140;
const T_DEAL_CLEANUP_DIRECT_MS = T_DEAL_START_DIRECT_MS + T_DEAL_GAP_MS + T_DEAL_GLIDE_MS + 140; // 2160
// parting: 1650ms heavy parting glide (cubic-bezier(0.36, 0.04, 0.22, 1))
const T_PART_CLEANUP_MS = 1800;
// returning: 1450ms smooth heavy return
const T_RETURN_CLEANUP_MS = 1600;

const SOON_LABEL = "준비 중";

/* V17: 주현아's chat avatar is preloaded + decoded at script start so the very first
   reply paints the photo instantly alongside the name (no one-frame gap). */
const HA_AVATAR_SRC = "./assets/profile-ha.jpg";
// A pool of decoded elements: every chat avatar (typing rows + her replies) is handed a
// ready image so it paints on the very first frame with the name; a fresh element created
// after the previous row was removed would start loading async even from memory cache.
const haAvatarPool = [];
for (let i = 0; i < 12; i++) {
  const im = new Image();
  im.src = HA_AVATAR_SRC;
  if (im.decode) im.decode().catch(() => {});
  haAvatarPool.push(im);
}
function makeHaAvatar(alt) {
  let img = haAvatarPool.shift();
  if (!img) { img = new Image(); img.src = HA_AVATAR_SRC; }
  img.className = "avatar";
  img.alt = alt || "";
  img.draggable = false;
  img.decoding = "sync";
  return img;
}

/* =========================================================
   V34: 2026 STATS DATA — the single place to update the Section 4 numbers.
   Change any value here and renderStats() refreshes the archive binder's TALK and CALL
   sheets (big number, sub label, monthly bars, footer pair, longest call) and the cover
   vellum date range. ALL ENGLISH labels.
   ========================================================= */
window.STATS_DATA = {
  period: "2026.08.24 - 12.31",  // cover vellum caption
  range: "2026.08 - 12",         // TALK / CALL kicker right label
  messagesBig: "29,939",
  messagesLabel: "MESSAGES",
  callsBig: "111h 40m",
  callsLabel: "177 CALLS RECORDED",
  talkTitle: "MONTHLY TALK",
  // V36: final 2026-12-31 chat export (2026.08.24 - 12.31, 130 days, zero gaps)
  talk: [
    { month: "AUG", value: "1,760" },
    { month: "SEP", value: "9,899", hot: true },
    { month: "OCT", value: "6,716" },
    { month: "NOV", value: "6,226" },
    { month: "DEC", value: "5,338" },
  ],
  messages: { label: "MESSAGES", bong: "15,418", joo: "14,521" },
  callTitle: "MONTHLY CALL",
  // V36: phone (80 calls, 35h 40m 03s) + merged voice/facetalk (75h 59m 58s) = 111h 40m
  // monthly = phone-only (old combined minus old voice) + new merged voice monthly
  calls: [
    { month: "AUG", value: "3h 14m" },
    { month: "SEP", value: "21h 01m" },
    { month: "OCT", value: "26h 17m" },
    { month: "NOV", value: "24h 41m" },
    { month: "DEC", value: "36h 24m", hot: true },
  ],
  noteRow: [
    { k: "PHONE", v: "80" },
    { k: "VOICE", v: "97" },
  ],
  longest: { k: "LONGEST", v: "08.29 (2h 46m)" },
};

function renderStats() {
  const D = window.STATS_DATA;
  if (!D) return;
  const esc = (s) => String(s).replace(/[&<>]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;" }[c]));
  const $t = (id, txt) => { const el = document.getElementById(id); if (el) el.textContent = txt; };
  const $h = (id, html) => { const el = document.getElementById(id); if (el) el.innerHTML = html; };
  const num = (v) => parseFloat(String(v).replace(/,/g, "")) || 0;
  const minutes = (v) => {
    const m = String(v).match(/(\d+)\s*h\s*(\d+)?\s*m?/i);
    return m ? parseInt(m[1], 10) * 60 + parseInt(m[2] || "0", 10) : num(v);
  };
  // one row per month: label / bar (width = share of the hottest month) / value
  const bars = (list, parse) => {
    const vals = list.map((r) => parse(r.value));
    const max = Math.max.apply(null, vals.concat([1]));
    return list.map((r, i) => {
      const w = Math.max(2, Math.round((vals[i] / max) * 1000) / 10);
      return `<div class="bd-brow"><span class="bd-bm">${esc(r.month)}</span>` +
        `<span class="bd-btrack"><i class="bd-bfill${r.hot ? " is-hot" : ""}" style="width:${w}%"></i></span>` +
        `<span class="bd-bv${r.hot ? " is-hot" : ""}">${esc(r.value)}</span></div>`;
    }).join("");
  };
  const pair = (id, item) => { if (item) $h(id, esc(item.k) + " <b>" + esc(item.v) + "</b>"); };
  // cover
  $t("bdCoverPeriod", D.period);
  // TALK sheet
  $t("bdTalkRange", D.range);
  $t("bdTalkBig", D.messagesBig);
  $t("bdTalkSub", D.messagesLabel);
  $t("bdTalkLbl", D.talkTitle);
  $t("bdTalkBong", D.messages.bong);
  $t("bdTalkJoo", D.messages.joo);
  $h("bdTalkBars", bars(D.talk, num));
  // CALL sheet
  $t("bdCallRange", D.range);
  $t("bdCallBig", D.callsBig);
  $t("bdCallSub", D.callsLabel);
  $t("bdCallLbl", D.callTitle);
  $h("bdCallBars", bars(D.calls, minutes));
  const nr = D.noteRow || [];
  pair("bdCallPhone", nr[0]);
  pair("bdCallVoice", nr[1]);
  pair("bdCallLongest", D.longest);
  // V37 (#43991): MEET tab DAYS TOGETHER = total calendar hearts across the 4 months
  // V44 (#44680/#44726/#44748): 12/2 heart removed, 12/31 (today) added (10+15+12+12 = 49 calendar hearts)
  // 9~12월 하트 49 + 8/28 첫 만남 1 = 50
  const C = window.CALENDAR_DATA;
  if (C && Array.isArray(C.months)) {
    const totalDays = C.months.reduce((n, m) => n + ((m.hearts && m.hearts.length) || 0), 0) + 1;
    $t("bdMeetDays", String(totalDays));
  }
}

/* =========================================================
   V34 Section 4 — Matte Black Pebbled Leather 6-Ring Archive Binder
   The ordered sheet stack is [cover, talk, words, call, games, table, meet]; the 6 right-edge
   die-cut tabs map to sheet index 1..6. Tapping tab k flips EVERY earlier sheet over the
   silver 6-ring spine (rotateY(-180deg) about the sheet's left edge at x 244) and slides it
   onto the LEFT page stack, clear of the silver spine. Deeper turned sheets drop 3 design
   px each so the paper edges read as a stack. Tapping the left page stack (or swiping it
   left-to-right) flips one sheet back to the right; tapping an earlier tab flips back to
   that tab. Entering #moStats resets to the cover and fades the binder canvas in (binderOpen).
   V38 (#44031): the leaf turn is FLAT (orthographic, no 3D camera depth) and ONLY the flipping leaf moves —
   the resting leaves (left stack + right stack) snap to their depth instantly instead of
   sliding, and the opening 3D fan is removed, so the inner paper never wobbles.
   V35: the 5 die-cut tabs are REAL paper tabs glued to their own sheet's front face, so a
   leaf that has flipped over the spine shows bare black leather where its tab used to be.
   V36: NO left-edge tabs anywhere — the flipped leaf rests at page x -174..172 (the visible
   left page x 0..172 is the full V34 left stack): page x = 244 - p - BINDER_TURN_SHIFT = 172 - p.
   V36: ALL right-edge tabs are the same height (zero gap), and a left-to-right swipe across
   the binder flips one leaf back (idx - 1).
   V37 (#43936): the 6-tab stack is [cover, talk, words, call, games, table, meet] — 577 / 6
   = 96.1667 design px slots: TALK 0, WORDS 96.17, CALL 192.33, GAMES 288.5, TABLE 384.67,
   MEET 480.83. When flipped to WORDS the TALK tab (now on the turned leaf) is hidden and
   bare leather shows where it used to be; there are still ZERO left-edge tabs.
   ========================================================= */
const BINDER_DUR = 820;         // must match .bd-sheet transition-duration (0.82s)
const BINDER_STAGGER = 55;      // ms between consecutive leaves in one multi-sheet flip
const BINDER_TURN_SHIFT = 72;   // design px: 244 (sheet hinge) -> 172 (left edge of the spine) — V34 full-width left page
const BINDER_DEPTH_DY = 3.0;    // design px each deeper turned leaf drops (paper thickness)
const BINDER_OPEN_MS = 1300;    // opening fan length (6 x 55ms stagger + 900ms + margin)
// V37: tab slot per sheet index 1..6: top / height in design px relative to the sheet top (y 224).
// Equal 577 / 6 = 96.1667 slots: TALK 0, WORDS 96.17, CALL 192.33, GAMES 288.5, TABLE 384.67, MEET 480.83.
const BINDER_TAB_H = 96.17;
const BINDER_TAB_GEO = [
  null,
  { top: 0, h: 96.17 },
  { top: 96.17, h: 96.17 },
  { top: 192.33, h: 96.17 },
  { top: 288.5, h: 96.17 },
  { top: 384.67, h: 96.17 },
  { top: 480.83, h: 96.17 },
];
const BINDER_SWIPE_MIN = 40;    // CSS px: left-to-right swipe flips one sheet back
const binderState = { idx: 0, sheets: [], tabs: [], timer: 0, openTimer: 0, ready: false, swipeBlock: 0 };

function binderSheetZ(k, idx) {
  return k < idx ? 20 + k : 100 - k;
}

function binderTransform(k, idx) {
  if (k >= idx) return "rotateY(0deg) translateX(0px) translateY(0px)";
  const depth = idx - 1 - k;
  const dy = (depth * BINDER_DEPTH_DY).toFixed(2);
  return "rotateY(-180deg) translateX(calc(" + BINDER_TURN_SHIFT + " * var(--u))) translateY(calc(" + dy + " * var(--u)))";
}

function binderPaint() {
  const idx = binderState.idx;
  const stats = document.getElementById("moStats");
  binderState.tabs.forEach((t) => {
    const on = parseInt(t.dataset.to, 10) === idx;
    t.classList.toggle("is-active", on);
    t.setAttribute("aria-selected", on ? "true" : "false");
  });
  if (stats) stats.classList.toggle("has-left", idx > 0);
  binderState.sheets.forEach((sh, k) => sh.classList.toggle("is-turned", k < idx));
}

function binderSet(idx, instant) {
  const sheets = binderState.sheets;
  if (!sheets.length) return;
  idx = Math.max(0, Math.min(sheets.length - 1, idx));
  const prev = binderState.idx;
  if (!instant && idx === prev && binderState.ready) return;
  const stats = document.getElementById("moStats");
  // the user takes over: stop the opening fan so inline transforms apply immediately
  if (stats && !instant) stats.classList.remove("is-opening");
  clearTimeout(binderState.timer);
  const lo = Math.min(prev, idx), hi = Math.max(prev, idx);
  let maxEnd = 0;
  sheets.forEach((sh, k) => {
    const flipping = !instant && k >= lo && k < hi;
    let delay = 0;
    if (flipping) delay = idx > prev ? (k - prev) * BINDER_STAGGER : (prev - 1 - k) * BINDER_STAGGER;
    // V38 (#44031): only the leaf(leaves) actually turning get the transform transition. Every
    // other sheet (the left stack whose 3px depth changes, the resting right stack) is moved
    // with transition:none so nothing but the turning leaf ever moves on screen.
    if (instant || !flipping) sh.style.transition = "none";
    else sh.style.transition = "";
    sh.style.transitionDelay = flipping ? delay + "ms" : "0ms";
    sh.style.zIndex = String(flipping ? 200 + k : binderSheetZ(k, idx));
    sh.style.transform = binderTransform(k, idx);
    if (flipping) maxEnd = Math.max(maxEnd, delay + BINDER_DUR);
  });
  binderState.idx = idx;
  binderPaint();
  if (instant) {
    // flush the jump (cover reset) with no transition, then restore the flip transition
    void (stats ? stats.offsetWidth : 0);
    sheets.forEach((sh) => { sh.style.transition = ""; });
  } else if (maxEnd > 0) {
    // flush the instant moves of the resting sheets right away, then restore every transition
    void (stats ? stats.offsetWidth : 0);
    sheets.forEach((sh) => { if (sh.style.transition === "none") sh.style.transition = ""; });
    binderState.timer = setTimeout(() => {
      sheets.forEach((sh, k) => {
        sh.style.transition = "";
        sh.style.transitionDelay = "0ms";
        sh.style.zIndex = String(binderSheetZ(k, binderState.idx));
      });
    }, maxEnd + 140);
  }
  binderState.ready = true;
}

/* Entering #moStats: jump to the cover, then fade/scale the binder canvas in (binderOpen). */
function binderOpen() {
  const stats = document.getElementById("moStats");
  if (!stats) return;
  binderSet(0, true);
  stats.classList.remove("is-opening", "is-open");
  void stats.offsetWidth;
  // .is-open = the canvas fade/scale-in (binderOpen); .is-opening = the opening state marker (V38: no fan motion)
  stats.classList.add("is-open", "is-opening");
  clearTimeout(binderState.openTimer);
  binderState.openTimer = setTimeout(() => {
    stats.classList.remove("is-opening");
  }, BINDER_OPEN_MS);
}

function initBinder() {
  const stats = document.getElementById("moStats");
  if (!stats) return;
  binderState.sheets = Array.from(stats.querySelectorAll(".bd-sheet"));
  binderState.tabs = Array.from(stats.querySelectorAll(".bd-tab"));
  // V37: hand each tabbed sheet its die-cut tab slot (6 equal-height tabs)
  binderState.sheets.forEach((sh, k) => {
    const g = BINDER_TAB_GEO[k];
    if (!g) return;
    sh.style.setProperty("--tab-top", g.top);
    sh.style.setProperty("--tab-h", g.h);
  });
  binderState.tabs.forEach((tab) => {
    tab.addEventListener("click", () => binderSet(parseInt(tab.dataset.to, 10)));
  });
  const left = document.getElementById("binderLeft");
  if (left) left.addEventListener("click", () => binderSet(binderState.idx - 1));
  // V36 (#43778): left-to-right swipe across the binder flips one leaf back (idx - 1)
  let swipe = null;
  stats.addEventListener("pointerdown", (e) => {
    if (e.pointerType === "mouse" && e.button !== 0) { swipe = null; return; }
    swipe = { x: e.clientX, y: e.clientY, t: performance.now(), id: e.pointerId };
  }, true);
  stats.addEventListener("pointerup", (e) => {
    if (!swipe || e.pointerId !== swipe.id) return;
    const dx = e.clientX - swipe.x;
    const dy = e.clientY - swipe.y;
    const dt = performance.now() - swipe.t;
    swipe = null;
    if (dx > BINDER_SWIPE_MIN && Math.abs(dx) > Math.abs(dy) * 1.2 && dt < 900 && binderState.idx > 0) {
      binderState.swipeBlock = performance.now();
      binderSet(binderState.idx - 1);
    } else if (Math.abs(dx) > 12 || Math.abs(dy) > 12) {
      // a drag that was not a back-swipe (e.g. scrolling over the left page) must not count as a tap
      binderState.swipeBlock = performance.now();
    }
  }, true);
  stats.addEventListener("pointercancel", () => { swipe = null; }, true);
  // a swipe that ends on a tab button (or #binderLeft) must not ALSO fire its click
  stats.addEventListener("click", (e) => {
    if (performance.now() - binderState.swipeBlock < 450) {
      e.stopPropagation();
      e.preventDefault();
      binderState.swipeBlock = 0;
    }
  }, true);
  binderSet(0, true);
}

// PIN: 4 digits written on the torn paper. Stored only as a salted SHA-256 hash (never plaintext).
const PIN_ENABLED = true;
const PIN_SALT = "bong-film-2026:";
const PIN_HASHES = [
  "54035ad0de14b8d18b8321baa8fc56a7d31bb55b16f2023f8cf3ca8c942d1234",
];

function sha256Hex(msg) {
  const K = new Uint32Array([
    0x428a2f98, 0x71374491, 0xb5c0fbcf, 0xe9b5dba5, 0x3956c25b, 0x59f111f1, 0x923f82a4, 0xab1c5ed5,
    0xd807aa98, 0x12835b01, 0x243185be, 0x550c7dc3, 0x72be5d74, 0x80deb1fe, 0x9bdc06a7, 0xc19bf174,
    0xe49b69c1, 0xefbe4786, 0x0fc19dc6, 0x240ca1cc, 0x2de92c6f, 0x4a7484aa, 0x5cb0a9dc, 0x76f988da,
    0x983e5152, 0xa831c66d, 0xb00327c8, 0xbf597fc7, 0xc6e00bf3, 0xd5a79147, 0x06ca6351, 0x14292967,
    0x27b70a85, 0x2e1b2138, 0x4d2c6dfc, 0x53380d13, 0x650a7354, 0x766a0abb, 0x81c2c92e, 0x92722c85,
    0xa2bfe8a1, 0xa81a664b, 0xc24b8b70, 0xc76c51a3, 0xd192e819, 0xd6990624, 0xf40e3585, 0x106aa070,
    0x19a4c116, 0x1e376c08, 0x2748774c, 0x34b0bcb5, 0x391c0cb3, 0x4ed8aa4a, 0x5b9cca4f, 0x682e6ff3,
    0x748f82ee, 0x78a5636f, 0x84c87814, 0x8cc70208, 0x90befffa, 0xa4506ceb, 0xbef9a3f7, 0xc67178f2,
  ]);
  const H = new Uint32Array([0x6a09e667, 0xbb67ae85, 0x3c6ef372, 0xa54ff53a, 0x510e527f, 0x9b05688c, 0x1f83d9ab, 0x5be0cd19]);
  const bytes = Array.from(new TextEncoder().encode(msg));
  const len = bytes.length;
  bytes.push(0x80);
  while (bytes.length % 64 !== 56) bytes.push(0);
  const hi = Math.floor(len / 0x20000000), lo = (len << 3) >>> 0;
  bytes.push((hi >>> 24) & 255, (hi >>> 16) & 255, (hi >>> 8) & 255, hi & 255, (lo >>> 24) & 255, (lo >>> 16) & 255, (lo >>> 8) & 255, lo & 255);
  const w = new Uint32Array(64);
  for (let i = 0; i < bytes.length; i += 64) {
    for (let t = 0; t < 16; t++) w[t] = (bytes[i + t * 4] << 24) | (bytes[i + t * 4 + 1] << 16) | (bytes[i + t * 4 + 2] << 8) | bytes[i + t * 4 + 3];
    for (let t = 16; t < 64; t++) {
      const x = w[t - 15], y = w[t - 2];
      const s0 = ((x >>> 7) | (x << 25)) ^ ((x >>> 18) | (x << 14)) ^ (x >>> 3);
      const s1 = ((y >>> 17) | (y << 15)) ^ ((y >>> 19) | (y << 13)) ^ (y >>> 10);
      w[t] = (w[t - 16] + s0 + w[t - 7] + s1) >>> 0;
    }
    let a = H[0], b = H[1], c = H[2], d = H[3], e = H[4], f = H[5], g = H[6], h = H[7];
    for (let t = 0; t < 64; t++) {
      const S1 = ((e >>> 6) | (e << 26)) ^ ((e >>> 11) | (e << 21)) ^ ((e >>> 25) | (e << 7));
      const ch = (e & f) ^ (~e & g);
      const t1 = (h + S1 + ch + K[t] + w[t]) >>> 0;
      const S0 = ((a >>> 2) | (a << 30)) ^ ((a >>> 13) | (a << 19)) ^ ((a >>> 22) | (a << 10));
      const maj = (a & b) ^ (a & c) ^ (b & c);
      const t2 = (S0 + maj) >>> 0;
      h = g; g = f; f = e; e = (d + t1) >>> 0; d = c; c = b; b = a; a = (t1 + t2) >>> 0;
    }
    H[0] = (H[0] + a) >>> 0; H[1] = (H[1] + b) >>> 0; H[2] = (H[2] + c) >>> 0; H[3] = (H[3] + d) >>> 0;
    H[4] = (H[4] + e) >>> 0; H[5] = (H[5] + f) >>> 0; H[6] = (H[6] + g) >>> 0; H[7] = (H[7] + h) >>> 0;
  }
  return Array.from(H).map((x) => x.toString(16).padStart(8, "0")).join("");
}

function matchPin(code) {
  const h = sha256Hex(PIN_SALT + code);
  let hit = 0;
  PIN_HASHES.forEach((x) => {
    let diff = x.length ^ h.length;
    for (let i = 0; i < Math.max(x.length, h.length); i++) diff |= (x.charCodeAt(i) || 0) ^ (h.charCodeAt(i) || 0);
    hit |= diff === 0 ? 1 : 0;
  });
  return hit === 1;
}

const DATA = window.BONG_DATA || {
  meta: {
    startISO: "2026-08-24T19:56:00+09:00",
    filmSpeedMps: 0.456,
    audioSrc: "./assets/bgm-115.mp3",
    audioDurationFallback: 323,
    songTitle: "115万キロのフィルム - Official髭男dism",
  },
};

const STORAGE_PREFIX = "bongEvent.v1.";
const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));
const pad2 = (n) => String(n).padStart(2, "0");

const state = {
  view: "cassette",
  unlocked: false,
  entering: false,
  soonFor: "2026",
  menuTimer: null,
  pinBusy: false,
  cardBusy: false,
};

/* =========================================================
   AUDIO PLAYER (115万キロのフィルム, loop)
   ========================================================= */
const audio = new Audio();
let duration = (DATA.meta && DATA.meta.audioDurationFallback) || 323;
let draggingScrub = false;
let audioReady = false;
let pendingSeekPct = null;
let lastScrubKey = "";

function fmtClock(sec) {
  sec = Math.max(0, Math.floor(sec || 0));
  const h = Math.floor(sec / 3600), m = Math.floor((sec % 3600) / 60), s = sec % 60;
  return h > 0 ? `${h}:${pad2(m)}:${pad2(s)}` : `${m}:${pad2(s)}`;
}

function currentTot() {
  return (isFinite(audio.duration) && audio.duration > 0) ? audio.duration : duration;
}

/* V33: iOS/iPadOS Safari plays Web Audio and <audio> together cleanly (even with the
   hardware silent switch ON) only when the page audio session is declared as "playback". */
function setAudioSessionPlayback() {
  try {
    if (navigator.audioSession) navigator.audioSession.type = "playback";
  } catch (e) { /* ignore */ }
}

/* V38 (#44054/#44065): the BGM is simply PAUSED while a voice track plays. No volume ducking
   and no second low-volume <audio> element: `audio` (the BGM) is the one and only BGM source. */
function bgmIsPlaying() {
  return !audio.paused && !audio.ended;
}

function bgmCurrentTime() {
  return audio.currentTime || 0;
}

function bgmSetTime(t) {
  try { audio.currentTime = t; } catch (e) { /* ignore */ }
}

function initAudio() {
  setAudioSessionPlayback();
  ["pointerdown", "touchstart", "keydown", "click"].forEach((ev) => {
    document.addEventListener(ev, setAudioSessionPlayback, { once: true, capture: true, passive: true });
  });
  audio.src = (DATA.meta && DATA.meta.audioSrc) || "./assets/bgm-115.mp3";
  audio.loop = true;
  audio.preload = "auto";
  audioReady = true;

  audio.addEventListener("loadedmetadata", () => {
    if (isFinite(audio.duration) && audio.duration > 0) duration = Math.floor(audio.duration);
    if (pendingSeekPct !== null && audio.readyState >= 1) {
      const tot = currentTot();
      try { audio.currentTime = Math.max(0, Math.min(pendingSeekPct * tot, Math.max(0, tot - 0.05))); } catch (e) { /* ignore */ }
      pendingSeekPct = null;
    }
    updateScrub();
  });
  audio.addEventListener("timeupdate", () => { if (!draggingScrub) updateScrub(); });
  audio.addEventListener("play", updateAudioUI);
  audio.addEventListener("pause", updateAudioUI);
  audio.addEventListener("ended", updateAudioUI);

  const playBtn = $("#playBtn");
  const miniPlay = $("#miniPlay");
  if (playBtn) playBtn.addEventListener("click", togglePlay);
  if (miniPlay) miniPlay.addEventListener("click", togglePlay);
  const rew = $("#rew10"), ff = $("#ff10");
  if (rew) rew.addEventListener("click", () => jumpBy(-10));
  if (ff) ff.addEventListener("click", () => jumpBy(10));

  attachScrub($("#scrubTrack"));
  attachScrub($("#miniScrub"));
  updateAudioUI();
  updateScrub();
  // Smooth progress: repaint both sliders every frame while not dragging.
  const frame = () => {
    if (!draggingScrub) updateScrub();
    requestAnimationFrame(frame);
  };
  requestAnimationFrame(frame);
}

function tryPlayAudio() {
  if (!audioReady) return;
  try {
    const p = audio.play();
    updateAudioUI();
    if (p && typeof p.then === "function") {
      p.then(updateAudioUI).catch(updateAudioUI);
    }
  } catch (e) {
    updateAudioUI();
  }
}

/* V48 (#45202): the cassette opening tries to play the BGM from the very first frame.
   - On load we call audio.play() immediately (allowed when autoplay is permitted).
   - If the browser blocks unmuted autoplay (iOS Safari, desktop Chrome without a gesture),
     the first user gesture on Screen 1 (pointerdown / touchstart / click / keydown) retries
     play() inside that gesture, so the music starts right away while typing the PIN.
   - Once playback has started the retry stops: the player's pause button stays in control. */
let openingAudioPrimed = false;
let openingGestureBound = false;

function primeOpeningAudio() {
  if (openingAudioPrimed || !audioReady) return;
  if (!audio.paused) { openingAudioPrimed = true; return; }
  try {
    const p = audio.play();
    updateAudioUI();
    if (p && typeof p.then === "function") {
      p.then(() => { openingAudioPrimed = true; updateAudioUI(); })
        .catch(() => { updateAudioUI(); });
    } else {
      openingAudioPrimed = true;
      updateAudioUI();
    }
  } catch (e) {
    updateAudioUI();
  }
}

function initOpeningAudio() {
  primeOpeningAudio();
  if (openingGestureBound) return;
  openingGestureBound = true;
  const retry = () => {
    if (openingAudioPrimed) return;
    if (state.view !== "cassette") return;
    primeOpeningAudio();
  };
  ["pointerdown", "touchstart", "click", "keydown"].forEach((ev) => {
    document.addEventListener(ev, retry, { capture: true, passive: true });
  });
}

function togglePlay() {
  setAudioSessionPlayback();
  // V38 (#44054/#44065): a manual tap on the BGM play/pause button always owns the speaker.
  // While a voice track is playing, the first tap stops the voice and starts the BGM cleanly
  // (and the playlist will NOT resume the BGM automatically afterwards).
  if (voiceState.playing) {
    voiceState.wasBgmPlayingBeforeVoice = false;
    voiceReset(true, true);
    tryPlayAudio();
    updateAudioUI();
    updateScrub();
    return;
  }
  if (audio.paused) {
    voiceState.wasBgmPlayingBeforeVoice = false;
    tryPlayAudio();
  } else {
    audio.pause();
  }
  updateAudioUI();
  updateScrub();
}

function updateAudioUI() {
  const playing = bgmIsPlaying();
  document.body.classList.toggle("audio-playing", playing);
  const playBtn = $("#playBtn"), miniPlay = $("#miniPlay");
  if (playBtn) playBtn.setAttribute("aria-label", playing ? "일시정지" : "재생");
  if (miniPlay) {
    miniPlay.setAttribute("aria-label", playing ? "일시정지" : "재생");
    miniPlay.setAttribute("aria-pressed", playing ? "true" : "false");
  }
}

function jumpBy(sec) {
  const tot = currentTot();
  const target = Math.min(Math.max(0, bgmCurrentTime() + sec), Math.max(0, tot - 0.05));
  pendingSeekPct = null;
  if (audio.readyState >= 1) {
    bgmSetTime(target);
  }
  updateScrub();
}

function paintScrub(cur, tot) {
  const pct = tot > 0 ? Math.min(100, Math.max(0, (cur / tot) * 100)) : 0;
  const curStr = fmtClock(cur), totStr = fmtClock(tot);
  const key = pct.toFixed(2) + "|" + curStr + "|" + totStr;
  if (key === lastScrubKey) return;
  lastScrubKey = key;
  const pctStr = pct.toFixed(3) + "%";
  const fill = $("#scrubFill"), knob = $("#scrubKnob"), track = $("#scrubTrack");
  const mfill = $("#miniFill"), mknob = $("#miniKnob"), mtrack = $("#miniScrub");
  if (fill) fill.style.width = pctStr;
  if (knob) knob.style.left = pctStr;
  if (mfill) mfill.style.width = pctStr;
  if (mknob) mknob.style.left = pctStr;
  const tc = $("#timeCur"), tt = $("#timeTot");
  if (tc) tc.textContent = curStr;
  if (tt) tt.textContent = totStr;
  const vmax = String(Math.round(tot));
  const vtext = `${curStr} / ${totStr}`;
  if (track) {
    track.setAttribute("aria-valuemax", vmax);
    track.setAttribute("aria-valuenow", String(Math.round(cur)));
    track.setAttribute("aria-valuetext", vtext);
  }
  if (mtrack) {
    mtrack.setAttribute("aria-valuemax", vmax);
    mtrack.setAttribute("aria-valuenow", String(Math.round(cur)));
    mtrack.setAttribute("aria-valuetext", vtext);
  }
}

function updateScrub() {
  paintScrub(bgmCurrentTime(), currentTot());
}

function seekToPct(pct) {
  const tot = currentTot();
  const t = Math.max(0, Math.min(pct * tot, Math.max(0, tot - 0.05)));
  pendingSeekPct = pct;
  if (audio.readyState >= 1) {
    try { bgmSetTime(t); pendingSeekPct = null; } catch (e) { /* ignore */ }
  }
  lastScrubKey = "";
  paintScrub(t, tot);
}

function attachScrub(track) {
  if (!track) return;
  let active = false;
  const pctFromEvent = (e) => {
    const r = track.getBoundingClientRect();
    return Math.min(1, Math.max(0, (e.clientX - r.left) / r.width));
  };

  track.addEventListener("pointerdown", (e) => {
    active = true;
    draggingScrub = true;
    track.classList.add("dragging");
    try { track.setPointerCapture(e.pointerId); } catch (err) { /* ignore */ }
    seekToPct(pctFromEvent(e));
    e.preventDefault();
  });

  track.addEventListener("pointermove", (e) => {
    if (!active) return;
    seekToPct(pctFromEvent(e));
  });

  const endDrag = (e) => {
    if (!active) return;
    active = false;
    draggingScrub = false;
    track.classList.remove("dragging");
    try { track.releasePointerCapture(e.pointerId); } catch (err) { /* ignore */ }
    lastScrubKey = "";
    updateScrub();
  };
  track.addEventListener("pointerup", endDrag);
  track.addEventListener("pointercancel", endDrag);

  track.addEventListener("keydown", (e) => {
    if (e.key === "ArrowRight" || e.key === "ArrowUp") { e.preventDefault(); jumpBy(5); }
    else if (e.key === "ArrowLeft" || e.key === "ArrowDown") { e.preventDefault(); jumpBy(-5); }
    else if (e.key === "Home") { e.preventDefault(); seekToPct(0); }
    else if (e.key === "End") { e.preventDefault(); seekToPct(1); }
  });
}

/* =========================================================
   PILL PLAYER MARQUEE (JS driven: continuous, never blocked by
   narrow flex sizing or prefers-reduced-motion CSS overrides)
   ========================================================= */
const marquee = { loop: 0, x: 0, last: 0, started: false };
const MARQUEE_SPEED = 34; // px per second

function measureMarquee() {
  const a = $("#marqueeA"), b = $("#marqueeB");
  if (!a || !b) return;
  const loop = b.offsetLeft - a.offsetLeft;
  marquee.loop = loop > 8 ? loop : 0;
}

function marqueeFrame(now) {
  if (!marquee.last) marquee.last = now;
  let dt = (now - marquee.last) / 1000;
  marquee.last = now;
  if (dt > 0.1) dt = 0.1;
  if (marquee.loop > 0) {
    marquee.x = (marquee.x + MARQUEE_SPEED * dt) % marquee.loop;
    const track = $("#marqueeTrack");
    if (track) track.style.transform = "translate3d(" + (-marquee.x).toFixed(2) + "px, 0, 0)";
  }
  requestAnimationFrame(marqueeFrame);
}

function startMarquee() {
  if (marquee.started) return;
  marquee.started = true;
  measureMarquee();
  requestAnimationFrame(marqueeFrame);
}

function resetMarqueePos() {
  marquee.x = 0;
  marquee.last = 0;
  const track = $("#marqueeTrack");
  if (track) track.style.transform = "translate3d(0, 0, 0)";
}

/* =========================================================
   VIEW SWITCHING + CINEMATIC TRANSITIONS
   Screen 1 (cassette) slides up -> Screen 2 cards deal up one
   after the other. Tapping a card parts the cards outward to
   reveal Screen 3 (coming soon); back glides them together.
   ========================================================= */
const timers = { deal: 0, part: 0, ret: 0, page: 0, sub: 0, letter: 0 };

function syncChrome() {
  // V9: the Screen 1 bottom player and the Screen 2+ top pill are the SAME element
  // (#playerBar). Switching state toggles .is-pill, so CSS morphs its geometry
  // continuously (no fade-out -> fade-in gap) while audio/marquee/scrub keep running.
  const bar = $("#playerBar");
  if (bar) bar.classList.toggle("is-pill", state.view !== "cassette");
  // V13: the icon bar is temporarily removed on the 2026 page (it covered the hero video);
  // the 2027 page and the section sub-page keep it (heart / Home / clover return paths)
  const inner = state.view === "sub";
  const nav = $("#topNav");
  if (nav) {
    nav.classList.toggle("show", inner);
    nav.classList.toggle("is-suppressed", state.view === "2026" || state.view === "2027");
  }
  // V27: the 2027 hold'em table has its own header + home button, so the global pill player
  // tucks away while the table is on screen (audio keeps playing; styles.css body.is-2027)
  document.body.classList.toggle("is-2027", state.view === "2027");
  document.body.classList.toggle("is-countdown", state.view === "countdown");
  const moMapEl = $("#moMap");
  document.body.classList.toggle("is-in-map", state.view === "2026" && !!moMapEl && moMapEl.classList.contains("is-in"));
  const n26 = $("#nav2026"), n27 = $("#nav2027");
  const on26 = state.view === "2026" || state.view === "sub";
  const on27 = state.view === "2027";
  if (n26) {
    n26.classList.toggle("is-active", on26);
    if (on26) n26.setAttribute("aria-current", "page"); else n26.removeAttribute("aria-current");
  }
  if (n27) {
    n27.classList.toggle("is-active", on27);
    if (on27) n27.setAttribute("aria-current", "page"); else n27.removeAttribute("aria-current");
  }
  // V11: the understated back arrow belongs to the archive section sub-page only
  const back = $("#backBtn");
  if (back) back.classList.toggle("show", state.view === "sub");
}

function setHeroPlaying(on) {
  const v = $("#heroVideo");
  if (!v) return;
  if (on) {
    v.muted = true;
    try {
      const p = v.play();
      if (p && typeof p.then === "function") p.catch(() => {});
    } catch (e) { /* ignore */ }
  } else {
    try { v.pause(); } catch (e) { /* ignore */ }
  }
}

/* V17: the bottom PVM stats video (IMG_7732 loop) plays only while the 2026 archive is on
   screen. muted + playsinline + no audio track keeps iOS audio session with the BGM.
   V22: iOS Safari blocks autoplay for a video that was offscreen inside the scroll-snap
   scroller, so the muted/playsinline attributes are re-asserted on EVERY play() call and
   updateMochungSections() calls this each time #moStats becomes visible. #crtBottom also
   has a tap-to-play fallback (iOS Low Power Mode blocks autoplay even when visible). */
function setStatsPlaying(on) {
  const v = $("#crtBottomVideo");
  if (!v) return;
  // always re-assert the iOS autoplay contract before touching play()
  v.muted = true;
  v.defaultMuted = true;
  v.setAttribute("muted", "");
  v.playsInline = true;
  v.setAttribute("playsinline", "");
  v.setAttribute("webkit-playsinline", "");
  if (on) {
    try {
      const p = v.play();
      if (p && typeof p.then === "function") p.catch(() => {});
    } catch (e) { /* ignore */ }
  } else {
    try { v.pause(); } catch (e) { /* ignore */ }
  }
  crtSyncPaused();
}

/* V22: reflect the real playback state on #crtBottom (.is-paused shows the small play hint)
   and wire the tap-to-play fallback. */
function crtSyncPaused() {
  const v = $("#crtBottomVideo"), box = $("#crtBottom");
  if (!v || !box) return;
  box.classList.toggle("is-paused", !!v.paused);
}

function initCrtVideo() {
  const v = $("#crtBottomVideo"), box = $("#crtBottom");
  if (!v || !box) return;
  ["play", "playing", "pause", "emptied", "stalled", "waiting"].forEach((ev) => v.addEventListener(ev, crtSyncPaused));
  const tap = () => {
    if (state.view !== "2026") return;
    if (v.paused) setStatsPlaying(true);
  };
  box.addEventListener("click", tap);
  box.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") { e.preventDefault(); tap(); }
  });
  // iOS sometimes keeps a decoded video paused until the next gesture: retry once data is ready
  v.addEventListener("loadeddata", () => {
    if (state.view === "2026") {
      const stats = $("#moStats");
      if (stats && stats.classList.contains("is-in")) setStatsPlaying(true);
    }
  });
  crtSyncPaused();
}

function resetArchiveScroll() {
  const sc = $("#archiveScroll");
  if (sc) sc.scrollTop = 0;
  stopChatRoom();
  voiceReset(true);
  updateMochungSections();
}

function enterMenu(fromCassette) {
  const vc = $("#view-cassette"), vm = $("#view-menu"), vs = $("#view2027");
  const va = $("#view-2026"), vsub = $("#view-sub");
  state.view = "menu";
  state.cardBusy = true;
  clearTimeout(timers.ret);
  clearTimeout(timers.part);
  clearTimeout(timers.page);
  clearTimeout(timers.sub);
  closeLightbox();
  closeMovieModal();
  stopChatRoom();
  holdemLeave();

  // Screen 3 off (V11: 2027 soon, the 2026 archive and any section sub-page)
  if (vs) vs.classList.remove("is-on", "is-leaving");
  if (va) va.classList.remove("is-on", "is-leaving", "is-sub-hidden");
  if (vsub) vsub.classList.remove("is-on", "is-leaving");
  setHeroPlaying(false);
  setStatsPlaying(false);
  setLetterOpen(false);
  voiceReset(true);

  // Screen 2: cards are dealt up from below, one after the other.
  // From the cassette the CSS deal delay waits for Screen 1's exit (1000ms) plus the
  // clean empty-black pause (330ms): --deal-base 1330ms, card 2 at +580ms.
  vm.classList.remove("is-parting", "is-parted", "is-returning", "dealing", "is-from-cassette");
  void vm.offsetWidth;
  vm.classList.add("is-on", "dealing");
  paintCardLock();  // V38: 2027 stays locked until 2026 has been opened once
  cdPaintMenuCountdown();  // V40: COUNTDOWN pill only once 2026 has been visited
  cdPreloadVideo();  // V41: start warming the in-memory Blob copy as soon as the menu loads
  if (fromCassette) vm.classList.add("is-from-cassette");
  resetMarqueePos();
  measureMarquee();

  // Screen 1: only the cassette foreground (tape + torn paper) slides upward out of
  // frame. The player is a separate fixed element (#playerBar) and starts its
  // continuous morph to the top slim pill at this exact moment.
  if (fromCassette && vc.classList.contains("is-on")) {
    vc.classList.remove("leaving-up");
    void vc.offsetWidth;
    vc.classList.add("leaving-up");
    syncChrome();
    measureMarquee();
  } else {
    vc.classList.remove("is-on", "leaving-up");
    syncChrome();
  }
  clearTimeout(timers.deal);
  timers.deal = setTimeout(() => {
    vm.classList.remove("dealing", "is-from-cassette");
    if (fromCassette) vc.classList.remove("is-on", "leaving-up");
    state.cardBusy = false;
    measureMarquee();
  }, fromCassette ? T_DEAL_CLEANUP_FROM_CASSETTE_MS : T_DEAL_CLEANUP_DIRECT_MS);
}

/* V11: show the 2026 archive or the 2027 page beneath the parting cards.
   V27: the 2027 destination is the hold'em bucket table (#view2027) — the legacy
   #view-soon element stays in the DOM but is never shown.
   fresh=true when opened from a card: restart the enter animation and reset the archive scroll. */
function showMain(dest, fresh) {
  const a = $("#view-2026"), s = $("#view2027"), sub = $("#view-sub");
  const cur = state.view;
  clearTimeout(timers.page);
  clearTimeout(timers.sub);
  closeLightbox();
  closeMovieModal();
  stopChatRoom();
  setLetterOpen(false);
  voiceReset(true);

  // any section sub-page closes when the main page changes
  if (sub) sub.classList.remove("is-on", "is-leaving");
  if (a) a.classList.remove("is-sub-hidden");

  const target = dest === "2026" ? a : s;
  const other = dest === "2026" ? s : a;
  const wasOn = !!(target && target.classList.contains("is-on") && !target.classList.contains("is-leaving"));
  const was27 = cur === "2027";

  // cross-fade the other main page out when it is on screen right now
  if (other && other.classList.contains("is-on")) {
    if (cur === "2026" || cur === "2027") {
      other.classList.remove("is-leaving");
      void other.offsetWidth;
      other.classList.add("is-leaving");
      timers.page = setTimeout(() => { other.classList.remove("is-on", "is-leaving"); }, 460);
    } else {
      other.classList.remove("is-on", "is-leaving");
    }
  }

  if (target) {
    target.classList.remove("is-leaving");
    if (fresh || !wasOn) {
      target.classList.remove("is-on");
      void target.offsetWidth;
    }
    target.classList.add("is-on");
  }

  if (dest === "2026" && fresh) resetArchiveScroll();
  state.view = dest;
  setHeroPlaying(dest === "2026");
  // V22: the bottom PVM video is (re)started only when Section 4 is actually visible —
  // updateMochungSections() calls setStatsPlaying(true) on #moStats is-in.
  if (dest === "2026") updateMochungSections();
  else setStatsPlaying(false);
  // V27: the hold'em table replays its sequential Top -> Middle -> Bottom deal whenever it opens
  if (dest === "2027") {
    if (fresh || !wasOn) holdemEnter(fresh);
  } else if (was27) {
    holdemLeave();
  }
  syncChrome();
}

/* V38 (#44099/#44110): the 2027 card is LOCKED until the user has opened 2026 at least once.
   Locked = not tappable / not focusable / disabled (click + keyboard Enter ignored) while its look
   stays exactly the same (no dim, no desaturate, no opacity drop). Persisted in localStorage under
   bong_2026_seen_v1, set the moment 2026 opens. */
const V38_SEEN_2026_KEY = "bong_2026_seen_v1";
function hasSeen2026() {
  try { return localStorage.getItem(V38_SEEN_2026_KEY) === "1"; } catch (e) { return false; }
}
function paintCardLock() {
  const c27 = $("#card2027");
  if (!c27) return;
  const locked = !hasSeen2026();
  c27.classList.toggle("is-locked", locked);
  c27.disabled = locked;
  c27.setAttribute("aria-disabled", locked ? "true" : "false");
  if (locked) c27.setAttribute("tabindex", "-1");
  else c27.removeAttribute("tabindex");
}
function markSeen2026() {
  try { localStorage.setItem(V38_SEEN_2026_KEY, "1"); } catch (e) { /* ignore */ }
  paintCardLock();
  cdPaintMenuCountdown();  // V40: reveal the COUNTDOWN pill once 2026 has been visited
}

function openFromCard(dest) {
  if (state.view !== "menu" || state.cardBusy) return;
  // V38 (#44110): the 2027 card does nothing until 2026 has been opened once
  if (dest === "2027" && !hasSeen2026()) return;
  if (dest === "2026") markSeen2026();
  const vm = $("#view-menu");
  const page = dest === "2027" ? "2027" : "2026";
  state.cardBusy = true;

  // the page underneath becomes visible while the two cards part outward
  showMain(page, true);

  // Heavy card parting: left card sweeps left, right card sweeps right
  clearTimeout(timers.part);
  vm.classList.remove("dealing", "is-parted", "is-returning");
  void vm.offsetWidth;
  vm.classList.add("is-parting");
  syncChrome();

  timers.part = setTimeout(() => {
    vm.classList.remove("is-parting");
    vm.classList.add("is-parted");
    state.cardBusy = false;
  }, T_PART_CLEANUP_MS);
}

/* V11: Home on the top icon bar -> fade the page away and glide the two cards back in */
function closeToMenu() {
  const cur = state.view;
  if (!(cur === "2026" || cur === "2027" || cur === "sub")) return;
  const vm = $("#view-menu");
  const a = $("#view-2026"), s = $("#view2027"), sub = $("#view-sub");
  state.view = "menu";
  state.cardBusy = true;
  clearTimeout(timers.page);
  clearTimeout(timers.sub);
  closeLightbox();
  closeMovieModal();
  stopChatRoom();
  holdemLeave();
  voiceReset(true);

  const leaving = cur === "2026" ? a : (cur === "2027" ? s : sub);
  [a, s, sub].forEach((el) => {
    if (!el) return;
    if (el === leaving) {
      el.classList.remove("is-leaving");
      void el.offsetWidth;
      el.classList.add("is-leaving");
    } else {
      el.classList.remove("is-on", "is-leaving");
    }
  });
  if (a) a.classList.remove("is-sub-hidden");
  setHeroPlaying(false);
  setStatsPlaying(false);
  // V28 (#42699): do NOT reset #moLetter back to the notification banner while the archive is
  // still fading out — the Kakao banner flashed for a split second on the way from the open
  // letter card to the card menu / 2027. Reset it once the 0.42s archive fade-out is over.
  clearTimeout(timers.letter);
  if (cur === "2026") {
    timers.letter = setTimeout(() => {
      timers.letter = 0;
      setLetterOpen(false);
    }, LETTER_RESET_AFTER_EXIT_MS);
  } else {
    setLetterOpen(false);
  }

  clearTimeout(timers.part);
  vm.classList.remove("is-parting", "is-parted", "is-returning");
  void vm.offsetWidth;
  vm.classList.add("is-returning");
  paintCardLock();  // V38: reflect the 2027 lock state as the cards glide back
  cdPaintMenuCountdown();  // V40: COUNTDOWN pill once 2026 has been visited
  cdPreloadVideo();  // V41: keep the Blob preload warm (no-op once ready)
  syncChrome();

  clearTimeout(timers.ret);
  timers.ret = setTimeout(() => {
    vm.classList.remove("is-returning");
    if (leaving) leaving.classList.remove("is-on", "is-leaving");
    state.cardBusy = false;
  }, T_RETURN_CLEANUP_MS);
}

/* V11: archive poster card -> temporary matte-black section sub-page. */
function openSub(section) {
  if (state.view !== "2026") return;
  const sub = $("#view-sub"), a = $("#view-2026");
  const title = $("#subTitle"), line = $("#subLine");
  if (title) title.textContent = section;
  if (line) line.textContent = SOON_LABEL;
  state.view = "sub";
  if (a) a.classList.add("is-sub-hidden");
  if (sub) {
    sub.setAttribute("aria-label", section + " " + SOON_LABEL);
    sub.classList.remove("is-leaving", "is-on");
    void sub.offsetWidth;
    sub.classList.add("is-on");
  }
  syncChrome();
}

function closeSub() {
  if (state.view !== "sub") return;
  const sub = $("#view-sub"), a = $("#view-2026");
  state.view = "2026";
  if (sub) {
    sub.classList.remove("is-leaving");
    void sub.offsetWidth;
    sub.classList.add("is-leaving");
    clearTimeout(timers.sub);
    timers.sub = setTimeout(() => { sub.classList.remove("is-on", "is-leaving"); }, 440);
  }
  if (a) a.classList.remove("is-sub-hidden");
  syncChrome();
}

function initNavigation() {
  paintCardLock();
  $$(".play-card").forEach((btn) => {
    btn.addEventListener("click", () => {
      if (state.view !== "menu" || state.cardBusy) return;
      if (btn.dataset.go === "2027" && !hasSeen2026()) return;  // V38: locked until 2026 seen
      openFromCard(btn.dataset.go);
    });
    btn.addEventListener("keydown", (e) => {
      if ((e.key === "Enter" || e.key === " ") && btn.dataset.go === "2027" && !hasSeen2026()) {
        e.preventDefault();
        e.stopPropagation();
      }
    });
  });

  const back = $("#backBtn");
  if (back) back.addEventListener("click", closeSub);

  // V15: the slim matte-black top bar's Home button on the 2026 page -> back to the 2-card menu
  const moHome = $("#moHome");
  if (moHome) moHome.addEventListener("click", closeToMenu);

  const nav = $("#topNav");
  if (nav) {
    nav.addEventListener("click", (e) => {
      const btn = e.target.closest(".nav-btn");
      if (!btn) return;
      const go = btn.dataset.nav;
      if (go === "home") {
        closeToMenu();
      } else if (go === "2026") {
        if (state.view === "sub") closeSub();               // heart on a sub-page -> back to the archive
        else if (state.view === "2027") showMain("2026", false);
      } else if (go === "2027") {
        if (state.view === "2026" || state.view === "sub") showMain("2027", false);
      }
    });
  }

  // V15: 2026 vertical mobile-invitation scroll — section chevrons + section states
  const sc = $("#archiveScroll");
  if (sc) {
    let raf = 0;
    sc.addEventListener("scroll", () => {
      if (raf) return;
      raf = requestAnimationFrame(() => { raf = 0; updateMochungSections(); });
    }, { passive: true });
  }
  const chev1 = $("#moHeroChev"), chev2 = $("#moChatChev");
  if (chev1) chev1.addEventListener("click", () => scrollToMoSection(1));
  if (chev2) chev2.addEventListener("click", () => scrollToMoSection(2));
  window.addEventListener("keydown", (e) => {
    if (e.key === "Escape") { if (chat.inView) scrollToMoSection(0); }
    else if (e.key === "Enter" && chat.open) { e.preventDefault(); chatTriggerSend(); }
  });

  window.addEventListener("resize", () => { measureMarquee(); updateMochungSections(); setChatScale(); if (dtsState.selected >= 0) dtsLiftDock(); });
}

/* =========================================================
   V13: 2026 vertical mobile-invitation (모청)
   Section 1 hero -> Section 2 2026.08.24 first talk -> Section 3 calendar.
   ========================================================= */
function updateMochungSections() {
  const sc = $("#archiveScroll");
  if (!sc) return;
  const h = sc.clientHeight || 1;
  // V22: 5 sections -> V24: 6 -> V32: 7 -> V43: 8 sections — 0 hero, 1 chat, 2 calendar, 3 stats,
  // 4 map (DATE SPOTS), 5 movies, 6 voice, 7 letter.
  // The movies section can be taller than the viewport on phones, so the active section is the
  // last one whose top passed the viewport midpoint probe instead of a fixed scrollTop / height index.
  const page = $("#archivePage");
  const secs = page ? Array.from(page.children).filter((el) => el.classList && el.classList.contains("mo-sec")) : [];
  let active = secs[0] || null;
  const probe = sc.scrollTop + h * 0.5;
  for (let i = 0; i < secs.length; i++) {
    if (secs[i].offsetTop <= probe + 1) active = secs[i];
  }
  const chatSec = $("#moChat"), cal = $("#moCal"), stats = $("#moStats"), movies = $("#moMovies"), letter = $("#moLetter");
  if (chatSec) chatSec.classList.toggle("is-in", active === chatSec);
  if (cal) cal.classList.toggle("is-in", active === cal);
  if (movies) movies.classList.toggle("is-in", active === movies);
  // V32: #moVoice (Vinyl LP voice tracks) — a voice track stops and resets when the section leaves
  // V33: entering the section warms the low-volume BGM element (iOS swap path) and decodes the 6 clips
  const voiceSec = $("#moVoice");
  if (voiceSec) {
    const wasVoice = voiceSec.classList.contains("is-in");
    const nowVoice = active === voiceSec;
    voiceSec.classList.toggle("is-in", nowVoice);
    if (nowVoice) voiceOnSectionEnter();
    if (wasVoice && !nowVoice) voiceReset(true);
  }
  if (letter) {
    const wasLetter = letter.classList.contains("is-in");
    const nowLetter = active === letter;
    letter.classList.toggle("is-in", nowLetter);
    // V24: leaving Section 6 resets it to the notification banner for the next visit
    if (!nowLetter && wasLetter) setLetterOpen(false);
  }
  if (stats) {
    const wasIn = stats.classList.contains("is-in");
    const nowIn = active === stats;
    stats.classList.toggle("is-in", nowIn);
    // V34: every entry opens the archive binder at the cover and replays the opening fan
    if (nowIn && !wasIn) {
      binderOpen();
    } else if (!nowIn && wasIn) {
      stats.classList.remove("is-opening", "is-open");
      clearTimeout(binderState.openTimer);
    }
    // V22: kick the bottom PVM video whenever Section 4 is on screen (iOS blocks the
    // offscreen autoplay inside scroll-snap); pause it again when the section leaves.
    if (nowIn) setStatsPlaying(true);
    else if (wasIn) setStatsPlaying(false);
  }
  // V43: #moMap (DATE SPOTS) — the Leaflet map is built on first entry and always re-opens on ALL
  const mapSec = $("#moMap");
  if (mapSec) {
    const wasMap = mapSec.classList.contains("is-in");
    const nowMap = active === mapSec;
    mapSec.classList.toggle("is-in", nowMap);
    if (nowMap && !wasMap) dtsOnEnter();
    else if (!nowMap && wasMap) dtsOnLeave();
  }
  // V15: the pill player tucks away while Section 2 (the chatroom) is on screen
  document.body.classList.toggle("is-in-chat", active === chatSec && state.view === "2026");
  // V43: while the map section is on screen the top bar turns transparent so the map is full-bleed
  document.body.classList.toggle("is-in-map", !!mapSec && active === mapSec && state.view === "2026");
}

function scrollToMoSection(idx) {
  const sc = $("#archiveScroll");
  if (!sc) return;
  const page = $("#archivePage");
  const secs = page ? Array.from(page.children).filter((el) => el.classList && el.classList.contains("mo-sec")) : [];
  const i = Math.max(0, Math.min(secs.length - 1, idx));
  const target = secs[i] ? secs[i].offsetTop : i * sc.clientHeight;
  try { sc.scrollTo({ top: target, behavior: "smooth" }); }
  catch (e) { sc.scrollTop = target; updateMochungSections(); }
}

/* =========================================================
   V15: Section 2 — the iPhone-frame talk chatroom (8.24 first talk -> 8.29)
   The chatroom is embedded directly as Section 2 of the 2026 scroll: the V14
   notification banner / modal is gone. An IntersectionObserver (root #archiveScroll,
   threshold 0.55) starts the flow the first time the user swipes into Section 2:
   a brief ~300ms pause, then step 1 types jamo-by-jamo on the 2-beolsik keyboard
   (proper Hangul decomposition incl. compound vowels/finals) with hesitation:
   natural pauses, backspaces (⌫ highlighted in #8e8e8e) and slow closing "..?".
   It does NOT auto-send: the full text stays in the composer and the white ↑ Send
   pulses until the user taps it. Every 주현아 reply arrives after a 2000ms 3-dot
   typing indicator. Steps 3, 5, 7, 8, 10, 12 are pre-filled and wait for the tap;
   right after step 7 is sent the "2026년 8월 29일 토요일" pill appears and step 8
   is pre-filled ~500ms later. Leaving Section 2 freezes the flow in place and never
   wipes the progress; coming back resumes. < scrolls back up to Section 1.
   ========================================================= */
const CHAT_ENTER_RATIO = 0.55;
const CHAT_ENTRY_PAUSE_MS = 300;
// V15 steering: slower, deliberate hesitation typing (~75-95ms per jamo)
const CHAT_TYPE_JITTER = [80, 88, 76, 92, 84];
const CHAT_THINK_PAUSE_MS = 480;   // natural pause before a hesitation backspace
const CHAT_FINAL_PAUSE_MS = 420;   // pause before the slow closing "..?"
const CHAT_SLOW_CHAR_MS = 250;     // slow punctuation (~220-280ms per . / . / ?)
const CHAT_BACKSPACE_MS = 90;      // one ⌫ press
// V15 steering: the 3-dot typing indicator stays on for a full 2000ms before every reply
const CHAT_TYPING_MS = 2000;
// V16 steering: 1.0s breath after her reply before pre-filling his next message,
// and after his send before the typing indicator appears.
const CHAT_PREFILL_DELAY_MS = 1000;
const CHAT_PILL_PREFILL_MS = 1000;  // 8/29 date pill appears -> 1000ms -> pre-fill step 8
const CHAT_PILL_824 = "2026년 8월 24일 월요일";
const CHAT_PILL_829 = "2026년 8월 29일 토요일";

/* V15 verified script — exactly these 12 messages, nothing else.
   Odd steps (오빠) are typed/pre-filled and wait for the user's tap on the white ↑ Send;
   even steps (주현아) arrive after the 2000ms 3-dot typing indicator. */
const CHAT_TURNS = [
  { who: "me", kind: "type", text: "안녕하세요! 가율이한테 현아님 연락처 받아서 이제서야 연락드리는 곽기봉이라고 합니다. 혹시 제가 너무 늦게 연락드렸나요..?", time: "오후 7:56" },
  { who: "her", text: "안녕하세요~ 가율이한테 선생님 많이 바쁘시다고 들었어요! 촬영은 잘 마치셨나요?", time: "오후 8:27" },
  { who: "me", kind: "tap", text: "아아 네 ㅎㅎ 무사히 재밌게 잘 마쳤습니다~~ 주말이 계속 촬영으로 차있었어서 이제는 좀 여유롭네요 ㅎㅎ 오늘 학교는 마치신건가요?", time: "오후 8:35" },
  { who: "her", text: "재밌게 하셨다니 멋지십니당... 저는 이제 퇴근하고 지하철 탔어요 ㅎㅎ", time: "오후 8:43" },
  { who: "me", kind: "tap", text: "현아님 주말이 괜찮으신거면 편한 주말정도에 만나서 얘기나누는것도 좋을것 같네용 ㅋ.ㅋ 아니면 목요일이나 금요일도 괜찮고여", time: "오후 9:43" },
  { who: "her", text: "아 그럼 금요일 괜찮으세요? 혹시 어디쯤 사시는지 여쭤봐도 될까요?", time: "오후 10:05" },
  { who: "me", kind: "tap", text: "금요일 좋습니다 ~~ 전 사당이랑 낙성대 중간쯤 살고있는데 현아님 퇴근하고 편하신 곳으로 제가 가면 좋을듯하네요~!", time: "오후 10:07" },
  { who: "me", kind: "tap", text: "도착하시믄 톡 주세유 ㅋㅋ", time: "오전 2:18" },
  { who: "her", text: "도착했어요! 쌤은여 ㅠㅠ", time: "오전 2:41" },
  { who: "me", kind: "tap", text: "저두 도착했서여 ㅋㅋ", time: "오전 2:53" },
  { who: "her", text: "얼른 씻구 푹 쉬세요! 오늘 선생님 덕분에 넘 즐거웠습니다☺️☺️☺️", time: "오전 2:57" },
  { who: "me", kind: "tap", text: "ㅋㅋㅋ 저두용 ~~ 올해 가장 재밌던 시간이 아니었나 ㅎㅎ 암툰 낼 인나서 톡 드릴게용 ! 굿잠~~", time: "오전 3:00" },
];

/* V15 Step 1 hesitation script: type -> pause -> backspace (⌫ highlighted) -> retype.
   Lands on the exact verbatim step-1 text:
   "안녕하세요! 가율이한테 현아님 연락처 받아서 이제서야 연락드리는 곽기봉이라고 합니다. 혹시 제가 너무 늦게 연락드렸나요..?" */
const CHAT_HESITATE = [
  { type: "안녕하세요~", pause: CHAT_THINK_PAUSE_MS, back: "~" },
  { type: "! " },
  { type: "가율이에게", pause: CHAT_THINK_PAUSE_MS, back: "에게" },
  { type: "한테 " },
  { type: "현아님 연락처 받고", pause: CHAT_THINK_PAUSE_MS, back: "고" },
  { type: "아서 " },
  { type: "이제서야 연락드리는 곽기봉이라고 합니다. " },
  { type: "혹시 제가 너무 늦게 연락드렸나요", pause: CHAT_FINAL_PAUSE_MS, slow: "..?" },
];

/* ---- proper Hangul decomposition + 2-beolsik composing automaton ---- */
const H_CHO = "ㄱㄲㄴㄷㄸㄹㅁㅂㅃㅅㅆㅇㅈㅉㅊㅋㅌㅍㅎ";
const H_JUNG = "ㅏㅐㅑㅒㅓㅔㅕㅖㅗㅘㅙㅚㅛㅜㅝㅞㅟㅠㅡㅢㅣ";
const H_JONG = ["", "ㄱ", "ㄲ", "ㄳ", "ㄴ", "ㄵ", "ㄶ", "ㄷ", "ㄹ", "ㄺ", "ㄻ", "ㄼ", "ㄽ", "ㄾ", "ㄿ", "ㅀ", "ㅁ", "ㅂ", "ㅄ", "ㅅ", "ㅆ", "ㅇ", "ㅈ", "ㅊ", "ㅋ", "ㅌ", "ㅍ", "ㅎ"];
const H_CHO_IDX = {}, H_JUNG_IDX = {}, H_JONG_IDX = {};
for (let i = 0; i < H_CHO.length; i++) H_CHO_IDX[H_CHO[i]] = i;
for (let i = 0; i < H_JUNG.length; i++) H_JUNG_IDX[H_JUNG[i]] = i;
for (let i = 1; i < H_JONG.length; i++) H_JONG_IDX[H_JONG[i]] = i;
const H_VOWEL_COMBINE = { "ㅗㅏ": "ㅘ", "ㅗㅐ": "ㅙ", "ㅗㅣ": "ㅚ", "ㅜㅓ": "ㅝ", "ㅜㅔ": "ㅞ", "ㅡㅣ": "ㅢ" };
const H_FINAL_COMBINE = { "ㄱㅅ": "ㄳ", "ㄴㅈ": "ㄵ", "ㄴㅎ": "ㄶ", "ㄹㄱ": "ㄺ", "ㄹㅁ": "ㄻ", "ㄹㅂ": "ㄼ", "ㄹㅅ": "ㄽ", "ㄹㅌ": "ㄾ", "ㄹㅍ": "ㄿ", "ㄹㅎ": "ㅀ", "ㅂㅅ": "ㅄ" };
const H_VOWEL_SPLIT = { "ㅘ": ["ㅗ", "ㅏ"], "ㅙ": ["ㅗ", "ㅐ"], "ㅚ": ["ㅗ", "ㅣ"], "ㅝ": ["ㅜ", "ㅓ"], "ㅞ": ["ㅜ", "ㅔ"], "ㅢ": ["ㅡ", "ㅣ"] };
const H_FINAL_SPLIT = { "ㄳ": ["ㄱ", "ㅅ"], "ㄵ": ["ㄴ", "ㅈ"], "ㄶ": ["ㄴ", "ㅎ"], "ㄺ": ["ㄹ", "ㄱ"], "ㄻ": ["ㄹ", "ㅁ"], "ㄼ": ["ㄹ", "ㅂ"], "ㄽ": ["ㄹ", "ㅅ"], "ㄾ": ["ㄹ", "ㅌ"], "ㄿ": ["ㄹ", "ㅍ"], "ㅀ": ["ㄹ", "ㅎ"], "ㅄ": ["ㅂ", "ㅅ"] };
const CHAT_KEY_HIGHLIGHT = { "ㄲ": "ㄱ", "ㄸ": "ㄷ", "ㅃ": "ㅂ", "ㅆ": "ㅅ", "ㅉ": "ㅈ", "ㅒ": "ㅐ", "ㅖ": "ㅔ" };

function chatDecompose(text) {
  const keys = [];
  for (const ch of text) {
    const code = ch.codePointAt(0);
    if (code >= 0xAC00 && code <= 0xD7A3) {
      const s = code - 0xAC00;
      const cho = Math.floor(s / 588);
      const jung = Math.floor((s % 588) / 28);
      const jong = s % 28;
      keys.push(H_CHO[cho]);
      const v = H_JUNG[jung];
      if (H_VOWEL_SPLIT[v]) keys.push(H_VOWEL_SPLIT[v][0], H_VOWEL_SPLIT[v][1]); else keys.push(v);
      if (jong) {
        const f = H_JONG[jong];
        if (H_FINAL_SPLIT[f]) keys.push(H_FINAL_SPLIT[f][0], H_FINAL_SPLIT[f][1]); else keys.push(f);
      }
    } else {
      keys.push(ch);
    }
  }
  return keys;
}

function createHangulTyper() {
  let out = "";
  let st = { cho: -1, jung: -1, jong: 0 };
  const cur = () => {
    if (st.cho >= 0 && st.jung >= 0) return String.fromCharCode(0xAC00 + (st.cho * 21 + st.jung) * 28 + st.jong);
    if (st.cho >= 0) return H_CHO[st.cho];
    if (st.jung >= 0) return H_JUNG[st.jung];
    return "";
  };
  const flush = () => { out += cur(); st = { cho: -1, jung: -1, jong: 0 }; };
  const press = (key) => {
    if (Object.prototype.hasOwnProperty.call(H_CHO_IDX, key)) {
      const ci = H_CHO_IDX[key];
      const ji = H_JONG_IDX[key] || 0;
      if (st.cho >= 0 && st.jung < 0) { flush(); st.cho = ci; }
      else if (st.cho >= 0 && st.jung >= 0) {
        if (!st.jong) {
          if (ji) st.jong = ji;
          else { flush(); st.cho = ci; }
        } else {
          const comb = H_FINAL_COMBINE[H_JONG[st.jong] + key];
          if (comb) st.jong = H_JONG_IDX[comb];
          else { flush(); st.cho = ci; }
        }
      } else if (st.jung >= 0) { flush(); st.cho = ci; }
      else { st.cho = ci; }
    } else if (Object.prototype.hasOwnProperty.call(H_JUNG_IDX, key)) {
      const vi = H_JUNG_IDX[key];
      if (st.cho >= 0 && st.jung < 0) { st.jung = vi; }
      else if (st.cho >= 0 && st.jung >= 0 && !st.jong) {
        const comb = H_VOWEL_COMBINE[H_JUNG[st.jung] + key];
        if (comb) st.jung = H_JUNG_IDX[comb];
        else { flush(); st.jung = vi; }
      } else if (st.jong) {
        const f = H_JONG[st.jong];
        const sp = H_FINAL_SPLIT[f];
        if (sp) {
          st.jong = H_JONG_IDX[sp[0]];
          out += cur();
          st = { cho: H_CHO_IDX[sp[1]], jung: vi, jong: 0 };
        } else {
          st.jong = 0;
          out += cur();
          st = { cho: H_CHO_IDX[f], jung: vi, jong: 0 };
        }
      } else if (st.jung >= 0) {
        const comb = H_VOWEL_COMBINE[H_JUNG[st.jung] + key];
        if (comb) st.jung = H_JUNG_IDX[comb];
        else { flush(); st.jung = vi; }
      } else { st.jung = vi; }
    } else {
      flush(); out += key;
    }
    return out + cur();
  };
  // IME-style backspace: unwind the composing syllable one jamo at a time
  // (compound final/vowel split back, then cho, then the last committed char)
  const backspace = () => {
    if (st.jong > 0) {
      const sp = H_FINAL_SPLIT[H_JONG[st.jong]];
      st.jong = sp ? H_JONG_IDX[sp[0]] : 0;
    } else if (st.jung >= 0) {
      const sp = H_VOWEL_SPLIT[H_JUNG[st.jung]];
      st.jung = sp ? H_JUNG_IDX[sp[0]] : -1;
    } else if (st.cho >= 0) {
      st.cho = -1;
    } else if (out.length > 0) {
      const arr = Array.from(out);
      arr.pop();
      out = arr.join("");
    }
    return out + cur();
  };
  const text = () => out + cur();
  return { press, backspace, text };
}

const chat = {
  open: false,       // Section 2 is in view and started -> send arrow / Enter active
  inView: false,     // IntersectionObserver state of Section 2
  started: false,    // the typing flow has been launched once for this archive opening
  session: 0,
  tapResolve: null,
  typingEl: null,
  entryTimer: 0,
  visWaiters: [],
  io: null,
};

function setChatScale() {
  const sec = $("#moChat");
  if (!sec) return;
  const w = sec.clientWidth || window.innerWidth;
  const h = sec.clientHeight || window.innerHeight;
  const s = Math.min(1, w / 435, h / 920);
  sec.style.setProperty("--chat-scale", String(Math.max(0.2, s)));
}

// V15: while the user is away from Section 2 the flow waits here instead of running on.
function chatWaitVisible(session) {
  if (chat.inView) return Promise.resolve();
  return new Promise((resolve) => { chat.visWaiters.push(resolve); })
    .then(() => { if (chat.session !== session) throw new Error("cancelled"); });
}

function chatResumeWaiters() {
  const ws = chat.visWaiters;
  chat.visWaiters = [];
  ws.forEach((fn) => fn());
}

function chatSleep(ms, session) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (session !== undefined && chat.session !== session) reject(new Error("cancelled"));
      else resolve();
    }, ms);
  }).then(() => chatWaitVisible(session));
}

function chatHighlight(key) {
  const kb = $("#chatKbd");
  if (!kb) return;
  const prev = kb.querySelector(".k.active");
  if (prev) prev.classList.remove("active");
  if (!key) return;
  let k = key === " " ? "space" : key;
  k = CHAT_KEY_HIGHLIGHT[k] || k;
  const el = kb.querySelector('.k[data-key="' + k + '"]');
  if (el) el.classList.add("active");
}

function setChatInput(text, idle) {
  const el = $("#chatInput");
  if (!el) return;
  el.textContent = text;
  el.classList.toggle("is-idle", !!idle);
}

function setChatSendArmed(on) {
  const b = $("#chatSend");
  if (b) b.classList.toggle("is-armed", !!on);
}

function chatScrollToBottom() {
  const area = $("#chatArea");
  if (!area) return;
  try { area.scrollTo({ top: area.scrollHeight, behavior: "smooth" }); }
  catch (e) { area.scrollTop = area.scrollHeight; }
}

// The composer grows/shrinks with the text (1-line placeholder vs 3-line pre-fill),
// which changes the chat area height: re-pin to the bottom after that layout change.
function chatKeepBottom() {
  chatScrollToBottom();
  requestAnimationFrame(chatScrollToBottom);
  setTimeout(() => { if (chat.open) chatScrollToBottom(); }, 130);
}

function chatAddPill(text) {
  const list = $("#chatList");
  if (!list) return;
  const el = document.createElement("div");
  el.className = "date-pill";
  el.textContent = text;
  list.appendChild(el);
  chatScrollToBottom();
}

function chatAddBubble(who, text, time, opts) {
  opts = opts || {};
  const list = $("#chatList");
  if (!list) return null;
  const row = document.createElement("div");
  row.className = "row " + (who === "me" ? "me" : "her") + (opts.cont ? " is-cont" : "");
  const line = document.createElement("div");
  line.className = "line";
  const bubble = document.createElement("div");
  bubble.className = "bubble " + (who === "me" ? "me" : "her") + (opts.quiet ? "" : " is-new");
  bubble.textContent = text;
  const tm = document.createElement("span");
  tm.className = "time";
  tm.textContent = time;
  if (who === "her") {
    const img = makeHaAvatar("주현아");
    const col = document.createElement("div");
    col.className = "her-col";
    const sender = document.createElement("span");
    sender.className = "sender";
    sender.textContent = "주현아";
    col.appendChild(sender);
    line.appendChild(bubble);
    line.appendChild(tm);
    col.appendChild(line);
    row.appendChild(img);
    row.appendChild(col);
  } else {
    line.appendChild(tm);
    line.appendChild(bubble);
    row.appendChild(line);
  }
  list.appendChild(row);
  chatScrollToBottom();
  return row;
}

function chatTypingRow(show) {
  const list = $("#chatList");
  if (!list) return;
  const old = $("#chatTyping");
  if (old) old.remove();
  chat.typingEl = null;
  if (!show) return;
  const row = document.createElement("div");
  row.className = "row her chat-typing";
  row.id = "chatTyping";
  const img = makeHaAvatar("");
  const col = document.createElement("div");
  col.className = "her-col";
  const sender = document.createElement("span");
  sender.className = "sender";
  sender.textContent = "주현아";
  const line = document.createElement("div");
  line.className = "line";
  const bubble = document.createElement("div");
  bubble.className = "bubble her typing";
  for (let k = 0; k < 3; k++) bubble.appendChild(document.createElement("i"));
  line.appendChild(bubble);
  col.appendChild(sender);
  col.appendChild(line);
  row.appendChild(img);
  row.appendChild(col);
  list.appendChild(row);
  chat.typingEl = row;
  chatScrollToBottom();
}

function chatTriggerSend() {
  if (!chat.open || !chat.tapResolve) return;
  const fn = chat.tapResolve;
  fn(true);
}

function waitChatTap(session) {
  return new Promise((resolve) => {
    chat.tapResolve = (ok) => {
      chat.tapResolve = null;
      resolve(!!ok && chat.session === session);
    };
  });
}

function resetChatRoom() {
  const list = $("#chatList");
  if (list) list.innerHTML = "";
  const area = $("#chatArea");
  if (area) area.scrollTop = 0;
  setChatInput("메시지 입력", true);
  setChatSendArmed(false);
  chatHighlight(null);
  chat.typingEl = null;
  chat.tapResolve = null;
  // a fresh phone always starts on the 8/24 date pill (empty chat until the typing begins)
  chatAddPill(CHAT_PILL_824);
}

/* V15 Step 1: hesitation typing into the composer. Types jamo-by-jamo (~76-92ms each),
   pauses to "think", backspaces with the ⌫ key lit #8e8e8e, retypes, and finishes with a
   slow "..?". The full text stays in the composer — NOTHING is sent automatically. */
async function chatHesitationType(session) {
  const ed = createHangulTyper();
  let n = 0;
  for (const seg of CHAT_HESITATE) {
    for (const key of chatDecompose(seg.type)) {
      chatHighlight(key);
      setChatInput(ed.press(key), false);
      await chatSleep(CHAT_TYPE_JITTER[n % CHAT_TYPE_JITTER.length], session);
      n++;
    }
    if (seg.back) {
      chatHighlight(null);
      await chatSleep(seg.pause, session);
      const target = ed.text().length - Array.from(seg.back).length;
      let guard = 0;
      while (ed.text().length > target && guard++ < 40) {
        chatHighlight("backspace");
        setChatInput(ed.backspace(), false);
        await chatSleep(CHAT_BACKSPACE_MS, session);
      }
    } else if (seg.slow) {
      chatHighlight(null);
      await chatSleep(seg.pause, session);
      for (const ch of Array.from(seg.slow)) {
        chatHighlight(null);
        setChatInput(ed.press(ch), false);
        await chatSleep(CHAT_SLOW_CHAR_MS, session);
      }
    }
  }
  chatHighlight(null);
}

/* 주현아's reply: brief beat -> the 3-dot typing indicator stays for a full 2000ms -> bubble */
async function chatHerReply(session, turn) {
  await chatSleep(CHAT_PREFILL_DELAY_MS, session);
  chatTypingRow(true);
  await chatSleep(CHAT_TYPING_MS, session);
  chatTypingRow(false);
  chatAddBubble("her", turn.text, turn.time);
  chatKeepBottom();
}

/* 오빠's pre-filled message: briefly pause -> text in composer + white ↑ armed -> wait tap -> bubble */
async function chatPrefillTap(session, turn) {
  await chatSleep(CHAT_PREFILL_DELAY_MS, session);
  setChatInput(turn.text, false);
  setChatSendArmed(true);
  chatKeepBottom();
  const sent = await waitChatTap(session);
  if (!sent) return false;
  setChatSendArmed(false);
  chatAddBubble("me", turn.text, turn.time);
  setChatInput("메시지 입력", true);
  chatKeepBottom();
  return true;
}

async function runChatFlow(session) {
  const T = CHAT_TURNS;   // exactly 12 messages (indices 0..11)

  // ---- Step 1 (오빠, 오후 7:56): hesitation typing -> text stays in composer -> USER taps ↑
  await chatHesitationType(session);
  setChatSendArmed(true);
  chatKeepBottom();
  if (!(await waitChatTap(session))) return;
  setChatSendArmed(false);
  chatAddBubble("me", T[0].text, T[0].time);
  setChatInput("메시지 입력", true);
  chatKeepBottom();

  // ---- Step 2 (주현아, 오후 8:27): 2000ms 3-dot typing indicator -> reply
  await chatHerReply(session, T[1]);

  // ---- Step 3 (오빠, 오후 8:35): pre-filled -> user taps ↑
  if (!(await chatPrefillTap(session, T[2]))) return;

  // ---- Step 4 (주현아, 오후 8:43)
  await chatHerReply(session, T[3]);

  // ---- Step 5 (오빠, 오후 9:43)
  if (!(await chatPrefillTap(session, T[4]))) return;

  // ---- Step 6 (주현아, 오후 10:05)
  await chatHerReply(session, T[5]);

  // ---- Step 7 (오빠, 오후 10:07)
  if (!(await chatPrefillTap(session, T[6]))) return;

  // ---- 8/29 date pill appears right after step 7 is sent -> ~1000ms -> Step 8 pre-filled
  chatAddPill(CHAT_PILL_829);
  await chatSleep(CHAT_PILL_PREFILL_MS, session);
  setChatInput(T[7].text, false);
  setChatSendArmed(true);
  chatKeepBottom();
  if (!(await waitChatTap(session))) return;
  setChatSendArmed(false);
  chatAddBubble("me", T[7].text, T[7].time);
  setChatInput("메시지 입력", true);
  chatKeepBottom();

  // ---- Step 9 (주현아, 오전 2:41)
  await chatHerReply(session, T[8]);

  // ---- Step 10 (오빠, 오전 2:53)
  if (!(await chatPrefillTap(session, T[9]))) return;

  // ---- Step 11 (주현아, 오전 2:57)
  await chatHerReply(session, T[10]);

  // ---- Step 12 (오빠, 오전 3:00) — FINAL. The flow stops here.
  if (!(await chatPrefillTap(session, T[11]))) return;

  // Step 12 done: composer resets to the idle placeholder, chat stays scrollable.
  setChatInput("메시지 입력", true);
  setChatSendArmed(false);
}

/* Section 2 arrives (intersection >= 0.55): on the FIRST arrival start the flow after the
   brief pause; on later visits only resume — the chat progress is never wiped. */
function chatEnterSection() {
  if (state.view !== "2026") return;
  if (chat.inView) return;
  chat.inView = true;
  chatResumeWaiters();
  chat.open = true;
  if (chat.started) return;
  chat.started = true;
  clearTimeout(chat.entryTimer);
  chat.session++;
  const session = chat.session;
  resetChatRoom();
  setChatScale();
  chat.entryTimer = setTimeout(() => {
    if (chat.session !== session) return;
    chatWaitVisible(session)
      .then(() => { if (chat.session === session) runChatFlow(session).catch(() => {}); })
      .catch(() => {});
  }, CHAT_ENTRY_PAUSE_MS);
}

/* User swiped away from Section 2: freeze the flow at its next await. Nothing is reset. */
function chatLeaveSection() {
  if (!chat.inView) return;
  chat.inView = false;
  chat.open = false;
}

/* Leaving the 2026 page / re-opening the archive from the card: cancel the flow and rewind
   to the clean first-entry state (only the 8/24 date pill inside the phone). */
function stopChatRoom() {
  clearTimeout(chat.entryTimer);
  chat.session++;
  chat.inView = false;
  chat.open = false;
  chat.started = false;
  if (chat.tapResolve) {
    const fn = chat.tapResolve;
    chat.tapResolve = null;
    fn(false);
  }
  const ws = chat.visWaiters;
  chat.visWaiters = [];
  ws.forEach((fn) => fn());
  document.body.classList.remove("is-in-chat");
  resetChatRoom();
}

function initChatRoom() {
  const back = $("#chatBack"), send = $("#chatSend");
  // V15: < inside the phone smoothly scrolls back up to Section 1 (hero)
  if (back) back.addEventListener("click", () => scrollToMoSection(0));
  if (send) send.addEventListener("click", () => { if (chat.open) chatTriggerSend(); });
  setChatScale();
  resetChatRoom();               // fresh phone: only the 8/24 date pill until Section 2 arrives
  const sc = $("#archiveScroll"), sec = $("#moChat");
  if (sc && sec && "IntersectionObserver" in window) {
    chat.io = new IntersectionObserver((entries) => {
      for (const en of entries) {
        if (en.target !== sec) continue;
        if (en.isIntersecting && en.intersectionRatio >= CHAT_ENTER_RATIO) chatEnterSection();
        else chatLeaveSection();
      }
    }, { root: sc, threshold: [0, CHAT_ENTER_RATIO, 1] });
    chat.io.observe(sec);
  }
}

/* =========================================================
   V13: CALENDAR (2026 SEP~DEC) — section 3 of the 2026 mochung scroll.
   Rendered from window.CALENDAR_DATA. One active month at a time,
   switched ONLY by the 9 10 11 12 month tabs; insta-style dots are a
   display-only current-month indicator; matte lightbox viewer kept
   (swipe, prev/next, dots, video controls).
   ========================================================= */
const CAL_DOW = ["mon", "tue", "wed", "thu", "fri", "sat", "sun"];
const CAL_HEART_PATH = "M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z";
const SVG_NS = "http://www.w3.org/2000/svg";
const calState = { built: false, index: 0, lbOpen: false, lbMonth: null, lbDay: 0, lbItems: [], lbIndex: 0, lbVideo: null, lbSwipedAt: 0 };
// V26: horizontal swipe on the calendar grid changes the month (left = next, right = previous)
const CAL_SWIPE_PX = 55;

function calMonths() {
  const d = window.CALENDAR_DATA || {};
  return Array.isArray(d.months) ? d.months : [];
}

function calYear() {
  return (window.CALENDAR_DATA && window.CALENDAR_DATA.year) || 2026;
}

function calBlankCell() {
  const c = document.createElement("div");
  c.className = "cal-cell is-empty";
  c.setAttribute("aria-hidden", "true");
  return c;
}

function calHeartSvg() {
  const svg = document.createElementNS(SVG_NS, "svg");
  svg.setAttribute("class", "cal-heart");
  svg.setAttribute("viewBox", "0 0 24 24");
  svg.setAttribute("aria-hidden", "true");
  const p = document.createElementNS(SVG_NS, "path");
  p.setAttribute("d", CAL_HEART_PATH);
  svg.appendChild(p);
  return svg;
}

function calCell(m, d, heart, items) {
  const hasMedia = items.length > 0;
  const el = document.createElement(hasMedia ? "button" : "div");
  el.className = "cal-cell" + (hasMedia ? " has-media" : "") + (heart ? " has-heart" : "");
  el.dataset.day = String(d);
  if (hasMedia) {
    el.type = "button";
    el.setAttribute("aria-label", m.month + "월 " + d + "일 사진 " + items.length + "장 보기");
    const img = document.createElement("img");
    img.className = "cal-thumb";
    img.src = items[0].thumb;
    img.alt = "";
    img.draggable = false;
    img.loading = "lazy";
    img.decoding = "async";
    el.appendChild(img);
    el.addEventListener("click", () => openLightbox(m, d, 0, items));
  }
  const top = document.createElement("span");
  top.className = "cal-top";
  const num = document.createElement("span");
  num.className = "cal-num";
  num.textContent = String(d);
  top.appendChild(num);
  if (heart) top.appendChild(calHeartSvg());
  el.appendChild(top);
  if (items.length >= 2) {
    const badge = document.createElement("span");
    badge.className = "cal-badge";
    badge.textContent = String(items.length);
    el.appendChild(badge);
  }
  return el;
}

/* =========================================================
   V19: DECEMBER 31 — minimal highlight + selfie camera + browser storage
   - Empty 12/31 cell: pink glowing border, glowing pink dot (top-right) and
     a centred white camera outline icon. No "SNAP" text.
   - Captured photos live only in this browser (IndexedDB `bong-joo-dec31-photos`,
     localStorage fallback with the same key). Newest shot first: it is the tile
     cover and lightbox item 1. The cell then renders like a normal photo day
     (full-bleed cover thumb, pink heart #F49BB4, count badge when > 1).
   - Tapping the empty cell opens the ultra-minimal darkroom camera modal;
     tapping a captured cell opens the standard lightbox (with a small camera
     button in its footer to take another shot, plus V20 delete button).
   ========================================================= */
const DEC31_DB = "bong-joo-dec31-photos";
const DEC31_STORE = "photos";
const DEC31_LS_KEY = "bong-joo-dec31-photos";
const DEC31_CAM_PATH = "M4 8.5h3l1.6-2h6.8l1.6 2h3A1.5 1.5 0 0 1 21.5 10v8A1.5 1.5 0 0 1 20 19.5H4A1.5 1.5 0 0 1 2.5 18v-8A1.5 1.5 0 0 1 4 8.5Z";
const dec31 = { photos: [], loaded: false, loading: null, busy: false, deleting: false, camOpen: false, stream: null, facing: "user", fly: null };

function dec31CamSvg(cls) {
  const svg = document.createElementNS(SVG_NS, "svg");
  svg.setAttribute("class", cls);
  svg.setAttribute("viewBox", "0 0 24 24");
  svg.setAttribute("fill", "none");
  svg.setAttribute("stroke", "currentColor");
  svg.setAttribute("stroke-width", "1.6");
  svg.setAttribute("stroke-linecap", "round");
  svg.setAttribute("stroke-linejoin", "round");
  svg.setAttribute("aria-hidden", "true");
  const path = document.createElementNS(SVG_NS, "path");
  path.setAttribute("d", DEC31_CAM_PATH);
  svg.appendChild(path);
  const circle = document.createElementNS(SVG_NS, "circle");
  circle.setAttribute("cx", "12");
  circle.setAttribute("cy", "13.8");
  circle.setAttribute("r", "3.2");
  svg.appendChild(circle);
  return svg;
}

function dec31Valid(u) { return typeof u === "string" && u.indexOf("data:image/") === 0; }

function dec31IdbOpen() {
  return new Promise((resolve, reject) => {
    if (!("indexedDB" in window)) { reject(new Error("no-indexeddb")); return; }
    let req;
    try { req = window.indexedDB.open(DEC31_DB, 1); } catch (e) { reject(e); return; }
    req.onupgradeneeded = () => {
      const db = req.result;
      if (!db.objectStoreNames.contains(DEC31_STORE)) {
        db.createObjectStore(DEC31_STORE, { keyPath: "id", autoIncrement: true });
      }
    };
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error || new Error("idb-open-failed"));
    req.onblocked = () => reject(new Error("idb-blocked"));
  });
}

function dec31IdbAll() {
  return dec31IdbOpen().then((db) => new Promise((resolve, reject) => {
    try {
      const tx = db.transaction(DEC31_STORE, "readonly");
      const req = tx.objectStore(DEC31_STORE).getAll();
      req.onsuccess = () => resolve(req.result || []);
      req.onerror = () => reject(req.error || new Error("idb-read-failed"));
    } catch (e) { reject(e); }
  }).finally(() => { try { db.close(); } catch (e) { /* ignore */ } }));
}

function dec31ReadLocal() {
  try {
    const raw = localStorage.getItem(DEC31_LS_KEY);
    const arr = raw ? JSON.parse(raw) : [];
    return Array.isArray(arr) ? arr.filter(dec31Valid) : [];
  } catch (e) { return []; }
}

function dec31Load() {
  return dec31IdbAll().then(
    (rows) => {
      if (rows && rows.length) {
        rows.sort((a, b) => ((a && a.ts) || 0) - ((b && b.ts) || 0));
        dec31.photos = rows.map((r) => r && r.data).filter(dec31Valid).reverse(); // newest first
      } else {
        dec31.photos = dec31ReadLocal().reverse(); // localStorage is oldest first
      }
      dec31.loaded = true;
      return dec31.photos;
    },
    () => {
      dec31.photos = dec31ReadLocal().reverse();
      dec31.loaded = true;
      return dec31.photos;
    }
  );
}

function dec31Persist(dataUrl) {
  const ts = Date.now();
  return dec31IdbOpen().then((db) => new Promise((resolve, reject) => {
    try {
      const tx = db.transaction(DEC31_STORE, "readwrite");
      tx.objectStore(DEC31_STORE).add({ data: dataUrl, ts });
      tx.oncomplete = () => resolve("indexeddb");
      tx.onerror = () => reject(tx.error || new Error("idb-write-failed"));
      tx.onabort = () => reject(tx.error || new Error("idb-abort"));
    } catch (e) { reject(e); }
  }).finally(() => { try { db.close(); } catch (e) { /* ignore */ } }))
    .catch(() => {
      // localStorage fallback, oldest first; drop the oldest quarter on quota errors
      let arr = dec31.photos.slice().reverse();
      for (let attempt = 0; attempt < 8; attempt++) {
        try {
          localStorage.setItem(DEC31_LS_KEY, JSON.stringify(arr));
          return "localstorage";
        } catch (e) {
          if (arr.length <= 1) break;
          arr = arr.slice(Math.ceil(arr.length / 4));
        }
      }
      return "memory";
    });
}

function dec31Items() {
  return dec31.photos.map((u) => ({ type: "image", hi: u, thumb: u, dec31: true }));
}

/* V20: delete one captured 12/31 photo from IndexedDB, localStorage fallback and memory. */
function dec31IdbDelete(targetData, orderIndex) {
  return dec31IdbOpen().then((db) => new Promise((resolve, reject) => {
    try {
      const tx = db.transaction(DEC31_STORE, "readwrite");
      const store = tx.objectStore(DEC31_STORE);
      const req = store.getAll();
      req.onsuccess = () => {
        try {
          const rows = (req.result || []).map((r, i) => ({ r, i }));
          // mirror dec31Load order: ts ascending (stable), then newest-first
          rows.sort((a, b) => (((a.r && a.r.ts) || 0) - ((b.r && b.r.ts) || 0)) || (a.i - b.i));
          const desc = rows.slice().reverse();
          let hit = desc[orderIndex];
          if (!hit || !hit.r || hit.r.data !== targetData) {
            hit = desc.find((x) => x.r && x.r.data === targetData) || null;
          }
          if (hit && hit.r) store.delete(hit.r.id);
        } catch (e) { /* ignore */ }
      };
      tx.oncomplete = () => resolve("indexeddb");
      tx.onerror = () => reject(tx.error || new Error("idb-delete-failed"));
      tx.onabort = () => reject(tx.error || new Error("idb-abort"));
    } catch (e) { reject(e); }
  }).finally(() => { try { db.close(); } catch (e) { /* ignore */ } }));
}

function dec31DeleteAt(index) {
  const target = dec31.photos[index];
  if (!dec31Valid(target)) return Promise.resolve(false);
  dec31.photos.splice(index, 1);
  // localStorage fallback stores oldest first; dec31.photos is newest first
  try {
    const raw = localStorage.getItem(DEC31_LS_KEY);
    if (raw) {
      const arr = JSON.parse(raw);
      if (Array.isArray(arr)) {
        const li = arr.length - 1 - index;
        let at = (li >= 0 && arr[li] === target) ? li : arr.lastIndexOf(target);
        if (at < 0) at = arr.indexOf(target);
        if (at >= 0) arr.splice(at, 1);
        if (arr.length) localStorage.setItem(DEC31_LS_KEY, JSON.stringify(arr));
        else localStorage.removeItem(DEC31_LS_KEY);
      }
    }
  } catch (e) { /* ignore */ }
  return dec31IdbDelete(target, index).then(() => true, () => true);
}

function dec31DeleteLightboxPhoto() {
  if (dec31.deleting) return;
  if (!calState.lbOpen || !calState.lbMonth) return;
  if (!(calState.lbMonth.month === 12 && calState.lbDay === 31)) return;
  const item = calState.lbItems[calState.lbIndex];
  if (!item || !item.dec31 || !dec31Valid(item.hi)) return;
  let yes = false;
  try { yes = window.confirm("이 사진을 삭제할까요?"); } catch (e) { yes = false; }
  if (!yes) return;
  const idx = calState.lbIndex;
  const pi = dec31.photos[idx] === item.hi ? idx : dec31.photos.findIndex((u) => u === item.hi);
  if (pi < 0) return;
  dec31.deleting = true;
  const done = () => {
    calState.lbItems = dec31Items();
    if (!calState.lbItems.length) {
      closeLightbox();
      updateDec31Cell(false);
    } else {
      calState.lbIndex = Math.max(0, Math.min(calState.lbItems.length - 1, idx));
      renderLightbox();
      updateDec31Cell(false);
    }
    dec31.deleting = false;
  };
  dec31DeleteAt(pi).then(done, done);
}

/* V48 (#45202): the camera is gone. The 12/31 cell only shows what is already saved in this
   browser (IndexedDB `bong-joo-dec31-photos` / localStorage fallback, read exactly as before):
   with saved photos it is the normal photo cell (newest thumb + pink heart + count badge,
   tap -> standard lightbox); with none it is a plain date cell with the calendar heart policy
   (12/31 is a heart day) and tapping does nothing — no camera icon, no camera modal. */
function buildDec31Cell(m) {
  const items = dec31Items();
  const hearts = m.hearts || [];
  const heart = items.length > 0 || hearts.indexOf(31) >= 0;
  return calCell(m, 31, heart, items);
}

function dec31ActiveCell() {
  const months = calMonths();
  const mi = months.findIndex((mm) => mm.month === 12);
  const slide = document.querySelectorAll("#calBoard .cal-slide")[mi];
  return slide ? slide.querySelector('.cal-cell[data-day="31"]') : null;
}

function updateDec31Cell(pop) {
  const months = calMonths();
  const mi = months.findIndex((mm) => mm.month === 12);
  if (mi < 0) return null;
  const slide = document.querySelectorAll("#calBoard .cal-slide")[mi];
  if (!slide) return null;
  const old = slide.querySelector('.cal-cell[data-day="31"]');
  if (!old) return null;
  const fresh = buildDec31Cell(months[mi]);
  if (pop) {
    fresh.classList.add("is-popping");
    setTimeout(() => fresh.classList.remove("is-popping"), 900);
  }
  old.replaceWith(fresh);
  return fresh;
}

/* ---------- V19 camera modal ---------- */
function dec31SetMsg(show, text) {
  const msg = $("#dcMsg");
  if (!msg) return;
  if (text) msg.textContent = text;
  msg.hidden = !show;
}

function dec31StopStream() {
  const s = dec31.stream;
  dec31.stream = null;
  if (s) { try { s.getTracks().forEach((t) => t.stop()); } catch (e) { /* ignore */ } }
  const v = $("#dcVideo");
  if (v) {
    try { v.pause(); } catch (e) { /* ignore */ }
    try { v.srcObject = null; } catch (e) { /* ignore */ }
  }
}

function dec31StartStream() {
  const vf = $("#dcViewfinder"), v = $("#dcVideo"), shutter = $("#dcShutter");
  if (!vf || !v) return Promise.resolve(false);
  dec31StopStream();
  dec31SetMsg(false);
  if (shutter) shutter.disabled = true;
  vf.classList.toggle("is-selfie", dec31.facing === "user");
  if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
    dec31SetMsg(true, "카메라 권한을 허용해 주세요");
    return Promise.resolve(false);
  }
  return navigator.mediaDevices.getUserMedia({
    audio: false,
    video: { facingMode: { ideal: dec31.facing }, width: { ideal: 1280 }, height: { ideal: 1280 } },
  }).then((stream) => {
    if (!dec31.camOpen) { try { stream.getTracks().forEach((t) => t.stop()); } catch (e) { /* ignore */ } return false; }
    dec31.stream = stream;
    v.srcObject = stream;
    v.muted = true;
    v.playsInline = true;
    try { const p = v.play(); if (p && p.then) p.catch(() => {}); } catch (e) { /* ignore */ }
    dec31SetMsg(false);
    if (shutter) shutter.disabled = false;
    return true;
  }).catch(() => {
    dec31.stream = null;
    dec31SetMsg(true, "카메라 권한을 허용해 주세요");
    if (shutter) shutter.disabled = true;
    return false;
  });
}

function openDec31Camera() {
  const cam = $("#dec31Cam");
  if (!cam || dec31.camOpen) return;
  dec31.camOpen = true;
  dec31.busy = false;
  dec31.facing = "user";
  const vf = $("#dcViewfinder"), shutter = $("#dcShutter");
  if (vf) vf.classList.add("is-selfie");
  if (shutter) shutter.disabled = true;
  dec31SetMsg(false);
  cam.classList.remove("is-leaving");
  cam.hidden = false;
  requestAnimationFrame(() => { if (dec31.camOpen) cam.classList.add("is-open"); });
  dec31StartStream();
}

function dec31CloseCamera() {
  const cam = $("#dec31Cam");
  dec31.camOpen = false;
  dec31.busy = false;
  dec31StopStream();
  if (cam) {
    cam.classList.remove("is-open", "is-leaving");
    cam.hidden = true;
  }
  const vf = $("#dcViewfinder");
  if (vf) vf.classList.remove("is-selfie");
  dec31SetMsg(false);
}

function dec31Flip() {
  if (!dec31.camOpen || dec31.busy) return;
  dec31.facing = dec31.facing === "user" ? "environment" : "user";
  dec31StartStream();
}

function dec31Flash() {
  const fl = $("#dcFlash");
  if (!fl) return;
  fl.classList.remove("is-firing");
  void fl.offsetWidth;
  fl.classList.add("is-firing");
}

function dec31Capture(video) {
  const vf = $("#dcViewfinder");
  const vw = video.videoWidth || 640, vh = video.videoHeight || 480;
  let cw = vw, ch = vh, sx = 0, sy = 0;
  if (vf) {
    const br = vf.getBoundingClientRect();
    const ar = br.height > 0 ? br.width / br.height : vw / vh;
    if (ar < vw / vh) { cw = Math.round(vh * ar); sx = Math.round((vw - cw) / 2); }
    else { ch = Math.round(vw / ar); sy = Math.round((vh - ch) / 2); }
  }
  const outW = Math.min(cw, 1280);
  const outH = Math.max(1, Math.round(outW * ch / cw));
  const canvas = document.createElement("canvas");
  canvas.width = outW;
  canvas.height = outH;
  const ctx = canvas.getContext("2d");
  try { ctx.filter = "saturate(1.04) contrast(1.02) brightness(1.01) sepia(0.06)"; } catch (e) { /* ignore */ }
  if (dec31.facing === "user") {
    // selfie preview is mirrored (scaleX(-1)); capture the same mirrored frame
    ctx.translate(outW, 0);
    ctx.scale(-1, 1);
  }
  ctx.drawImage(video, sx, sy, cw, ch, 0, 0, outW, outH);
  return canvas.toDataURL("image/jpeg", 0.88);
}

function dec31FlyToCell(dataUrl) {
  return new Promise((resolve) => {
    const target = dec31ActiveCell();
    const vf = $("#dcViewfinder");
    if (!target || !vf) { resolve(); return; }
    const tr = target.getBoundingClientRect();
    const sr = vf.getBoundingClientRect();
    if (!tr.width || !tr.height) { resolve(); return; }
    const el = document.createElement("div");
    el.className = "dec31-fly";
    const img = document.createElement("img");
    img.src = dataUrl;
    img.alt = "";
    img.draggable = false;
    el.appendChild(img);
    el.style.left = tr.left + "px";
    el.style.top = tr.top + "px";
    el.style.width = tr.width + "px";
    el.style.height = tr.height + "px";
    el.style.borderRadius = getComputedStyle(target).borderRadius;
    document.body.appendChild(el);
    dec31.fly = el;
    const aspect = tr.width / tr.height;
    const startH = Math.min(sr.height * 0.62, 430);
    const startW = startH * aspect;
    const scale = Math.min(startW / tr.width, startH / tr.height);
    const dx = (sr.left + sr.width / 2) - (tr.left + tr.width / 2);
    const dy = (sr.top + sr.height / 2) - (tr.top + tr.height / 2);
    let done = false;
    const finish = () => {
      if (done) return;
      done = true;
      try { el.remove(); } catch (e) { /* ignore */ }
      if (dec31.fly === el) dec31.fly = null;
      resolve();
    };
    try {
      const anim = el.animate(
        [
          { transform: `translate(${dx}px, ${dy}px) scale(${scale})`, opacity: 1 },
          { transform: "translate(0px, 0px) scale(1)", opacity: 1 },
        ],
        { duration: 560, easing: "cubic-bezier(0.22, 1, 0.36, 1)", fill: "forwards" }
      );
      anim.onfinish = finish;
      anim.oncancel = finish;
      setTimeout(finish, 900);
    } catch (e) { finish(); }
  });
}

async function dec31CommitCapture(dataUrl) {
  dec31.photos.unshift(dataUrl);
  const persistP = dec31Persist(dataUrl);
  const cam = $("#dec31Cam");
  if (cam && dec31.camOpen) cam.classList.add("is-leaving");
  const flyP = dec31FlyToCell(dataUrl);
  const persisted = await persistP;
  await flyP;
  dec31CloseCamera();
  updateDec31Cell(true);
  return persisted;
}

async function dec31Shutter() {
  if (dec31.busy || !dec31.camOpen) return;
  const video = $("#dcVideo");
  if (!dec31.stream || !video || !video.videoWidth) return;
  dec31.busy = true;
  dec31Flash();
  // The flash overlay is DOM-only, so the video frame under it is untouched.
  await new Promise((r) => setTimeout(r, 90));
  let dataUrl = "";
  try { dataUrl = dec31Capture(video); } catch (e) { dataUrl = ""; }
  if (!dec31Valid(dataUrl)) { dec31.busy = false; return; }
  await dec31CommitCapture(dataUrl);
  dec31.busy = false;
}

// Test hook: run the exact same persist -> fly-into-12/31 -> pop-in pipeline with a
// supplied data URL (no camera needed). Never ships a photo: nothing is stored in assets.
window.__bongDec31MockSnap = (dataUrl) => {
  if (!dec31Valid(dataUrl)) return Promise.resolve(false);
  if (dec31.busy) return Promise.resolve(false);
  dec31.busy = true;
  const run = (async () => {
    if (dec31.camOpen) {
      dec31Flash();
      await new Promise((r) => setTimeout(r, 90));
    }
    await dec31CommitCapture(dataUrl);
    dec31.busy = false;
    return true;
  })();
  return run;
};

function buildCalendar() {
  if (calState.built) return;
  const board = $("#calBoard"), tabs = $("#calTabs"), dots = $("#calDots");
  if (!board || !tabs || !dots) return;
  const months = calMonths();
  const year = calYear();
  board.innerHTML = "";
  tabs.innerHTML = "";
  dots.innerHTML = "";
  months.forEach((m, mi) => {
    const slide = document.createElement("div");
    slide.className = "cal-slide";
    slide.dataset.index = String(mi);
    slide.setAttribute("role", "group");
    slide.setAttribute("aria-label", m.title);
    const grid = document.createElement("div");
    grid.className = "cal-grid";
    const lead = (new Date(year, m.month - 1, 1).getDay() + 6) % 7; // Monday first
    const total = new Date(year, m.month, 0).getDate();
    const hearts = new Set(m.hearts || []);
    const days = m.days || {};
    for (let i = 0; i < lead; i++) grid.appendChild(calBlankCell());
    for (let d = 1; d <= total; d++) {
      if (year === 2026 && m.month === 12 && d === 31) grid.appendChild(buildDec31Cell(m));
      else grid.appendChild(calCell(m, d, hearts.has(d), days[d] || []));
    }
    const tail = (7 - ((lead + total) % 7)) % 7;
    for (let i = 0; i < tail; i++) grid.appendChild(calBlankCell());
    slide.appendChild(grid);
    board.appendChild(slide);

    // V13: big month tab (9 10 11 12) — the only way to change month
    const tab = document.createElement("button");
    tab.type = "button";
    tab.className = "cal-tab";
    tab.dataset.index = String(mi);
    tab.textContent = String(m.month);
    tab.setAttribute("aria-label", m.title);
    tab.addEventListener("click", () => setCalMonth(mi));
    tabs.appendChild(tab);

    // V13: display-only current-month dot (not a button, no click/swipe)
    const dot = document.createElement("span");
    dot.className = "cal-dot";
    dot.dataset.index = String(mi);
    dots.appendChild(dot);
  });
  calState.built = true;
  setCalMonth(0);
}

function setCalMonth(i) {
  const months = calMonths();
  if (!months.length) return;
  i = Math.max(0, Math.min(months.length - 1, i));
  calState.index = i;
  const m = months[i];
  const title = $("#calTitle");
  if (title) title.textContent = m.title;
  $$(".cal-slide", $("#calBoard")).forEach((el, k) => el.classList.toggle("is-active", k === i));
  $$(".cal-tab", $("#calTabs")).forEach((el, k) => {
    const on = k === i;
    el.classList.toggle("is-active", on);
    el.setAttribute("aria-pressed", on ? "true" : "false");
  });
  $$(".cal-dot", $("#calDots")).forEach((el, k) => el.classList.toggle("is-active", k === i));
}

/* ---------- V12 lightbox (kept in full: 9월 12일 1 / 7, swipe, video controls) ---------- */
function openLightbox(m, day, idx, itemsOverride) {
  const items = itemsOverride || (m.days || {})[day] || [];
  if (!items.length) return;
  const lb = $("#calLightbox");
  if (!lb) return;
  calState.lbOpen = true;
  calState.lbMonth = m;
  calState.lbDay = day;
  calState.lbItems = items;
  calState.lbIndex = Math.max(0, Math.min(items.length - 1, idx || 0));
  const isDec31 = m.month === 12 && day === 31;
  const camBtn = $("#calLbCam");
  if (camBtn) camBtn.hidden = !isDec31;
  const delBtn = $("#calLbDel");
  if (delBtn) delBtn.hidden = !isDec31;
  const tools = document.querySelector(".cal-lb-tools");
  if (tools) tools.hidden = !isDec31;
  lb.hidden = false;
  requestAnimationFrame(() => { if (calState.lbOpen) lb.classList.add("is-open"); });
  renderLightbox();
}

function stopLightboxVideo() {
  const v = calState.lbVideo;
  if (!v) return;
  try { v.pause(); } catch (e) { /* ignore */ }
  try { v.currentTime = 0; } catch (e) { /* ignore */ }
  calState.lbVideo = null;
}

function renderLightbox() {
  const stage = $("#calLbStage"), count = $("#calLbCount"), dots = $("#calLbDots");
  const prev = $("#calLbPrev"), next = $("#calLbNext");
  if (!stage) return;
  stopLightboxVideo();
  const items = calState.lbItems, i = calState.lbIndex, n = items.length;
  const it = items[i];
  stage.innerHTML = "";
  if (it.type === "video") {
    const v = document.createElement("video");
    v.className = "cal-lb-video";
    v.src = it.src;
    if (it.poster) v.poster = it.poster;
    v.controls = true;
    // V15 fix: calendar videos must NEVER pause the background music on iOS — muted +
    // defaultMuted + playsinline/webkit-playsinline keep the audio session with the music
    // (the two calendar mp4s also ship without an audio track, -an).
    v.muted = true;
    v.defaultMuted = true;
    v.setAttribute("muted", "");
    v.volume = 0;
    v.playsInline = true;
    v.setAttribute("playsinline", "");
    v.setAttribute("webkit-playsinline", "");
    v.setAttribute("x-webkit-airplay", "deny");
    v.preload = "metadata";
    stage.appendChild(v);
    calState.lbVideo = v;
    try {
      const p = v.play();
      if (p && typeof p.then === "function") p.catch(() => {});
    } catch (e) { /* ignore */ }
  } else {
    const img = document.createElement("img");
    img.className = "cal-lb-img";
    img.src = it.hi;
    img.alt = "";
    img.draggable = false;
    stage.appendChild(img);
  }
  // V25: compact dark popup card header — date (2026.12.24) left, counter (1 / 2) right
  const dateEl = $("#calLbDate");
  if (dateEl) {
    const key = String(calState.lbMonth.key || "").replace("-", ".");
    dateEl.textContent = key + "." + String(calState.lbDay).padStart(2, "0");
  }
  if (count) count.textContent = (i + 1) + " / " + n;
  if (dots) {
    dots.innerHTML = "";
    for (let k = 0; k < n; k++) {
      const d = document.createElement("span");
      d.className = "cal-lb-dot" + (k === i ? " is-active" : "");
      dots.appendChild(d);
    }
  }
  const multi = n > 1;
  if (prev) { prev.hidden = !multi; prev.disabled = !multi || i === 0; }
  if (next) { next.hidden = !multi; next.disabled = !multi || i === n - 1; }
}

function stepLightbox(delta) {
  if (!calState.lbOpen) return;
  const n = calState.lbItems.length;
  const ni = calState.lbIndex + delta;
  if (ni < 0 || ni >= n) return;
  calState.lbIndex = ni;
  renderLightbox();
}

function closeLightbox() {
  const lb = $("#calLightbox");
  if (!lb || lb.hidden) return;
  stopLightboxVideo();
  lb.classList.remove("is-open");
  lb.hidden = true;
  calState.lbOpen = false;
  calState.lbMonth = null;
  calState.lbItems = [];
  calState.lbIndex = 0;
  calState.lbDay = 0;
  const camBtn = $("#calLbCam");
  if (camBtn) camBtn.hidden = true;
  const delBtn = $("#calLbDel");
  if (delBtn) delBtn.hidden = true;
  const tools = document.querySelector(".cal-lb-tools");
  if (tools) tools.hidden = true;
  const stage = $("#calLbStage");
  if (stage) stage.innerHTML = "";
}

function initCalendar() {
  buildCalendar();
  const lb = $("#calLightbox"), stage = $("#calLbStage");
  const close = $("#calLbClose"), prev = $("#calLbPrev"), next = $("#calLbNext");
  if (close) close.addEventListener("click", () => closeLightbox());
  if (prev) prev.addEventListener("click", () => stepLightbox(-1));
  if (next) next.addEventListener("click", () => stepLightbox(1));
  // V48 (#45202): the lightbox camera / delete buttons are removed from the markup, so the
  // 12/31 lightbox is a plain viewer (saved photos are never one tap away from deletion).
  // Load any photos saved in this browser (IndexedDB `bong-joo-dec31-photos`, localStorage fallback).
  dec31.loading = dec31Load().then(() => { if (dec31.photos.length) updateDec31Cell(false); });
  if (lb) {
    lb.addEventListener("click", (e) => {
      // a swipe on the stage re-renders the media and ends with a click on the stage itself:
      // that click must not close the lightbox
      if (performance.now() - calState.lbSwipedAt < 420) return;
      if (e.target === lb) closeLightbox();
    });
  }
  if (stage) {
    let sx = 0, sy = 0, pid = null;
    stage.addEventListener("pointerdown", (e) => {
      if (!calState.lbOpen) return;
      if (e.target && e.target.tagName === "VIDEO") return;
      sx = e.clientX; sy = e.clientY; pid = e.pointerId;
    });
    stage.addEventListener("pointerup", (e) => {
      if (!calState.lbOpen || pid === null) return;
      const dx = e.clientX - sx, dy = e.clientY - sy;
      pid = null;
      if (Math.abs(dx) > 44 && Math.abs(dx) > Math.abs(dy) * 1.2) {
        calState.lbSwipedAt = performance.now();
        stepLightbox(dx < 0 ? 1 : -1);
      }
    });
    stage.addEventListener("pointercancel", () => { pid = null; });
  }
  window.addEventListener("keydown", (e) => {
    if (!calState.lbOpen) return;
    if (e.key === "Escape") { e.preventDefault(); closeLightbox(); }
    else if (e.key === "ArrowRight") { e.preventDefault(); stepLightbox(1); }
    else if (e.key === "ArrowLeft") { e.preventDefault(); stepLightbox(-1); }
  });
  // V26: smooth horizontal swipe on the calendar grid (#calBoard) — swipe left goes to the next
  // month (9 -> 10 -> 11 -> 12), swipe right goes back (12 -> 11 -> 10 -> 9). Vertical-dominant
  // gestures (|dy| > |dx|) are left to the section scroll; short drags (< 55px) and swipes while
  // the lightbox or the 12/31 camera modal is open are ignored.
  const calBoard = $("#calBoard");
  if (calBoard) {
    let csx = 0, csy = 0, cpid = null;
    calBoard.addEventListener("touchstart", (e) => {
      if (calState.lbOpen || dec31.camOpen) { cpid = null; return; }
      const t = e.changedTouches && e.changedTouches[0];
      if (!t) return;
      cpid = t.identifier; csx = t.clientX; csy = t.clientY;
    }, { passive: true });
    calBoard.addEventListener("touchend", (e) => {
      if (cpid === null || calState.lbOpen || dec31.camOpen) { cpid = null; return; }
      const list = e.changedTouches || [];
      let t = null;
      for (let i = 0; i < list.length; i++) if (list[i].identifier === cpid) { t = list[i]; break; }
      if (!t) t = list[0] || null;
      cpid = null;
      if (!t) return;
      const dx = t.clientX - csx, dy = t.clientY - csy;
      if (Math.abs(dy) > Math.abs(dx)) return;
      if (Math.abs(dx) < CAL_SWIPE_PX) return;
      setCalMonth(calState.index + (dx < 0 ? 1 : -1));
    }, { passive: true });
    calBoard.addEventListener("touchcancel", () => { cpid = null; }, { passive: true });
  }
}

/* =========================================================
   FILM LENGTH COUNTER (35mm, 24fps, 19mm per frame = 0.456 m/s)
   ========================================================= */
function initKmCounter() {
  const startMs = Date.parse(DATA.meta.startISO);
  const speed = DATA.meta.filmSpeedMps;
  const el = $("#kmCounter");
  if (!el) return;

  const tick = () => {
    const sec = Math.max(0, (Date.now() - startMs) / 1000);
    const km = (sec * speed) / 1000;
    el.textContent = km.toLocaleString("en-US", { minimumFractionDigits: 1, maximumFractionDigits: 1 }) + " km";
  };

  tick();
  setInterval(tick, 1000);
  document.addEventListener("visibilitychange", () => { if (!document.hidden) tick(); });
}

/* =========================================================
   PIN: TORN PAPER WINDOW (no visible boxes / dots / prompts)
   ========================================================= */
function setupPinWindow() {
  const torn = $("#tornWindow");
  const input = $("#pinInput");
  const writing = $("#pinWriting");
  if (!torn || !input || !writing) return;

  let entered = "";
  let busy = false;

  const focusInput = () => {
    if (state.unlocked) return;
    try { input.focus({ preventScroll: true }); } catch (e) { input.focus(); }
  };

  const clearWriting = () => {
    entered = "";
    input.value = "";
    writing.textContent = "";
  };

  const reject = () => {
    busy = true;
    state.pinBusy = true;
    torn.classList.remove("shake");
    void torn.offsetWidth;
    torn.classList.add("shake");
    setTimeout(() => {
      torn.classList.remove("shake");
      clearWriting();
      busy = false;
      state.pinBusy = false;
      if (!state.unlocked) focusInput();
    }, 440);
  };

  const unlockFromPin = () => {
    if (state.unlocked) return;
    state.unlocked = true;
    state.entering = true;
    state.pinBusy = true;
    busy = true;

    try { sessionStorage.setItem(STORAGE_PREFIX + "unlocked", "1"); } catch (e) { /* ignore */ }
    try { input.blur(); } catch (e) { /* ignore */ }
    input.value = "";
    input.disabled = true;
    input.setAttribute("aria-hidden", "true");
    input.tabIndex = -1;
    torn.classList.add("is-gone");
    torn.setAttribute("aria-hidden", "true");

    // MUST stay synchronous inside the input gesture for iOS/iPadOS audio autoplay.
    // V48: the BGM already starts on the first gesture / load; this makes sure it is playing.
    primeOpeningAudio();
    updateAudioUI();

    // V48: no 6-second hold — just a 0.3s confirmation beat, then the cards deal in.
    clearTimeout(state.menuTimer);
    state.menuTimer = setTimeout(() => {
      state.entering = false;
      state.pinBusy = false;
      if (state.unlocked && state.view === "cassette") enterMenu(true);
    }, UNLOCK_HOLD_MS);
  };

  const setValue = (v) => {
    if (busy || state.unlocked) return;
    entered = String(v).replace(/[^0-9]/g, "").slice(0, 4);
    if (input.value !== entered) input.value = entered;
    writing.textContent = entered;
    if (entered.length === 4) {
      if (matchPin(entered)) unlockFromPin();
      else reject();
    }
  };

  // Tapping anywhere on the torn paper focuses the invisible numeric input.
  torn.addEventListener("pointerdown", (e) => {
    if (state.unlocked) return;
    if (e.target !== input) focusInput();
  });
  torn.addEventListener("click", () => { if (!state.unlocked) focusInput(); });
  input.addEventListener("input", () => { if (!state.unlocked) setValue(input.value); });

  // Hardware keyboard digits + Backspace (desktop / iPad keyboard)
  window.addEventListener("keydown", (e) => {
    if (state.unlocked || state.pinBusy) return;
    if (e.metaKey || e.ctrlKey || e.altKey) return;
    if (e.key >= "0" && e.key <= "9") {
      e.preventDefault();
      setValue(entered + e.key);
      focusInput();
    } else if (e.key === "Backspace") {
      e.preventDefault();
      setValue(entered.slice(0, -1));
      focusInput();
    } else if (e.key === "Enter") {
      focusInput();
    }
  });

  writing.textContent = "";
}

/* =========================================================
   SERVICE WORKER
   ========================================================= */
function registerServiceWorker() {
  if (!("serviceWorker" in navigator)) return;
  if (!location.protocol.startsWith("http")) return;
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("./sw.js").catch(() => { /* offline or unsupported */ });
  });
}

/* =========================================================
   V22: SECTION 5 — FILM LOG (vintage Netflix-style movie showcase)
   CINEMA (4 films) + HOME (3 films). Cards + detail modal are rendered from
   window.MOVIES_DATA. V23: hero banner is Look Back (룩백).
   BONG's star rating is saved in localStorage under bong-joo-movie-ratings-v1;
   the two 곽기봉 director films cannot be rated (감독님은 별점을 남기실 수 없어요.).
   ========================================================= */
window.MOVIES_DATA = [
  // ---- CINEMA (4 films, chronological) ----
  // V25: the modal shows the verified ORIGINAL titles (no translated English titles):
  // Obsession / どうすればよかったか？ / ルックバック / La La Land / SHADOWER /
  // ぼくは明日、昨日のきみとデートする / New Kids in Town (KMDb official English title)
  {
    id: "obsession", group: "cinema", title: "옵세션", en: "Obsession",
    watched: "2026.09.11", badge: "09.11",
    release: "2026.09.02 개봉", runtime: "109분", grade: "청소년관람불가", genre: "미국 / 공포, 로맨스",
    director: "커리 바커", cast: "마이클 존스턴, 인디 네버레티",
    synopsis: "'니키'를 짝사랑하던 '베어'는 골동품 상점에서 구입한 '원 위시 윌로우'에 니키가 자신을 가장 사랑하게 해달라고 소원을 빈다. 그날 밤 두 사람은 연인이 되지만 벗어날 수 없는 끔찍한 일과 마주하게 되는데...",
    jooRating: 3.5, bongCanRate: true,
    poster: "./assets/movies/obsession.jpg", heroPos: "50% 32%",
  },
  {
    id: "how", group: "cinema", title: "어떻게 해야 했을까?", en: "どうすればよかったか？",
    watched: "2026.09.19", badge: "09.19",
    release: "2026.07.29 개봉", runtime: "101분", grade: "12세이상관람가", genre: "일본 / 다큐멘터리",
    director: "후지노 토모아키", cast: "후지노 가족",
    synopsis: "스물넷, 다정하고 촉망받던 누나에게 조현병 증상이 나타난다. 부모님은 병원 대신 현관문에 자물쇠를 채우는 것을 택하고, 더는 외면할 수 없었던 남동생은 20여 년간의 침묵 속으로 카메라를 든다.",
    jooRating: 3.5, bongCanRate: true,  // V38 (#44078): JOO 3.0 -> 3.5
    poster: "./assets/movies/how.jpg", heroPos: "50% 100%",
  },
  {
    id: "lookback", group: "cinema", title: "룩백", en: "ルックバック",
    watched: "2026.10.18", badge: "10.18",
    release: "2026.10.08 개봉", runtime: "100분", grade: "전체관람가", genre: "일본 / 드라마",
    director: "고레에다 히로카즈", cast: "데구치 나츠키, 마키타 아쥬", original: "후지모토 타츠키",
    synopsis: "학교 신문에서 네컷 만화를 그리는 자신만만한 소녀 '후지노'와 그를 동경하지만 세상 밖이 두려워 방 안에 틀어박힌 외톨이 '쿄모토'. 만화가 세상의 전부였던 그 시절, 두 소녀의 사계절이 눈부신 색깔로 채워지기 시작한다.",
    jooRating: 4.5, bongCanRate: true,
    poster: "./assets/movies/lookback.jpg", heroPos: "50% 62%",
  },
  {
    id: "lalaland", group: "cinema", title: "라라랜드", en: "La La Land",
    watched: "2026.11.27", badge: "11.27",
    release: "2016 / 2026 재개봉", runtime: "127분", grade: "12세이상관람가", genre: "미국 / 뮤지컬, 로맨스",
    director: "데이미언 셔젤", cast: "라이언 고슬링, 엠마 스톤",
    synopsis: "꿈을 꾸는 사람들을 위한 별들의 도시 '비버리힐스'와 로스앤젤레스. 재즈 피아니스트 '세바스찬'과 배우 지망생 '미아'는 인생에서 가장 빛나는 순간 서로를 만나 각자의 꿈과 사랑을 노래한다.",
    jooRating: 3.5, bongCanRate: true,
    poster: "./assets/movies/lalaland.jpg", heroPos: "50% 24%",
  },
  // ---- HOME (3 films, chronological) ----
  {
    id: "friend", group: "home", title: "친구", en: "SHADOWER",
    watched: "2026.08.26", badge: "08.26",
    release: "단편", runtime: "20분", grade: "", genre: "대한민국 / 드라마",
    director: "곽기봉", cast: "황영국, 김준형",
    synopsis: "중학생 상규와 민선은 게임을 사러 시내에 나갔다가 고등학생들을 마주친다. 혼자만 돈을 뺏기고 집으로 돌아온 상규는 사촌 형에게 복수를 부탁한다.",
    jooRating: 5.0, bongCanRate: false, dirBadge: true, still: true,
    poster: "./assets/movies/friend-still.jpg", heroPos: "50% 50%",
  },
  {
    id: "tomorrow", group: "home", title: "나는 내일, 어제의 너와 만난다", en: "ぼくは明日、昨日のきみとデートする",
    watched: "2026.09.26", badge: "09.26",
    release: "2017.10.12 개봉", runtime: "110분", grade: "12세이상관람가", genre: "일본 / 멜로, 로맨스, 판타지",
    director: "미키 타카히로", cast: "후쿠시 소타, 고마츠 나나",
    synopsis: "스무 살 '타카토시'는 지하철에서 만난 '에미'에게 첫눈에 반한다. 서로 반대로 흐르는 시간 속에서 두 사람에게 허락된 시간은 오직 30일뿐이다.",
    jooRating: 3.0, bongCanRate: true,
    poster: "./assets/movies/tomorrow.jpg", heroPos: "50% 62%",
  },
  {
    id: "newkids", group: "home", title: "뉴키즈 인 타운", en: "New Kids in Town",
    watched: "2026.11.13", badge: "11.13",
    release: "2012", runtime: "93분", grade: "", genre: "대한민국 / 드라마, 코미디",
    director: "곽기봉", cast: "김영우, 박예영, 조미숙, 남신우, 한기태",
    synopsis: "여자 친구 보영을 따라 농촌 전도활동에 나선 무신론자 인호는 구제역 확산으로 마을에 발이 묶이고, 청년 풍물패와 함께 잊을 수 없는 6박 7일을 겪게 된다.",
    jooRating: 5.0, bongCanRate: false, dirBadge: true,  // V38 (#44078): JOO 4.5 -> 5.0
    poster: "./assets/movies/newkids.jpg", heroPos: "50% 92%",
  },
];

const MOVIE_RATINGS_KEY = "bong-joo-movie-ratings-v1";
/* V38 (#44078): one-time cleanup of the user's Obsession test BONG rating. On the first V38
   load the stored ratings map loses its "obsession" entry and the guard flag is set to "1", so
   the test star is wiped once while every rating entered afterwards is kept normally. */
const MOVIE_RESET_V38_KEY = "bong_movie_reset_v38_obs";
const movieState = { open: false, id: null, focusRating: false, lastScore: null };

function mmEsc(s) {
  return String(s == null ? "" : s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", "\"": "&quot;" }[c]));
}
function movieById(id) { return (window.MOVIES_DATA || []).find((m) => m.id === id) || null; }
function fmtScore(n) { return (Math.round(Number(n) * 10) / 10).toFixed(1); }

function getBongRatings() {
  try {
    const raw = localStorage.getItem(MOVIE_RATINGS_KEY);
    const o = raw ? JSON.parse(raw) : {};
    return o && typeof o === "object" ? o : {};
  } catch (e) { return {}; }
}
function saveBongRating(id, score) {
  const all = getBongRatings();
  if (Number(score) > 0) all[id] = Number(score);
  else delete all[id];
  try {
    if (Object.keys(all).length) localStorage.setItem(MOVIE_RATINGS_KEY, JSON.stringify(all));
    else localStorage.removeItem(MOVIE_RATINGS_KEY);
  } catch (e) { /* ignore */ }
  return all;
}

function movieMigrateV38() {
  try {
    if (localStorage.getItem(MOVIE_RESET_V38_KEY) === "1") return;
    const all = getBongRatings();
    if (Object.prototype.hasOwnProperty.call(all, "obsession")) {
      delete all.obsession;
      if (Object.keys(all).length) localStorage.setItem(MOVIE_RATINGS_KEY, JSON.stringify(all));
      else localStorage.removeItem(MOVIE_RATINGS_KEY);
    }
    localStorage.setItem(MOVIE_RESET_V38_KEY, "1");
  } catch (e) { /* ignore */ }
}

const MM_STAR_PATH = "M12 2.4l2.95 6.02 6.6.96-4.78 4.66 1.13 6.62L12 17.56l-5.9 3.1 1.13-6.62L2.45 9.38l6.6-.96L12 2.4Z";
function mmStarHtml(pct, cls) {
  return `<span class="${cls}"><svg class="mm-star-off" viewBox="0 0 24 24" aria-hidden="true"><path d="${MM_STAR_PATH}"/></svg>` +
    `<span class="mm-star-on" style="width:${pct}%"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="${MM_STAR_PATH}"/></svg></span></span>`;
}
function mmStarsHtml(score) {
  let h = "";
  for (let i = 1; i <= 5; i++) {
    const pct = Math.round(Math.max(0, Math.min(1, score - (i - 1))) * 100);
    h += mmStarHtml(pct, "mm-star");
  }
  return h;
}
function mmPickerHtml(score) {
  let h = "";
  for (let i = 1; i <= 5; i++) {
    const pct = Math.round(Math.max(0, Math.min(1, (score || 0) - (i - 1))) * 100);
    h += `<button class="mm-star-btn" type="button" data-star="${i}" aria-label="별 ${i}개 (왼쪽 절반 ${i - 0.5}점, 오른쪽 절반 ${i}점)">${mmStarHtml(pct, "mm-star-wrap")}</button>`;
  }
  return h;
}

/* V38 (#44078): poster card score. Before BONG rates, the card shows JOO's rating alone; once
   BONG has rated (bongRating > 0) it shows their live average, rounded to 1 decimal. */
function movieCardScore(m) {
  const ratings = getBongRatings();
  const bong = typeof ratings[m.id] === "number" ? ratings[m.id] : 0;
  if (bong > 0 && m.jooRating != null) return fmtScore((Number(m.jooRating) + bong) / 2);
  return fmtScore(m.jooRating);
}

/* repaint the poster card score of one movie (called right after BONG rates / clears it) */
function updateMovieCardScore(id) {
  const m = movieById(id);
  if (!m) return;
  const r = movieCardScore(m);
  document.querySelectorAll(`.mv-card[data-movie="${id}"] .mv-score`).forEach((el) => {
    el.textContent = "★ " + r;
    el.setAttribute("aria-label", "별점 " + r);
  });
}

function movieCardHtml(m) {
  const r = movieCardScore(m);
  const posterInner = m.still
    ? `<img class="mv-still-blur" src="${m.poster}" alt="" aria-hidden="true" draggable="false"><img class="mv-still" src="${m.poster}" alt="" draggable="false">`
    : `<img class="mv-poster-img" src="${m.poster}" alt="" draggable="false">`;
  return `<button class="mv-card" type="button" data-movie="${m.id}" aria-label="${mmEsc(m.title)} 상세 보기">` +
    `<div class="mv-poster${m.still ? " is-still" : ""}">` +
      posterInner +
      `<span class="mv-badge">${mmEsc(m.badge)}</span>` +
      (m.dirBadge ? `<span class="mv-dir">DIR. 곽기봉</span>` : ``) +
      `<span class="mv-score" aria-label="별점 ${r}">★ ${r}</span>` +
    `</div>` +
    `<div class="mv-name">${mmEsc(m.title)}</div>` +
    `<div class="mv-date">${mmEsc(m.watched)}</div>` +
  `</button>`;
}

function renderMovies() {
  const data = window.MOVIES_DATA || [];
  const cinema = data.filter((m) => m.group === "cinema");
  const home = data.filter((m) => m.group === "home");
  const cg = $("#mvCinemaGrid"), hg = $("#mvHomeGrid");
  if (cg) cg.innerHTML = cinema.map(movieCardHtml).join("");
  if (hg) hg.innerHTML = home.map(movieCardHtml).join("");
  const subC = $("#mvCinema .mv-sec-sub"), subH = $("#mvHome .mv-sec-sub");
  if (subC) subC.textContent = cinema.length + " FILMS";
  if (subH) subH.textContent = home.length + " FILMS";
}

function wireBongPicker(m) {
  const pick = $("#mmBongPick");
  if (!pick) return;
  const apply = (score) => {
    score = Math.max(0.5, Math.min(5, Math.round(score * 2) / 2));
    saveBongRating(m.id, score);
    updateMovieCardScore(m.id);
    pick.querySelectorAll(".mm-star-btn").forEach((b) => {
      const i = Number(b.dataset.star);
      const pct = Math.round(Math.max(0, Math.min(1, score - (i - 1))) * 100);
      const on = b.querySelector(".mm-star-on");
      if (on) on.style.width = pct + "%";
    });
    const chip = $("#mmBongChip"), val = $("#mmBongScore");
    if (chip) { chip.textContent = "★ " + fmtScore(score); chip.classList.add("is-rated"); }
    if (val) val.textContent = fmtScore(score) + " / 5.0";
    movieState.lastScore = score;
  };
  pick.addEventListener("click", (e) => {
    const btn = e.target.closest(".mm-star-btn");
    if (!btn) return;
    const i = Number(btn.dataset.star);
    let score = i;
    if (e.detail !== 0) {
      const r = btn.getBoundingClientRect();
      const ratio = r.width > 0 ? (e.clientX - r.left) / r.width : 0.75;
      score = ratio <= 0.5 ? i - 0.5 : i;
    }
    apply(score);
  });
}

function openMovieModal(id, opts) {
  const m = movieById(id);
  const modal = $("#movieModal"), card = $("#mmCard");
  if (!m || !modal || !card) return;
  movieState.focusRating = !!(opts && opts.focusRating);
  const ratings = getBongRatings();
  const bong = typeof ratings[m.id] === "number" ? ratings[m.id] : 0;

  const heroImg = m.still
    ? `<img class="mm-hero-blur" src="${m.poster}" alt="" aria-hidden="true"><img class="mm-hero-img is-still" src="${m.poster}" alt="">`
    : `<img class="mm-hero-img" src="${m.poster}" alt="" style="object-position:${m.heroPos || "50% 25%"}">`;
  const specs = [];
  if (m.grade) specs.push(`<span class="mm-pill">${mmEsc(m.grade)}</span>`);
  specs.push(`<span>${mmEsc(m.release)}</span>`, `<span>${mmEsc(m.runtime)}</span>`, `<span>${mmEsc(m.genre)}</span>`);
  const credits = [
    `<div class="mm-ck">감독</div><div class="mm-cv">${mmEsc(m.director)}</div>`,
    `<div class="mm-ck">출연</div><div class="mm-cv">${mmEsc(m.cast)}</div>`,
  ];
  if (m.original) credits.push(`<div class="mm-ck">원작</div><div class="mm-cv">${mmEsc(m.original)}</div>`);

  const bongBlock = m.bongCanRate
    ? `<div class="mm-rate-card is-interactive" id="mmBongCard">` +
        `<div class="mm-r-lbl"><span>BONG</span><span id="mmBongChip" class="${bong ? "is-rated" : ""}">${bong ? "★ " + fmtScore(bong) : "TAP TO RATE"}</span></div>` +
        `<div class="mm-pick" id="mmBongPick" role="group" aria-label="오빠 별점 남기기">${mmPickerHtml(bong)}</div>` +
        `<div class="mm-r-val" id="mmBongScore">${bong ? fmtScore(bong) + " / 5.0" : ""}</div>` +
      `</div>`
    : `<div class="mm-rate-card is-locked" id="mmBongCard">` +
        `<div class="mm-r-lbl"><span>BONG</span><span>DIRECTOR</span></div>` +
        `<p class="mm-r-note" id="mmBongNote">감독님은 별점을 남기실 수 없어요.</p>` +
      `</div>`;

  card.innerHTML =
    `<div class="mm-hero">` +
      heroImg +
      `<div class="mm-hero-grad" aria-hidden="true"></div>` +
      `<button id="mmClose" class="mm-close" type="button" aria-label="닫기">✕</button>` +
      `<div class="mm-title-box">` +
        `<div class="mm-kicker">${mmEsc(m.watched)} WATCHED</div>` +
        `<h3 class="mm-title">${mmEsc(m.title)} (${mmEsc(m.en)})</h3>` +
      `</div>` +
    `</div>` +
    `<div class="mm-body">` +
      `<div class="mm-specs">${specs.join("")}</div>` +
      `<p class="mm-plot">${mmEsc(m.synopsis)}</p>` +
      `<div class="mm-credits">${credits.join("")}</div>` +
      `<div class="mm-rate-grid">` +
        `<div class="mm-rate-card" id="mmJooCard">` +
          `<div class="mm-r-lbl"><span>JOO</span><span></span></div>` +
          `<div class="mm-stars" aria-label="현아 별점 ${fmtScore(m.jooRating)}">${mmStarsHtml(m.jooRating)}</div>` +
          `<div class="mm-r-val" id="mmJooScore">${fmtScore(m.jooRating)} / 5.0</div>` +
        `</div>` +
        bongBlock +
      `</div>` +
    `</div>`;

  modal.hidden = false;
  modal.classList.remove("is-open");
  void modal.offsetWidth;
  modal.classList.add("is-open");
  modal.setAttribute("aria-label", m.title + " 상세");
  modal.dataset.movie = m.id;
  movieState.open = true;
  movieState.id = m.id;

  const closeBtn = $("#mmClose");
  if (closeBtn) closeBtn.addEventListener("click", closeMovieModal);
  if (m.bongCanRate) wireBongPicker(m);
  else movieState.lastScore = null;

  if (movieState.focusRating && m.bongCanRate) {
    const bcard = $("#mmBongCard");
    if (bcard) {
      try { bcard.scrollIntoView({ block: "center", behavior: "auto" }); } catch (e) { try { bcard.scrollIntoView(); } catch (e2) {} }
      bcard.classList.add("is-focus");
      setTimeout(() => bcard.classList.remove("is-focus"), 1400);
    }
  }
  if (closeBtn) { try { closeBtn.focus({ preventScroll: true }); } catch (e) {} }
}

function closeMovieModal() {
  const modal = $("#movieModal");
  if (!modal || !movieState.open) return;
  modal.classList.remove("is-open");
  modal.hidden = true;
  movieState.open = false;
  movieState.id = null;
  movieState.focusRating = false;
}

function initMovies() {
  movieMigrateV38();
  renderMovies();
  const wrap = $("#moMovies");
  if (wrap) {
    wrap.addEventListener("click", (e) => {
      const card = e.target.closest(".mv-card");
      if (card) { openMovieModal(card.dataset.movie); return; }
      const heroBtn = e.target.closest("#mvHeroDetail, #mvHeroRate");
      if (heroBtn) openMovieModal("lookback", { focusRating: heroBtn.id === "mvHeroRate" });
    });
  }
  const modal = $("#movieModal");
  if (modal) {
    modal.addEventListener("click", (e) => {
      if (e.target === modal || e.target.id === "mmBackdrop") closeMovieModal();
    });
  }
  window.addEventListener("keydown", (e) => {
    if (movieState.open && e.key === "Escape") { e.preventDefault(); closeMovieModal(); }
  });
}

/* =========================================================
   V24/V25: Section 6 — the last message (2026.12.31)
   Default state: Kakao-style notification banner (#ltNotif) on matte black.
   Tapping it adds .is-letter on #moLetter -> the Digital Dark letter card (NOT a chatroom).
   #ltBack returns to the notification state.
   V25: the 2027 next button is gone — pulling/swiping up (or wheel-scrolling down) past
   the bottom of #moLetter returns to the hold'em card menu via closeToMenu(), in both states.
   ========================================================= */
const letterState = { open: false, exitAt: 0, wheelTimer: 0, wheelAcc: 0 };
const LETTER_EXIT_SWIPE_PX = 65;
const LETTER_EXIT_WHEEL_DELTA = 40;
const LETTER_EXIT_DEBOUNCE_MS = 260;

function setLetterOpen(open) {
  const sec = $("#moLetter");
  if (!sec) return;
  letterState.open = !!open;
  sec.classList.toggle("is-letter", letterState.open);
  const notifView = $("#ltNotifView"), letView = $("#ltLetterView");
  if (notifView) notifView.setAttribute("aria-hidden", letterState.open ? "true" : "false");
  if (letView) letView.setAttribute("aria-hidden", letterState.open ? "false" : "true");
  const notifBtn = $("#ltNotif"), backBtn = $("#ltBack");
  if (notifBtn) notifBtn.tabIndex = letterState.open ? -1 : 0;
  if (backBtn) backBtn.tabIndex = letterState.open ? 0 : -1;
  // V25: returning from the letter to the notification replays the "또용!" drop-down entrance
  if (!letterState.open && !state.cardBusy && state.view === "2026" && sec.classList.contains("is-in")) {
    sec.classList.remove("is-in");
    void sec.offsetWidth;
    sec.classList.add("is-in");
  }
}

function letterAtBottom() {
  const sc = $("#archiveScroll"), sec = $("#moLetter");
  if (!sc || !sec) return false;
  return sc.scrollTop + sc.clientHeight >= sc.scrollHeight - 6;
}

/* V25: return to the hold'em card deck menu when the user pulls up past the end of Section 6 */
function exitLetterToMenu() {
  if (state.view !== "2026" || state.cardBusy) return;
  const sec = $("#moLetter");
  if (!sec || !sec.classList.contains("is-in") || !letterAtBottom()) return;
  const now = performance.now();
  if (now - letterState.exitAt < 900) return;
  letterState.exitAt = now;
  clearTimeout(letterState.wheelTimer);
  letterState.wheelTimer = 0;
  letterState.wheelAcc = 0;
  closeToMenu();
}

function initLetter() {
  const sec = $("#moLetter");
  if (!sec) return;
  const sc = $("#archiveScroll");
  const notif = $("#ltNotif"), back = $("#ltBack");
  if (notif) notif.addEventListener("click", () => setLetterOpen(true));
  if (back) back.addEventListener("click", () => setLetterOpen(false));
  window.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && letterState.open && state.view === "2026") {
      e.preventDefault();
      setLetterOpen(false);
    }
  });

  // V25: pull/swipe up at (or past) the bottom of #moLetter -> back to the card deck menu.
  // Works in both the notification state and the open letter state.
  let tStartX = 0, tStartY = 0, tTracking = false, tStartAtBottom = false;
  sec.addEventListener("touchstart", (e) => {
    if (state.view !== "2026" || !e.touches || e.touches.length !== 1) { tTracking = false; return; }
    const t = e.touches[0];
    tStartX = t.clientX; tStartY = t.clientY;
    tStartAtBottom = sec.classList.contains("is-in") && letterAtBottom();
    tTracking = true;
  }, { passive: true });
  sec.addEventListener("touchend", (e) => {
    if (!tTracking) return;
    tTracking = false;
    const t = e.changedTouches && e.changedTouches[0];
    if (!t || !tStartAtBottom) return;
    const dx = t.clientX - tStartX, dy = t.clientY - tStartY;
    if (dy <= -LETTER_EXIT_SWIPE_PX && Math.abs(dx) <= 80) exitLetterToMenu();
  }, { passive: true });
  sec.addEventListener("touchcancel", () => { tTracking = false; }, { passive: true });

  if (sc) {
    sc.addEventListener("wheel", (e) => {
      if (state.view !== "2026" || e.deltaY <= LETTER_EXIT_WHEEL_DELTA) return;
      if (!sec.classList.contains("is-in") || !letterAtBottom()) return;
      letterState.wheelAcc += e.deltaY;
      clearTimeout(letterState.wheelTimer);
      letterState.wheelTimer = setTimeout(() => {
        letterState.wheelTimer = 0;
        const enough = letterState.wheelAcc > LETTER_EXIT_WHEEL_DELTA;
        letterState.wheelAcc = 0;
        if (enough) exitLetterToMenu();
      }, LETTER_EXIT_DEBOUNCE_MS);
    }, { passive: true });
  }
  setLetterOpen(false);
}

/* =========================================================
   V27/V28: 2027 BUCKET LIST — VINTAGE HOLD'EM TABLE
   Approved mockups: work/bong-event-design/holdem2027/mockup-final-table-v3.png
   and mockup-final-10c-open-v2.png, with the #42570 color update (bottom J chip =
   deeper vintage oxblood burgundy #6E1B22). V29 (#42765): burgundy row icon only on
   COUPLE ♥; JOO ♦ row icon back to cream #efe6d5 (BONG ♣ cream as before).
   V28: header = "2027 BUCKET LIST"; chip-bar centre = "EACH +5 / COUPLE +10";
   BONG ♣ / JOO ♦ / COUPLE ♥ (#42710); J/Q rank glyphs shortened so they clear the
   suit pip (#42651).
   V29 (#42779): (1) every entry deals all 15 cards face-down — completed flags and
   chips persist in localStorage bong-joo-2027-holdem, the face-up flipped state does not;
   (4) silky 60fps GPU dealer throw — every card and burn card starts completely
   off-screen above the stage, animating only translate3d + rotate (no box-shadow
   keyframes), 120ms stagger, 660ms cubic-bezier(0.16, 1, 0.3, 1).
   V30 (#42813): the BONG 10♣ "책 10권 읽기" sample cutout is removed — all 15 cards
   use the same blank aged-cream vintage front (CSS letterpress index + hairline frame).
   - 15 cards: 3 rows (BONG club / JOO diamond / COUPLE heart) x 5 ranks 10 J Q K A.
   - Sequential deal whenever #view2027 opens: row 1 -> row 2 -> row 3, each row in
     authentic Texas Hold'em order: burn 1 -> flop 3 -> burn 1 -> turn -> burn 1 -> river.
   - 1st tap flips a card (3D rotateY 180deg); 2nd tap on a flipped card opens the zoomed modal.
   - 완료 marks the card done: BONG row +5 BONG, JOO row +5 JOO, COUPLE row +10 BOTH.
   - 취소 unmarks a completed card (chips deducted) or simply closes the modal.
   ========================================================= */
const HOLDEM_LS_KEY = "bong-joo-2027-holdem";
// V29 (#42779): overlapping 120ms stagger + 660ms flight; the card animation itself is
// transform-only (translate3d + rotate, cubic-bezier(0.16, 1, 0.3, 1)) in styles.css.
// Fresh entry from the 2027 card: 480 + 23*120 + 660 = 3900ms; replay: 3420ms.
const HOLDEM_DEAL_STAGGER_MS = 120;
const HOLDEM_DEAL_ANIM_MS = 660;
const HOLDEM_DEAL_OPEN_DELAY_MS = 480;
const HOLDEM_DEAL_NAV_DELAY_MS = 280;
// V28 (#42699): #moLetter resets to the notification banner only after the archive has faded out
const LETTER_RESET_AFTER_EXIT_MS = 520;

const HOLDEM_SUIT_SVG = {
  club: '<svg class="hem-suit hc-suit" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="7.4" r="4.55"/><circle cx="7.4" cy="13.2" r="4.55"/><circle cx="16.6" cy="13.2" r="4.55"/><path d="M11.1 12.6v2.9c0 3.1-1 5.4-2.9 6.5-.7.4-.4 1.2.5 1.2h6.6c.9 0 1.2-.8.5-1.2-1.9-1.1-2.9-3.4-2.9-6.5v-2.9Z"/></svg>',
  heart: '<svg class="hem-suit hc-suit" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 21.1c-.5 0-.9-.2-1.3-.5C6.4 17.1 2.4 13.6 2.4 8.8 2.4 5.5 4.9 3 8 3c1.7 0 3.1.8 4 2.2.9-1.4 2.3-2.2 4-2.2 3.1 0 5.6 2.5 5.6 5.8 0 4.8-4 8.3-8.3 11.8-.4.3-.8.5-1.3.5Z"/></svg>',
  diamond: '<svg class="hem-suit hc-suit" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 1.8 21 12l-9 10.2L3 12Z"/></svg>',
};

// V29 (#42765 "아니 버건디하트는 커플에만"): burgundy is only for the COUPLE row —
// BONG ♣ cream row icon + charcoal indices, JOO ♦ cream row icon + burgundy indices,
// COUPLE ♥ burgundy row icon + burgundy indices; bottom J chip stays #6E1B22.
const HOLDEM_ROWS = [
  { key: "bong", name: "BONG", suit: "club", glyph: "♣", header: "#efe6d5", ink: "#3d2e22", pts: 5, reward: { bong: 5, joo: 0 } },
  { key: "joo", name: "JOO", suit: "diamond", glyph: "♦", header: "#efe6d5", ink: "#6E1B22", pts: 5, reward: { bong: 0, joo: 5 } },
  { key: "couple", name: "COUPLE", suit: "heart", glyph: "♥", header: "#6E1B22", ink: "#6E1B22", pts: 10, reward: { bong: 10, joo: 10 } },
];
const HOLDEM_RANKS = ["10", "J", "Q", "K", "A"];
const HOLDEM_BACK = "./assets/holdem2027/card-back-us-vintage-clean.png";
const HOLDEM_FRONT_BLANK = "./assets/holdem2027/card-front-us-vintage.png";

const holdem = {
  built: false,
  flipped: new Set(),
  done: new Set(),
  timers: [],
  dealing: false,
  dealt: false,
  events: [],
  sequence: [],
  startAt: 0,
  endAt: 0,
  dealTotal: 0,
  dealDelay: 0,
  openId: null,
};

function holdemRowByKey(key) {
  for (let i = 0; i < HOLDEM_ROWS.length; i++) if (HOLDEM_ROWS[i].key === key) return HOLDEM_ROWS[i];
  return null;
}
function holdemRowOfId(id) {
  if (typeof id !== "string") return null;
  const i = id.lastIndexOf("-");
  if (i < 1) return null;
  return holdemRowByKey(id.slice(0, i));
}
function holdemValidId(id) {
  const row = holdemRowOfId(id);
  if (!row) return false;
  return HOLDEM_RANKS.indexOf(id.slice(id.lastIndexOf("-") + 1)) >= 0;
}

/* Front of every card (V45 #44968: all 15 carry their handwritten bucket-list cutout):
   the blank aged-cream vintage texture with the CSS letterpress index (rank + suit,
   top-left and rotated bottom-right) + the transparent ink cutout centred inside the
   hairline frame (.hc-inkwrap > img.hc-ink). The faint centre diamond mark (.hc-mark)
   is hidden on the table cards AND the zoomed modal (same front is cloned). */
const HOLDEM_CUTOUT_DIR = "./assets/holdem2027/cutouts/";
function holdemFrontHtml(row, rank) {
  const svg = HOLDEM_SUIT_SVG[row.suit];
  // V28: per-rank class (hc-rk-j / hc-rk-q ...) so J and Q can use a shorter glyph that
  // clears the suit pip with the same breathing room as 10 / K / A
  const rk = '<span class="hc-rank hc-rk-' + rank.toLowerCase() + '">' + rank + '</span>';
  const idx = '<span class="hc-idx hc-idx-tl" aria-hidden="true">' + rk + '<span class="hc-suitwrap">' + svg + '</span></span>' +
              '<span class="hc-idx hc-idx-br" aria-hidden="true">' + rk + '<span class="hc-suitwrap">' + svg + '</span></span>';
  const ink = '<span class="hc-inkwrap" aria-hidden="true"><img class="hc-ink" src="' + HOLDEM_CUTOUT_DIR + row.key + '-' + rank + '.png" alt="" draggable="false"></span>';
  return '<span class="hem-face hem-front hc-front hc-blank" style="color:' + row.ink + '">' +
    '<img class="hc-tex hc-tex-blank" src="' + HOLDEM_FRONT_BLANK + '" alt="" draggable="false">' +
    '<span class="hc-frame" aria-hidden="true"></span>' + idx + ink +
  '</span>';
}

function holdemRender() {
  const root = $("#hemRows");
  if (!root) return;
  let html = "";
  HOLDEM_ROWS.forEach((row) => {
    let burn = "";
    for (let i = 0; i < 3; i++) {
      burn += '<span class="hem-bc hem-bc-' + (i + 1) + '" data-burn="' + i + '"><img src="' + HOLDEM_BACK + '" alt="" draggable="false"></span>';
    }
    let cards = "";
    HOLDEM_RANKS.forEach((rank) => {
      const id = row.key + "-" + rank;
      cards += '<button type="button" class="hem-card" data-id="' + id + '" data-row="' + row.key + '" data-rank="' + rank + '" data-flipped="0" data-done="0" aria-label="' + rank + row.glyph + ' 카드" aria-pressed="false">' +
        '<span class="hem-card-in">' +
          '<span class="hem-face hem-back"><img class="hem-backimg" src="' + HOLDEM_BACK + '" alt="" draggable="false"></span>' +
          holdemFrontHtml(row, rank) +
        '</span>' +
        '<span class="hem-done" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M5.2 12.6 10.1 17.5 18.9 7.1" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg></span>' +
      '</button>';
    });
    html += '<div class="hem-row" data-row="' + row.key + '">' +
      '<div class="hem-row-hd">' +
        '<div class="hem-row-l"><span class="hem-rsuit" style="color:' + row.header + '">' + HOLDEM_SUIT_SVG[row.suit] + '</span><span class="hem-rname mono">' + row.name + '</span></div>' +
        '<div class="hem-rpts mono">+' + row.pts + ' CHIPS</div>' +
      '</div>' +
      '<div class="hem-lane">' +
        '<div class="hem-burn" aria-hidden="true">' + burn + '</div>' +
        '<div class="hem-cards" role="group" aria-label="' + row.name + ' 버킷리스트 5장">' + cards + '</div>' +
      '</div>' +
    '</div>';
  });
  root.innerHTML = html;
}

function holdemLoad() {
  holdem.flipped.clear();
  holdem.done.clear();
  try {
    const raw = localStorage.getItem(HOLDEM_LS_KEY);
    if (!raw) return;
    const j = JSON.parse(raw);
    // V29 (#42779): completed cards (and the chips they earned) persist, but the face-up
    // flipped state is never restored — the table always opens with all 15 cards face-down.
    if (j && Array.isArray(j.done)) j.done.forEach((id) => { if (holdemValidId(id)) holdem.done.add(id); });
  } catch (e) { /* missing, blocked or corrupt storage: start clean */ }
}

function holdemSave() {
  try {
    localStorage.setItem(HOLDEM_LS_KEY, JSON.stringify({ flipped: Array.from(holdem.flipped), done: Array.from(holdem.done) }));
  } catch (e) { /* ignore */ }
}

function holdemChips() {
  let bong = 0, joo = 0;
  holdem.done.forEach((id) => {
    const row = holdemRowOfId(id);
    if (!row) return;
    bong += row.reward.bong;
    joo += row.reward.joo;
  });
  return { bong: bong, joo: joo };
}

function holdemPaintChips() {
  const c = holdemChips();
  const b = $("#hemBongChips"), j = $("#hemJooChips");
  if (b) b.textContent = String(c.bong);
  if (j) j.textContent = String(c.joo);
  const bar = $("#hemChipBar");
  if (bar) { bar.dataset.bong = String(c.bong); bar.dataset.joo = String(c.joo); }
}

function holdemCardEl(id) {
  return $('#hemRows .hem-card[data-id="' + id + '"]');
}

function holdemPaintCard(id) {
  const el = holdemCardEl(id);
  if (!el) return;
  const flipped = holdem.flipped.has(id), done = holdem.done.has(id);
  el.classList.toggle("is-flipped", flipped);
  el.classList.toggle("is-done", done);
  el.dataset.flipped = flipped ? "1" : "0";
  el.dataset.done = done ? "1" : "0";
  el.setAttribute("aria-pressed", flipped ? "true" : "false");
}

/* Snapshot for verification (window.__holdem): live events and per-row counts. */
function holdemSync() {
  const rows = {};
  $$("#hemRows .hem-row").forEach((r) => {
    const cards = $$(".hem-card", r);
    rows[r.dataset.row] = {
      dealt: cards.filter((c) => c.classList.contains("is-dealt")).length,
      flipped: cards.filter((c) => c.classList.contains("is-flipped")).length,
      done: cards.filter((c) => c.classList.contains("is-done")).length,
      burns: $$(".hem-bc.is-burned", r).length,
    };
  });
  window.__holdem = {
    built: holdem.built,
    dealing: holdem.dealing,
    dealt: holdem.dealt,
    startAt: holdem.startAt,
    endAt: holdem.endAt,
    total: holdem.dealTotal,
    delay: holdem.dealDelay,
    stagger: HOLDEM_DEAL_STAGGER_MS,
    animMs: HOLDEM_DEAL_ANIM_MS,
    dealerOrigin: window.__holdemDealerOrigin || null,
    events: holdem.events.slice(),
    sequence: holdem.sequence.slice(),
    rows: rows,
    chips: holdemChips(),
    openId: holdem.openId,
  };
}

/* Authentic Hold'em order for one row: burn 1 -> flop 3 -> burn 1 -> turn 1 -> burn 1 -> river 1 */
function holdemRunSequence() {
  const seq = [];
  HOLDEM_ROWS.forEach((row) => {
    seq.push({ type: "burn", row: row.key, burn: 0 });
    seq.push({ type: "card", row: row.key, idx: 0 });
    seq.push({ type: "card", row: row.key, idx: 1 });
    seq.push({ type: "card", row: row.key, idx: 2 });
    seq.push({ type: "burn", row: row.key, burn: 1 });
    seq.push({ type: "card", row: row.key, idx: 3 });
    seq.push({ type: "burn", row: row.key, burn: 2 });
    seq.push({ type: "card", row: row.key, idx: 4 });
  });
  return seq;
}

function holdemDealEl(ev) {
  const rowEl = $('#hemRows .hem-row[data-row="' + ev.row + '"]');
  if (!rowEl) return null;
  if (ev.type === "burn") return $('.hem-bc[data-burn="' + ev.burn + '"]', rowEl);
  return $$(".hem-card", rowEl)[ev.idx] || null;
}

function holdemResetDeal() {
  holdem.timers.forEach((t) => clearTimeout(t));
  holdem.timers = [];
  holdem.dealing = false;
  holdem.dealt = false;
  holdem.events = [];
  holdem.startAt = 0;
  holdem.endAt = 0;
  holdem.dealTotal = 0;
  holdem.dealDelay = 0;
  $$("#hemRows .hem-card, #hemRows .hem-bc").forEach((el) => el.classList.remove("is-dealt", "is-burned"));
  // force a style flush so re-adding the class on replay restarts every animation cleanly
  const rootEl = $("#hemRows");
  if (rootEl) void rootEl.offsetWidth;
  holdemSync();
}

/* V29 (#42779): silky off-screen dealer throw. Every card / burn card starts completely
   off-screen above the stage, centred on the table's vertical axis (its bottom edge sits
   above the viewport top edge), and glides in to its resting slot. --hem-dx / --hem-dy are
   the vector from that off-screen start centre to the card's resting centre, measured fresh
   before each deal (final layout). --hem-rot is a slight angular spread: cards left of the
   axis enter tilted counter-clockwise, cards right of it clockwise, settling to 0deg. */
function holdemSetFlightVars() {
  const rows = $("#hemRows"), stage = $("#hemStage");
  if (!rows || !stage) return;
  const sr = stage.getBoundingClientRect();
  const originX = sr.left + sr.width * 0.5;
  const firstCard = $("#hemRows .hem-card");
  const cardH = firstCard ? firstCard.getBoundingClientRect().height : sr.height * 0.16;
  // card centre 0.72*cardH above the stage top => the card's bottom edge is 0.22*cardH
  // above the viewport edge: fully off-screen
  const originY = sr.top - cardH * 0.72;
  window.__holdemDealerOrigin = { x: +(originX - sr.left).toFixed(1), y: +(originY - sr.top).toFixed(1), offscreen: true };
  $$("#hemRows .hem-card, #hemRows .hem-bc").forEach((el) => {
    const r = el.getBoundingClientRect();
    const cx = r.left + r.width / 2, cy = r.top + r.height / 2;
    el.style.setProperty("--hem-dx", (originX - cx).toFixed(1) + "px");
    el.style.setProperty("--hem-dy", (originY - cy).toFixed(1) + "px");
    const spread = (cx - originX) / (sr.width * 0.5);   // -1 far left .. +1 far right
    if (el.classList.contains("hem-bc")) {
      el.style.setProperty("--hem-rot", "-34deg");
    } else {
      el.style.setProperty("--hem-rot", (spread * 13).toFixed(1) + "deg");
    }
  });
}

function holdemStartDeal(delay) {
  if (!holdem.built) return;
  holdemResetDeal();
  holdemSetFlightVars();
  const seq = holdemRunSequence();
  holdem.sequence = seq;
  holdem.dealDelay = delay;
  holdem.dealing = true;
  const base = performance.now() + delay;
  holdem.startAt = base;
  seq.forEach((ev, i) => {
    const t = setTimeout(() => {
      const el = holdemDealEl(ev);
      if (el) el.classList.add(ev.type === "burn" ? "is-burned" : "is-dealt");
      holdem.events.push({
        i: i,
        t: Math.round(performance.now() - base),
        type: ev.type,
        row: ev.row,
        burn: ev.burn,
        idx: ev.idx,
        key: ev.type === "burn" ? "burn-" + ev.burn : ev.row + "-" + HOLDEM_RANKS[ev.idx],
      });
      holdemSync();
    }, delay + i * HOLDEM_DEAL_STAGGER_MS);
    holdem.timers.push(t);
  });
  const total = delay + (seq.length - 1) * HOLDEM_DEAL_STAGGER_MS + HOLDEM_DEAL_ANIM_MS;
  holdem.dealTotal = total;
  holdem.timers.push(setTimeout(() => {
    holdem.dealing = false;
    holdem.dealt = true;
    holdem.endAt = performance.now();
    holdemSync();
  }, total));
  holdemSync();
}

function holdemEnter(fresh) {
  if (!holdem.built) return;
  // V29 (#42779): every entry starts with all 15 cards face-down again (flips from the
  // previous visit are not restored); completed flags + chips stay saved.
  if (holdem.flipped.size) {
    holdem.flipped.clear();
    holdemSave();
    $$("#hemRows .hem-card").forEach((el) => holdemPaintCard(el.dataset.id));
  }
  holdemStartDeal(fresh ? HOLDEM_DEAL_OPEN_DELAY_MS : HOLDEM_DEAL_NAV_DELAY_MS);
}

function holdemLeave() {
  holdemResetDeal();
  holdemCloseModal();
}

/* Modal (mockup-final-10c-open-v2.png): big card left, DIFFICULTY / REWARD meta + 완료 / 취소 right */
function holdemOpenModal(id) {
  const el = holdemCardEl(id);
  const row = holdemRowOfId(id);
  if (!el || !row) return;
  const rank = id.slice(id.lastIndexOf("-") + 1);
  const modal = $("#hemModal"), big = $("#hemBigCard");
  if (!modal || !big) return;

  big.innerHTML = "";
  const front = $(".hem-front", el);
  if (front) {
    const clone = front.cloneNode(true);
    clone.classList.remove("hem-face", "hem-front");
    clone.classList.add("hem-bigfront");
    big.appendChild(clone);
  }
  const diff = $("#hemMetaDiff"), reward = $("#hemMetaReward"), st = $("#hemMetaState");
  if (diff) diff.innerHTML = rank + " / " + row.name + " " + HOLDEM_SUIT_SVG[row.suit];
  if (reward) reward.textContent = "+" + row.pts + " CHIPS";
  const done = holdem.done.has(id);
  if (st) st.hidden = !done;

  modal.dataset.id = id;
  modal.classList.toggle("is-done", done);
  modal.setAttribute("aria-label", rank + row.glyph + " 버킷리스트 카드");
  modal.hidden = false;
  modal.classList.remove("is-open");
  void modal.offsetWidth;
  modal.classList.add("is-open");
  holdem.openId = id;
  holdemSync();
}

function holdemCloseModal() {
  const modal = $("#hemModal");
  if (!modal) return;
  if (modal.hidden && !holdem.openId) return;
  holdem.openId = null;
  modal.classList.remove("is-open");
  modal.hidden = true;
  modal.removeAttribute("data-id");
  holdemSync();
}

function holdemComplete() {
  const id = holdem.openId;
  if (!id) return;
  holdem.flipped.add(id);
  holdem.done.add(id);
  holdemSave();
  holdemPaintCard(id);
  holdemPaintChips();
  holdemCloseModal();
}

function holdemCancel() {
  const id = holdem.openId;
  if (!id) return;
  if (holdem.done.has(id)) {
    holdem.done.delete(id);
    holdemSave();
    holdemPaintCard(id);
    holdemPaintChips();
  }
  holdemCloseModal();
}

function holdemOnCardClick(e) {
  const el = e.target.closest ? e.target.closest(".hem-card") : null;
  if (!el || !el.classList.contains("is-dealt") || holdem.dealing) return;
  const id = el.dataset.id;
  if (!id) return;
  if (!holdem.flipped.has(id)) {
    // 1st tap: flip face-down card -> vintage front
    holdem.flipped.add(id);
    holdemSave();
    holdemPaintCard(id);
    holdemSync();
    return;
  }
  // 2nd tap on an already flipped card: zoomed modal
  holdemOpenModal(id);
}

function initHoldem() {
  if (holdem.built) return;
  holdemRender();
  holdemLoad();
  holdem.built = true;
  $$("#hemRows .hem-card").forEach((el) => holdemPaintCard(el.dataset.id));
  holdemPaintChips();

  const rows = $("#hemRows");
  if (rows) rows.addEventListener("click", holdemOnCardClick);

  const home = $("#hemHome");
  if (home) home.addEventListener("click", closeToMenu);
  const replay = $("#hemReplay");
  if (replay) replay.addEventListener("click", () => {
    if (state.view !== "2027") return;
    holdemCloseModal();
    holdemStartDeal(0);
  });
  const scrim = $("#hemScrim");
  if (scrim) scrim.addEventListener("click", holdemCloseModal);
  const ok = $("#hemBtnOk"), no = $("#hemBtnNo");
  if (ok) ok.addEventListener("click", holdemComplete);
  if (no) no.addEventListener("click", holdemCancel);
  window.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && holdem.openId) { e.preventDefault(); holdemCloseModal(); }
  });
  holdemSync();
}

/* =========================================================
   V33/V36/V38: Section 6 — VOICE TRACKS (Vinyl LP, 6 recorded voice clips)
   V36 (#43712): the plain HTML5 <audio id="voiceAudio"> is the ONE voice engine on EVERY
   platform (PC, Mac Safari, iPhone, iPad): the 6 clips are already boosted (mean -12.9~-14.1 dB,
   peaks <= -1.7 dBFS) and play at volume 1.0, playsinline, preload="auto". No Web Audio voice
   graph, no decodeAudioData, no AudioBufferSourceNode, no GainNode.
   V38 (#44054/#44065): the fragile BGM ducking / low-volume element swap is GONE. While a voice
   track plays the BGM `audio` is simply PAUSED (audio.pause()) and stays paused through the
   whole TRACK 1..6 playlist:
     * the first voice track that starts while the BGM is actually playing remembers
       wasBgmPlayingBeforeVoice = true and pauses the BGM in place (same currentTime);
     * TRACK 1..5 ending, or being paused by the user, does NOT restart the BGM — the listener
       can go through the playlist in peace;
     * when TRACK 6 (the last track) ends, the BGM resumes from exactly where it paused — only
       if wasBgmPlayingBeforeVoice is true;
     * leaving #moVoice (or closing the archive / going back to the menu) pauses the voice and
       resumes the BGM if it was playing before;
     * a manual tap on the BGM play/pause button always wins: it stops the voice, clears the
       flag and plays the BGM cleanly.
   - The LP spins with animation-play-state (paused <-> running), zero snap-back.
   ========================================================= */
const voiceState = {
  audio: null,          // <audio id="voiceAudio"> — the ONE voice playback engine (all platforms)
  warmed: {},           // src -> true once prefetched through a plain <audio> element
  engine: "element",    // V36: HTML5 <audio> only — the Web Audio voice engine is gone
  currentRow: null,
  currentSrc: "",
  playing: false,
  offset: 0,            // playback position (s) kept for pause/resume of the same row
  token: 0,             // invalidates stale async starts
  wasBgmPlayingBeforeVoice: false,  // V38: BGM was playing when the playlist started -> resume after TRACK 6 / on leave
  errEl: null,
};

function voiceRows() {
  return $$("#moVoice .vc-trow");
}

function voicePaint() {
  const active = voiceState.playing ? voiceState.currentRow : null;
  voiceRows().forEach((row) => {
    const on = row === active;
    row.classList.toggle("is-active", on);
    row.setAttribute("aria-pressed", on ? "true" : "false");
    const nameEl = row.querySelector(".vc-tname");
    const name = nameEl ? nameEl.textContent : "TRACK";
    row.setAttribute("aria-label", on ? name + " 일시정지" : name + " 재생");
  });
  const lp = $("#vcLp");
  if (lp) lp.classList.toggle("is-spinning", !!voiceState.playing);
}

/* Tiny inline hint, created only when a voice clip truly fails to load/decode. */
function voiceHint(show) {
  if (!show) {
    if (voiceState.errEl) voiceState.errEl.hidden = true;
    return;
  }
  if (!voiceState.errEl) {
    const wrap = $("#moVoice .vc-wrap") || $("#moVoice");
    if (!wrap) return;
    const p = document.createElement("p");
    p.id = "vcErr";
    p.setAttribute("role", "status");
    p.style.cssText = "margin:8px 0 0;text-align:center;font-size:11px;letter-spacing:0.08em;opacity:0.62;color:#efe6d5;";
    p.textContent = "음원을 불러오지 못했어요. 다시 눌러 주세요.";
    wrap.appendChild(p);
    voiceState.errEl = p;
  }
  voiceState.errEl.hidden = false;
}

/* Prefetch the 6 voice clips through plain HTML5 audio (no Web Audio). */
function voiceOnSectionEnter() {
  if (!voiceState.audio) return;
  voiceState.audio.preload = "auto";
  // keep the 6 clips warm in the HTTP cache through plain HTML5 audio (no Web Audio)
  voiceRows().forEach((row) => {
    const src = row.dataset.src;
    if (!src || voiceState.warmed[src]) return;
    voiceState.warmed[src] = true;
    try {
      const pre = new Audio();
      pre.preload = "auto";
      pre.src = src;
      pre.load();
    } catch (e) { /* ignore */ }
  });
}

/* ---- V36 voice engine: the plain HTML5 <audio id="voiceAudio"> element on ALL platforms ---- */
function voicePlayElement(row, token) {
  const a = voiceState.audio;
  if (!a) { voiceHint(true); voiceReset(true); return; }
  voiceState.engine = "element";
  const src = row.dataset.src || "";
  a.playsInline = true;
  a.setAttribute("playsinline", "");
  a.preload = "auto";
  // the clips are already boosted — play at full volume (1.0)
  try { a.volume = 1; } catch (e) { /* ignore */ }
  if (a.getAttribute("src") !== src) {
    a.setAttribute("src", src);
    try { a.load(); } catch (e) { /* ignore */ }
  }
  try { a.currentTime = voiceState.offset > 0 ? voiceState.offset : 0; } catch (e) { /* ignore */ }
  let p = null;
  try { p = a.play(); } catch (e) { voiceHint(true); voiceReset(true); return; }
  if (p && typeof p.then === "function") {
    p.then(() => { if (token === voiceState.token && voiceState.playing) voicePaint(); })
     .catch(() => { if (token === voiceState.token) { voiceHint(true); voiceReset(true); } });
  }
}

/* ---- V38 (#44054): BGM PAUSE/RESUME while a voice track plays (no volume ducking, no swap) ---- */
/* A voice track starts: if the BGM is really playing, remember it and pause it right in place.
   The flag survives across TRACK 1..5 (audio.paused is already true then, so it is never reset). */
function voicePauseBgmForVoice() {
  if (audio.paused || audio.ended) return;
  voiceState.wasBgmPlayingBeforeVoice = true;
  try { audio.pause(); } catch (e) { /* ignore */ }
  updateAudioUI();
}

/* TRACK 6 ended / leaving #moVoice / error: resume the BGM from the same currentTime — ONLY if
   the BGM was playing before the voice playlist started. */
function voiceResumeBgmIfNeeded() {
  if (!voiceState.wasBgmPlayingBeforeVoice) return;
  voiceState.wasBgmPlayingBeforeVoice = false;
  tryPlayAudio();
  updateAudioUI();
  updateScrub();
}

function voiceToggleTrack(row) {
  setAudioSessionPlayback();
  const src = row.dataset.src || "";
  const sameRow = voiceState.currentRow === row;
  if (!sameRow && !src) return;

  if (sameRow && voiceState.playing) {
    // tapping the active row pauses it (LP stops spinning in place). V38: the BGM stays paused —
    // pausing a track never restarts the BGM (the playlist is meant to be heard in peace).
    voiceState.token++;
    const a = voiceState.audio;
    try { voiceState.offset = a.currentTime || 0; } catch (e) { /* ignore */ }
    try { a.pause(); } catch (e) { /* ignore */ }
    voiceState.playing = false;
    voicePaint();
    return;
  }

  const token = ++voiceState.token;
  // stop whatever was playing (previous row or paused element)
  if (voiceState.audio && !voiceState.audio.paused) { try { voiceState.audio.pause(); } catch (e) { /* ignore */ } }

  if (!sameRow) {
    voiceState.currentRow = row;
    voiceState.currentSrc = src;
    voiceState.offset = 0;
  }
  voiceHint(false);
  // V38 (#44065): the moment a voice track starts, the BGM is paused (and remembered)
  voicePauseBgmForVoice();
  voiceState.playing = true;
  voicePaint();

  // V36: always the plain HTML5 <audio> element — works on PC, Mac Safari, iPhone, iPad
  voicePlayElement(row, token);
}

/* Stop the voice player. keepBgmPaused=true is used by the TRACK 1..5 `ended` handler: those
   tracks end silently and the BGM stays paused for the rest of the playlist. */
function voiceReset(resetCurrent, keepBgmPaused) {
  if (!voiceState.audio) return;
  voiceState.token++;
  voiceState.playing = false;
  const a = voiceState.audio;
  try { a.pause(); } catch (e) { /* ignore */ }
  if (resetCurrent) {
    voiceState.currentRow = null;
    voiceState.currentSrc = "";
    voiceState.offset = 0;
    try { a.currentTime = 0; } catch (e) { /* ignore */ }
  }
  voiceState.engine = "element";
  voiceHint(false);
  voicePaint();
  if (!keepBgmPaused) voiceResumeBgmIfNeeded();
}

function initVoice() {
  const sec = $("#moVoice");
  const a = $("#voiceAudio");
  if (!sec || !a) return;
  voiceState.audio = a;
  // V36: preload="auto", volume 1.0, playsinline — the one playback engine on every platform
  a.preload = "auto";
  try { a.volume = 1; } catch (e) { /* ignore */ }
  a.playsInline = true;
  a.setAttribute("playsinline", "");
  a.addEventListener("ended", () => {
    // V38 (#44065): TRACK 1..5 end silently — the BGM stays paused through the playlist.
    // TRACK 6 is the last track: its end hands the sound back to the BGM (if it was playing).
    const trackNo = voiceState.currentRow ? voiceState.currentRow.dataset.track : "";
    voiceReset(true, trackNo !== "6");
  });
  a.addEventListener("error", () => {
    if (voiceState.currentRow) { voiceHint(true); voiceReset(true); }
  });
  voiceRows().forEach((row) => {
    row.addEventListener("click", () => voiceToggleTrack(row));
  });
  voicePaint();
}

/* =========================================================
   V40 (#44194/#44227/#44268/#44294): 2027 NEW YEAR COUNTDOWN
   Opened from the COUNTDOWN pill under the two cards (only once 2026 has been visited).
   - remainSec > 53 : clean serif waiting clock (video hidden)
   - 0 < remainSec <= 53 : 920x512 video synced to targetOffset = 53.0 - remainSec + compact clock
   - remainSec <= 0 : video keeps playing past 53.0s ("welcome to the show") -> compact HAPPY NEW YEAR 2027
   V41: eager in-memory Blob preload (fetch -> blob -> URL.createObjectURL -> cdVideo.src) so
   ZERO network requests happen during playback, and the 0.35s seek-loop is GONE: currentTime is
   set ONCE when sync playback starts, and only re-synced when |drift| > 3.0s (wake from sleep).
   ========================================================= */
/* V42: countdown target — the real New Year's midnight (2027-01-01 00:00 KST) */
const COUNTDOWN_TARGET_ISO = "2027-01-01T00:00:00+09:00";
const COUNTDOWN_TARGET_MS = Date.parse(COUNTDOWN_TARGET_ISO);
const COUNTDOWN_SYNC_WINDOW = 53.0;   // video appears when remainSec <= 53 (starts from 0:00)
const COUNTDOWN_VIDEO_START_SEC = 53.0;  // video time that meets remainSec = 0 ("welcome to the show")
const COUNTDOWN_RESYNC_DRIFT = 3.0;    // V41: only a real interruption (>3s) triggers a single resync seek
const COUNTDOWN_VIDEO_SRC = "./assets/countdown/newyear-2027.mp4";
const KST_OFFSET_MS = 9 * 3600 * 1000;

const cdState = {
  active: false,
  wasBgm: false,
  nowOffset: 0,          // test hook offset (ms) via window.__setCdNow(iso)
  mode: "",              // "wait" | "sync"
  songStarted: false,    // video engaged in this visit
  unmuteBlocked: false,
  frozen: false,         // test hook freeze (keeps the painted digits still for pixel checks)
  videoEngaged: false,   // V41: initial sync seek already done for this playback
  replayBase: 0,         // V43: fresh reopen after the song finished -> replay "welcome to the show" from 53.0s in real time (ms clock)
  raf: 0,
  lastDisp: "",
  lastDate: "",
  lastKst: "",
  lastTop: "",
};

function cdNowMs() { return Date.now() + cdState.nowOffset; }

/* V40 test hook (never visible in UI): window.__setCdNow("2026-12-31T10:59:30+09:00") shifts the
   countdown clock to that instant (and keeps ticking); window.__setCdNow(null) returns to real time. */
window.__setCdNow = function (iso, freeze) {
  if (iso === null || iso === undefined) cdState.nowOffset = 0;
  else { const t = Date.parse(iso); if (isFinite(t)) cdState.nowOffset = t - Date.now(); }
  cdState.frozen = !!freeze;
  cdState.lastDisp = ""; cdState.lastDate = ""; cdState.lastKst = ""; cdState.lastTop = "";
  cdPaintMenuCountdown();
  if (cdState.active) cdTick();
  return new Date(cdNowMs()).toISOString();
};
window.__getCdInfo = function () {
  const v = $("#cdVideo");
  const cdEl = $("#moCountdown");
  return {
    target: COUNTDOWN_TARGET_ISO, now: cdNowMs(), remainSec: (COUNTDOWN_TARGET_MS - cdNowMs()) / 1000,
    mode: cdState.mode, active: cdState.active, view: state.view,
    finale: !!(cdEl && cdEl.classList.contains("is-finale")),
    videoTime: v ? v.currentTime : null, videoPaused: v ? v.paused : null, videoMuted: v ? v.muted : null,
    videoReady: v ? v.readyState : null, videoEnded: v ? v.ended : null,
    videoSrc: v ? (v.getAttribute("src") || "") : null,
    videoEngaged: cdState.videoEngaged,
    blobStatus: cdBlob.status, blobUrl: cdBlob.url, blobSize: cdBlob.size,
    unmuteBlocked: cdState.unmuteBlocked,
  };
};

/* ---- V41: eager in-memory Blob preload ------------------------------------------------
   Fetch the whole ~8.9MB countdown video ONCE while the user is still on the menu (as soon as
   the menu loads or the countdown opens), turn it into a Blob and point cdVideo.src at
   URL.createObjectURL(blob). Playback then reads from memory — no Range requests, no buffering.
   If the fetch fails for any reason we fall back to the plain direct URL. */
const cdBlob = { status: "idle", url: "", size: 0 };

function cdUseDirectSrc() {
  cdBlob.status = "error";
  cdBlob.url = "";
  const v = $("#cdVideo");
  if (!v) return;
  if (v.getAttribute("src") !== COUNTDOWN_VIDEO_SRC) {
    v.preload = "auto";
    v.src = COUNTDOWN_VIDEO_SRC;
    try { v.load(); } catch (e) { /* ignore */ }
  }
}

function cdPreloadVideo() {
  // V48 (#45202): the countdown view is gone — never fetch the 8.9MB video any more.
  if (!document.getElementById("moCountdown")) return;
  if (cdBlob.status === "loading" || cdBlob.status === "ready") return;
  if (typeof fetch !== "function" || typeof Blob !== "function" || typeof URL === "undefined" || typeof URL.createObjectURL !== "function") {
    cdUseDirectSrc();
    return;
  }
  cdBlob.status = "loading";
  let req;
  try { req = fetch(COUNTDOWN_VIDEO_SRC, { cache: "force-cache" }); } catch (e) { cdUseDirectSrc(); return; }
  Promise.resolve(req).then((res) => {
    if (!res || !res.ok) throw new Error("http " + (res ? res.status : 0));
    return res.blob();
  }).then((blob) => {
    if (!blob || !blob.size) throw new Error("empty");
    const url = URL.createObjectURL(blob);
    cdBlob.url = url;
    cdBlob.size = blob.size;
    cdBlob.status = "ready";
    const v = $("#cdVideo");
    // only attach when playback has not already engaged on the direct source
    if (v && !cdState.videoEngaged) {
      v.src = url;
      try { v.load(); } catch (e) { /* ignore */ }
    }
    if (cdState.active) cdTick();
  }).catch(() => {
    if (cdBlob.status !== "ready") cdUseDirectSrc();
  });
}

function cdFmtHMS(sec) {
  sec = Math.max(0, Math.ceil(sec));
  const h = Math.floor(sec / 3600), m = Math.floor((sec % 3600) / 60), s = sec % 60;
  return `${pad2(h)}:${pad2(m)}:${pad2(s)}`;
}
function cdKstParts(ms) {
  const d = new Date(ms + KST_OFFSET_MS);
  return { y: d.getUTCFullYear(), M: d.getUTCMonth() + 1, D: d.getUTCDate(), h: d.getUTCHours(), m: d.getUTCMinutes(), s: d.getUTCSeconds() };
}

/* ---- menu pill: red dot + COUNTDOWN HH:MM:SS (hidden until 2026 has been visited) ---- */
function cdPaintMenuCountdown() {
  const btn = $("#menuCountdown");
  if (!btn) return;
  const show = hasSeen2026();
  btn.hidden = !show;
  if (!show) return;
  const t = $("#menuCdTime");
  if (!t) return;
  const remain = (COUNTDOWN_TARGET_MS - cdNowMs()) / 1000;
  t.textContent = cdFmtHMS(remain);
}

function cdSetBigClock(disp) {
  const [h, m, s] = disp.split(":");
  const eh = $("#cdH"), em = $("#cdM"), es = $("#cdS");
  if (eh) eh.textContent = h;
  if (em) em.textContent = m;
  if (es) es.textContent = s;
}

function cdPaintSound() {
  const b = $("#cdSound");
  if (b) b.hidden = !cdState.unmuteBlocked;
}

/* V43: the ended finale — video stage fades out (1.0s ease) and the large centred
   HAPPY NEW YEAR / 2027 editorial block fades in on the matte black screen. */
function cdSetFinale(on) {
  const el = $("#moCountdown");
  if (!el) return;
  el.classList.toggle("is-finale", !!on);
}

function cdSetMode(mode) {
  const el = $("#moCountdown");
  if (!el) return;
  cdState.mode = mode;
  cdState.lastDisp = "";
  cdState.lastTop = "";
  if (mode === "wait") {
    el.classList.add("is-wait");
    el.classList.remove("is-sync");
    el.classList.remove("is-finale");
    const v = $("#cdVideo");
    if (v && !v.paused) { try { v.pause(); } catch (e) { /* ignore */ } }
    cdState.songStarted = false;
    cdState.videoEngaged = false;
  } else {
    el.classList.remove("is-wait");
    el.classList.add("is-sync");
  }
}

function cdSyncVideo(target, after) {
  const v = $("#cdVideo");
  if (!v) return;
  const dur = (isFinite(v.duration) && v.duration > 0) ? v.duration : 0;
  if (!after) cdState.songStarted = true;
  const replay = !!cdState.replayBase;   // V43: replaying after a finished song (fresh reopen)
  if (after && v.ended) {
    if (!replay) return;
    // V43: rewind the ended frame back to "welcome to the show" once and replay
    try { v.currentTime = target; } catch (e) { /* ignore */ }
    cdState.videoEngaged = true;
  }
  if (after && dur > 0 && target > dur - 0.5 && !replay) {
    // entered long after the moment (or the song finished) — keep the ended frame
    if (v.paused) return;
  }
  if (dur > 0) target = Math.max(0, Math.min(target, dur - 0.05));
  else target = Math.max(0, target);
  if (!v.getAttribute("src")) return;  // V41: Blob not attached yet — cdTick retries when it lands
  if (v.readyState < 1) {
    // V41: metadata still parsing — never call load() in a loop; just try to start inside the gesture
    if (v.paused) {
      try { const p = v.play(); if (p && typeof p.then === "function") p.catch(() => {}); } catch (e) { /* ignore */ }
    }
    return;
  }
  const cur = v.currentTime || 0;
  if (!cdState.videoEngaged) {
    // V41: ONE initial seek when sync playback starts
    try { v.currentTime = target; } catch (e) { /* ignore */ }
    cdState.videoEngaged = true;
  } else if (Math.abs(cur - target) > COUNTDOWN_RESYNC_DRIFT) {
    // V41: resync ONLY after a real interruption (app backgrounded / device sleep);
    // during smooth playback currentTime is never touched — zero seek-loop stutter
    try { v.currentTime = target; } catch (e) { /* ignore */ }
  }
  if (v.paused) {
    v.muted = false;
    try {
      const p = v.play();
      if (p && typeof p.then === "function") {
        p.then(() => { cdState.unmuteBlocked = false; cdPaintSound(); })
          .catch(() => {
            // the browser blocked UNMUTED playback without a direct tap: retry muted and show the tap fallback
            try {
              v.muted = true;
              const p2 = v.play();
              if (p2 && typeof p2.then === "function") p2.then(() => { cdState.unmuteBlocked = true; cdPaintSound(); }).catch(() => {});
            } catch (e2) { /* ignore */ }
          });
      }
    } catch (e) { /* ignore */ }
  }
}

function cdTick() {
  const el = $("#moCountdown");
  if (!el || !cdState.active) return;
  const now = cdNowMs();
  const k = cdKstParts(now);
  const remainSec = (COUNTDOWN_TARGET_MS - now) / 1000;
  const sync = remainSec <= COUNTDOWN_SYNC_WINDOW;
  const kclock = `${pad2(k.h)}:${pad2(k.m)}:${pad2(k.s)}`;

  const dstr = `${k.y}.${pad2(k.M)}.${pad2(k.D)}`;
  if (dstr !== cdState.lastDate) {
    cdState.lastDate = dstr;
    const e = $("#cdDate");
    if (e) e.textContent = dstr;
  }

  if (!sync) {
    // CASE A: before the 53s window — video hidden, clean classic serif countdown
    if (cdState.mode !== "wait") cdSetMode("wait");
    const disp = cdFmtHMS(remainSec);
    if (disp !== cdState.lastDisp) { cdState.lastDisp = disp; cdSetBigClock(disp); }
    const kst = `${kclock}  KST`;
    if (kst !== cdState.lastKst) { cdState.lastKst = kst; const e = $("#cdKst"); if (e) e.textContent = kst; }
  } else {
    // CASE B / C: video stage + compact single-line readout
    if (cdState.mode !== "sync") cdSetMode("sync");
    const top = kclock;
    if (top !== cdState.lastTop) { cdState.lastTop = top; const e = $("#cdTopClock"); if (e) e.textContent = top; }
    const num = $("#cdCompactNum");
    if (remainSec > 0) {
      const disp = cdFmtHMS(remainSec);
      if (disp !== cdState.lastDisp) { cdState.lastDisp = disp; if (num) num.textContent = disp; }
      cdSyncVideo(COUNTDOWN_VIDEO_START_SEC - remainSec, false);
    } else {
      if (cdState.lastDisp !== "2027") { cdState.lastDisp = "2027"; if (num) num.textContent = "2027"; }
      let target = COUNTDOWN_VIDEO_START_SEC - remainSec;
      const vnow = $("#cdVideo");
      const vdur = (vnow && isFinite(vnow.duration) && vnow.duration > 0) ? vnow.duration : 0;
      if (cdState.replayBase) {
        // V43: fresh reopen after the song finished — play on from 53.0s in real time to the end
        target = COUNTDOWN_VIDEO_START_SEC + (now - cdState.replayBase) / 1000;
      } else if (!cdState.songStarted) {
        // fresh entry at/after the moment: start right at "welcome to the show" and play to the end
        cdState.songStarted = true;
        if (vdur > 0 && target > vdur - 0.5) {
          cdState.replayBase = now;
          target = COUNTDOWN_VIDEO_START_SEC;
        }
      }
      cdSyncVideo(target, true);
    }
  }
}

function cdLoop() {
  if (!cdState.active) return;
  if (!cdState.frozen) cdTick();
  cdState.raf = requestAnimationFrame(cdLoop);
}

function cdPrimeFromGesture() {
  const v = $("#cdVideo");
  if (!v) return;
  v.playsInline = true;
  v.setAttribute("playsinline", "");
  v.setAttribute("webkit-playsinline", "");
  const remain = (COUNTDOWN_TARGET_MS - cdNowMs()) / 1000;
  if (remain > COUNTDOWN_SYNC_WINDOW) {
    // > 53s: unlock playback inside the tap so the video may start with sound at the 53s boundary
    v.muted = true;
    try {
      const stop = () => { try { v.pause(); v.currentTime = 0; } catch (e) { /* ignore */ } v.muted = false; };
      const p = v.play();
      if (p && typeof p.then === "function") p.then(stop).catch(() => { v.muted = false; });
      else setTimeout(stop, 0);
    } catch (e) { v.muted = false; }
  }
}

function openCountdown() {
  if (state.view !== "menu" || state.cardBusy) return;
  const el = $("#moCountdown");
  if (!el) return;
  cdState.active = true;
  cdState.wasBgm = bgmIsPlaying();
  try { audio.pause(); } catch (e) { /* ignore */ }
  cdState.mode = "";
  cdState.songStarted = false;
  cdState.videoEngaged = false;
  cdState.replayBase = 0;
  cdPreloadVideo();   // V41: ensure the in-memory Blob copy is warming (no-op once ready)
  cdState.unmuteBlocked = false;
  cdState.lastDisp = ""; cdState.lastDate = ""; cdState.lastKst = ""; cdState.lastTop = "";
  cdPaintSound();
  cdPrimeFromGesture();   // still inside the click gesture
  const v = $("#cdVideo");
  if (v) { try { v.currentTime = 0; } catch (e) { /* ignore */ } }
  el.classList.remove("is-on", "is-finale");
  el.classList.add("is-wait");
  el.classList.remove("is-sync");
  void el.offsetWidth;
  state.view = "countdown";
  el.classList.add("is-on");
  syncChrome();
  cdTick();
  cancelAnimationFrame(cdState.raf);
  cdState.raf = requestAnimationFrame(cdLoop);
}

function closeCountdown() {
  if (state.view !== "countdown") return;
  const el = $("#moCountdown");
  cdState.active = false;
  cancelAnimationFrame(cdState.raf);
  cdState.raf = 0;
  const v = $("#cdVideo");
  if (v) { try { v.pause(); } catch (e) { /* ignore */ } }
  cdState.videoEngaged = false;
  cdState.replayBase = 0;
  cdState.unmuteBlocked = false;
  cdPaintSound();
  if (el) el.classList.remove("is-on", "is-sync", "is-finale");
  state.view = "menu";
  document.body.classList.remove("is-countdown");
  // V40: resume BGM only if it was playing before the countdown opened
  if (cdState.wasBgm) { cdState.wasBgm = false; tryPlayAudio(); }
  cdState.wasBgm = false;
  paintCardLock();
  cdPaintMenuCountdown();
  syncChrome();
}

function initCountdown() {
  const el = $("#moCountdown");
  if (!el) return;
  const v = $("#cdVideo");
  if (v) {
    v.playsInline = true;
    v.setAttribute("playsinline", "");
    v.setAttribute("webkit-playsinline", "");
    v.addEventListener("loadedmetadata", () => { if (cdState.active) cdTick(); });
    v.addEventListener("loadeddata", () => { if (cdState.active) cdTick(); });
    // V43: when the countdown video finishes (ended), fade the video stage out and
    // reveal the large centred HAPPY NEW YEAR / 2027 finale.
    v.addEventListener("ended", () => {
      if (!cdState.active || state.view !== "countdown" || cdState.mode !== "sync") return;
      cdState.replayBase = 0;   // the replay is over — cdSyncVideo keeps the ended frame from here
      cdSetFinale(true);
    });
  }
  const btn = $("#menuCountdown");
  if (btn) {
    btn.addEventListener("click", () => {
      if (state.view !== "menu" || state.cardBusy) return;
      setAudioSessionPlayback();
      openCountdown();
    });
  }
  const back = $("#cdBack");
  if (back) back.addEventListener("click", closeCountdown);
  const snd = $("#cdSound");
  if (snd) snd.addEventListener("click", () => {
    if (!v) return;
    v.muted = false;
    try {
      const p = v.play();
      if (p && typeof p.then === "function") p.then(() => { cdState.unmuteBlocked = false; cdPaintSound(); }).catch(() => {});
    } catch (e) { /* ignore */ }
  });
  // swipe up anywhere on the countdown screen returns to the card menu
  let ty = null;
  el.addEventListener("touchstart", (e) => { ty = (e.touches && e.touches.length === 1) ? e.touches[0].clientY : null; }, { passive: true });
  el.addEventListener("touchend", (e) => {
    if (ty === null || !e.changedTouches || !e.changedTouches.length) { ty = null; return; }
    const dy = e.changedTouches[0].clientY - ty;
    ty = null;
    if (dy < -60) closeCountdown();
  }, { passive: true });
  // pointer (mouse) drag up fallback
  let py = null;
  el.addEventListener("pointerdown", (e) => { if (e.pointerType === "mouse") py = e.clientY; });
  el.addEventListener("pointerup", (e) => {
    if (py === null) return;
    const dy = e.clientY - py;
    py = null;
    if (dy < -60) closeCountdown();
  });
  window.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && state.view === "countdown") closeCountdown();
  });
  cdPaintMenuCountdown();
  setInterval(() => { if (state.view === "menu" && hasSeen2026()) cdPaintMenuCountdown(); }, 250);
  if (hasSeen2026()) cdPreloadVideo();  // V41: returning user — warm the Blob quietly right away
}


/* =========================================================
   V43: DATE SPOTS — OUR MAP (2026 archive Section 5, right after the 6-ring binder #moStats)
   Approved design: work/bong-event-design/date-map/mockup-map-*.png + steering #44617 / #44631:
   - Title DATE SPOTS, eyebrow 2026.08.28 - 2026.12.27, top-right stat 30 SPOTS only
   - Default view ALL (fits all 31 markers); SEOUL toggle zooms to the Seoul core frame
     (center [37.523, 127.018] = the mockup map's SEOUL frame; zoom 12 on iPad, 11 on phone)
   - 31 markers: 1 HOME (cream house circle + BONG'S label, kind "home") + 30 DATE SPOTS
     (burgundy teardrop pin SVG: #8c242d fill, 1.5px ivory #f4efe6 stroke, ivory center hole,
     tip anchored at the coordinate [11, 28])
   - Tap a marker -> glowing selected pin + floating bottom glass card (date only when present,
     name, address, HOME/PIN badge); tap the map background -> dismiss.
   - Leaflet 1.9.4 bundled locally (assets/leaflet) + OSM tiles; the dark vintage CSS filter sits
     on .leaflet-tile-pane so the pins keep their colours. Pan / pinch / wheel zoom stay inside
     the map (touch-action: none); 18px edge strips keep vertical edge swipes scrolling the archive.
   ========================================================= */
const DTS_SEOUL_CENTER = [37.523, 127.018];
const DTS_TILE_URL = "https://tile.openstreetmap.org/{z}/{x}/{y}.png";
// V44 (#44680): the 30 DATE SPOTS display the official names found when searched (places_final.json).
// HOME stays HOME / BONG'S (private home, not a business).
const DTS_PLACES = [
  { name: "HOME", date: "", kind: "home", lat: 37.472611787363, lng: 126.967830511449, addr: "서울 관악구 인헌9길 20-4" },
  { name: "피자네버슬립스 송리단길점", date: "8/28, 12/18", kind: "pin", lat: 37.509247942598286, lng: 127.11086184094505, addr: "서울 송파구 백제고분로45길 6" },
  { name: "건국대학교 서울캠퍼스", date: "9/4", kind: "pin", lat: 37.543536094587516, lng: 127.07741635877292, addr: "서울 광진구 능동로 120" },
  { name: "책읽는서울광장", date: "9/12", kind: "pin", lat: 37.5658473860768, lng: 126.977907753376, addr: "서울 중구 태평로1가 54-3" },
  { name: "잠실종합운동장 잠실야구장", date: "9/20", kind: "pin", lat: 37.5121513808403, lng: 127.071909507224, addr: "서울 송파구 올림픽로 25" },
  { name: "2002 마녀의 아르페지오", date: "9/27", kind: "pin", lat: 37.62209575843959, lng: 127.2636457351427, addr: "경기 남양주시 와부읍 수레로661번길 142" },
  { name: "우마담 호수", date: "10/2", kind: "pin", lat: 37.5089742, lng: 127.10527669999999, addr: "서울특별시 송파구 송파1동 백제고분로41길 43-9" },
  { name: "현아집", date: "10/3", kind: "pin", lat: 37.4467080457836, lng: 127.159240411991, addr: "경기 성남시 중원구 금광동 4280" },
  { name: "고메램 강남점", date: "10/4", kind: "pin", lat: 37.494799318551806, lng: 127.02860968978608, addr: "서울 서초구 강남대로 359" },
  { name: "더현대 서울", date: "10/9", kind: "pin", lat: 37.525872071029134, lng: 126.92844612411159, addr: "서울 영등포구 여의대로 108" },
  { name: "시립청소년미디어센터", date: "10/10", kind: "pin", lat: 37.5409219, lng: 126.9725688, addr: "서울특별시 용산구 한강대로 255" },
  { name: "더컨벤션 영등포점", date: "10/11", kind: "pin", lat: 37.5266972906235, lng: 126.898753268254, addr: "서울 영등포구 국회대로38길 2" },
  { name: "해암빌딩", date: "10/17", kind: "pin", lat: 37.4979209598236, lng: 127.03000749872, addr: "서울 강남구 테헤란로4길 5" },
  { name: "코엑스", date: "10/17", kind: "pin", lat: 37.511824182641504, lng: 127.05915859162609, addr: "서울 강남구 영동대로 513" },
  { name: "일산교자", date: "10/18", kind: "pin", lat: 37.674028318181904, lng: 126.84917225433473, addr: "경기 고양시 덕양구 원당로 289" },
  { name: "정숙성 샤로수길점", date: "10/24", kind: "pin", lat: 37.47915224463804, lng: 126.95378746359069, addr: "서울 관악구 남부순환로226길 31" },
  { name: "낙산공원", date: "10/25", kind: "pin", lat: 37.58056966858, lng: 127.007521763748, addr: "서울 종로구 낙산길 41" },
  { name: "제주화로집 방이점", date: "10/30", kind: "pin", lat: 37.5141784347741, lng: 127.109683730858, addr: "서울 송파구 올림픽로32길 21" },
  { name: "산이형활어회", date: "11/7", kind: "pin", lat: 37.4779225289876, lng: 126.959116565918, addr: "서울 관악구 봉천로 554" },
  { name: "창경궁", date: "11/20", kind: "pin", lat: 37.5794165384496, lng: 126.995199911733, addr: "서울 종로구 창경궁로 185" },
  { name: "오월의김밥", date: "11/22", kind: "pin", lat: 37.4760808309256, lng: 126.96459162269421, addr: "서울 관악구 봉천로 605" },
  { name: "롯데월드타워", date: "11/27", kind: "pin", lat: 37.51260447840551, lng: 127.10255558658325, addr: "서울 송파구 올림픽로 300" },
  { name: "스시키", date: "11/28", kind: "pin", lat: 37.50887465782591, lng: 127.04386134561084, addr: "서울 강남구 선릉로107길 3-4" },
  { name: "수원화성", date: "11/29", kind: "pin", lat: 37.2869569586225, lng: 127.011795743342, addr: "경기 수원시 장안구 영화동 320-2" },
  { name: "스타필드 고양", date: "12/11", kind: "pin", lat: 37.64707869844837, lng: 126.89542980689136, addr: "경기 고양시 덕양구 고양대로 1955" },
  { name: "소뭉집 방이직영점", date: "12/18", kind: "pin", lat: 37.5149538768365, lng: 127.110029857711, addr: "서울 송파구 오금로11길 26" },
  { name: "이루리연습실 홍대점", date: "12/24", kind: "pin", lat: 37.5540203935757, lng: 126.916389124374, addr: "서울 마포구 잔다리로 73" },
  { name: "엘따뻬오", date: "12/27", kind: "pin", lat: 37.4768764557411, lng: 126.961805577991, addr: "서울 관악구 봉천로 580" },
  { name: "이쿠", date: "12/27", kind: "pin", lat: 37.4746011708597, lng: 126.96392418737, addr: "서울 관악구 남부순환로246길 43" },
  { name: "푀유파티세리", date: "", kind: "pin", lat: 37.475813050329, lng: 126.963993697813, addr: "서울 관악구 남부순환로244가길 19" },
  { name: "빈빈양꼬치 별관", date: "12/5", kind: "pin", lat: 37.4782288408117, lng: 126.979966334241, addr: "서울 동작구 남부순환로271길 31" },
];

const dtsState = { map: null, markers: [], selected: -1, view: "all" };

function dtsPinHtml() {
  return '<svg class="dts-pin-svg" viewBox="0 0 22 28" width="22" height="28" aria-hidden="true" focusable="false">' +
    '<path class="dts-pin-fill" d="M11 28 C9.7 25 2.6 17.8 2.6 10.2 A8.4 8.4 0 1 1 19.4 10.2 C19.4 17.8 12.3 25 11 28 Z"/>' +
    '<circle class="dts-pin-hole" cx="11" cy="10.2" r="2.7"/>' +
    '</svg>';
}
function dtsHomeHtml() {
  return '<div class="dts-home-in">' +
    '<div class="dts-home-ring"><svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 10.5L12 3l9 7.5"/><path d="M5 9.5V20a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V9.5"/></svg></div>' +
    '<span class="dts-home-lbl">BONG\'S</span>' +
    '</div>';
}

function dtsAllBounds() {
  const L = window.L;
  const b = L.latLngBounds([]);
  dtsState.markers.forEach((it) => b.extend(it.marker.getLatLng()));
  return b;
}

function dtsSeoulZoom() {
  const el = dtsState.map ? dtsState.map.getContainer() : null;
  const w = el ? el.clientWidth : (window.innerWidth || 768);
  return w >= 600 ? 12 : 11;
}

function dtsPaintSegs() {
  const on = dtsState.view;
  const s1 = $("#dtsSegSeoul"), s2 = $("#dtsSegAll");
  if (s1) { s1.classList.toggle("is-active", on === "seoul"); s1.setAttribute("aria-pressed", on === "seoul" ? "true" : "false"); }
  if (s2) { s2.classList.toggle("is-active", on === "all"); s2.setAttribute("aria-pressed", on === "all" ? "true" : "false"); }
}

function dtsApplyView(view, animate) {
  const map = dtsState.map;
  if (!map) return;
  dtsState.view = view === "seoul" ? "seoul" : "all";
  if (dtsState.view === "seoul") {
    const z = dtsSeoulZoom();
    if (animate && typeof map.flyTo === "function") map.flyTo(DTS_SEOUL_CENTER, z, { duration: 0.8 });
    else map.setView(DTS_SEOUL_CENTER, z, { animate: false });
  } else {
    const opts = { padding: [30, 30], maxZoom: 10 };
    if (animate && typeof map.flyToBounds === "function") { opts.duration = 0.8; map.flyToBounds(dtsAllBounds(), opts); }
    else map.fitBounds(dtsAllBounds(), Object.assign({}, opts, { animate: false }));
  }
  dtsPaintSegs();
}

function dtsPaintSel(i, on) {
  const it = dtsState.markers[i];
  if (!it) return;
  const node = it.marker.getElement();
  if (node) node.classList.toggle("is-sel", !!on);
  it.marker.setZIndexOffset(on ? 1200 : 0);
}

function dtsPaintCard(p) {
  const dateEl = $("#dtsCDate"), nameEl = $("#dtsCName"), addrEl = $("#dtsCAddr"), badge = $("#dtsCBadge");
  const d = (p.date || "").trim();
  if (dateEl) { dateEl.textContent = d; dateEl.hidden = !d; }
  if (nameEl) nameEl.textContent = p.name;
  if (addrEl) addrEl.textContent = p.addr;
  if (badge) badge.textContent = p.kind === "home" ? "HOME" : "PIN";
}

/* the controls + legend slide up just above the open card (measured from the card's own top) */
function dtsLiftDock() {
  const sec = $("#moMap"), card = $("#dtsCard");
  if (!sec || !card) return;
  const lift = Math.round(sec.clientHeight - card.offsetTop + 10);
  sec.style.setProperty("--dts-lift", lift + "px");
}

function dtsSelect(i) {
  const it = dtsState.markers[i];
  if (!it) return;
  if (dtsState.selected >= 0 && dtsState.selected !== i) dtsPaintSel(dtsState.selected, false);
  dtsState.selected = i;
  dtsPaintSel(i, true);
  dtsPaintCard(it.data);
  const sec = $("#moMap");
  if (sec) sec.classList.add("has-card");
  dtsLiftDock();
}

function dtsDeselect() {
  const sec = $("#moMap");
  if (dtsState.selected >= 0) dtsPaintSel(dtsState.selected, false);
  dtsState.selected = -1;
  if (sec) sec.classList.remove("has-card");
}

function dtsInit() {
  const L = window.L;
  const el = $("#dtsMap");
  if (dtsState.map || !L || !el) return;
  const map = L.map(el, {
    zoomControl: false, attributionControl: false, keyboard: false,
    center: DTS_SEOUL_CENTER, zoom: 10, minZoom: 8, maxZoom: 18, zoomSnap: 1, zoomDelta: 1,
    dragging: true, touchZoom: true, scrollWheelZoom: true, doubleClickZoom: true,
    boxZoom: false, tapTolerance: 12, worldCopyJump: false,
  });
  L.tileLayer(DTS_TILE_URL, { minZoom: 0, maxZoom: 19, tileSize: 256, updateWhenIdle: false, keepBuffer: 2 }).addTo(map);
  DTS_PLACES.forEach((p, i) => {
    const isHome = p.kind === "home";
    const icon = isHome
      ? L.divIcon({ className: "dts-home", html: dtsHomeHtml(), iconSize: [0, 0], iconAnchor: [0, 0] })
      : L.divIcon({ className: "dts-pin", html: dtsPinHtml(), iconSize: [22, 28], iconAnchor: [11, 28] });
    const marker = L.marker([p.lat, p.lng], { icon: icon, keyboard: false, bubblingMouseEvents: false });
    marker.addTo(map);
    const node = marker.getElement();
    if (node) { node.dataset.dtsName = p.name; node.dataset.dtsKind = p.kind; }
    marker.on("click", () => dtsSelect(i));
    dtsState.markers.push({ marker: marker, data: p });
  });
  map.on("click", () => dtsDeselect());
  dtsState.map = map;
  window.__dtsMap = map;   // V43 test hook (never visible in UI)
}

window.__getDtsInfo = function () {
  const map = dtsState.map;
  const el = $("#moMap");
  return {
    inited: !!map, view: dtsState.view, selected: dtsState.selected,
    center: map ? [map.getCenter().lat, map.getCenter().lng] : null,
    zoom: map ? map.getZoom() : null,
    markers: dtsState.markers.length,
    card: el ? el.classList.contains("has-card") : false,
    inView: el ? el.classList.contains("is-in") : false,
    bodyInMap: document.body.classList.contains("is-in-map"),
  };
};

/* entering #moMap: build the map on first visit, then always open on the default ALL view */
function dtsOnEnter() {
  const sec = $("#moMap");
  if (!sec) return;
  if (!dtsState.map) dtsInit();
  if (!dtsState.map) return;
  dtsDeselect();
  try { dtsState.map.invalidateSize(false); } catch (e) { /* ignore */ }
  dtsApplyView("all", false);
}

function dtsOnLeave() {
  dtsDeselect();
  const sec = $("#moMap");
  if (sec) sec.style.removeProperty("--dts-lift");
}

function initDateMap() {
  const s1 = $("#dtsSegSeoul"), s2 = $("#dtsSegAll");
  if (s1) s1.addEventListener("click", () => { dtsDeselect(); dtsApplyView("seoul", true); });
  if (s2) s2.addEventListener("click", () => { dtsDeselect(); dtsApplyView("all", true); });
}

/* =========================================================
   BOOT
   ========================================================= */
let booted = false;

function init() {
  if (booted) return;
  booted = true;

  initAudio();
  initOpeningAudio();
  initNavigation();
  initChatRoom();
  initCalendar();
  renderStats();
  initBinder();
  initCrtVideo();
  initMovies();
  initLetter();
  initVoice();
  initHoldem();
  initCountdown();
  initDateMap();
  initKmCounter();
  registerServiceWorker();
  startMarquee();
  // V11: the archive hero video plays only while the 2026 archive is on screen
  setHeroPlaying(false);
  setStatsPlaying(false);

  syncChrome();
  updateMochungSections();
  document.body.classList.add("app-ready");
  if (document.fonts) {
    // Prime the key display faces so the first PIN digit never flashes a fallback.
    try { document.fonts.load('400 32px "Homemade Apple"'); } catch (e) { /* ignore */ }
    try { document.fonts.load('600 28px "Shippori Mincho"'); } catch (e) { /* ignore */ }
    try { document.fonts.load('400 40px "Pinyon Script"'); } catch (e) { /* ignore */ }
    if (document.fonts.ready) document.fonts.ready.then(() => { measureMarquee(); updateScrub(); });
  }
  setTimeout(measureMarquee, 300);
  setTimeout(measureMarquee, 1200);
}

document.addEventListener("DOMContentLoaded", () => {
  let unlocked = false;
  try { unlocked = sessionStorage.getItem(STORAGE_PREFIX + "unlocked") === "1"; } catch (e) { unlocked = false; }

  if (PIN_ENABLED && PIN_HASHES.length && !unlocked) {
    setupPinWindow();
  } else {
    // Same-session return (or reload after unlock): never re-lock, go straight to the cards.
    state.unlocked = true;
    const torn = $("#tornWindow"), input = $("#pinInput");
    if (torn) {
      torn.classList.add("is-gone", "no-anim");
      torn.setAttribute("aria-hidden", "true");
      torn.style.pointerEvents = "none";
    }
    if (input) { input.disabled = true; input.tabIndex = -1; input.setAttribute("aria-hidden", "true"); }
  }

  init();
  if (unlocked) {
    // Same-session return: start straight in the pill state, no morph replay on load.
    const bar = $("#playerBar");
    if (bar) bar.classList.add("no-anim");
    enterMenu(false);
    if (bar) requestAnimationFrame(() => requestAnimationFrame(() => bar.classList.remove("no-anim")));
  }
});
