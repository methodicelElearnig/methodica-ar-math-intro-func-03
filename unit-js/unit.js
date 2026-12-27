'use strict';
/* ═══════════════════════════════════════════════════════════════════
   methodica-ar-math-intro-func-03 - unit behaviour (יעד 21.3 מבוא לפונקציות: גרף וייצוג אלגברי, MATH).
   Started 12.11.26 from template-library/_engine-proportion-03 (the canonical engine: the 10.11 engine
   fixes, the Figma speech bubble, the 12.11 hint card). Screens are numbered ONCE across all seven
   components; window.PART_CONFIG (each component's script.js) bounds the range. KICKOFF.md = the map.
   Function prefix for this unit: `if3`.
   ═══════════════════════════════════════════════════════════════════ */

const TOTAL_SCREENS = 71;   /* KICKOFF.md: screens 0-70 */

/* ─── Companions (Elad 12.11.26): the tall YELLOW monster (`גבוהה`, the deck's orange slot, RIGHT on
   screen 0) and the furry GREEN monster (תמונה2, replaces the deck's black, LEFT). Every pose and every
   lobby photo comes per monster; a pose the producer has not sent yet walks POSE_FALLBACK to `standing`. */
const CHARACTER_IDS = ['character-yellow', 'character-green'];
const DEFAULT_CHARACTER = 'character-yellow';
const CHARACTER_STORAGE_KEY = 'ar_introfunc03_selectedCharacter';
const CHARACTER_COLOR = { 'character-yellow': 'yellow', 'character-green': 'green' };

const IMG = '../unit-assets/img/';
const CHARACTER_ASSETS = {
  'character-yellow': {
    standing: IMG + 'yellow-standing.png',
    scooter:  IMG + 'yellow-scooter.png',        /* screen 2 (deck 5) */
    writing:  IMG + 'yellow-writing-notes.png',  /* screen 13 (deck 22-26) */
    scholar:  IMG + 'yellow-scholar.png',        /* screen 46 (deck 63) */
    sprinkler: IMG + 'yellow-sprinkler.png',     /* screens 49-50 */
    bus:      IMG + 'yellow-tour-bus.png',       /* screen 53 */
  },
  'character-green': {
    standing: IMG + 'green-standing.png',
    scooter:  IMG + 'green-scooter.png',
    writing:  IMG + 'green-writing-notes.png',
    scholar:  IMG + 'green-scholar.png',
    sprinkler: IMG + 'green-sprinkler.png',
    bus:      IMG + 'green-tour-bus.png',
  },
};
/* x of the HEAD as a fraction of each still's width - a bubble tail aims there */
const CHARACTER_HEAD_X = {
  'character-yellow': { standing: 0.5 },
  'character-green': { standing: 0.5 },
};
/* owed by the producer (KICKOFF "Asset gaps"): gym clothes (23), glasses+pencil (26), glasses+books (36),
   muscle (42), proud (48), headband/race (55, 63) */
const POSE_FALLBACK = { gym: ['standing'], glasses: ['standing'], books: ['standing'], muscle: ['standing'], proud: ['standing'], race: ['standing'] };

window.lomdaState = window.lomdaState || { selectedCharacter: null };

function getStoredCharacter() {
  try {
    const v = localStorage.getItem(CHARACTER_STORAGE_KEY);
    return CHARACTER_IDS.includes(v) ? v : null;
  } catch (e) { return null; }
}
window.lomdaState.selectedCharacter = getStoredCharacter();

function if3Who() {
  return CHARACTER_IDS.includes(window.lomdaState.selectedCharacter) ? window.lomdaState.selectedCharacter : DEFAULT_CHARACTER;
}
function characterAsset(pose) {
  const id = if3Who();
  if (!CHARACTER_ASSETS[id][pose]) {
    const alt = (POSE_FALLBACK[pose] || []).find(p => CHARACTER_ASSETS[id][p]);
    pose = alt || 'standing';
  }
  return CHARACTER_ASSETS[id][pose];
}

/* Companion CLIPS (Elad 15.11: the yellow set; green still owed). A slot that has a clip carries
   <video data-char-clip="key"> beside its still: the chosen monster's clip plays from the start on every entry,
   and a monster without that clip keeps the still. Keys -> screens: palette = each monster's own card on S0, warmup = S23, smart = S26, asking = S36, cheese = S42, popcorn = S48, climbing = the
   peak-question launches S55 / S63. */
const VID = '../unit-assets/video/';
const CHARACTER_CLIPS = {
  'character-yellow': {
    palette: VID + 'yellow-palette.mp4', warmup: VID + 'yellow-warmup.mp4', smart: VID + 'yellow-smart.mp4',
    asking: VID + 'yellow-asking.mp4', cheese: VID + 'yellow-cheese-puff.mp4', popcorn: VID + 'yellow-popcorn.mp4',
    climbing: VID + 'yellow-climbing.mp4',
    sprinkler: VID + 'yellow-sprinkler.mp4',   /* S50 (Elad 15.11): the sprinkler goes out of control */
  },
  /* Elad 15.11 (green set): the file named "scratching" is a warm-up STRETCH -> warmup (S23); the weight lift
     -> S42 (the notes' "flexes a muscle"). green_boat / green_lab have no screen here (archived, producer-assets). */
  'character-green': {
    palette: VID + 'green-sunglasses.mp4', warmup: VID + 'green-scratching.mp4', smart: VID + 'green-point-on-head.mp4',
    asking: VID + 'green-reading.mp4', cheese: VID + 'green-lift.mp4', popcorn: VID + 'green-popcorn.mp4',
    climbing: VID + 'green-climbing.mp4',
    sprinkler: VID + 'green-sprinkler.mp4',    /* S50 (Elad 15.11) */
  },
};
function if3PaintClips(scope) {
  const who = if3Who();
  (scope || document).querySelectorAll('video[data-char-clip]').forEach(v => {
    const owner = v.dataset.charFixed || who;                 /* the S0 card always shows ITS monster */
    const src = (CHARACTER_CLIPS[owner] || {})[v.dataset.charClip];
    const still = v.parentElement.querySelector(':scope > img');
    if (src) {
      if (v.getAttribute('src') !== src) v.setAttribute('src', src);
      v.hidden = false; if (still) still.hidden = true;
      setTimeout(() => { if (v.closest('.screen.active')) { try { v.currentTime = 0; } catch (e) {} v.play().catch(() => {}); } }, 60);
    } else {
      v.hidden = true; v.pause(); if (still) still.hidden = false;
    }
  });
}

/* Every companion slot is <img data-char-pose="…">; every photo with the monster painted in is
   <img data-char-scene="office-data"> -> office-data-<colour>.jpg. Both repaint on each entry. */
function if3Paint(scope) {
  const who = if3Who();
  (scope || document).querySelectorAll('img[data-char-pose]').forEach(el => {
    const want = characterAsset(el.dataset.charPose);
    if (el.getAttribute('src') !== want) el.setAttribute('src', want);
    const pose = CHARACTER_ASSETS[who][el.dataset.charPose] ? el.dataset.charPose : 'standing';
    el.dataset.char = who;
    el.dataset.poseShown = pose;
    el.dataset.headX = (CHARACTER_HEAD_X[who] || {})[pose] || 0.5;
  });
  (scope || document).querySelectorAll('img[data-char-scene]').forEach(el => {
    const want = IMG + el.dataset.charScene + '-' + CHARACTER_COLOR[who] + '.jpg';
    if (el.getAttribute('src') !== want) el.setAttribute('src', want);
  });
  if3PaintClips(scope);
}

/* ═══ S0 · deck slide 3 - TwoOptionSelection (library template). המשך opens on a pick. ═══ */
function selectOption(cardEl) {
  document.querySelectorAll('#s0 .option-card').forEach(c => {
    c.classList.remove('selected');
    c.setAttribute('aria-checked', 'false');
  });
  cardEl.classList.add('selected');
  cardEl.setAttribute('aria-checked', 'true');
  window.lomdaState.selectedCharacter = cardEl.dataset.value;
  /* Platform layer: the state document + the mirror (40-resume.js setUnitCharacter, same key); without
     it, the mirror only (func-algebric-01) */
  if (typeof setUnitCharacter === 'function') {
    try { setUnitCharacter(cardEl.dataset.value); } catch (e) { console.error('[resume] character', e); }
  } else {
    try { localStorage.setItem(CHARACTER_STORAGE_KEY, cardEl.dataset.value); } catch (e) {}
  }
  const btn = document.getElementById('s0-continue');
  if (btn) btn.disabled = false;
}
function s0Enter() {
  /* the pick restored from the state document (adoptUnitCharacter) is in lomdaState and the mirror alike */
  const saved = CHARACTER_IDS.includes(window.lomdaState.selectedCharacter) ? window.lomdaState.selectedCharacter : getStoredCharacter();
  document.querySelectorAll('#s0 .option-card').forEach(card => {
    const isSel = !!saved && card.dataset.value === saved;
    card.classList.toggle('selected', isSel);
    card.setAttribute('aria-checked', isSel ? 'true' : 'false');
  });
  const cont = document.getElementById('s0-continue');
  if (cont) cont.disabled = !saved;
}
document.addEventListener('keydown', e => {
  const card = e.target.closest && e.target.closest('#s0 .option-card');
  if (card && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); selectOption(card); }
});

/* ─── per-screen entry ─────────────────────────────────────── */
let p3LastScreen = null;   /* repeat-entry guard: the DEV harness re-sends DEV_GOTO until answered */
let p3Fresh = true;
function resetScreenState(n) {
  p3Fresh = (p3LastScreen !== n);
  p3LastScreen = n;
  if3ReadStop(n);   /* QA 30.11.26: leaving a narrated screen silences it */
  if (typeof quizResetScreenState === 'function') quizResetScreenState(n);
  if (typeof quizDdClose === 'function') quizDdClose();
  const sec = document.querySelector(`.screen[data-screen="${n}"]`);
  if (sec) if3Paint(sec);
  switch (n) {
    /* -- component 01 - deck 3-38 -- */
    case 0: s0Enter(); break;
    case 1: if3AppletGate(1); break;                       /* deck 4: the scooter hook applet */
    case 2: if3InviteEnter(); break;                       /* deck 5: invitation + the companion drives in */
    case 3: case 6: case 9: case 12: if3LobbyEnter(n); break;  /* deck 6/10/16/21: the lobby doors */
    case 4: case 7: case 10: if3RoomEnter(n); break;       /* deck 7-8 / 11-13 / 17-18: room + applet */
    case 8: if3ViEnter(); break;                           /* deck 14-15: x = 2.4 */
    case 13: if3AccEnter('s13'); break;                    /* deck 22-26: accordion */
    case 25: if3Q25Enter(); break;                         /* deck 38: points on the axes */
    /* -- component 04 - deck 63-64 -- */
    case 46: if3GalEnter(); break;                         /* deck 63: the spin into Galileo */
    case 47: if3AppletGate(47); break;                     /* deck 64: the גלילאו applet */
    /* -- component 06 - deck 74-81 -- */
    case 56: if3StoryCardEnter(56); break;                 /* deck 75: the letter - the text box drags */
  }
  if3LobbyReturn(n, sec);
  if (sec) if3FitTransition(sec);
  if (sec) {
    if3ZoomInit(sec);
    requestAnimationFrame(() => { if3Layout(sec); if (typeof decorateBubbles === 'function') decorateBubbles(sec); if3Hang(sec); });
  }
  /* a multi-slide screen tells the DEV bar where it is */
}

/* ─── Speech-bubble frame - STANDING 10.11.26: the Figma "Speech Bubbles" component (3139:28942),
   lifted verbatim from the template engine (air-uses-01 QA 09.11). engine.js calls
   decorateBubbles(screen) on every goTo. ─── */
const BUBBLE_R = 11, BUBBLE_I = 1.5, BEAK_HALF = 16.3, BEAK_DEPTH = 14.9;
function bubblePathBottom(w, h, tx) {
  const r = BUBBLE_R, i = BUBBLE_I, td = BEAK_DEPTH, tw = BEAK_HALF;
  const cx = Math.min(w - r - tw - 2, Math.max(r + tw + 2, w * (isFinite(tx) ? tx : 0.5)));
  return `M ${i + r} ${i} H ${w - i - r} A ${r} ${r} 0 0 1 ${w - i} ${i + r}` +
    ` V ${h - i - r} A ${r} ${r} 0 0 1 ${w - i - r} ${h - i}` +
    ` H ${cx + tw} L ${cx} ${h - i + td} L ${cx - tw} ${h - i}` +
    ` H ${i + r} A ${r} ${r} 0 0 1 ${i} ${h - i - r}` +
    ` V ${i + r} A ${r} ${r} 0 0 1 ${i + r} ${i} Z`;
}
function bubblePathSideLeft(w, h) {
  const r = BUBBLE_R, i = BUBBLE_I, cy = h / 2, td = BEAK_DEPTH, th = BEAK_HALF;
  return `M ${i + r} ${i} H ${w - i - r} A ${r} ${r} 0 0 1 ${w - i} ${i + r}` +
    ` V ${h - i - r} A ${r} ${r} 0 0 1 ${w - i - r} ${h - i}` +
    ` H ${i + r} A ${r} ${r} 0 0 1 ${i} ${h - i - r}` +
    ` V ${cy + th} L ${i - td} ${cy} L ${i} ${cy - th}` +
    ` V ${i + r} A ${r} ${r} 0 0 1 ${i + r} ${i} Z`;
}
function bubblePathSideRight(w, h) {
  const r = BUBBLE_R, i = BUBBLE_I, cy = h / 2, td = BEAK_DEPTH, th = BEAK_HALF;
  return `M ${i + r} ${i} H ${w - i - r} A ${r} ${r} 0 0 1 ${w - i} ${i + r}` +
    ` V ${cy - th} L ${w - i + td} ${cy} L ${w - i} ${cy + th}` +
    ` V ${h - i - r} A ${r} ${r} 0 0 1 ${w - i - r} ${h - i}` +
    ` H ${i + r} A ${r} ${r} 0 0 1 ${i} ${h - i - r}` +
    ` V ${i + r} A ${r} ${r} 0 0 1 ${i + r} ${i} Z`;
}
function cmHeadX(fig) {
  const hx = parseFloat(fig.dataset.headX);
  if (!isFinite(hx) || !fig.naturalWidth) return fig.offsetLeft + fig.offsetWidth / 2;
  const artW = Math.min(fig.offsetWidth, fig.offsetHeight * fig.naturalWidth / fig.naturalHeight);
  return fig.offsetLeft + (fig.offsetWidth - artW) / 2 + hx * artW;
}
function decorateBubbles(scope) {
  (scope || document).querySelectorAll('.speech-bubble').forEach(b => {
    const w = b.offsetWidth, h = b.offsetHeight;
    if (!w || !h) return;
    const fig = b.closest('.character-widget') && !b.dataset.tailAt
      ? b.closest('.character-widget').querySelector(':scope > img') : null;
    const tx = fig && fig.offsetWidth ? (cmHeadX(fig) - b.offsetLeft) / w : parseFloat(b.dataset.tailAt);
    const key = w + 'x' + h + (fig ? 'f' + fig.offsetWidth + 'n' + fig.naturalWidth + 'h' + (fig.dataset.headX || '') : '');
    if (fig && !fig.complete && !fig.dataset.tailWait) {
      fig.dataset.tailWait = '1';
      fig.addEventListener('load', () => decorateBubbles(b.parentElement), { once: true });
    }
    if (b.dataset.bubbleSize === key) return;
    b.dataset.bubbleSize = key;
    const stale = b.querySelector('.bubble-shape');
    if (stale) stale.remove();
    if (!b.dataset.bubbleWatched) {
      b.dataset.bubbleWatched = '1';
      if (window.ResizeObserver) new ResizeObserver(() => decorateBubbles(b.parentElement || b)).observe(b);
    }
    const td = BEAK_DEPTH + 4;
    let svg;
    if (b.classList.contains('side-bubble--right')) {
      svg = `<svg class="bubble-shape" style="left:0;top:0;width:${w + td}px;height:${h}px;overflow:visible" viewBox="0 0 ${w + td} ${h}" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><path d="${bubblePathSideRight(w, h)}" fill="white" stroke-width="3" stroke-linejoin="miter"/></svg>`;
    } else if (b.classList.contains('side-bubble')) {
      svg = `<svg class="bubble-shape" style="left:${-td}px;top:0;width:${w + td}px;height:${h}px;overflow:visible" viewBox="${-td} 0 ${w + td} ${h}" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><path d="${bubblePathSideLeft(w, h)}" fill="white" stroke-width="3" stroke-linejoin="miter"/></svg>`;
    } else {
      svg = `<svg class="bubble-shape" style="left:0;top:0;width:${w}px;height:${h + td}px;overflow:visible" viewBox="0 0 ${w} ${h + td}" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><path d="${bubblePathBottom(w, h, tx)}" fill="white" stroke-width="3" stroke-linejoin="miter"/></svg>`;
    }
    b.insertAdjacentHTML('afterbegin', svg);
  });
}

function advanceScreen() { goTo(currentScreen + 1); }

/* The stage is CSS-scaled: a delta read from getBoundingClientRect() is in SCREEN px. */
function stageScale() {
  const app = document.getElementById('app');
  if (!app) return 1;
  const m = new DOMMatrixReadOnly(getComputedStyle(app).transform);
  return m.a || 1;
}

/* ── the click-hint sprite (percent-04's makeClickHint) - plays twice, then goes ── */
const SPARK_DIRS = [
  [0, -80], [56.57, -56.57], [80, 0], [56.57, 56.57],
  [0, 80], [-56.57, 56.57], [-80, 0], [-56.57, -56.57],
];
function makeClickHint(id) {
  const el = document.createElement('div');
  el.className = 'click-hint';
  el.id = id;
  el.setAttribute('aria-hidden', 'true');
  el.innerHTML =
    '<div class="click-hint__ripple1"><img src="../unit-assets/img/hint/ripple-ring-1.svg" alt=""></div>' +
    '<div class="click-hint__ripple2"><img src="../unit-assets/img/hint/ripple-ring-2.svg" alt=""></div>' +
    SPARK_DIRS.map(([dx, dy], i) =>
      `<div class="click-hint__spark" style="--dx:${dx}px; --dy:${dy}px; --d:${i * 3}ms"><img src="../unit-assets/img/hint/spark.svg" alt=""></div>`
    ).join('') +
    '<div class="click-hint__cursor click-hint__hand"><img src="../unit-assets/img/hint/hand.svg" alt=""></div>';
  el.addEventListener('animationend', e => {
    if (e.animationName === 'hintR1Op' && !el.id.endsWith('-hint-scroll')) el.remove();
  });
  return el;
}
function makeDragHint(id) {
  const el = document.createElement('div');
  el.className = 'drag-hint';
  el.id = id;
  el.setAttribute('aria-hidden', 'true');
  el.innerHTML =
    '<div class="drag-hint__travel">' +
      '<div class="drag-hint__ripple"><img src="../unit-assets/img/hint/ripple-ring-2.svg" alt=""></div>' +
      '<div class="drag-hint__cursor drag-hint__hand"><img src="../unit-assets/img/hint/hand.svg" alt=""></div>' +
    '</div>';
  return el;
}

/* ── zoom on pictures outside the quiz screens (accordion graphs, the scroll-card graphs):
   the engine's own chip + overlay, the same wrap quizImageZoomInit makes. ── */
function if3ZoomInit(sec) {
  sec.querySelectorAll('img[data-zoom]').forEach(img => {
    if (img.closest('.img-zoom-wrap')) return;
    const wrap = document.createElement('span');
    wrap.className = 'img-zoom-wrap if3-zoom-wrap';
    img.parentNode.insertBefore(wrap, img);
    wrap.appendChild(img);
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'applet-zoom-btn img-zoom-btn';
    btn.setAttribute('aria-label', 'تكبير الصورة');
    btn.innerHTML = typeof ZOOM_GLYPH !== 'undefined' ? ZOOM_GLYPH : '+';
    btn.onclick = () => quizImageZoomOpen(img.src, img.alt);
    wrap.appendChild(btn);
  });
}

/* ═══════════════════════════════════════════════════════════════════
   Photo layers (func-algebric-01 pattern): a full-stage photo is object-fit: cover; the doors on it
   live in an .if3-layer laid out in the PHOTO's own pixels (data-w × data-h) and follow the same cover
   maths, so a door hotspot stays on its door at any canvas width.
   ═══════════════════════════════════════════════════════════════════ */
function if3Layout(scope) {
  (scope || document).querySelectorAll('.if3-layer').forEach(layer => {
    const stage = layer.parentElement;
    const W = stage.clientWidth, H = stage.clientHeight;
    if (!W || !H) return;
    const w = Number(layer.dataset.w), h = Number(layer.dataset.h);
    const s = Math.max(W / w, H / h);
    /* data-py = the photo's object-position y (0 top - 1 bottom); default centred like object-fit cover */
    const py = layer.dataset.py !== undefined ? Number(layer.dataset.py) : 0.5;
    const ox = (W - w * s) / 2, oy = (H - h * s) * py;
    layer.style.width = w + 'px';
    layer.style.height = h + 'px';
    layer.style.transform = `translate(${ox}px, ${oy}px) scale(${s})`;
    layer.style.setProperty('--if3-s', s);
  });
}
window.addEventListener('resize', () => {
  const sec = document.querySelector('.screen.active');
  if (sec) requestAnimationFrame(() => if3Layout(sec));
});

/* ═══ S2 · deck slide 5 - the invitation (TextWithCallout, media = image). Notes: the invitation
   enters with a suitable animation, then the companion drives in on the scooter and leaves dust.
   Replayed on every fresh entry. ═══ */
function if3InviteEnter() {
  if (!p3Fresh) return;
  const sec = document.getElementById('s2');
  if (!sec) return;
  sec.classList.remove('is-playing');
  /* Elad 15.11: the rider starts fully off the stage - the canvas widens with the window, so the start
     offset is the screen's own width (plus a margin), not a fixed 1280-based number */
  sec.style.setProperty('--if3-ride', (sec.clientWidth + 60) + 'px');
  void sec.offsetWidth;
  sec.classList.add('is-playing');
}

/* ═══ Lobby screens 3 / 6 / 9 / 12 (deck 6 / 10 / 16 / 21). The chosen companion looks enchanted (it is
   painted into the producer's per-monster photo). Notes: the previous room's door closes and the next one
   half opens - a cross-fade from the "from" photo to the "to" photo on a fresh entry. A click on the open
   door enters its room; on 12 (tour end) every door is open to a revisit and המשך is on. ═══ */
function if3LobbyEnter(n) {
  const sec = document.getElementById('s' + n);
  if (!sec) return;
  const to = sec.querySelector('.if3-to');
  if (to && p3Fresh) {
    to.classList.remove('is-in');
    void to.offsetWidth;
    setTimeout(() => to.classList.add('is-in'), 450);
  } else if (to) to.classList.add('is-in');
  const door = sec.querySelector('.if3-door.is-open');
  if (door && !document.getElementById(`s${n}-hint-door`)) {
    setTimeout(() => { if (!document.getElementById(`s${n}-hint-door`)) door.appendChild(makeClickHint(`s${n}-hint-door`)); }, 1400);
  }
}
/* Elad 17.11 (dslide 12): a door on the tour-end lobby (S12) takes the learner back into a room, and from
   there the only way out was the whole tour again (4 -> 5 -> 6 -> ... -> 12). While a room is REVISITED
   from S12, every tour screen (4-11) carries a "חזרה ללובי" button beside חזרה that lands straight back
   on S12. Reaching S12 by any route ends the revisit. */
/* Elad 17.11 (dslide 14, every transition screen): the titles grew to 64/28, and the companion / duo takes
   ALL the free height between the last line of text and the nav bar (it was a fixed 370 / 380px slot). */
function if3FitTransition(sec) {
  const ch = sec.querySelector(':scope > .if3-launch-char, :scope > .p3-duo');
  const tc = sec.querySelector(':scope > .transition-content');
  if (!ch || !tc) return;
  const run = () => {
    if (!sec.classList.contains('active')) return;
    const k = (typeof stageScale === 'function' && stageScale()) || 1;
    const sr = sec.getBoundingClientRect();
    let bottom = 0;
    [...tc.children].forEach(c => { const r = c.getBoundingClientRect(); if (r.height) bottom = Math.max(bottom, (r.bottom - sr.top) / k); });
    if (!bottom) return;
    const top = Math.round(bottom + 18), floor = 636;          /* 9px above the 645 nav bar */
    if (ch.classList.contains('p3-duo')) {
      ch.style.top = top + 'px';
      const v = ch.querySelector('video'); if (v) v.style.height = (floor - top) + 'px';
    } else {
      ch.style.top = top + 'px'; ch.style.bottom = (720 - floor) + 'px'; ch.style.height = 'auto';
    }
  };
  requestAnimationFrame(run);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => requestAnimationFrame(run));
}

let if3Revisit = false;
document.addEventListener('click', e => {
  if (e.target.closest && e.target.closest('#s12 .if3-door.is-link')) if3Revisit = true;
}, true);
function if3LobbyReturn(n, sec) {
  if (n === 12) if3Revisit = false;
  document.querySelectorAll('.if3-lobby-return').forEach(b => { b.hidden = true; });
  if (!if3Revisit || n < 4 || n > 11 || !sec) return;
  let b = sec.querySelector('.if3-lobby-return');
  if (!b) {
    b = document.createElement('button');
    b.type = 'button';
    b.className = 'if3-lobby-return';
    if (typeof navLabel === 'function') navLabel(b, 'العودة إلى الردهة'); else b.textContent = 'العودة إلى الردهة';
    b.addEventListener('click', () => goTo(12));
    sec.appendChild(b);
  }
  b.hidden = false;
}
document.addEventListener('keydown', e => {
  const d = e.target.closest && e.target.closest('.if3-door');
  if (d && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); d.click(); }
});

/* ═══ Rooms 4 / 7 / 10 (deck 7-8, 11-13, 17-18). The room photo with its card; the card's button opens
   the producer applet, which "comes out of the screen, grows and centres; the rest of the room blurs"
   (notes 8, 13, 18). המשך opens when the applet is FINISHED:
     4  חדר הנתונים  - the applet sends nothing: its finish line "הנתונים מסודרים!" is watched from here
     7  שרטוט גרף    - sends nothing: its button turning into "הגרף שורטט" is watched from here
     10 בודקים כלל    - posts {type: 'nudrive-control-room-done'} on "סיימתי לבדוק"
   The applet files stay byte-identical to the producer's (producer-assets/applets-12.11): we read
   their page (same origin), we never write to it. ═══ */
const IF3_APPLETS = {
  1:  { msg: 'hook-complete' },
  4:  { text: 'المعطيات مرتبة' },
  7:  { text: 'رُسم الرسم البياني' },
  10: { msg: 'nudrive-control-room-done' },
  47: { text: 'من كان يصدّق' },   /* deck 64 גלילאו - its last stage, announced by the appended done-signal */
};
const if3AppletDone = {};
const if3AppletOpened = {};
let if3PollTimer = null;

function if3AppletGate(n) {
  const sec = document.querySelector(`.screen[data-screen="${n}"]`);
  const c = sec && sec.querySelector('.btn-continue');
  if (c) c.disabled = !if3AppletDone[n];
  /* platform layer: on S47, 04's last screen, a finished component keeps its button disabled - an applet
     message or the poll after the end click must not re-open it (D-8; materials-uses-01 9ab13fc) */
  if (typeof restoreEndedButton === 'function' && currentScreen === n) { try { restoreEndedButton(); } catch (e) {} }
}
/* Elad 12.11 (dslide 4, 7: "nothing happens after"): the deck runs applet -> next slide (8 -> 9, 13 -> 14,
   18 -> 19). When a room applet is finished, the learner gets a moment on its own finish message, then the
   applet sinks back into the wall screen, the room comes back into focus and the next screen opens. */
const IF3_FINISH_HOLD = 2200, IF3_CLOSE_MS = 650;
function if3AppletFinish(n) {
  if (if3AppletDone[n]) return;
  if3AppletDone[n] = true;
  if3AppletGate(n);
  if (typeof onCustomState === 'function') onCustomState();   /* resume: the applet finishes with no click of ours */
  const sec = document.getElementById('s' + n);
  if (![4, 7, 10].includes(n) || !sec || !sec.classList.contains('is-applet')) return;
  setTimeout(() => {
    if (currentScreen !== n) return;
    sec.classList.add('is-closing');
    setTimeout(() => {
      sec.classList.remove('is-applet', 'is-closing');
      if (currentScreen === n) goTo(n + 1);
    }, IF3_CLOSE_MS);
  }, IF3_FINISH_HOLD);
}
window.addEventListener('message', e => {
  const t = e.data && e.data.type;
  if (!t) return;
  Object.keys(IF3_APPLETS).forEach(k => { if (IF3_APPLETS[k].msg === t) if3AppletFinish(Number(k)); });
  /* Elad 15.11 (dslide 7, again): the patched room applets announce their own finish - works whatever the origin */
  if (t === 'if3-applet-done') { const n = { 'data-room': 4, 'graph-plot': 7, galileo: 47 }[e.data.applet]; if (n) if3AppletFinish(n); }
  /* the data-room applet's own continue message is a further finish signal */
  if (t === 'newdrive:continue' && IF3_APPLETS[currentScreen] && IF3_APPLETS[currentScreen].text) if3AppletFinish(currentScreen);
});
function if3PollApplets() {
  clearInterval(if3PollTimer);
  if3PollTimer = setInterval(() => {
    const n = currentScreen, cfg = IF3_APPLETS[n];
    if (!cfg || !cfg.text || if3AppletDone[n] || !if3AppletOpened[n]) return;
    const fr = document.querySelector(`#s${n} .if3-applet iframe`);
    try {
      const body = fr && fr.contentDocument && fr.contentDocument.body;
      if (body && body.innerText.includes(cfg.text)) if3AppletFinish(n);
    } catch (err) { /* another origin: nothing to read */ }
  }, 400);
}

function if3RoomEnter(n) {
  const sec = document.getElementById('s' + n);
  if (!sec) return;
  /* a finished applet is back in its wall: the room shows with its card (the card's button reopens it) */
  sec.classList.toggle('is-applet', !!if3AppletOpened[n] && !if3AppletDone[n]);
  sec.classList.remove('is-closing');
  sec.classList.remove('is-opening');
  if3AppletGate(n);
  if3PollApplets();
  if (n === 7) if3CardScroll(sec);
}
function if3AppletOpen(n) {
  const sec = document.getElementById('s' + n);
  const box = sec && sec.querySelector('.if3-applet');
  if (!box) return;
  const fr = box.querySelector('iframe');
  if (!fr.getAttribute('src')) fr.setAttribute('src', fr.dataset.src);
  if3AppletOpened[n] = true;
  sec.classList.add('is-applet', 'is-opening');
  setTimeout(() => sec.classList.remove('is-opening'), 900);
  if3PollApplets();
}

/* ── the small scrolling window on the room photo (deck 11-12, 14-15: "FullImageWithTextOverlay - A עם
   חלון נגלל כמו popupwindow קטן"). The bar is the house grey bar on the RIGHT (ltr scroller, rtl inner).
   The scroll gesture plays until the first scroll. ── */
function if3CardScroll(sec) {
  const box = sec.querySelector('.if3-scroll');
  if (!box) return;
  const id = sec.id + '-hint-scroll';
  const drop = () => { const h = document.getElementById(id); if (h) h.remove(); };
  if (!box.dataset.hintWired) { box.dataset.hintWired = '1'; box.addEventListener('scroll', drop, { once: true }); }
  if (document.getElementById(id) || box.scrollTop > 4) return;
  setTimeout(() => {
    if (document.getElementById(id) || box.scrollTop > 4 || box.scrollHeight <= box.clientHeight + 8) return;
    const hint = makeClickHint(id);
    hint.classList.add('if3-scroll-hint');
    hint.addEventListener('animationend', e => { if (e.target === hint && e.animationName === 'hintDrift') drop(); });
    box.closest('.if3-wincard').appendChild(hint);
  }, 600);
}

/* ═══ S8 · deck slides 14-15 - "the graph shows us something new": complete the ordered pair for
   x = 2.4 (KEY 7.2 = 3 · 2.4). Notes: the check button appears only once the box is filled, unlimited
   tries, a wrong answer = ✗ + "נסו שוב", a right one = ✓ and the graph appears below (slide 15), then
   the forward button turns into "להמשך הסיור". The deck's pair reads "(3, …)" - built as (2.4, …)
   (KICKOFF Q2, Elad's go 12.11). ═══ */
const if3Vi = { done: false };
function if3ViEnter() {
  const sec = document.getElementById('s8');
  if (!sec) return;
  sec.classList.toggle('is-solved', if3Vi.done);
  const c = sec.querySelector('.btn-continue');
  if (c) c.disabled = !if3Vi.done;
  if3ViInput();
  if (if3Vi.failed) if3ViShow(false);
  if (!if3Vi.done) if3CardScroll(sec);
}
function if3ViInput() {
  const inp = document.getElementById('s8-input');
  if (!inp) return;
  /* Arabic twin: Arabic-Indic / Persian digits and the Arabic separators become 0-9 . , before the filter */
  const clean = inp.value.replace(/[\u0660-\u0669]/g, d => d.charCodeAt(0) - 0x0660).replace(/[\u06f0-\u06f9]/g, d => d.charCodeAt(0) - 0x06f0)
    .replace(/\u066b/g, '.').replace(/\u066c/g, ',').replace(/[^0-9.,]/g, '');
  if (clean !== inp.value) inp.value = clean;
  const box = inp.closest('.if3-vi');
  if (!if3Vi.done) {
    box.classList.remove('is-wrong');
    const msg = document.getElementById('s8-retry');
    if (msg) msg.hidden = true;
  } else if (!if3Vi.failed) {
    const msg = document.getElementById('s8-retry');
    if (msg) { msg.hidden = false; msg.classList.add('if3-vi-ok'); msg.textContent = 'صحيح جدًا!'; }
  }
  const chk = document.getElementById('s8-check');
  if (chk) {
    chk.hidden = if3Vi.done || !inp.value.trim();
    chk.disabled = inp.value.trim() === '' || inp.value === if3Vi.lastWrong;
  }
}
function if3ViCheck() {
  const inp = document.getElementById('s8-input');
  const typed = inp.value;   /* platform layer: the answer as submitted (the final-wrong view writes the key over it) */
  const v = parseFloat(inp.value.trim().replace(',', '.'));
  const box = inp.closest('.if3-vi');
  const msg = document.getElementById('s8-retry');
  if (Math.abs(v - 7.2) < 1e-9) {
    if3Vi.done = true;
    box.classList.remove('is-wrong');
    box.classList.add('is-right');
    inp.readOnly = true;
    /* QA 25.11 (Elad, ds 8): the feedback lines sit on the feedback colours - green for right, red for wrong */
    if (msg) { msg.hidden = false; msg.classList.add('if3-vi-ok'); msg.textContent = 'صحيح جدًا!'; }
    document.getElementById('s8-check').hidden = true;
    const sec = document.getElementById('s8');
    sec.classList.add('is-solved');
    sec.querySelector('.btn-continue').disabled = false;
    const sc = sec.querySelector('.if3-scroll');
    const reveal = sec.querySelector('.if3-reveal');
    requestAnimationFrame(() => { if (sc && reveal) sc.scrollTo({ top: reveal.offsetTop - 120, behavior: 'smooth' }); });
  } else if ((if3Vi.tries = (if3Vi.tries || 0) + 1) >= 2) {
    /* QA 25.11 (Elad, ds 8): after the SECOND wrong try the right answer is shown (house wording for a non-choice
       question), the box locks, and the rest of the scroll + the forward button open exactly as after a right
       answer. "מעבר לתשובה שלי" flips between the key and what was typed. */
    if3Vi.done = true; if3Vi.failed = true; if3Vi.mine = inp.value;
    inp.readOnly = true;
    document.getElementById('s8-check').hidden = true;
    if3ViShow(false);
    const sec = document.getElementById('s8');
    sec.classList.add('is-solved');
    sec.querySelector('.btn-continue').disabled = false;
    const sc = sec.querySelector('.if3-scroll');
    const reveal = sec.querySelector('.if3-reveal');
    requestAnimationFrame(() => { if (sc && reveal) sc.scrollTo({ top: reveal.offsetTop - 190, behavior: 'smooth' }); });
  } else {
    if3Vi.lastWrong = inp.value;
    box.classList.add('is-wrong');
    if (msg) msg.hidden = false;
    document.getElementById('s8-check').disabled = true;
  }
  /* Platform layer (70-platform.js onViAnswered): report this submit and save. Guarded: the unit runs
     without the layer. */
  if (typeof onViAnswered === 'function') {
    try { onViAnswered(Math.abs(v - 7.2) < 1e-9, if3Vi.done, typed); } catch (e) { console.error('[xAPI] onViAnswered', e); }
  }
}
/* the final-wrong view of S8: the key (7.2, green) or the learner's own value (red) */
function if3ViShow(mine) {
  const inp = document.getElementById('s8-input'), box = inp.closest('.if3-vi'), msg = document.getElementById('s8-retry');
  inp.value = mine ? if3Vi.mine : '7.2';
  box.classList.toggle('is-wrong', mine);
  box.classList.toggle('is-right', !mine);
  if (msg) {
    msg.hidden = false; msg.classList.add('if3-vi-final');
    msg.innerHTML = '<span>الإجابة غير صحيحة.<br>الإجابة الصحيحة معروضة.</span>' +
      `<button type="button" class="fb-answer-toggle if3-vi-toggle" onclick="if3ViShow(${!mine})">${mine ? 'الإجابة الصحيحة' : 'الانتقال إلى إجابتي'}</button>`;
  }
}
document.addEventListener('keydown', e => {
  if (e.target && e.target.id === 's8-input' && e.key === 'Enter') {
    const c = document.getElementById('s8-check');
    if (c && !c.hidden && !c.disabled) c.click();
  }
});

/* ═══ S13 · deck slides 22-26 - AccordionText (func-algebric-01's accordion): one panel open at a time;
   המשך only once every panel has been opened (notes 22-26). The panel column scrolls (bar right). ═══ */
const if3Acc = {};
function if3AccToggle(btn) {
  const item = btn.closest('.acc-item');
  const sec = item.closest('.screen');
  sec.querySelectorAll('.acc-item').forEach(el => {
    if (el !== item) {
      el.classList.remove('open');
      el.querySelector('.acc-head').setAttribute('aria-expanded', 'false');
    }
  });
  const open = item.classList.toggle('open');
  btn.setAttribute('aria-expanded', open ? 'true' : 'false');
  if (open) {
    (if3Acc[sec.id] = if3Acc[sec.id] || {})[item.id] = true;
    const sc = sec.querySelector('.if3-acc-scroll');
    if (sc) sc.scrollTo({ top: item.offsetTop - 2, behavior: 'smooth' });
  }
  if3AccGate(sec);
}
function if3AccGate(sec) {
  const c = sec.querySelector('.btn-continue');
  const seen = if3Acc[sec.id] || {};
  if (c) c.disabled = [...sec.querySelectorAll('.acc-item')].some(it => !seen[it.id]);
}
function if3AccEnter(id) { const sec = document.getElementById(id); if (sec) if3AccGate(sec); }

/* DEV harness: a screen that packs several deck slides lands on the slide (index_dev SUB_STEPS) */
function devGoToStep(n, k) {
  const sec = document.getElementById('s' + n);
  if (!sec) return;
  if ([4, 7, 10].includes(n)) {
    const want = n === 7 ? k === 3 : k === 2;
    if (want && !if3AppletOpened[n]) if3AppletOpen(n);
    if (n === 7 && k === 2) { const sc = sec.querySelector('.if3-scroll'); if (sc) sc.scrollTop = sc.scrollHeight; }
  }
  if (n === 8 && k === 2 && !if3Vi.done) {
    const inp = document.getElementById('s8-input');
    inp.value = '7.2'; if3ViInput(); if3ViCheck();
  }
  if (n === 13 && k >= 2) {
    const item = document.getElementById('s13-acc-' + Math.min(3, k - 1));
    if (item && !item.classList.contains('open')) if3AccToggle(item.querySelector('.acc-head'));
    if (k === 5) setTimeout(() => { const sc = item.querySelector('.if3-acc-inner-scroll'); if (sc) sc.scrollTop = sc.scrollHeight; }, 450);
  }
}

/* ═══════════════════════════════════════════════════════════════════
   Guided Instruction Flow, deck 28-35 (screens 15-22) - the RevealCallout default
   (template-library/GuidedInstructionFlow-RevealCallout, percent-08), one screen per deck slide, two
   exercises of four states. Title, intro and the framed exercise are identical through each exercise;
   only the callout and the frame's filled boxes advance. A question step reveals on the click (no
   צדקתי?, no ✗): the right option gets ✓, the learner's own pick keeps the lavender wash, and the bar
   button opens as המשך (Elad 28.10: never שנמשיך?).
   ═══════════════════════════════════════════════════════════════════ */
/* inPart(n) comes from quiz-engine.js (loaded first) */
const guidedState = {};
const GC_BULB = `<svg class="gc-bulb" viewBox="0 0 20.997 27.9988" fill="none" aria-hidden="true">
  <path d="M17.4818 2.65764C15.2512 0.668476 12.2563 -0.275357 9.25683 0.0699765C4.59833 0.60431 0.748334 4.35748 0.103168 8.99148C-0.387999 12.5078 0.894168 16.0031 3.532 18.34C4.99267 19.6338 5.83033 21.5191 5.83033 23.5095V23.9155C5.83033 26.1671 7.662 27.9988 9.91367 27.9988H11.0803C13.332 27.9988 15.1637 26.1671 15.1637 23.9155V23.5095C15.1637 21.5308 16.0072 19.6321 17.4877 18.3143C19.6108 16.4243 20.9968 13.6885 20.9968 10.6666C20.9968 7.51914 19.6435 4.58398 17.4818 2.65764ZM13.9968 23.9155C13.9968 25.5236 12.6885 26.8319 11.0803 26.8319H9.91367C8.3055 26.8319 6.99717 25.5236 6.99717 23.9155V23.6666H13.9968V23.9155ZM16.7117 17.4441C15.1252 18.8546 14.1655 20.7801 13.9968 22.4996H12.2503V15.4996C12.2503 15.1776 11.9888 14.9161 11.6668 14.9161C11.3448 14.9161 11.0833 15.1776 11.0833 15.4996V22.4996H9.91367V15.4996C9.91367 15.1776 9.65217 14.9161 9.33017 14.9161C9.00817 14.9161 8.74667 15.1776 8.74667 15.4996V22.4996H6.99717C6.83433 20.7906 5.87233 18.8686 4.30667 17.4791C1.97967 15.4166 0.850168 12.3373 1.28217 9.15181C1.85183 4.95064 5.32617 1.68881 9.34733 1.23231C11.9958 0.928476 14.6432 1.76381 16.6118 3.51864C18.5233 5.22314 19.8298 7.81948 19.8298 10.6666C19.8298 13.3348 18.5967 15.7626 16.7117 17.4441Z" fill="currentColor"/>
</svg>`;

function buildGuidedScreens() {
  if (typeof GUIDED === 'undefined') return;
  const app = document.getElementById('app');
  const backRef = document.getElementById('quiz-hint-overlay');
  GUIDED.forEach(cfg => {
    if (!inPart(cfg.screen)) return;
    guidedState[cfg.screen] = { done: false, selected: null };
    const sec = document.createElement('section');
    sec.className = 'screen g-screen if3-g';
    sec.dataset.screen = cfg.screen;
    sec.id = `g${cfg.screen}`;
    const opts = cfg.q ? `<div class="gc-opts" role="radiogroup" aria-label="خيارات الإجابة">
      ${cfg.q.opts.map((o, i) => `
        <div class="gc-opt" role="radio" aria-checked="false" tabindex="0" data-idx="${i}"
             onclick="guidedAnswer(${cfg.screen}, this)"
             onkeydown="if(event.key==='Enter'||event.key===' '){event.preventDefault();guidedAnswer(${cfg.screen}, this);}">${o}</div>`).join('')}
    </div>` : '';
    sec.innerHTML = `
      <h1 class="g-title">${G_TITLE}</h1>
      <p class="g-intro">${G_INTRO}</p>
      <div class="g-layout g-layout--low">
        <div class="g-right">
          <div class="g-frame">${cfg.frame}</div>
        </div>
        ${cfg.card ? `<aside class="g-callout" aria-label="تعليمات المرحلة">
          ${GC_BULB}
          <div class="gc-text">${cfg.card}</div>
          ${opts}
        </aside>` : `<aside class="g-callout g-callout--ghost" aria-hidden="true"></aside>`}
      </div>
      ${cfg.q
        ? `<button class="btn-continue" id="g${cfg.screen}-check" disabled onclick="goTo(${cfg.screen + 1})">متابعة</button>`
        : `<button class="btn-continue" onclick="goTo(${cfg.screen + 1})">متابعة</button>`}
      <button class="btn-back" onclick="goTo(${cfg.screen - 1})">رجوع</button>`;
    app.insertBefore(sec, backRef);
  });
}
function guidedAnswer(screen, el) {
  const st = guidedState[screen];
  if (st.done) return;
  st.done = true;
  st.selected = Number(el.dataset.idx);
  const cfg = GUIDED.find(g => g.screen === screen);
  document.querySelectorAll(`#g${screen} .gc-opt`).forEach(o => {
    const idx = Number(o.dataset.idx);
    o.classList.add('locked');
    o.classList.remove('selected');
    o.setAttribute('aria-checked', o === el ? 'true' : 'false');
    if (idx === cfg.q.correct) o.classList.add('correct');
    else if (idx === st.selected) o.classList.add('chosen');
  });
  document.getElementById(`g${screen}-check`).disabled = false;
  /* platform layer (70-platform.js): the pick is saved, never reported (guide §6.3c rule 8) */
  if (typeof onGuidedAnswered === 'function') { try { onGuidedAnswered(screen); } catch (e) { console.error('[resume] guided', e); } }
}
/* the in-card pills and the door-icon forward buttons take the nav-label sizer too, so their SemiBold
   hover never changes their width (Elad 12.11: "like the normal button hover") */
document.addEventListener('DOMContentLoaded', () => {
  document.querySelectorAll('.if3-pill').forEach(b => { if (!b.querySelector('.nav-label') && typeof navLabel === 'function') navLabel(b, b.textContent.trim()); });
  document.querySelectorAll('.if3-btn-door > span:first-child').forEach(sp => { sp.classList.add('nav-label'); sp.dataset.label = sp.textContent.trim(); });
});
/* before engine.js's DOMContentLoaded handler counts and opens the screens */
document.addEventListener('DOMContentLoaded', buildGuidedScreens);

/* ═══ S25 · deck slide 38 - multi-select on the cube function. Notes: a point (dot + label) appears on
   the axes ONLY when its option is picked; with the feedback, draw the graph through the correct points.
   Calibrated on learning-q2.jpg (1536x1024): origin (639, 640), 149.4 px per x unit, 8.2 px per y unit.
   The curve is k(x) = x³ clipped to the drawn axes (y -40..75). ═══ */
const IF3_Q25 = {
  ox: 639, oy: 640, sx: 149.4, sy: 8.2, W: 1536, H: 1024,
  pts: { a: [1, 1], b: [-3, 27], c: [-3, -27], d: [5, 15], e: [4, 64], f: [-2, 8] },
  /* label side per point, so no label leaves the picture */
  side: { a: 'r', b: 'r', c: 'r', d: 'l', e: 'l', f: 'r' },
};
function if3Q25Px(x, y) { const g = IF3_Q25; return [g.ox + x * g.sx, g.oy - y * g.sy]; }
function if3Q25Build() {
  const fig = document.querySelector('#q25 .if3-q25-fig');
  if (!fig || fig.dataset.built) return;
  fig.dataset.built = '1';
  const g = IF3_Q25;
  let path = '';
  for (let x = Math.cbrt(-40); x <= Math.cbrt(75) + 1e-9; x += 0.02) {
    const [px, py] = if3Q25Px(x, x * x * x);
    path += (path ? ' L ' : 'M ') + px.toFixed(1) + ' ' + py.toFixed(1);
  }
  const svg = `<svg class="if3-q25-svg" viewBox="0 0 ${g.W} ${g.H}" aria-hidden="true">
    <path class="if3-q25-curve" d="${path}" fill="none" stroke-width="7" stroke-linecap="round"/></svg>`;
  const marks = Object.entries(g.pts).map(([id, [x, y]]) => {
    const [px, py] = if3Q25Px(x, y);
    return `<span class="if3-q25-pt if3-q25-pt--${g.side[id]}" data-id="${id}" style="left:${(px / g.W * 100).toFixed(2)}%;top:${(py / g.H * 100).toFixed(2)}%">` +
      `<span class="if3-q25-dot"></span><span class="if3-q25-lbl"><bdi dir="ltr">(${x}, ${y})</bdi></span></span>`;
  }).join('');
  fig.insertAdjacentHTML('beforeend', svg + marks);
}
function if3Q25Sync() {
  const sec = document.getElementById('q25');
  if (!sec) return;
  const st = typeof quizState !== 'undefined' ? quizState[25] : null;
  const done = !!(st && st.done);
  const key = QUESTIONS.find(q => q.screen === 25).correctSet;
  /* ONE pass, and a write only when the state really changes: any class write re-fires this observer, and two
     passes that disagree (22.11 freeze; 25.11 the "my answer" view un-marks a key option) loop forever.
     A point shows when its option is picked or marked right; once done, every RIGHT point shows (the drawn graph
     passes through them), picked or not. */
  sec.querySelectorAll('.scq-opt').forEach(o => {
    const pt = sec.querySelector(`.if3-q25-pt[data-id="${o.dataset.id}"]`);
    if (!pt) return;
    const on = o.classList.contains('selected') || o.classList.contains('correct') || (done && key.includes(o.dataset.id));
    if (pt.classList.contains('is-on') !== on) pt.classList.toggle('is-on', on);
  });
  if (sec.classList.contains('is-graphed') !== done) sec.classList.toggle('is-graphed', done);
  /* the zoom shows a copy of the figure outside #q25 - the figure carries the state itself so the curve comes along */
  const fig = sec.querySelector('.if3-q25-fig');
  if (fig && fig.classList.contains('is-graphed') !== done) fig.classList.toggle('is-graphed', done);
}
function if3Q25Enter() {
  if3Q25Build();
  const sec = document.getElementById('q25');
  if (!sec) return;
  if (!sec.dataset.watched) {
    sec.dataset.watched = '1';
    new MutationObserver(() => if3Q25Sync()).observe(sec, { subtree: true, attributes: true, attributeFilter: ['class'], childList: true });
  }
  if3Q25Sync();
}
function if3Q25Zoom() {
  const fig = document.querySelector('#q25 .if3-q25-fig');
  if (fig && typeof quizNodeZoomOpen === 'function') quizNodeZoomOpen(fig);
}

/* ═══ DEV harness sub-steps (Elad 15.11, dslide 13: the DEV ▶ looped inside screen 7). Each multi-slide
   screen lands on the deck state its sub-entry names; the engine's DEV bridge calls this after goTo(n).
     4.1 = deck 7 (room)      4.2 = deck 8 (applet open)
     7.1 = deck 11 (card)     7.2 = deck 12 (card scrolled down)   7.3 = deck 13 (applet open)
     8.1 = deck 14 (empty)    8.2 = deck 15 (7.2 answered, graph revealed)
     10.1 = deck 17 (room)    10.2 = deck 18 (applet open)
     13.1 = deck 22 (closed)  13.2-13.4 = deck 23-25 (panel 1-3 open)   13.5 = deck 26 (panel 3, scrolled down)
   Dev-only: nothing calls it in the learner's flow. ═══ */
function unitDevStep(n, k) {
  setTimeout(() => {
    if (currentScreen !== n) return;
    const sec = document.getElementById('s' + n);
    if (!sec) return;
    if ([4, 7, 10].includes(n)) {
      const last = n === 7 ? 3 : 2;
      if (k === last) { if (!sec.classList.contains('is-applet')) if3AppletOpen(n); return; }
      sec.classList.remove('is-applet', 'is-opening', 'is-closing');
      const sc = sec.querySelector('.if3-scroll');
      if (sc) sc.scrollTo({ top: n === 7 && k === 2 ? sc.scrollHeight : 0 });
      return;
    }
    if (n === 8 && k === 2 && !if3Vi.done) {
      const inp = document.getElementById('s8-input');
      inp.value = '7.2'; if3ViInput(); if3ViCheck();
      return;
    }
    if (n === 13) {
      const items = [...sec.querySelectorAll('.acc-item')];
      const want = k >= 2 ? items[Math.min(k, 4) - 2] : null;
      items.forEach(it => { if (it !== want && it.classList.contains('open')) if3AccToggle(it.querySelector('.acc-head')); });
      if (want && !want.classList.contains('open')) if3AccToggle(want.querySelector('.acc-head'));
      if (k === 5 && want) {
        const inner = want.querySelector('.acc-body [class*="scroll"]') || sec.querySelector('.if3-acc-scroll');
        setTimeout(() => inner && inner.scrollTo({ top: inner.scrollHeight }), 400);
      }
    }
  }, 120);
}

/* ═══ S41 · deck slides 56-57 - "לחצו כאן" in the feedback opens the explainer-video popup; X closes it back to
   41 (notes). The clip = YouTube (IF3_EXPLAINER), loaded on open and unloaded on close. ═══ */
const IF3_EXPLAINER = 'https://www.youtube-nocookie.com/embed/dsRnra8YfWI?rel=0&modestbranding=1&hl=ar&autoplay=1';   /* Elad 22.11 */
function if3VideoOpen() {
  const pop = document.getElementById('if3-video-popup');
  if (!pop) return;
  const f = document.getElementById('if3-video');
  /* platform layer (70-platform.js): the player's API parameters, then the played / paused wiring */
  if (f) f.src = (typeof ytPopupSrc === 'function') ? ytPopupSrc(IF3_EXPLAINER) : IF3_EXPLAINER;
  if (f && typeof onExplainerOpen === 'function') { try { onExplainerOpen(f); } catch (e) { console.error('[xAPI] explainer open', e); } }
  pop.classList.remove('hidden');
}
function if3VideoClose() {
  const pop = document.getElementById('if3-video-popup');
  if (!pop) return;
  const f = document.getElementById('if3-video');
  /* platform layer: an open 'played' is closed with its 'paused' before the player goes */
  if (f && typeof onExplainerClose === 'function') { try { onExplainerClose(f); } catch (e) { console.error('[xAPI] explainer close', e); } }
  if (f) f.removeAttribute('src');   /* stops playback */
  pop.classList.add('hidden');
}
document.addEventListener('keydown', e => { if (e.key === 'Escape') if3VideoClose(); });

/* ═══ S46 · deck slide 63 - the companion spins and comes out of the turn dressed as Galileo; the bubble rises
   after ~2 s (notes: 'after a second or two'). Elad 15.11: a better transformation - wind-up squash, three
   accelerating turns with a lift, a gold/purple glow + sparkle burst at the fastest point (the costume swaps under
   it), a landing bounce. Fresh entry only - a return shows the costume and the bubble at once. ═══ */
function if3GalEnter() {
  const sec = document.getElementById('s46');
  if (!sec) return;
  const img = sec.querySelector('.if3-gal-char img');
  if (!p3Fresh) { sec.dataset.galRun = ''; sec.classList.remove('is-spinning'); sec.classList.add('is-done'); img.setAttribute('src', characterAsset('scholar')); return; }
  sec.classList.remove('is-spinning', 'is-done');
  img.setAttribute('src', characterAsset('standing'));
  void sec.offsetWidth;
  sec.classList.add('is-spinning');
  /* each run owns its timers: a quick leave-and-return must not let the previous run's timers fire into this one */
  const run = String(Date.now()); sec.dataset.galRun = run;
  const live = () => currentScreen === 46 && sec.dataset.galRun === run;
  /* the costume swaps under the brightest moment of the burst (the spin's fastest, mid-turn) */
  setTimeout(() => { if (live()) img.setAttribute('src', characterAsset('scholar')); }, 980);
  setTimeout(() => { if (live()) { sec.classList.add('is-done'); decorateBubbles(sec); } }, 2050);
}

/* ═══ Companions on question screens (comp 05, 15.11): a question with `companion: { pose, bubble }` gets the
   shared .character-widget (bottom-left, bubble ABOVE - 720-companion-placement) right after the engine builds the
   screens. The pose is the chosen monster's still (if3Paint fills it on entry). ═══ */
function if3AddCompanions() {
  QUESTIONS.forEach(q => {
    if (!q.companion) return;
    const sec = document.getElementById('q' + q.screen);
    if (!sec || sec.querySelector(':scope > .character-widget')) return;
    sec.insertAdjacentHTML('beforeend', `<div class="character-widget if3-q-char" data-no-zoom>${q.companion.bubble ? `<div class="speech-bubble">${q.companion.bubble}</div>` : ''}${q.companion.clip ? `<video data-char-clip="${q.companion.clip}" muted playsinline preload="auto" hidden aria-hidden="true"></video>` : ''}<img data-char-pose="${q.companion.pose}" src="" alt="الشخصية المرافقة" data-no-zoom></div>`);
  });
}
if (typeof quizBuildScreens === 'function') {
  const if3BuildBase = quizBuildScreens;
  quizBuildScreens = function () { if3BuildBase(); if3AddCompanions(); };
}

/* ═══ S56 · deck slide 75 (Elad 15.11): the story text box sits at the BOTTOM and can be dragged out of the way
   (the engine's feedback-box drag, stage-scale aware); a fresh entry puts it back in place. ═══ */
function if3StoryCardEnter(n) {
  const card = document.querySelector(`#s${n} .if3-story-card`);
  if (!card) return;
  if (p3Fresh) card.style.transform = '';
  if (typeof quizFeedboxDrag === 'function') quizFeedboxDrag(card);
}

/* QA 23.11 (Elad, dslide 43 גורף): lettered sections hang - the lines after "א. " start under the TEXT, not
   under the letter. air-uses auHang lifted as-is ([[720-section-hanging-indent]]): the paragraph opening
   /^[א-ת]\.\s/ gets padding = its "א. " prefix width in its own font and text-indent = minus that; the bold-only
   paragraphs right after it get the same padding. The probe sits in <body>, outside the scaled stage. */
function if3Hang(sec) {
  if (!sec) return;
  const probe = document.createElement('span');
  probe.style.cssText = 'position:absolute;visibility:hidden;white-space:pre;top:-9999px;left:-9999px';
  document.body.appendChild(probe);
  sec.querySelectorAll('p').forEach(p => {
    if (p.dataset.hang) return;
    const m = p.textContent.trim().match(/^([\u05d0-\u05ea\u0621-\u064a])\.\s/);
    if (!m) return;
    const cs = getComputedStyle(p.querySelector('strong') || p);
    probe.style.font = cs.font;
    probe.textContent = m[0];
    const w = Math.round(probe.getBoundingClientRect().width);
    if (!w) return;
    p.dataset.hang = '1';
    p.style.paddingInlineStart = w + 'px';
    p.style.textIndent = -w + 'px';
    for (let q = p.nextElementSibling; q && q.tagName === 'P'; q = q.nextElementSibling) {
      const t = q.textContent.trim(), b = q.querySelector('strong'), bold = b && b.textContent.trim() === t;
      if (!bold || /^[\u05d0-\u05ea\u0621-\u064a]\.\s/.test(t)) break;
      q.dataset.hang = '1';
      q.style.paddingInlineStart = w + 'px';
    }
  });
  probe.remove();
}

/* ═══ QA 30.11.26 (ds 8) · producer voice-over for the closing lines ("זה היתרון של הגרף!"): the Figma "Text Reading with
   Audio" mode button (האזנה / עצירה), lifted from func-algebric-03 fa3Read*. Standing rule 24.11: the text is on screen,
   the narration plays on demand and never gates the forward button. Leaving the screen stops it. ═══ */
function if3ReadPaint(n) {
  const a = document.getElementById(`s${n}-narration`), b = document.getElementById(`s${n}-audio`);
  if (!a || !b) return;
  const on = !a.paused && !a.ended;
  b.classList.toggle('is-playing', on);
  b.setAttribute('aria-pressed', String(on));
  b.setAttribute('aria-label', on ? 'إيقاف القراءة الصوتية' : 'الاستماع إلى النص');
  const l = b.querySelector('.tra-label');
  if (l) l.textContent = on ? l.dataset.pause : l.dataset.play;
}
function if3ReadToggle(n) {
  const a = document.getElementById(`s${n}-narration`);
  if (!a) return;
  if (!a.dataset.wired) { a.dataset.wired = '1'; ['play', 'pause', 'ended'].forEach(ev => a.addEventListener(ev, () => if3ReadPaint(n))); }
  if (a.paused || a.ended) { if (a.ended) a.currentTime = 0; const p = a.play(); if (p && p.catch) p.catch(() => {}); }
  else a.pause();
  if3ReadPaint(n);
}
function if3ReadStop(n) {
  document.querySelectorAll('audio[id$="-narration"]').forEach(a => {
    const k = Number(a.id.slice(1));
    if (k !== n && !a.paused) { a.pause(); a.currentTime = 0; if3ReadPaint(k); }
  });
}
