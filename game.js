/* ===========================================================
   打字小英雄 Typing Heroes — game logic
   零依赖，纯前端。双击 index.html 即可玩。
   =========================================================== */
"use strict";

/* -----------------------------------------------------------
   1) 卡通角色（原创 SVG，神似但不侵权）
   ----------------------------------------------------------- */
const CHARACTERS = {
  pig: {
    name: "粉红小猪",
    color: "#ff7fb6",
    svg: `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
      <ellipse cx="50" cy="58" rx="34" ry="30" fill="#ffafd0"/>
      <ellipse cx="30" cy="34" rx="9" ry="11" fill="#ffafd0"/>
      <ellipse cx="70" cy="34" rx="9" ry="11" fill="#ffafd0"/>
      <ellipse cx="50" cy="62" rx="16" ry="13" fill="#ff9ec4"/>
      <ellipse cx="44" cy="62" rx="3.5" ry="4.5" fill="#d65f93"/>
      <ellipse cx="56" cy="62" rx="3.5" ry="4.5" fill="#d65f93"/>
      <circle cx="40" cy="48" r="4.5" fill="#fff"/><circle cx="41" cy="49" r="2.3" fill="#33235a"/>
      <circle cx="62" cy="48" r="4.5" fill="#fff"/><circle cx="63" cy="49" r="2.3" fill="#33235a"/>
      <ellipse cx="34" cy="58" rx="5" ry="3.5" fill="#ff84b8" opacity=".7"/>
      <ellipse cx="66" cy="58" rx="5" ry="3.5" fill="#ff84b8" opacity=".7"/>
    </svg>`
  },
  dog: {
    name: "蓝色小狗",
    color: "#5aa9ff",
    svg: `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
      <path d="M22 30 Q16 14 30 20 L36 34 Z" fill="#2f6fd6"/>
      <path d="M78 30 Q84 14 70 20 L64 34 Z" fill="#2f6fd6"/>
      <ellipse cx="50" cy="56" rx="32" ry="30" fill="#9fd0ff"/>
      <path d="M50 30 Q34 32 32 50 L68 50 Q66 32 50 30Z" fill="#5aa9ff"/>
      <circle cx="40" cy="50" r="5" fill="#fff"/><circle cx="41" cy="51" r="2.6" fill="#222"/>
      <circle cx="60" cy="50" r="5" fill="#fff"/><circle cx="61" cy="51" r="2.6" fill="#222"/>
      <ellipse cx="50" cy="64" rx="9" ry="7" fill="#fff"/>
      <ellipse cx="50" cy="61" rx="4.5" ry="3.5" fill="#33235a"/>
      <path d="M50 67 Q44 74 38 70 M50 67 Q56 74 62 70" stroke="#33235a" stroke-width="2.4" fill="none" stroke-linecap="round"/>
    </svg>`
  },
  rocket: {
    name: "火箭女孩",
    color: "#ff9f1c",
    svg: `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
      <ellipse cx="50" cy="44" rx="22" ry="24" fill="#ffe0c2"/>
      <path d="M28 40 Q26 14 50 12 Q74 14 72 40 Q72 24 50 24 Q28 24 28 40Z" fill="#7a4be0"/>
      <circle cx="42" cy="44" r="3.4" fill="#33235a"/>
      <circle cx="58" cy="44" r="3.4" fill="#33235a"/>
      <circle cx="36" cy="50" r="4" fill="#ff9ec4" opacity=".7"/>
      <circle cx="64" cy="50" r="4" fill="#ff9ec4" opacity=".7"/>
      <path d="M44 54 Q50 59 56 54" stroke="#d65f93" stroke-width="2.4" fill="none" stroke-linecap="round"/>
      <path d="M34 74 L50 64 L66 74 L60 88 L40 88 Z" fill="#ff5a5a"/>
      <circle cx="50" cy="76" r="5" fill="#9fd0ff"/>
      <path d="M44 88 Q50 98 56 88" fill="#ffd23f"/>
    </svg>`
  },
  unicorn: {
    name: "独角兽",
    color: "#c77dff",
    svg: `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
      <path d="M50 8 L56 30 L44 30 Z" fill="#ffd23f"/>
      <ellipse cx="50" cy="58" rx="30" ry="30" fill="#f3e1ff"/>
      <path d="M30 32 Q22 40 26 54 Q34 44 40 40Z" fill="#ff8fd0"/>
      <path d="M70 32 Q78 40 74 54 Q66 44 60 40Z" fill="#9fd0ff"/>
      <circle cx="40" cy="56" r="4" fill="#33235a"/>
      <circle cx="60" cy="56" r="4" fill="#33235a"/>
      <ellipse cx="50" cy="66" rx="6" ry="4.5" fill="#ffc1e3"/>
      <circle cx="32" cy="64" r="4.5" fill="#ff9ec4" opacity=".6"/>
      <circle cx="68" cy="64" r="4.5" fill="#ff9ec4" opacity=".6"/>
    </svg>`
  },
  cat: {
    name: "小橘猫",
    color: "#ff9f43",
    svg: `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
      <path d="M26 38 L22 16 L42 30 Z" fill="#ffb05a"/>
      <path d="M74 38 L78 16 L58 30 Z" fill="#ffb05a"/>
      <ellipse cx="50" cy="58" rx="32" ry="29" fill="#ffc07a"/>
      <path d="M36 50 q6 -6 12 0" stroke="#7a4a1f" stroke-width="3" fill="none" stroke-linecap="round"/>
      <path d="M52 50 q6 -6 12 0" stroke="#7a4a1f" stroke-width="3" fill="none" stroke-linecap="round"/>
      <circle cx="42" cy="56" r="4" fill="#3a8a3a"/>
      <circle cx="58" cy="56" r="4" fill="#3a8a3a"/>
      <path d="M50 64 l-4 4 h8 z" fill="#d65f93"/>
      <path d="M50 68 v4 M50 72 q-5 4 -10 2 M50 72 q5 4 10 2" stroke="#7a4a1f" stroke-width="2" fill="none" stroke-linecap="round"/>
      <path d="M30 64 h-14 M30 68 h-13 M70 64 h14 M70 68 h13" stroke="#fff" stroke-width="1.6" stroke-linecap="round"/>
    </svg>`
  }
};

/* -----------------------------------------------------------
   2) 内容词库
   ----------------------------------------------------------- */
const HOME_ROW = "asdfghjkl".split("");
const ALL_LETTERS = "abcdefghijklmnopqrstuvwxyz".split("");
const WORDS_SHORT = ["cat","dog","sun","hat","pig","bee","cow","fox","bug","car","cup","box",
  "egg","fish","star","ball","cake","duck","frog","milk","book","bird","tree","moon",
  "red","fun","run","jump","blue","love","baby","kite"];
const WORDS_LONG = ["apple","happy","tiger","panda","music","smile","water","sunny","candy",
  "rocket","flower","rabbit","dragon","monkey","yellow","purple","banana","orange","pencil",
  "rainbow","kitten","puppy","cookie","planet","castle","friend","garden"];

/* -----------------------------------------------------------
   3) 音频引擎（Web Audio 实时合成，无需音频文件）
   ----------------------------------------------------------- */
const Audio = (() => {
  let ctx = null, master = null, musicGain = null;
  let musicOn = true;
  let schedTimer = null;
  let volume = 0.8;            // 0..1，用户可调（默认调大了）
  const HEADROOM = 1.5;        // 主音量上限放大系数，配合限幅器避免破音

  function ensure() {
    if (ctx) return;
    ctx = new (window.AudioContext || window.webkitAudioContext)();
    // 限幅器：音量调大时把叠加的尖峰压住，不会刺耳/爆音
    const limiter = ctx.createDynamicsCompressor();
    limiter.threshold.value = -6;
    limiter.knee.value = 18;
    limiter.ratio.value = 12;
    limiter.attack.value = 0.003;
    limiter.release.value = 0.25;
    limiter.connect(ctx.destination);
    master = ctx.createGain();
    master.gain.value = volume * HEADROOM;
    master.connect(limiter);
    musicGain = ctx.createGain();
    musicGain.gain.value = 0.3;   // 背景音乐相对音效的比例（也调大了一点）
    musicGain.connect(master);
  }
  function resume() { ensure(); if (ctx.state === "suspended") ctx.resume(); }

  function setVolume(v) {
    volume = Math.max(0, Math.min(1, v));
    if (master) master.gain.value = volume * HEADROOM;
  }
  function getVolume() { return volume; }

  // 单音
  function tone(freq, dur, type = "sine", gain = 0.25, dest = master, when = 0) {
    ensure();
    const t = ctx.currentTime + when;
    const o = ctx.createOscillator();
    const g = ctx.createGain();
    o.type = type; o.frequency.value = freq;
    g.gain.setValueAtTime(0, t);
    g.gain.linearRampToValueAtTime(gain, t + 0.012);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    o.connect(g); g.connect(dest);
    o.start(t); o.stop(t + dur + 0.02);
  }

  // 音效
  function correct(combo = 0) {
    const base = 520 + Math.min(combo, 12) * 28;
    tone(base, 0.12, "triangle", 0.3);
    tone(base * 1.5, 0.10, "sine", 0.18, master, 0.04);
  }
  function wrong() { tone(150, 0.16, "sawtooth", 0.18); }
  function miss() {
    tone(330, 0.18, "triangle", 0.22);
    tone(247, 0.22, "triangle", 0.2, master, 0.1);
  }
  function celebrate() {
    [523, 659, 784, 1047].forEach((f, i) =>
      tone(f, 0.3, "triangle", 0.28, master, i * 0.12));
  }

  /* ---- 背景音乐：欢快五声音阶循环 ---- */
  // C大调五声音阶音符频率
  const N = { C4:261.63, D4:293.66, E4:329.63, G4:392.0, A4:440.0,
              C5:523.25, D5:587.33, E5:659.25, G5:783.99, A5:880.0,
              C3:130.81, G3:196.0, F3:174.61, A3:220.0 };
  // 旋律（八分音符序列）—— 轻快童谣感
  const TUNE = [
    "C5","E5","G5","E5", "D5","G4","D5","G4",
    "C5","E5","A4","C5", "G4","E4","G4","C5",
    "E5","D5","C5","D5", "E5","G5","E5","C5",
    "A4","G4","E4","G4", "C5","E5","G5","C5"
  ];
  const BASS = ["C3","C3","G3","G3","A3","A3","F3","F3"];
  const bpm = 120;
  let step = 0, bassStep = 0, nextNoteTime = 0;

  function scheduler() {
    if (!ctx) return;
    const spb = 60 / bpm; // 每拍秒
    while (nextNoteTime < ctx.currentTime + 0.2) {
      const f = N[TUNE[step % TUNE.length]];
      if (f) {
        tone(f, spb * 0.9, "triangle", 0.16, musicGain, nextNoteTime - ctx.currentTime);
        tone(f * 2, spb * 0.5, "sine", 0.05, musicGain, nextNoteTime - ctx.currentTime);
      }
      if (step % 2 === 0) {
        const bf = N[BASS[bassStep % BASS.length]];
        tone(bf, spb * 1.6, "sine", 0.18, musicGain, nextNoteTime - ctx.currentTime);
        bassStep++;
      }
      step++;
      nextNoteTime += spb / 2; // 八分音符推进
    }
  }
  function startMusic() {
    ensure();
    if (!musicOn) return;
    if (schedTimer) return;
    nextNoteTime = ctx.currentTime + 0.1;
    schedTimer = setInterval(scheduler, 60);
  }
  function stopMusic() {
    if (schedTimer) { clearInterval(schedTimer); schedTimer = null; }
  }
  function toggleMusic() {
    musicOn = !musicOn;
    if (musicOn) startMusic(); else stopMusic();
    return musicOn;
  }
  function isMusicOn() { return musicOn; }

  return { resume, correct, wrong, miss, celebrate,
           startMusic, stopMusic, toggleMusic, isMusicOn,
           setVolume, getVolume };
})();

/* -----------------------------------------------------------
   4) 游戏状态
   ----------------------------------------------------------- */
const State = {
  character: "pig",
  content: "letters",   // homerow | letters | words | words-long
  mode: "level",        // level | infinite
  difficulty: 3,        // 1..10
  // runtime
  running: false,
  paused: false,
  score: 0,
  combo: 0,
  bestCombo: 0,
  hits: 0,
  lives: 5,
  timeLeft: 180,        // 秒（闯关模式）
  items: [],
  activeId: null,
  nextId: 1,
};

const LEVEL_SECONDS = 180; // 3 分钟

/* -----------------------------------------------------------
   5) DOM 引用
   ----------------------------------------------------------- */
const $ = (id) => document.getElementById(id);
const screens = {
  menu: $("menu"), game: $("game"), results: $("results"),
};
const playArea = $("playArea");
const keyboardEl = $("keyboard");

/* -----------------------------------------------------------
   6) 难度映射
   ----------------------------------------------------------- */
function fallSpeed() {
  // px / 秒。难度 1 很慢，难度 10 较快。长单词整体放慢一点。
  let base = 26 + State.difficulty * 11;
  if (State.content === "words") base *= 0.85;
  if (State.content === "words-long") base *= 0.7;
  return base;
}
function spawnInterval() {
  // ms。难度越高出现越频繁。
  let ms = 2600 - State.difficulty * 165;
  if (State.content === "words" || State.content === "words-long") ms += 700;
  return Math.max(650, ms);
}
function maxConcurrent() {
  return State.content.startsWith("words") ? 4 : 6;
}

/* -----------------------------------------------------------
   7) 菜单交互
   ----------------------------------------------------------- */
function buildCharacterPicker() {
  const wrap = $("characterPicker");
  wrap.innerHTML = "";
  Object.entries(CHARACTERS).forEach(([key, c]) => {
    const el = document.createElement("div");
    el.className = "char-opt" + (key === State.character ? " active" : "");
    el.dataset.char = key;
    el.innerHTML = c.svg + `<div class="char-name">${c.name}</div>`;
    el.addEventListener("click", () => {
      State.character = key;
      Audio.resume();
      [...wrap.children].forEach(ch => ch.classList.toggle("active", ch.dataset.char === key));
      document.body.dataset.theme = key;
    });
    wrap.appendChild(el);
  });
  document.body.dataset.theme = State.character;
}

function setupPills(containerId, key, transform) {
  const wrap = $(containerId);
  wrap.addEventListener("click", (e) => {
    const btn = e.target.closest(".pill");
    if (!btn) return;
    State[key] = transform(btn);
    [...wrap.querySelectorAll(".pill")].forEach(p => p.classList.toggle("active", p === btn));
  });
}

function updateDiffDots() {
  const dots = "●".repeat(State.difficulty) + "○".repeat(10 - State.difficulty);
  $("diffDots").textContent = dots;
}

/* 音量：菜单和 HUD 两个滑块都调同一个值，并记住设置 */
function applyVolume(percent, fromEl) {
  percent = Math.max(0, Math.min(100, Math.round(percent)));
  Audio.setVolume(percent / 100);
  const menu = $("volume"), live = $("volumeLive"), pct = $("volPct");
  if (menu && menu !== fromEl) menu.value = percent;
  if (live && live !== fromEl) live.value = percent;
  if (pct) pct.textContent = percent + "%";
  try { localStorage.setItem("th_volume", percent); } catch (e) {}
}
function loadVolume() {
  let percent = 80;
  try {
    const saved = localStorage.getItem("th_volume");
    if (saved !== null) percent = +saved;
  } catch (e) {}
  applyVolume(percent);
}

function setupMenu() {
  buildCharacterPicker();
  setupPills("contentPicker", "content", b => b.dataset.content);
  setupPills("modePicker", "mode", b => b.dataset.mode);

  const diff = $("difficulty");
  diff.value = State.difficulty;
  updateDiffDots();
  diff.addEventListener("input", () => {
    State.difficulty = +diff.value;
    updateDiffDots();
  });

  $("volume").addEventListener("input", (e) => {
    Audio.resume();
    applyVolume(+e.target.value, e.target);
  });

  $("startBtn").addEventListener("click", startGame);
}

/* -----------------------------------------------------------
   8) 屏幕切换
   ----------------------------------------------------------- */
function showScreen(name) {
  Object.values(screens).forEach(s => s.classList.remove("active"));
  screens[name].classList.add("active");
}

/* -----------------------------------------------------------
   9) 虚拟键盘
   ----------------------------------------------------------- */
const KB_ROWS = ["qwertyuiop", "asdfghjkl", "zxcvbnm"];
const keyEls = {}; // char -> element
function buildKeyboard() {
  keyboardEl.innerHTML = "";
  KB_ROWS.forEach(row => {
    const rowEl = document.createElement("div");
    rowEl.className = "kb-row";
    row.split("").forEach(ch => {
      const k = document.createElement("div");
      const leftHand = "qwertasdfgzxcvb".includes(ch);
      k.className = "key " + (leftHand ? "zone-l" : "zone-r");
      k.textContent = ch;
      k.dataset.key = ch;
      rowEl.appendChild(k);
      keyEls[ch] = k;
    });
    keyboardEl.appendChild(rowEl);
  });
}

// 高亮当前需要按的键
function updateKeyHighlights() {
  const needed = new Set();
  if (State.content.startsWith("words")) {
    const active = State.items.find(it => it.id === State.activeId);
    if (active) {
      needed.add(active.word[active.typed]);
    } else {
      State.items.forEach(it => needed.add(it.word[0]));
    }
  } else {
    State.items.forEach(it => needed.add(it.text));
  }
  for (const ch in keyEls) {
    keyEls[ch].classList.toggle("glow", needed.has(ch));
  }
}

function flashKey(ch, ok) {
  const k = keyEls[ch];
  if (!k) return;
  k.classList.add("hit");
  setTimeout(() => k.classList.remove("hit"), 130);
}

/* -----------------------------------------------------------
   10) 掉落物
   ----------------------------------------------------------- */
function pickContent() {
  if (State.content === "homerow") return rand(HOME_ROW);
  if (State.content === "letters") return rand(ALL_LETTERS);
  if (State.content === "words") return rand(WORDS_SHORT);
  return rand(WORDS_LONG);
}
function rand(arr) { return arr[Math.floor(Math.random() * arr.length)]; }

function spawn() {
  if (State.items.length >= maxConcurrent()) return;
  const isWord = State.content.startsWith("words");
  const value = pickContent();
  const id = State.nextId++;
  const c = CHARACTERS[State.character];

  const el = document.createElement("div");
  el.className = "faller";
  el.style.borderColor = c.color;
  const mascot = `<div class="mascot">${c.svg}</div>`;
  let bubble;
  if (isWord) {
    bubble = `<div class="bubble" style="border-color:${c.color}"><span class="txt">${value}</span></div>`;
  } else {
    bubble = `<div class="bubble" style="border-color:${c.color}">${value}</div>`;
  }
  el.innerHTML = mascot + bubble;
  playArea.appendChild(el);

  // 横向位置：避免太靠边、尽量错开
  const areaW = playArea.clientWidth;
  const w = el.offsetWidth || 90;
  let x = Math.random() * (areaW - w - 20) + 10;
  el.style.transform = `translate(${x}px, -80px)`;

  const item = {
    id, el, x, y: -80,
    speed: fallSpeed() * (0.85 + Math.random() * 0.3),
    isWord,
    text: isWord ? null : value,
    word: isWord ? value : null,
    typed: 0,
    dead: false,
  };
  State.items.push(item);
}

function renderWordProgress(item) {
  const span = item.el.querySelector(".txt");
  if (!span) return;
  const w = item.word;
  const done = w.slice(0, item.typed);
  const cur = w[item.typed] || "";
  const rest = w.slice(item.typed + 1);
  span.innerHTML =
    `<span class="done">${done}</span><span class="cur">${cur}</span>${rest}`;
}

function removeItem(item, popped) {
  if (item.dead) return;
  item.dead = true;
  item.el.classList.add(popped ? "pop" : "miss");
  const el = item.el;
  setTimeout(() => el.remove(), popped ? 300 : 420);
  State.items = State.items.filter(i => i !== item);
  if (State.activeId === item.id) State.activeId = null;
}

function scorePop(x, y, pts) {
  const p = document.createElement("div");
  p.className = "score-pop";
  p.textContent = "+" + pts;
  p.style.left = x + "px";
  p.style.top = y + "px";
  playArea.appendChild(p);
  setTimeout(() => p.remove(), 800);
}

/* -----------------------------------------------------------
   11) 命中逻辑
   ----------------------------------------------------------- */
function lowestMatch(predicate) {
  // 返回屏幕最靠下（y 最大）的匹配项，优先消除快掉下去的
  let best = null;
  for (const it of State.items) {
    if (it.dead) continue;
    if (predicate(it) && (!best || it.y > best.y)) best = it;
  }
  return best;
}

function onCorrect(item) {
  State.combo++;
  State.bestCombo = Math.max(State.bestCombo, State.combo);
  const pts = 10 + State.combo * 2;
  State.score += pts;
  State.hits++;
  Audio.correct(State.combo);
  scorePop(item.x + 20, item.y + 40, pts);
  if (State.combo > 0 && State.combo % 5 === 0) showComboFlash(State.combo);
  removeItem(item, true);
  updateHud();
}

function onWrongKey() {
  State.combo = 0;
  Audio.wrong();
  updateHud();
}

function handleKey(ch) {
  if (!State.running || State.paused) return;
  if (!/^[a-z]$/.test(ch)) return;

  if (State.content.startsWith("words")) {
    let active = State.items.find(it => it.id === State.activeId && !it.dead);
    if (!active) {
      // 开始一个以该字母开头的新单词
      active = lowestMatch(it => it.word[0] === ch);
      if (!active) { onWrongKey(); return; }
      State.activeId = active.id;
      active.el.classList.add("active");
    }
    if (active.word[active.typed] === ch) {
      active.typed++;
      flashKey(ch, true);
      if (active.typed >= active.word.length) {
        onCorrect(active);
      } else {
        renderWordProgress(active);
        Audio.correct(State.combo); // 小反馈
      }
    } else {
      onWrongKey();
    }
  } else {
    const hit = lowestMatch(it => it.text === ch);
    if (hit) {
      flashKey(ch, true);
      onCorrect(hit);
    } else {
      onWrongKey();
    }
  }
  updateKeyHighlights();
}

function showComboFlash(n) {
  const el = $("comboFlash");
  el.textContent = n + " 连击!";
  el.classList.remove("show");
  void el.offsetWidth; // reflow 重启动画
  el.classList.add("show");
}

/* -----------------------------------------------------------
   12) HUD
   ----------------------------------------------------------- */
function updateHud() {
  $("scoreVal").textContent = State.score;
  $("comboVal").textContent = State.combo;
  if (State.mode === "level") {
    $("livesVal").textContent = "❤️".repeat(Math.max(0, State.lives)) || "💔";
    $("hudLives").style.display = "";
    const m = Math.floor(State.timeLeft / 60);
    const s = Math.floor(State.timeLeft % 60);
    $("timerVal").textContent = `${m}:${String(s).padStart(2, "0")}`;
    $("hudTimer").style.display = "";
  } else {
    $("hudLives").style.display = "none";
    $("timerVal").textContent = "∞";
  }
}

/* -----------------------------------------------------------
   13) 主循环
   ----------------------------------------------------------- */
let lastT = 0, spawnAcc = 0;
function loop(t) {
  if (!State.running) return;
  if (!lastT) lastT = t;
  const dt = Math.min(0.05, (t - lastT) / 1000);
  lastT = t;

  if (!State.paused) {
    // 计时
    if (State.mode === "level") {
      State.timeLeft -= dt;
      if (State.timeLeft <= 0) { State.timeLeft = 0; endGame(); return; }
    }
    // 生成
    spawnAcc += dt * 1000;
    if (spawnAcc >= spawnInterval()) { spawnAcc = 0; spawn(); }

    // 移动
    const floor = playArea.clientHeight - 30;
    for (const it of State.items) {
      if (it.dead) continue;
      it.y += it.speed * dt;
      it.el.style.transform = `translate(${it.x}px, ${it.y}px)`;
      if (it.y >= floor) onMiss(it);
    }
    updateHud();
    updateKeyHighlights();
  }
  requestAnimationFrame(loop);
}

function onMiss(item) {
  if (!State.running) return;   // 游戏已结束，忽略同一帧里后续的漏字
  Audio.miss();
  removeItem(item, false);
  State.combo = 0;
  if (State.mode === "level") {
    State.lives--;
    if (State.lives <= 0) { updateHud(); endGame(); return; }
  }
  updateHud();
}

/* -----------------------------------------------------------
   14) 开始 / 结束
   ----------------------------------------------------------- */
function clearItems() {
  State.items.forEach(it => it.el.remove());
  State.items = [];
  State.activeId = null;
}

function startGame() {
  Audio.resume();
  // 同步实时难度滑块
  $("difficultyLive").value = State.difficulty;

  State.running = true;
  State.paused = false;
  State.score = 0;
  State.combo = 0;
  State.bestCombo = 0;
  State.hits = 0;
  State.lives = 5;
  State.timeLeft = LEVEL_SECONDS;
  clearItems();
  lastT = 0; spawnAcc = spawnInterval(); // 立即出第一个

  buildKeyboard();
  updateHud();
  updateKeyHighlights();
  showScreen("game");
  Audio.startMusic();
  requestAnimationFrame(loop);
}

function endGame() {
  State.running = false;
  Audio.stopMusic();
  Audio.celebrate();
  clearItems();

  // 星星：依据得分
  const s = State.score;
  let stars = 1;
  if (s >= 250) stars = 2;
  if (s >= 600) stars = 3;
  const starStr = "⭐⭐⭐".split("");
  $("starRow").innerHTML = starStr
    .map((st, i) => `<span class="${i < stars ? "" : "dim"}">⭐</span>`).join("");

  $("finalScore").textContent = State.score;
  $("finalHits").textContent = State.hits;
  $("finalCombo").textContent = State.bestCombo;
  $("resultMascot").innerHTML = CHARACTERS[State.character].svg;
  $("resultTitle").textContent =
    stars === 3 ? "超级厉害！🏆" : stars === 2 ? "做得真好！🎉" : "继续加油！💪";

  showScreen("results");
}

function togglePause(force) {
  if (!State.running) return;
  State.paused = (force === undefined) ? !State.paused : force;
  $("pauseOverlay").classList.toggle("show", State.paused);
  if (State.paused) Audio.stopMusic();
  else { Audio.startMusic(); lastT = 0; }
}

function quitToMenu() {
  State.running = false;
  State.paused = false;
  $("pauseOverlay").classList.remove("show");
  Audio.stopMusic();
  clearItems();
  showScreen("menu");
}

/* -----------------------------------------------------------
   15) 事件绑定
   ----------------------------------------------------------- */
function setupGameControls() {
  $("pauseBtn").addEventListener("click", () => togglePause());
  $("resumeBtn").addEventListener("click", () => togglePause(false));
  $("quitBtn").addEventListener("click", quitToMenu);
  $("musicBtn").addEventListener("click", () => {
    const on = Audio.toggleMusic();
    $("musicBtn").classList.toggle("off", !on);
  });

  // 实时难度滑块
  $("difficultyLive").addEventListener("input", (e) => {
    State.difficulty = +e.target.value;
    $("difficulty").value = State.difficulty;
    updateDiffDots();
  });

  // 实时音量滑块
  $("volumeLive").addEventListener("input", (e) => {
    Audio.resume();
    applyVolume(+e.target.value, e.target);
  });

  // 结算页
  $("playAgainBtn").addEventListener("click", startGame);
  $("backMenuBtn").addEventListener("click", () => showScreen("menu"));
}

function setupKeyboardInput() {
  window.addEventListener("keydown", (e) => {
    if (e.metaKey || e.ctrlKey || e.altKey) return;
    if (e.key === "Escape") { if (State.running) togglePause(); return; }
    if (e.key === " ") { e.preventDefault(); if (State.running) togglePause(); return; }
    const ch = e.key.toLowerCase();
    if (/^[a-z]$/.test(ch)) {
      Audio.resume();
      handleKey(ch);
    }
  });

  // 触屏：点虚拟键盘也能玩
  keyboardEl.addEventListener("pointerdown", (e) => {
    const k = e.target.closest(".key");
    if (!k) return;
    Audio.resume();
    handleKey(k.dataset.key);
  });
}

/* -----------------------------------------------------------
   16) 启动
   ----------------------------------------------------------- */
function init() {
  setupMenu();
  setupGameControls();
  setupKeyboardInput();
  buildKeyboard();
  loadVolume();
  showScreen("menu");
}
document.addEventListener("DOMContentLoaded", init);
