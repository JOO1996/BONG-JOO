/* =========================================================
   115万キロのフィルム
   화면 동작 설정은 이 파일 맨 위에서 바꿀 수 있어요.
   ========================================================= */

// true: "Good bye 2026" / "Hello 2027"  |  false: "2026" / "2027" (이벤트가 끝난 뒤 보관용 모드)
const EVENT_MODE = true;

// 2페이지 전용 모드: 현재는 Screen 1(오프닝)과 Screen 2(필름 메뉴)만 사용합니다.
// true면 "Good bye 2026" / "Hello 2027"을 누를 때 준비 중 화면이 열립니다.
// 안쪽 화면과 데이터는 그대로 남아 있으니, false로 바꾸면 바로 다시 열립니다.
const TWO_PAGE_MODE = true;

// 준비 중 화면 문구
const SOON_COPY = {
  goodbye: { title: "Good bye 2026", line: "아직 필름을 현상하는 중이에요." },
  hello: { title: "Hello 2027", line: "다음 장면을 준비하고 있어요." },
};

// 핀코드 잠금: 4칸 흰색 타일 (문구 없음). 둘 중 아무 코드나 맞으면 열립니다.
// 코드는 평문이 아니라 소금을 섞은 SHA-256 해시로만 보관합니다.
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

// 소금을 섞은 입력의 해시를 모든 등록 해시와 차이 없이 비교합니다.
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

const DATA = window.BONG_DATA;
const STORAGE_PREFIX = "bongEvent.v1.";

const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));
const pad2 = (n) => String(n).padStart(2, "0");
const fmtNum = (n) => Number(n).toLocaleString("en-US");
const WEEK_KO = ["일", "월", "화", "수", "목", "금", "토"];

const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

function ymd(dateStr) {
  const [y, m, d] = dateStr.split("-").map(Number);
  const dow = new Date(Date.UTC(y, m - 1, d)).getUTCDay();
  return { y, m, d, dow };
}

function fmtClock(sec) {
  sec = Math.max(0, Math.floor(sec || 0));
  const h = Math.floor(sec / 3600), m = Math.floor((sec % 3600) / 60), s = sec % 60;
  return h > 0 ? `${h}:${pad2(m)}:${pad2(s)}` : `${m}:${pad2(s)}`;
}

function fmtLong(sec) {
  sec = Math.max(0, Math.round(sec || 0));
  const h = Math.floor(sec / 3600), m = Math.floor((sec % 3600) / 60), s = sec % 60;
  const parts = [];
  if (h > 0) parts.push(`${h}시간`);
  if (m > 0 || h > 0) parts.push(`${m}분`);
  parts.push(`${s}초`);
  return parts.join(" ");
}

const store = {
  get(key) { try { return localStorage.getItem(STORAGE_PREFIX + key); } catch (e) { return null; } },
  set(key, value) { try { localStorage.setItem(STORAGE_PREFIX + key, value); } catch (e) { /* private mode */ } },
  remove(key) { try { localStorage.removeItem(STORAGE_PREFIX + key); } catch (e) { /* ignore */ } },
};

const state = {
  view: "opening",
  started: false,
  transitioning: false,
  calMonth: 8,
  soonFor: "goodbye",
};

/* =========================================================
   OVERLAYS (call log modal, letter)
   ========================================================= */
const openStack = [];

function openOverlay(id) {
  const el = document.getElementById(id);
  if (!el) return;
  el.classList.add("open");
  document.body.classList.add("lock-scroll");
  openStack.push(id);
  const focusEl = el.querySelector(".sheet-close, .letter-close");
  if (focusEl) setTimeout(() => focusEl.focus({ preventScroll: true }), 80);
}

function closeOverlay(id) {
  const el = document.getElementById(id);
  if (!el) return;
  el.classList.remove("open");
  const idx = openStack.indexOf(id);
  if (idx >= 0) openStack.splice(idx, 1);
  if (openStack.length === 0) document.body.classList.remove("lock-scroll");
}

function bindClose(id) {
  const el = document.getElementById(id);
  if (!el) return;
  el.querySelectorAll("[data-close]").forEach((n) => n.addEventListener("click", () => closeOverlay(id)));
  el.addEventListener("click", (e) => { if (e.target === el) closeOverlay(id); });
}

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && openStack.length) closeOverlay(openStack[openStack.length - 1]);
});

/* =========================================================
   AUDIO PLAYER
   ========================================================= */
const audio = new Audio();
let duration = DATA.meta.audioDurationFallback;
let draggingScrub = false;

function initAudio() {
  audio.src = DATA.meta.audioSrc;
  audio.loop = true;
  audio.preload = "auto";

  audio.addEventListener("loadedmetadata", () => {
    if (isFinite(audio.duration) && audio.duration > 0) duration = Math.floor(audio.duration);
    updateScrub();
  });
  audio.addEventListener("timeupdate", () => { if (!draggingScrub) updateScrub(); });
  audio.addEventListener("play", updateAudioUI);
  audio.addEventListener("pause", updateAudioUI);
  audio.addEventListener("ended", updateAudioUI);

  $("#bigPlay").addEventListener("click", onBigPlay);
  $("#miniPlay").addEventListener("click", onMiniPlay);
  $("#rew10").addEventListener("click", () => jumpBy(-10));
  $("#ff10").addEventListener("click", () => jumpBy(10));

  initScrub();
  updateAudioUI();
  updateScrub();
}

function tryPlayAudio() {
  const p = audio.play();
  if (p && typeof p.catch === "function") p.catch(() => updateAudioUI());
}

function updateAudioUI() {
  const playing = !audio.paused && !audio.ended;
  document.body.classList.toggle("audio-playing", playing);
  $("#bigPlay").setAttribute("aria-label", playing ? "일시정지" : "재생");
  $("#miniPlay").setAttribute("aria-label", playing ? "일시정지" : "재생");
  $("#miniPlay").setAttribute("aria-pressed", playing ? "true" : "false");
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
  $("#timeCur").textContent = fmtClock(cur);
  $("#timeTot").textContent = fmtClock(tot);
  track.setAttribute("aria-valuemax", String(Math.round(tot)));
  track.setAttribute("aria-valuenow", String(Math.round(cur)));
  track.setAttribute("aria-valuetext", `${fmtClock(cur)} / ${fmtClock(tot)}`);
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
    try { audio.currentTime = Math.max(0, Math.min(t, Math.max(0, tot - 0.01))); } catch (e) { /* ignore */ }
    $("#scrubFill").style.width = (pct * 100) + "%";
    $("#scrubKnob").style.left = (pct * 100) + "%";
    $("#timeCur").textContent = fmtClock(t);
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

/* ---------- opening -> film menu transition ---------- */
function onBigPlay() {
  if (state.transitioning) return;
  if (!state.started) {
    state.started = true;
    tryPlayAudio();
    updateAudioUI();
    openingToMenu();
  } else if (audio.paused) {
    tryPlayAudio();
    updateAudioUI();
    openingToMenu();
  } else {
    audio.pause();
    updateAudioUI();
  }
}

function onMiniPlay() {
  if (audio.paused) tryPlayAudio();
  else audio.pause();
  updateAudioUI();
}

function syncChrome() {
  const onOpening = state.view === "opening";
  const onSubpage = state.view === "goodbye" || state.view === "hello" || state.view === "soon";
  $$(".view").forEach((v) => v.classList.toggle("active", v.id === "view-" + state.view));
  $("#miniPlayer").classList.toggle("is-hidden", !(state.started && !onOpening));
  $("#backBtn").classList.toggle("show", onSubpage);
  document.body.classList.toggle("chrome-on", onSubpage);
}

function openingToMenu() {
  if (state.transitioning) return;
  state.transitioning = true;

  const opening = $("#view-opening");
  const menu = $("#view-menu");
  const poster = $("#poster");
  const controls = $("#openingControls");
  const mini = $("#miniPlayer");

  const a = controls.getBoundingClientRect();
  const miniCs = getComputedStyle(mini);
  const miniW = mini.offsetWidth;
  const miniH = mini.offsetHeight;
  const miniTop = parseFloat(miniCs.top) || 0;
  const b = {
    left: window.innerWidth / 2 - miniW / 2,
    top: miniTop,
    width: miniW,
    height: miniH,
  };

  // menu appears beneath the fading opening view
  menu.classList.remove("view-enter");
  void menu.offsetWidth;
  menu.classList.add("active", "view-enter");
  state.view = "menu";

  // poster fades out softly
  poster.classList.add("is-leaving");

  // playback controls gently collapse upward
  controls.animate(
    [
      { opacity: 1, transform: "translateY(0) scale(1)" },
      { opacity: 0, transform: "translateY(-18px) scale(0.9)" },
    ],
    { duration: 440, delay: 110, easing: "cubic-bezier(0.4, 0, 0.2, 1)", fill: "forwards" }
  );

  // ghost pill morphs from the playback bar to the mini player pill
  const ghost = document.createElement("div");
  ghost.className = "morph-ghost";
  Object.assign(ghost.style, { left: a.left + "px", top: a.top + "px", width: a.width + "px", height: a.height + "px" });
  document.body.appendChild(ghost);
  const dx = (b.left + b.width / 2) - (a.left + a.width / 2);
  const dy = (b.top + b.height / 2) - (a.top + a.height / 2);
  const sx = b.width / Math.max(1, a.width);
  const sy = b.height / Math.max(1, a.height);
  ghost.animate(
    [
      { transform: "translate(0px, 0px) scale(1, 1)", borderRadius: "26px", opacity: 0.9, backgroundColor: "rgba(21,21,23,0.35)" },
      { offset: 0.32, opacity: 1, backgroundColor: "rgba(21,21,23,0.62)" },
      { transform: `translate(${dx}px, ${dy}px) scale(${sx}, ${sy})`, borderRadius: "999px", opacity: 1, backgroundColor: "rgba(21,21,23,0.8)" },
    ],
    { duration: 760, easing: "cubic-bezier(0.22, 1, 0.36, 1)", fill: "forwards" }
  );

  opening.classList.add("view-leaving");

  // mini player slides in
  setTimeout(() => {
    mini.classList.remove("is-hidden");
    mini.classList.add("is-entering");
  }, 240);

  setTimeout(() => {
    ghost.remove();
    opening.classList.remove("active", "view-leaving");
    poster.classList.remove("is-leaving");
    controls.getAnimations().forEach((anim) => anim.cancel());
    mini.classList.remove("is-entering");
    state.transitioning = false;
    state.view = "menu";
    syncChrome();
    window.scrollTo(0, 0);
  }, 880);
}

function goTo(name) {
  if (state.transitioning) return;
  if (name === state.view) return;
  const prev = state.view;
  state.view = name;
  syncChrome();
  const target = $("#view-" + name);
  if (target && (name !== "opening" || prev === "menu")) {
    target.classList.remove("view-enter");
    void target.offsetWidth;
    target.classList.add("view-enter");
  }
  window.scrollTo(0, 0);
}

// 2페이지 전용 모드: "Good bye 2026" / "Hello 2027" 자리에 준비 중 화면을 띄웁니다.
function showSoon(dest) {
  const copy = SOON_COPY[dest] || SOON_COPY.goodbye;
  state.soonFor = dest;
  $("#soonTitle").textContent = copy.title;
  $("#soonLine").textContent = copy.line;
  $("#view-soon").setAttribute("aria-label", copy.title);
  goTo("soon");
}

/* =========================================================
   MODE LABELS (EVENT_MODE)
   ========================================================= */
function applyModeLabels() {
  const gText = EVENT_MODE ? "Good bye 2026" : "2026";
  const hText = EVENT_MODE ? "Hello 2027" : "2027";

  const lg = $("#labelGoodbye");
  const lh = $("#labelHello");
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
  const gt = $("#goodbyeTitle");
  const ht = $("#helloTitle");
  const gv = $("#view-goodbye");
  const hv = $("#view-hello");
  if (gt) gt.textContent = gText;
  if (ht) ht.textContent = hText;
  if (gv) gv.setAttribute("aria-label", gText);
  if (hv) hv.setAttribute("aria-label", hText);
}

/* =========================================================
   FILM STRIP SPROCKETS + MENU
   ========================================================= */
function buildSprockets() {
  const holes = '<span class="hole"></span>'.repeat(78);
  $("#sprocketTop").innerHTML = holes;
  $("#sprocketBottom").innerHTML = holes;
}

function initBack() {
  $("#backBtn").addEventListener("click", () => {
    if (state.view === "goodbye" || state.view === "hello" || state.view === "soon") goTo("menu");
  });
}

function initFilmMenu() {
  $$(".film-frame.link-frame").forEach((btn) => {
    btn.addEventListener("click", () => {
      if (state.transitioning) return;
      const dest = btn.dataset.go;
      if (dest === "opening") goTo("opening");
      else if (dest === "goodbye" || dest === "hello") {
        if (TWO_PAGE_MODE) showSoon(dest);
        else goTo(dest);
      }
    });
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
   01 STATS + CALENDAR
   ========================================================= */
function buildStats() {
  const s = DATA.stats;
  $("#statTotal").textContent = fmtNum(s.totalMessages);
  $("#statBong").textContent = fmtNum(s.bySender.bong);
  $("#statHyuna").textContent = fmtNum(s.bySender.hyuna);

  const bongPct = (s.bySender.bong / s.totalMessages) * 100;
  $("#splitBong").style.width = bongPct.toFixed(2) + "%";
  $("#splitHyuna").style.width = (100 - bongPct).toFixed(2) + "%";

  const perDay = Math.round(s.totalMessages / s.activeDays);
  const busiest = ymd(s.busiestDay.date);
  const peakEarly = s.peakHours[0];
  const peakLate = s.peakHours[1];

  const tiles = [
    { label: "대화한 날", value: `${s.activeDays}일`, sub: `${s.spanDays}일 중` },
    { label: "가장 많이 떠든 날", value: `${busiest.m}월 ${busiest.d}일`, sub: `${fmtNum(s.busiestDay.count)}개` },
    { label: "사진", value: `${fmtNum(s.photos)}장`, sub: "" },
    { label: "동영상", value: `${s.videos}개`, sub: "" },
    { label: "이모티콘", value: `${fmtNum(s.emoticons)}개`, sub: "" },
    { label: "하루 첫 톡", value: `현아 ${s.firstTalk.hyuna}일`, sub: `봉어빵🤍 ${s.firstTalk.bong}일` },
    { label: "피크 타임", value: `밤 ${peakEarly.hour - 12}~${peakLate.hour - 12}시`, sub: `${peakEarly.hour - 12}시 ${fmtNum(peakEarly.count)}개` },
    { label: "하루 평균", value: `${fmtNum(perDay)}개`, sub: `${s.activeDays}일 기준` },
  ];

  $("#statGrid").innerHTML = tiles.map((t) => `
    <div class="stat">
      <span class="s-label">${esc(t.label)}</span>
      <span class="s-value">${esc(t.value)}</span>
      ${t.sub ? `<span class="s-sub">${esc(t.sub)}</span>` : ""}
    </div>`).join("");

  const max = Math.max(...s.monthly.map((m) => m.count));
  $("#monthlyBars").innerHTML = s.monthly.map((m) => {
    const h = Math.max(4, Math.round((m.count / max) * 58));
    return `<div class="mbar${m.count === max ? " peak" : ""}">
      <span class="mbar-val">${fmtNum(m.count)}</span>
      <div class="mbar-track"><div class="mbar-col" style="height:${h}px"></div></div>
      <span class="mbar-name">${m.month}월</span>
    </div>`;
  }).join("");
}

const MONTHS = [8, 9, 10, 11, 12];
const clueSet = new Set(DATA.stats.clueDates);
const gapSet = new Set(DATA.stats.gapDates);

function isMet(iso) {
  return clueSet.has(iso) || store.get("met." + iso) === "1";
}

function initCalendar() {
  $("#monthTabs").innerHTML = MONTHS.map((m) =>
    `<button class="month-tab" type="button" role="tab" data-month="${m}" aria-selected="false">${m}월</button>`
  ).join("");

  $("#monthTabs").addEventListener("click", (e) => {
    const btn = e.target.closest(".month-tab");
    if (!btn) return;
    state.calMonth = Number(btn.dataset.month);
    renderCalendar();
  });

  $("#calGrid").addEventListener("click", (e) => {
    const btn = e.target.closest("button.day.gap");
    if (!btn) return;
    const iso = btn.dataset.date;
    const key = "met." + iso;
    if (store.get(key) === "1") store.remove(key);
    else store.set(key, "1");
    renderCalendar();
    const again = $(`.cal-grid button.day.gap[data-date="${iso}"]`);
    if (again) {
      again.classList.add("pop");
      setTimeout(() => { const el = $(`.cal-grid button.day.gap[data-date="${iso}"]`); if (el) el.classList.remove("pop"); }, 460);
    }
  });

  renderCalendar();
}

function renderCalendar() {
  const month = state.calMonth;
  const prefix = `2026-${pad2(month)}-`;

  $$(".month-tab").forEach((b) => {
    const on = Number(b.dataset.month) === month;
    b.classList.toggle("on", on);
    b.setAttribute("aria-selected", on ? "true" : "false");
  });

  const firstDow = new Date(Date.UTC(2026, month - 1, 1)).getUTCDay();
  const lastDay = new Date(Date.UTC(2026, month, 0)).getUTCDate();

  let cells = "";
  for (let i = 0; i < firstDow; i++) cells += '<span class="day out" aria-hidden="true"></span>';

  let metCount = 0;
  let pending = 0;

  for (let d = 1; d <= lastDay; d++) {
    const iso = prefix + pad2(d);
    const out = iso < DATA.stats.rangeStart || iso > DATA.stats.rangeEnd;
    const label = `${month}월 ${d}일`;

    if (out) {
      cells += `<span class="day out" aria-hidden="true">${d}</span>`;
    } else if (clueSet.has(iso)) {
      metCount += 1;
      cells += `<span class="day clue" aria-label="${label}, 함께한 날">${d}</span>`;
    } else if (gapSet.has(iso)) {
      const met = store.get("met." + iso) === "1";
      if (met) metCount += 1; else pending += 1;
      cells += `<button class="day gap${met ? " confirmed" : ""}" type="button" data-date="${iso}" aria-pressed="${met ? "true" : "false"}" aria-label="${label}, ${met ? "함께한 날로 확인됨" : "카톡 없던 날, 탭해서 함께한 날로 표시"}">${d}</button>`;
    } else {
      cells += `<span class="day active" aria-label="${label}, 카톡한 날">${d}<i class="day-dot" aria-hidden="true"></i></span>`;
    }
  }

  $("#calGrid").innerHTML = cells;
  $("#calHeading").textContent = `2026년 ${month}월`;
  $("#calMeta").textContent = pending > 0
    ? `함께한 날 ${metCount}일, 확인할 날 ${pending}일`
    : `함께한 날 ${metCount}일`;
}

/* =========================================================
   02 FLUTTERING MOMENTS (scroll-reactive timeline)
   ========================================================= */
function buildTimeline() {
  const wrap = $("#timeline");
  if (!wrap) return;

  wrap.innerHTML = DATA.milestones.map((ms) => {
    const { m, d, dow } = ymd(ms.date);
    const rows = ms.messages.map((msg, j) => {
      const isBong = msg.from === "b";
      const who = isBong ? "봉어빵🤍" : "현아";
      const md = ymd(msg.d);
      const timeLabel = msg.d === ms.date ? msg.t : `${md.m}월 ${md.d}일 ${msg.t}`;
      // msg.img (캡처 이미지 경로)가 있으면 말풍선 대신 그 이미지를 보여 줍니다.
      const bodyHtml = msg.img
        ? `<img class="tl-shot" src="${esc(msg.img)}" alt="${esc(msg.text || "카톡 캡처")}" loading="lazy">`
        : `<div class="bubble ${isBong ? "b-bong" : "b-hyuna"}">${esc(msg.text)}</div>`;
      return `<div class="tl-row ${isBong ? "right" : "left"}" style="--d:${140 + j * 140}ms">
        <span class="tl-who">${who} <span>${timeLabel}</span></span>
        ${bodyHtml}
      </div>`;
    }).join("");

    return `<article class="tl-item">
      <div class="tl-date-col">
        <span class="tl-date">${pad2(m)}.${pad2(d)}</span>
        <span class="tl-dow">${WEEK_KO[dow]}요일</span>
      </div>
      <div class="tl-content">
        <span class="tl-tag">${esc(ms.tag)}</span>
        <div class="tl-bubbles">${rows}</div>
      </div>
    </article>`;
  }).join("");

  const items = $$(".tl-item", wrap);
  if (!("IntersectionObserver" in window)) {
    items.forEach((el) => el.classList.add("in"));
    return;
  }

  const io = new IntersectionObserver((entries) => {
    entries.forEach((en) => {
      if (en.isIntersecting) {
        en.target.classList.add("in");
        io.unobserve(en.target);
      }
    });
  }, { threshold: 0.18, rootMargin: "0px 0px -7% 0px" });

  items.forEach((el) => io.observe(el));
}

/* =========================================================
   03 CALL LOG (total card + 53-call modal)
   ========================================================= */
function initCallsModal() {
  const c = DATA.calls;

  $("#callTotalText").textContent = fmtLong(c.totalSec);
  $("#callCountText").textContent = `총 ${c.count}건`;
  $("#callsModalSub").textContent = `총 ${c.count}건, ${fmtLong(c.totalSec)} (보이스톡 ${c.voiceCount}건, 페이스톡 ${c.faceCount}건)`;

  const longest = Math.max(...c.items.map((x) => x.s));
  const groups = new Map();
  c.items.forEach((x) => {
    const k = x.d.slice(0, 7);
    if (!groups.has(k)) groups.set(k, []);
    groups.get(k).push(x);
  });

  let html = "";
  for (const [ym, list] of groups) {
    const [yy, mm] = ym.split("-").map(Number);
    const sec = list.reduce((a, b) => a + b.s, 0);
    html += `<div class="call-month"><b>${yy}년 ${mm}월</b><span>${list.length}건, ${fmtLong(sec)}</span></div>`;
    list.forEach((x) => {
      const { m, d, dow } = ymd(x.d);
      const kind = x.k === "f" ? "페이스톡" : "보이스톡";
      const by = x.by === "b" ? "봉어빵🤍" : "현아";
      const isLongest = x.s === longest;
      html += `<div class="call-row">
        <span class="call-when"><b>${pad2(m)}.${pad2(d)}</b> <span>(${WEEK_KO[dow]})</span> <span>${x.t}</span></span>
        <span class="call-info"><span class="chip${x.k === "f" ? " face" : ""}">${kind}</span><span class="call-by">${by}</span></span>
        <span class="call-dur">${isLongest ? '<span class="badge-longest">최장</span>' : ""}${fmtClock(x.s)}</span>
      </div>`;
    });
  }

  $("#callsList").innerHTML = html;
  $("#openCalls").addEventListener("click", () => openOverlay("callsModal"));
  bindClose("callsModal");
}

/* =========================================================
   05 QUIZ
   ========================================================= */
const quizState = { i: 0, score: 0, selected: null, answered: false, done: false };

function initQuiz() {
  renderQuiz();
}

function renderQuiz() {
  const body = $("#quizBody");
  const Q = DATA.quiz;
  if (!body) return;

  if (quizState.done) {
    const prevBest = Number(store.get("quizBest") || 0);
    const best = Math.max(prevBest, quizState.score);
    store.set("quizBest", String(best));

    let msg = "다시 한번 2026을 넘겨봐요.";
    if (quizState.score === Q.length) msg = "완벽해요. 우리의 2026을 다 기억하고 있네요.";
    else if (quizState.score >= 3) msg = "거의 다 알아요. 조금만 더 기억해 봐요.";

    body.innerHTML = `<div class="quiz-result">
      <div class="quiz-result-score">${quizState.score}<small>/ ${Q.length}</small></div>
      <p class="quiz-result-msg">${esc(msg)}</p>
      <p class="quiz-result-sub">지금까지 최고 기록 ${best} / ${Q.length}</p>
      <button class="quiz-again" type="button" id="quizAgain">다시 풀기</button>
    </div>`;

    $("#quizAgain").addEventListener("click", () => {
      quizState.i = 0;
      quizState.score = 0;
      quizState.selected = null;
      quizState.answered = false;
      quizState.done = false;
      renderQuiz();
    });
    return;
  }

  const q = Q[quizState.i];
  const opts = q.options.map((opt, idx) => {
    let cls = "qopt";
    let mark = "";
    if (quizState.answered) {
      if (idx === q.answer) { cls += " correct"; mark = "정답"; }
      else if (idx === quizState.selected) { cls += " wrong"; mark = "내 선택"; }
      else cls += " dim";
    }
    return `<button class="${cls}" type="button" data-idx="${idx}" ${quizState.answered ? "disabled" : ""} style="animation-delay:${60 + idx * 50}ms">
      <span>${esc(opt)}</span>${mark ? `<span class="qmark">${mark}</span>` : ""}
    </button>`;
  }).join("");

  const isLast = quizState.i === Q.length - 1;

  body.innerHTML = `<div class="quiz-top">
      <span class="quiz-count">${pad2(quizState.i + 1)} / ${pad2(Q.length)}</span>
      <span class="quiz-score">맞힌 개수 ${quizState.score}</span>
    </div>
    <p class="quiz-q">${esc(q.q)}</p>
    <div class="quiz-opts">${opts}</div>
    ${quizState.answered ? `<div class="quiz-explain"><b>${quizState.selected === q.answer ? "정답이에요." : "아쉬워요."}</b> ${esc(q.explain)}</div>
      <button class="quiz-next" type="button" id="quizNext">${isLast ? "결과 보기" : "다음 문제"}</button>` : ""}`;

  if (!quizState.answered) {
    body.querySelectorAll(".qopt").forEach((btn) => {
      btn.addEventListener("click", () => {
        const idx = Number(btn.dataset.idx);
        quizState.selected = idx;
        quizState.answered = true;
        if (idx === q.answer) quizState.score += 1;
        renderQuiz();
      });
    });
  } else {
    $("#quizNext").addEventListener("click", () => {
      if (isLast) quizState.done = true;
      else {
        quizState.i += 1;
        quizState.selected = null;
        quizState.answered = false;
      }
      renderQuiz();
    });
  }
}

/* =========================================================
   06 LETTER
   ========================================================= */
function initLetter() {
  const L = DATA.letter;
  $("#letterTo").textContent = L.to;
  $("#letterFrom").textContent = L.from;
  $("#letterBody").innerHTML = L.lines.map((line) => `<p>${esc(line)}</p>`).join("");
  $("#openLetter").addEventListener("click", () => openOverlay("letterOverlay"));
  bindClose("letterOverlay");
}

/* =========================================================
   HELLO 2027: BUCKET LIST + TRIP
   ========================================================= */
function initBucket() {
  const B = DATA.bucket;
  const list = $("#bucketList");
  if (!list) return;

  if (B.image) {
    const slot = $("#bucketImageSlot");
    slot.hidden = false;
    const img = document.createElement("img");
    img.src = B.image;
    img.alt = "손글씨 버킷리스트";
    slot.appendChild(img);
  }

  list.innerHTML = B.items.map((text, i) => `<button class="bucket-item" type="button" role="checkbox" aria-checked="false" data-idx="${i}">
      <span class="bucket-check" aria-hidden="true"><svg viewBox="0 0 16 16"><path d="M3 8.6l3.3 3.3L13 4.6" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg></span>
      <span class="bucket-text">${esc(text)}</span>
    </button>`).join("");

  B.items.forEach((_, i) => {
    const btn = list.querySelector(`.bucket-item[data-idx="${i}"]`);
    if (!btn) return;
    const done = store.get("bucket." + i) === "1";
    btn.classList.toggle("done", done);
    btn.setAttribute("aria-checked", done ? "true" : "false");
  });

  list.addEventListener("click", (e) => {
    const btn = e.target.closest(".bucket-item");
    if (!btn) return;
    const idx = Number(btn.dataset.idx);
    const key = "bucket." + idx;
    const next = store.get(key) !== "1";
    if (next) store.set(key, "1"); else store.remove(key);
    btn.classList.toggle("done", next);
    btn.setAttribute("aria-checked", next ? "true" : "false");
    updateBucketProgress();
  });

  updateBucketProgress();
}

function updateBucketProgress() {
  const total = DATA.bucket.items.length;
  const done = $$("#bucketList .bucket-item.done").length;
  $("#bucketProgress").textContent = `${done} / ${total}`;
  $("#bucketBar").style.width = `${total ? (done / total) * 100 : 0}%`;
}

function initTrip() {
  const T = DATA.trip;
  $("#tripCities").innerHTML = T.cities.map((c) => `<span class="city-chip">${esc(c)}</span>`).join("");

  const start = ymd(T.start);
  let daysHtml = "";
  for (let i = 0; i < T.days; i++) {
    const dt = new Date(Date.UTC(start.y, start.m - 1, start.d + i));
    const mm = dt.getUTCMonth() + 1;
    const dd = dt.getUTCDate();
    const dow = dt.getUTCDay();
    daysHtml += `<div class="trip-day">
      <span class="trip-day-num">Day ${i + 1}</span>
      <span class="trip-day-date">${pad2(mm)}.${pad2(dd)} (${WEEK_KO[dow]})</span>
      <span class="trip-day-state">일정 준비 중</span>
    </div>`;
  }
  $("#tripDays").innerHTML = daysHtml;
  $("#tripNote").textContent = T.note;

  updateTripDday();
  setInterval(updateTripDday, 60000);
  document.addEventListener("visibilitychange", () => { if (!document.hidden) updateTripDday(); });
}

function updateTripDday() {
  const el = $("#tripDday");
  if (!el) return;
  const T = DATA.trip;
  const today = new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Seoul", year: "numeric", month: "2-digit", day: "2-digit",
  }).format(new Date());
  const toUtc = (s) => Date.parse(s + "T00:00:00Z");
  const diff = Math.round((toUtc(T.start) - toUtc(today)) / 86400000);

  let text;
  if (diff > 0) text = `D-${diff}`;
  else if (diff === 0) text = "D-DAY";
  else if (toUtc(today) <= toUtc(T.end)) text = "여행 중";
  else text = `D+${-diff}`;

  el.textContent = text;
}

/* =========================================================
   PIN GATE (wordless 4 white tiles)
   ========================================================= */
function setupPinGate(done) {
  const gate = $("#pinGate");
  const row = $("#pinRow");
  const tiles = $$(".pin-tile", row);
  const input = $("#pinInput");
  const LEN = 4;
  let entered = "";
  let busy = false;
  let open = true;

  gate.hidden = false;
  document.body.classList.add("lock-scroll");

  const render = () => {
    tiles.forEach((tile, i) => tile.classList.toggle("on", i < entered.length));
  };

  const focusInput = () => {
    if (!open) return;
    try { input.focus({ preventScroll: true }); } catch (e) { input.focus(); }
  };

  const unlock = () => {
    open = false;
    busy = true;
    try { sessionStorage.setItem(STORAGE_PREFIX + "unlocked", "1"); } catch (e) { /* ignore */ }
    try { input.blur(); } catch (e) { /* ignore */ }
    gate.classList.add("is-unlocking");
    setTimeout(() => {
      gate.hidden = true;
      gate.classList.remove("is-unlocking");
      document.body.classList.remove("lock-scroll");
      done();
    }, 560);
  };

  const reject = () => {
    busy = true;
    row.classList.remove("shake");
    void row.offsetWidth;
    row.classList.add("shake");
    setTimeout(() => {
      row.classList.remove("shake");
      entered = "";
      input.value = "";
      render();
      busy = false;
      focusInput();
    }, 430);
  };

  const setValue = (v) => {
    if (busy || !open) return;
    entered = String(v).replace(/[^0-9]/g, "").slice(0, LEN);
    if (input.value !== entered) input.value = entered;
    render();
    if (entered.length === LEN) {
      if (matchPin(entered)) unlock();
      else reject();
    }
  };

  // The transparent input covers the whole gate, so tapping anywhere (including the tile row) focuses it and raises the numeric keypad.
  gate.addEventListener("click", focusInput);
  input.addEventListener("input", () => setValue(input.value));

  window.addEventListener("keydown", (e) => {
    if (!open) return;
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

  render();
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

function startPosterVideo() {
  const v = $(".poster-media");
  if (!v) return;
  v.muted = true;
  v.playsInline = true;
  const p = v.play();
  if (p && typeof p.catch === "function") p.catch(() => { /* wait for a tap or autoplay policy */ });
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
  initFilmMenu();
  initBack();
  if ($("#statGrid")) buildStats();
  if ($("#calGrid")) initCalendar();
  if ($("#timeline")) buildTimeline();
  if ($("#callsList")) initCallsModal();
  if ($("#quizBody")) initQuiz();
  if ($("#openLetter")) initLetter();
  if ($("#bucketList")) initBucket();
  if ($("#tripDays")) initTrip();
  initKmCounter();
  startPosterVideo();
  registerServiceWorker();

  syncChrome();
  document.body.classList.add("app-ready");
}

document.addEventListener("DOMContentLoaded", () => {
  let unlocked = false;
  try { unlocked = sessionStorage.getItem(STORAGE_PREFIX + "unlocked") === "1"; } catch (e) { unlocked = false; }

  if (PIN_ENABLED && PIN_HASHES.length && !unlocked) setupPinGate(init);
  else init();
});
