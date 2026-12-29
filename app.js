/* =========================================================
   115万キロのフィルム
   Public build (V11): cassette PIN opening -> playing cards menu
   -> 2026 ARCHIVE (hero opening poster + 5 archive posters) / 2027 coming-soon.
   Clean bundle; no private inner-page data.
   V9/V10 kept: ONE stationary matte backdrop + ONE continuous player that morphs
   from the Screen 1 bottom player into the top slim pill as the cassette exits.
   V11 adds: top icon bar (2026 heart / Home / 2027 clover) and the archive section
   sub-page opened from a poster card.
   ========================================================= */

// true: "Good bye 2026" / "Hello 2027" copy for the inner pages
const EVENT_MODE = true;

// true: cassette PIN + two-card menu + coming-soon screen only.
const TWO_PAGE_MODE = true;

// After the 4th correct PIN digit the reels spin and music plays for 6.0 seconds
// before Screen 1 slides up and the two cards are dealt.
const UNLOCK_HOLD_MS = 6000;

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

function initAudio() {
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

function togglePlay() {
  if (audio.paused) tryPlayAudio();
  else audio.pause();
  updateAudioUI();
}

function updateAudioUI() {
  const playing = !audio.paused && !audio.ended;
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
  const target = Math.min(Math.max(0, (audio.currentTime || 0) + sec), Math.max(0, tot - 0.05));
  pendingSeekPct = null;
  if (audio.readyState >= 1) {
    try { audio.currentTime = target; } catch (e) { /* ignore */ }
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
  const cur = audio.currentTime || 0;
  paintScrub(cur, currentTot());
}

function seekToPct(pct) {
  const tot = currentTot();
  const t = Math.max(0, Math.min(pct * tot, Math.max(0, tot - 0.05)));
  pendingSeekPct = pct;
  if (audio.readyState >= 1) {
    try { audio.currentTime = t; pendingSeekPct = null; } catch (e) { /* ignore */ }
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
const timers = { deal: 0, part: 0, ret: 0, page: 0, sub: 0 };

function syncChrome() {
  // V9: the Screen 1 bottom player and the Screen 2+ top pill are the SAME element
  // (#playerBar). Switching state toggles .is-pill, so CSS morphs its geometry
  // continuously (no fade-out -> fade-in gap) while audio/marquee/scrub keep running.
  const bar = $("#playerBar");
  if (bar) bar.classList.toggle("is-pill", state.view !== "cassette");
  // V11: top icon bar on the inner pages (2026 archive / 2027 soon / section sub-page)
  const inner = state.view === "2026" || state.view === "2027" || state.view === "sub";
  const nav = $("#topNav");
  if (nav) nav.classList.toggle("show", inner);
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

function resetArchiveScroll() {
  const sc = $("#archiveScroll"), rail = $("#posterRail");
  if (sc) sc.scrollTop = 0;
  if (rail) rail.scrollLeft = 0;
}

function enterMenu(fromCassette) {
  const vc = $("#view-cassette"), vm = $("#view-menu"), vs = $("#view-soon");
  const va = $("#view-2026"), vsub = $("#view-sub"), vcal = $("#view-calendar");
  state.view = "menu";
  state.cardBusy = true;
  clearTimeout(timers.ret);
  clearTimeout(timers.part);
  clearTimeout(timers.page);
  clearTimeout(timers.sub);
  closeLightbox();

  // Screen 3 off (V11: 2027 soon, the 2026 archive and any section sub-page; V12: calendar)
  if (vs) vs.classList.remove("is-on", "is-leaving");
  if (va) va.classList.remove("is-on", "is-leaving", "is-sub-hidden");
  if (vsub) vsub.classList.remove("is-on", "is-leaving");
  if (vcal) vcal.classList.remove("is-on", "is-leaving");
  setHeroPlaying(false);

  // Screen 2: cards are dealt up from below, one after the other.
  // From the cassette the CSS deal delay waits for Screen 1's exit (1000ms) plus the
  // clean empty-black pause (330ms): --deal-base 1330ms, card 2 at +580ms.
  vm.classList.remove("is-parting", "is-parted", "is-returning", "dealing", "is-from-cassette");
  void vm.offsetWidth;
  vm.classList.add("is-on", "dealing");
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

/* V11: show the 2026 archive or the 2027 coming-soon page beneath the parting cards.
   fresh=true when opened from a card: restart the enter animation and reset the archive scroll. */
function showMain(dest, fresh) {
  const a = $("#view-2026"), s = $("#view-soon"), sub = $("#view-sub"), cal = $("#view-calendar");
  const cur = state.view;
  clearTimeout(timers.page);
  clearTimeout(timers.sub);
  closeLightbox();

  // any section sub-page or the calendar closes when the main page changes
  if (sub) sub.classList.remove("is-on", "is-leaving");
  if (cal) cal.classList.remove("is-on", "is-leaving");
  if (a) a.classList.remove("is-sub-hidden");

  const target = dest === "2026" ? a : s;
  const other = dest === "2026" ? s : a;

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
    const wasOn = target.classList.contains("is-on") && !target.classList.contains("is-leaving");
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
  syncChrome();
}

function openFromCard(dest) {
  if (state.view !== "menu" || state.cardBusy) return;
  const vs = $("#view-soon"), vm = $("#view-menu");
  const page = dest === "2027" ? "2027" : "2026";
  state.cardBusy = true;

  if (page === "2027") {
    const title = $("#soonTitle"), line = $("#soonLine");
    if (title) title.textContent = "2027";
    if (line) line.textContent = SOON_LABEL;
    if (vs) vs.setAttribute("aria-label", "2027 " + SOON_LABEL);
  }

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
  if (!(cur === "2026" || cur === "2027" || cur === "sub" || cur === "calendar")) return;
  const vm = $("#view-menu");
  const a = $("#view-2026"), s = $("#view-soon"), sub = $("#view-sub"), cal = $("#view-calendar");
  state.view = "menu";
  state.cardBusy = true;
  clearTimeout(timers.page);
  clearTimeout(timers.sub);
  closeLightbox();

  const leaving = cur === "2026" ? a : (cur === "2027" ? s : (cur === "calendar" ? cal : sub));
  [a, s, sub, cal].forEach((el) => {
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

  clearTimeout(timers.part);
  vm.classList.remove("is-parting", "is-parted", "is-returning");
  void vm.offsetWidth;
  vm.classList.add("is-returning");
  syncChrome();

  clearTimeout(timers.ret);
  timers.ret = setTimeout(() => {
    vm.classList.remove("is-returning");
    if (leaving) leaving.classList.remove("is-on", "is-leaving");
    state.cardBusy = false;
  }, T_RETURN_CLEANUP_MS);
}

/* V11: archive poster card -> temporary matte-black section sub-page.
   V12: the CALENDAR poster opens the real calendar page (#view-calendar) instead. */
function openSub(section) {
  if (state.view !== "2026") return;
  if (section === "CALENDAR") { openCalendar(); return; }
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
  $$(".play-card").forEach((btn) => {
    btn.addEventListener("click", () => {
      if (state.view !== "menu" || state.cardBusy) return;
      openFromCard(btn.dataset.go);
    });
  });

  const back = $("#backBtn");
  if (back) back.addEventListener("click", closeSub);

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
        else if (state.view === "calendar") closeCalendar();
        else if (state.view === "2027") showMain("2026", false);
      } else if (go === "2027") {
        if (state.view === "2026" || state.view === "sub" || state.view === "calendar") showMain("2027", false);
      }
    });
  }

  $$(".poster-card").forEach((btn) => {
    btn.addEventListener("click", () => {
      if (state.view !== "2026") return;
      openSub(btn.dataset.section || "ARCHIVE");
    });
  });

  window.addEventListener("resize", () => { measureMarquee(); });
}

/* =========================================================
   V12: CALENDAR (2026 SEP~DEC)
   Rendered from window.CALENDAR_DATA. Horizontal snap carousel
   (September -> December), insta-style dots + caption, and a
   matte lightbox viewer (swipe, prev/next, dots, video controls).
   ========================================================= */
const CAL_DOW = ["mon", "tue", "wed", "thu", "fri", "sat", "sun"];
const CAL_HEART_PATH = "M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z";
const SVG_NS = "http://www.w3.org/2000/svg";
const calState = { built: false, index: 0, jumpTarget: null, jumpTimer: 0, scrollRaf: 0, lbOpen: false, lbMonth: null, lbDay: 0, lbItems: [], lbIndex: 0, lbVideo: null, lbSwipedAt: 0 };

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
    el.addEventListener("click", () => openLightbox(m, d, 0));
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

function buildCalendar() {
  if (calState.built) return;
  const car = $("#calCarousel"), dots = $("#calDots");
  if (!car || !dots) return;
  const months = calMonths();
  const year = calYear();
  car.innerHTML = "";
  dots.innerHTML = "";
  months.forEach((m, mi) => {
    const slide = document.createElement("div");
    slide.className = "cal-slide";
    slide.dataset.index = String(mi);
    slide.setAttribute("role", "group");
    slide.setAttribute("aria-label", m.title);
    const dow = document.createElement("div");
    dow.className = "cal-dow";
    dow.setAttribute("aria-hidden", "true");
    CAL_DOW.forEach((w) => { const s = document.createElement("span"); s.textContent = w; dow.appendChild(s); });
    const grid = document.createElement("div");
    grid.className = "cal-grid";
    const lead = (new Date(year, m.month - 1, 1).getDay() + 6) % 7; // Monday first
    const total = new Date(year, m.month, 0).getDate();
    const hearts = new Set(m.hearts || []);
    const days = m.days || {};
    for (let i = 0; i < lead; i++) grid.appendChild(calBlankCell());
    for (let d = 1; d <= total; d++) grid.appendChild(calCell(m, d, hearts.has(d), days[d] || []));
    const tail = (7 - ((lead + total) % 7)) % 7;
    for (let i = 0; i < tail; i++) grid.appendChild(calBlankCell());
    slide.appendChild(dow);
    slide.appendChild(grid);
    car.appendChild(slide);

    const dot = document.createElement("button");
    dot.type = "button";
    dot.className = "cal-dot";
    dot.dataset.index = String(mi);
    dot.setAttribute("aria-label", m.caption + " 보기");
    dot.addEventListener("click", () => goMonth(mi));
    dots.appendChild(dot);
  });
  calState.built = true;
  setCalMonth(0, false);
}

function calSyncHeight() {
  // Every month shares one carousel track (height = the tallest month, November with 6 rows).
  // Pull the dots up by the difference so they sit right below the visible month's grid,
  // exactly like the confirmed September design (5 rows).
  const car = $("#calCarousel");
  if (!car) return;
  const slides = $$(".cal-slide", car);
  if (!slides.length) return;
  const hs = slides.map((s) => {
    const g = s.querySelector(".cal-grid");
    if (!g) return 0;
    return Math.round(g.getBoundingClientRect().bottom - s.getBoundingClientRect().top);
  });
  const maxH = Math.max.apply(null, hs);
  const extra = Math.max(0, maxH - hs[calState.index]);
  car.style.marginBottom = extra ? (-extra) + "px" : "0px";
}

function setCalMonth(i, smooth) {
  const months = calMonths();
  if (!months.length) return;
  i = Math.max(0, Math.min(months.length - 1, i));
  calState.index = i;
  const m = months[i];
  const title = $("#calTitle"), cap = $("#calCaption");
  if (title) title.textContent = m.title;
  if (cap) cap.textContent = m.caption;
  $$(".cal-dot", $("#calDots")).forEach((el, k) => {
    const on = k === i;
    el.classList.toggle("is-active", on);
    el.setAttribute("aria-pressed", on ? "true" : "false");
  });
  calSyncHeight();
  if (smooth) {
    const car = $("#calCarousel");
    if (car) car.scrollTo({ left: i * car.clientWidth, behavior: "smooth" });
  }
}

function goMonth(i) {
  const months = calMonths();
  if (!months.length) return;
  i = Math.max(0, Math.min(months.length - 1, i));
  calState.jumpTarget = i;
  clearTimeout(calState.jumpTimer);
  calState.jumpTimer = setTimeout(() => { calState.jumpTarget = null; onCalScroll(); }, 900);
  setCalMonth(i, true);
}

function onCalScroll() {
  if (calState.scrollRaf) return;
  calState.scrollRaf = requestAnimationFrame(() => {
    calState.scrollRaf = 0;
    const car = $("#calCarousel");
    if (!car || !car.clientWidth) return;
    const i = Math.round(car.scrollLeft / car.clientWidth);
    if (calState.jumpTarget !== null) {
      if (i === calState.jumpTarget) calState.jumpTarget = null;
      return;
    }
    if (i !== calState.index) setCalMonth(i, false);
  });
}

function openCalendar() {
  if (state.view !== "2026") return;
  const a = $("#view-2026"), cal = $("#view-calendar"), sub = $("#view-sub");
  buildCalendar();
  if (sub) sub.classList.remove("is-on", "is-leaving");
  state.view = "calendar";
  if (a) a.classList.add("is-sub-hidden");
  if (cal) {
    cal.classList.remove("is-leaving", "is-on");
    void cal.offsetWidth;
    cal.classList.add("is-on");
  }
  const car = $("#calCarousel");
  if (car) car.scrollLeft = 0;
  clearTimeout(calState.jumpTimer);
  calState.jumpTarget = null;
  setCalMonth(0, false);
  setHeroPlaying(false);
  syncChrome();
}

function closeCalendar() {
  if (state.view !== "calendar") return;
  const cal = $("#view-calendar"), a = $("#view-2026");
  closeLightbox();
  state.view = "2026";
  if (cal) {
    cal.classList.remove("is-leaving");
    void cal.offsetWidth;
    cal.classList.add("is-leaving");
    clearTimeout(timers.sub);
    timers.sub = setTimeout(() => { cal.classList.remove("is-on", "is-leaving"); }, 440);
  }
  if (a) a.classList.remove("is-sub-hidden");
  setHeroPlaying(true);
  syncChrome();
}

/* ---------- V12 lightbox ---------- */
function openLightbox(m, day, idx) {
  const items = (m.days || {})[day] || [];
  if (!items.length) return;
  const lb = $("#calLightbox");
  if (!lb) return;
  calState.lbOpen = true;
  calState.lbMonth = m;
  calState.lbDay = day;
  calState.lbItems = items;
  calState.lbIndex = Math.max(0, Math.min(items.length - 1, idx || 0));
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
    v.playsInline = true;
    v.setAttribute("playsinline", "");
    v.setAttribute("webkit-playsinline", "");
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
  if (count) count.textContent = calState.lbMonth.month + "월 " + calState.lbDay + "일 " + (i + 1) + " / " + n;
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
  const stage = $("#calLbStage");
  if (stage) stage.innerHTML = "";
}

function initCalendar() {
  const car = $("#calCarousel"), lb = $("#calLightbox"), stage = $("#calLbStage");
  const back = $("#calBack"), close = $("#calLbClose"), prev = $("#calLbPrev"), next = $("#calLbNext");
  if (car) car.addEventListener("scroll", onCalScroll, { passive: true });
  if (back) back.addEventListener("click", closeCalendar);
  if (close) close.addEventListener("click", () => closeLightbox());
  if (prev) prev.addEventListener("click", () => stepLightbox(-1));
  if (next) next.addEventListener("click", () => stepLightbox(1));
  if (lb) {
    lb.addEventListener("click", (e) => {
      // a swipe on the stage re-renders the media and ends with a click on the stage itself:
      // that click must not close the lightbox
      if (performance.now() - calState.lbSwipedAt < 420) return;
      if (e.target === lb || e.target === stage) closeLightbox();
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
  window.addEventListener("resize", () => {
    const c = $("#calCarousel");
    if (c && calState.built) { c.scrollLeft = calState.index * c.clientWidth; calSyncHeight(); }
  });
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
    tryPlayAudio();
    updateAudioUI();

    // Stay on the cassette for 6.0 seconds with reels spinning and music flowing.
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
   BOOT
   ========================================================= */
let booted = false;

function init() {
  if (booted) return;
  booted = true;

  initAudio();
  initNavigation();
  initCalendar();
  initKmCounter();
  registerServiceWorker();
  startMarquee();
  // V11: the archive hero video plays only while the 2026 archive is on screen
  setHeroPlaying(false);

  syncChrome();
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
