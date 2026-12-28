/* =========================================================
   115万キロのフィルム
   Public 2-page build (clean bundle; no private inner-page data)
   ========================================================= */

// true: "Good bye 2026" / "Hello 2027"  |  false: "2026" / "2027" (after the event)
const EVENT_MODE = true;

// true: Screen 1 (cassette + torn paper PIN), Screen 2 (film strip), coming-soon pages only.
const TWO_PAGE_MODE = true;

const SOON_COPY = {
  goodbye: { title: "Good bye 2026", line: "아직 필름을 현상하는 중이에요." },
  hello: { title: "Hello 2027", line: "다음 장면을 준비하고 있어요." },
};

// PIN: 4 digits written on the torn paper. Stored only as salted SHA-256 hashes (never plaintext).
const PIN_ENABLED = true;
const PIN_SALT = "bong-film-2026:";
const PIN_HASHES = [
  "fc8203ad9c2f85db6eddfa99b52e08e1be2bef7024d59a2ea3dbdc78ed4011dd",
  "b353a2999e2a8d60a43fec4a561ee838ddff58bbcff7b58547d99a61b8b74830",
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
  soonFor: "goodbye",
  menuTimer: null,
  pinBusy: false,
};

/* =========================================================
   AUDIO PLAYER (115万キロのフィルム, loop)
   ========================================================= */
const audio = new Audio();
let duration = (DATA.meta && DATA.meta.audioDurationFallback) || 323;
let draggingScrub = false;
let audioReady = false;

function fmtClock(sec) {
  sec = Math.max(0, Math.floor(sec || 0));
  const h = Math.floor(sec / 3600), m = Math.floor((sec % 3600) / 60), s = sec % 60;
  return h > 0 ? `${h}:${pad2(m)}:${pad2(s)}` : `${m}:${pad2(s)}`;
}

function initAudio() {
  audio.src = (DATA.meta && DATA.meta.audioSrc) || "./assets/bgm-115.mp3";
  audio.loop = true;
  audio.preload = "auto";
  audioReady = true;

  audio.addEventListener("loadedmetadata", () => {
    if (isFinite(audio.duration) && audio.duration > 0) duration = Math.floor(audio.duration);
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

  initScrub();
  updateAudioUI();
  updateScrub();
  setInterval(() => { if (!audio.paused) updateScrub(); }, 250);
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
  const tot = (isFinite(audio.duration) && audio.duration > 0) ? audio.duration : duration;
  const target = Math.min(Math.max(0, (audio.currentTime || 0) + sec), Math.max(0, tot - 0.05));
  if (audio.readyState >= 1) {
    try { audio.currentTime = target; } catch (e) { /* ignore */ }
  }
  updateScrub();
}

function updateScrub() {
  const cur = audio.currentTime || 0;
  const tot = (isFinite(audio.duration) && audio.duration > 0) ? audio.duration : duration;
  const pct = tot > 0 ? Math.min(100, (cur / tot) * 100) : 0;
  const fill = $("#scrubFill"), knob = $("#scrubKnob"), track = $("#scrubTrack");
  if (!fill) return;
  fill.style.width = pct + "%";
  knob.style.left = pct + "%";
  const tc = $("#timeCur"), tt = $("#timeTot");
  if (tc) tc.textContent = fmtClock(cur);
  if (tt) tt.textContent = fmtClock(tot);
  if (track) {
    track.setAttribute("aria-valuemax", String(Math.round(tot)));
    track.setAttribute("aria-valuenow", String(Math.round(cur)));
    track.setAttribute("aria-valuetext", `${fmtClock(cur)} / ${fmtClock(tot)}`);
  }
}

function initScrub() {
  const track = $("#scrubTrack");
  if (!track) return;

  const pctFromEvent = (e) => {
    const r = track.getBoundingClientRect();
    return Math.min(1, Math.max(0, (e.clientX - r.left) / r.width));
  };

  const seekToPct = (pct) => {
    const tot = (isFinite(audio.duration) && audio.duration > 0) ? audio.duration : duration;
    const t = pct * tot;
    if (audio.readyState >= 1) {
      try { audio.currentTime = Math.max(0, Math.min(t, Math.max(0, tot - 0.01))); } catch (e) { /* ignore */ }
    }
    const fill = $("#scrubFill"), knob = $("#scrubKnob"), tc = $("#timeCur");
    if (fill) fill.style.width = (pct * 100) + "%";
    if (knob) knob.style.left = (pct * 100) + "%";
    if (tc) tc.textContent = fmtClock(t);
  };

  track.addEventListener("pointerdown", (e) => {
    draggingScrub = true;
    track.classList.add("dragging");
    try { track.setPointerCapture(e.pointerId); } catch (err) { /* ignore */ }
    seekToPct(pctFromEvent(e));
    e.preventDefault();
  });

  track.addEventListener("pointermove", (e) => {
    if (!draggingScrub) return;
    seekToPct(pctFromEvent(e));
  });

  const endDrag = (e) => {
    if (!draggingScrub) return;
    draggingScrub = false;
    track.classList.remove("dragging");
    try { track.releasePointerCapture(e.pointerId); } catch (err) { /* ignore */ }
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
   VIEW SWITCHING + MINI PLAYER
   ========================================================= */
function fitMarquee() {
  const m = $("#marquee");
  if (!m) return;
  const first = m.querySelector('.marquee-track span:not([aria-hidden])');
  m.classList.remove("is-scrolling");
  if (!first) return;
  // measuring while mini player is hidden still works (opacity, not display:none)
  if (first.getBoundingClientRect().width > m.clientWidth + 1) m.classList.add("is-scrolling");
}

function syncChrome() {
  const onCassette = state.view === "cassette";
  const onSoon = state.view === "soon";
  const showMini = !onCassette;

  const mini = $("#miniPlayer");
  if (mini) {
    mini.classList.toggle("is-hidden", !showMini);
    if (showMini) {
      mini.classList.remove("is-entering");
      void mini.offsetWidth;
      mini.classList.add("is-entering");
      setTimeout(() => mini.classList.remove("is-entering"), 900);
    }
  }

  const back = $("#backBtn");
  if (back) back.classList.toggle("show", onSoon);
  document.body.classList.toggle("chrome-on", onSoon);

  const ret = $("#cassetteReturn");
  if (ret) ret.hidden = !(state.unlocked && onCassette);

  if (state.view === "menu") setTimeout(fitMarquee, 80);
}

function goTo(name) {
  if (state.view === name) return;
  state.view = name;
  $$(".view").forEach((v) => v.classList.toggle("active", v.id === "view-" + name));
  const target = $("#view-" + name);
  if (target) {
    target.classList.remove("view-enter");
    void target.offsetWidth;
    target.classList.add("view-enter");
  }
  syncChrome();
  window.scrollTo(0, 0);
}

function showSoon(dest) {
  const copy = SOON_COPY[dest] || SOON_COPY.goodbye;
  state.soonFor = dest;
  const title = $("#soonTitle"), line = $("#soonLine"), view = $("#view-soon");
  if (title) title.textContent = copy.title;
  if (line) line.textContent = copy.line;
  if (view) view.setAttribute("aria-label", copy.title);
  goTo("soon");
}

function applyModeLabels() {
  const gText = EVENT_MODE ? "Good bye 2026" : "2026";
  const hText = EVENT_MODE ? "Hello 2027" : "2027";
  const lg = $("#labelGoodbye"), lh = $("#labelHello");
  if (lg) {
    lg.innerHTML = EVENT_MODE ? "Good bye<br>2026" : "2026";
    const btn = lg.closest("button");
    if (btn) btn.setAttribute("aria-label", gText + " 열기");
  }
  if (lh) {
    lh.innerHTML = EVENT_MODE ? "Hello<br>2027" : "2027";
    const btn = lh.closest("button");
    if (btn) btn.setAttribute("aria-label", hText + " 열기");
  }
}

function buildSprockets() {
  const holes = '<span class="hole"></span>'.repeat(78);
  const top = $("#sprocketTop"), bottom = $("#sprocketBottom");
  if (top) top.innerHTML = holes;
  if (bottom) bottom.innerHTML = holes;
}

function initNavigation() {
  $$(".film-frame.link-frame").forEach((btn) => {
    btn.addEventListener("click", () => {
      const dest = btn.dataset.go;
      if (dest === "cassette") goTo("cassette");
      else if (dest === "goodbye" || dest === "hello") {
        if (TWO_PAGE_MODE) showSoon(dest);
        else showSoon(dest);
      }
    });
  });

  const back = $("#backBtn");
  if (back) back.addEventListener("click", () => {
    if (state.view === "soon") goTo("menu");
  });

  const ret = $("#cassetteReturn");
  if (ret) ret.addEventListener("click", () => {
    if (state.unlocked && state.view === "cassette" && !state.entering) goTo("menu");
  });

  window.addEventListener("resize", fitMarquee);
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
    const ret = $("#cassetteReturn");
    if (ret) ret.hidden = false;

    // MUST stay synchronous inside the input gesture for iOS/iPadOS audio autoplay.
    tryPlayAudio();
    updateAudioUI();

    // Stay on the cassette for 3.0 seconds with reels spinning and music flowing.
    clearTimeout(state.menuTimer);
    state.menuTimer = setTimeout(() => {
      state.entering = false;
      state.pinBusy = false;
      if (state.unlocked && state.view === "cassette") goTo("menu");
    }, 3000);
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

  applyModeLabels();
  buildSprockets();
  initAudio();
  initNavigation();
  initKmCounter();
  registerServiceWorker();

  syncChrome();
  document.body.classList.add("app-ready");
  if (document.fonts) {
    // Prime the two key display faces so the first PIN digit never flashes a fallback.
    try { document.fonts.load('400 64px Caveat'); } catch (e) { /* ignore */ }
    try { document.fonts.load('600 28px "Shippori Mincho"'); } catch (e) { /* ignore */ }
    if (document.fonts.ready) document.fonts.ready.then(() => { fitMarquee(); updateScrub(); });
  }
  setTimeout(fitMarquee, 300);
}

document.addEventListener("DOMContentLoaded", () => {
  let unlocked = false;
  try { unlocked = sessionStorage.getItem(STORAGE_PREFIX + "unlocked") === "1"; } catch (e) { unlocked = false; }

  if (PIN_ENABLED && PIN_HASHES.length && !unlocked) {
    setupPinWindow();
  } else {
    // Same-session return (or reload after unlock): never re-lock.
    state.unlocked = true;
    const torn = $("#tornWindow"), input = $("#pinInput"), ret = $("#cassetteReturn");
    if (torn) {
      torn.classList.add("is-gone", "no-anim");
      torn.setAttribute("aria-hidden", "true");
      torn.style.pointerEvents = "none";
    }
    if (input) { input.disabled = true; input.tabIndex = -1; input.setAttribute("aria-hidden", "true"); }
    if (ret) ret.hidden = false;
  }

  init();
});
