'use strict';
/* ═══════════════════════════════════════════════════════════════════
   methodica-ar-math-intro-func-03 - platform glue: xAPI reporting + resume on the 720-core engine.

   The platform files (10-identity / 20-xapi / 40-resume / 50-loader / 90-boot, report-modal) are
   methodica-science-air-uses-01's (2026-12-01; live and published 29.11), the same engine family.
   This file is the unit's own glue, on air-uses-01's 70-platform.js: the generic core (partResult,
   the stop, partExit, the engine-question painters) is that file's; from
   methodica-math-func-algebric-01 (c1003e2): value inputs and dropdowns in the typed spec, a RIGHT
   answer sent in its KEYED form, PART_PASS { ratio }, the guided screens' hook and the YouTube
   wiring. Re-derived for this unit:
     - every graded question but one is an ENGINE question (QUESTIONS), reported through XAPI_QMAP;
     - S8 (01-004 q1, numeric 7.2) is unit.js's own value box (if3ViCheck): it reports through
       onViAnswered, two tries, the keyed '7.2' when right;
     - the drag on S29 (02-002 q1) is a Kata `matching` read through XAPI_DND (tokens = source);
     - the one-blank dropdowns S31 / S35 are Kata `choice` (the pool is the catalogue's answers),
       S53's two blanks a `performance` (the values in step order);
     - the guided screens S15-22 (items 007 / 008, solved-exercise, no Kata question) report
       nothing; their unscored picks are saved (onGuidedAnswered);
     - video: the S11 film (01-005) and the S41 explainer popup (03-003) are YouTube - played /
       paused through the IFrame API on the finished element (QA D-1); the companion clips are
       muted illustrations and report nothing;
     - the five applets (S1, S4, S7, S10, S47) post completion only; no score, nothing reported.

   Definition-only. Seams it reads (each component's script.js):
     PART_CONFIG, SCREEN_TO_SUBCONTENT, XAPI_QMAP, XAPI_EVAL_ITEMS, XAPI_DND, PART_PASS, XAPI_STOP,
     XAPI_POPUP_VIDEO_ITEM
   Seams it provides: partExit, partResult, stopBlocks, endComponentAtStop, stopButton,
     lastScreenButton, capturePartPayload, applyResumeVars, applyResumeDom, restoreScreenUI,
     repaintScreen, applyExecutionState, onQuizAnswered, onQuizCommitted, onQuizHint, onViAnswered,
     onGuidedAnswered, onCustomState, initQuizFieldSaves, ytLeave, ytPopupSrc, onExplainerOpen,
     onExplainerClose, partBoot.
   Design: Documentation/reporting-and-resume/ADDING-REPORTING-AND-RESUME.md; unit notes in
   docs-and-tools/REPORTING-RESUME.md.
   ═══════════════════════════════════════════════════════════════════ */

var PART_FIRST = (window.PART_CONFIG && typeof window.PART_CONFIG.start === 'number') ? window.PART_CONFIG.start : 0;
var PART_LAST  = (window.PART_CONFIG && typeof window.PART_CONFIG.end === 'number') ? window.PART_CONFIG.end : TOTAL_SCREENS - 1;
var PART_PREV  = (window.PART_CONFIG && window.PART_CONFIG.prev) || null;

/* The screen whose forward click ends the component: in this unit always the last one. */
function partEndScreen() { return PART_LAST; }

/* No field ids to watch - initQuizFieldSaves() covers typing and picking (40-resume.js O-2 hook). */
var RESUME_INPUT_IDS = [];
var RESUME_TEXT_IDS  = [];

function _pq(n) { return QUESTIONS.find(function (x) { return x.screen === n; }) || null; }
/* An ENGINE question screen: a QUESTIONS entry the engine built markup for (not `custom`). */
function _eq(n) { var q = _pq(n); return (q && !q.custom && document.getElementById('q' + n)) ? q : null; }
function _partQuestions() { return QUESTIONS.filter(function (q) { return inPart(q.screen) && quizState[q.screen]; }); }
function _qmap(n) { return (typeof XAPI_QMAP !== 'undefined' && XAPI_QMAP[n]) || null; }

/* Every '<item>/<qKey>' this component answers; with scoredOnly, only the graded items' questions.
   XAPI_QMAP also lists S8 (unit.js's own box), so its question counts like the engine's. */
function _partQKeys(scoredOnly) {
  var out = [], map = (typeof XAPI_QMAP !== 'undefined') ? XAPI_QMAP : {};
  Object.keys(map).forEach(function (s) {
    var key = map[s][0] + '/' + map[s][1];
    if (scoredOnly && !_xapiIsEval(map[s][0])) return;
    if (out.indexOf(key) === -1) out.push(key);
  });
  return out;
}

/* ═══════════════════ Reporting call sites ═══════════════════ */

/* Bidi isolates / marks the screen wraps math in (U+2066-2069, LRM/RLM, embeddings) are never part
   of a catalogue string (runbook class F). */
function _clean(v) { return String(v == null ? '' : v).replace(/[‎‏‪-‮⁦-⁩]/g, '').trim(); }
function _optIndex(q, id) {
  var opts = q.options || [];
  for (var i = 0; i < opts.length; i++) if (opts[i].id === id) return i;
  return -1;
}
/* a dropdown value -> its index in the blank's pool (the catalogue's answers order) */
function _poolIndex(blank, v) {
  var pool = (blank && blank.pool) || [];
  var i = pool.indexOf(v);
  if (i === -1) { var c = _clean(v); for (var k = 0; k < pool.length; k++) if (_clean(pool[k]) === c) return k; }
  return i;
}
function _dnd(n) { return (typeof XAPI_DND !== 'undefined' && XAPI_DND[n]) || null; }

/* The typed spec xapiResponse() takes (20-xapi.js) - never a string joined here. A choice is an
   INDEX into the catalogue's answers (the option order is the catalogue's, asserted by
   _test/verify-metadata.js). Every shape the screen can honestly give is handed over and the
   catalogue's questionType decides which one is read. */
function quizAnswerSpec(q, st) {
  try {
    if (q.type === 'single') return { choices: st.selected ? [_optIndex(q, st.selected)] : [] };
    if (q.type === 'multi') return { choices: (st.selectedSet || []).map(function (id) { return _optIndex(q, id); }) };
    if (q.type === 'dropdown') {
      var vals = (st.selectedSet || []).map(_clean);
      return {
        choices: vals[0] ? [_poolIndex(q.blanks[0], (st.selectedSet || [])[0])] : [],
        steps: vals.slice(),
        text: vals.join(' | ')
      };
    }
    if (q.type === 'dnd') {
      var d = _dnd(q.screen) || {}, drops = st.drops || {}, pairs = [], order = [];
      q.zones.forEach(function (_, z) {
        var t = drops[z];
        if (t === undefined) return;
        order.push(Number(t));
        if (!d.zones) return;
        var other = d.zones[z];
        pairs.push(d.tokens === 'source' ? { source: Number(t), target: other } : { source: other, target: Number(t) });
      });
      return { pairs: pairs, order: order };
    }
    if (q.type === 'value-input') {
      /* A RIGHT answer that is an accepted equivalent of the key ("7,2", "07", a rounding through
         altInputs) goes out in the KEYED form, so it equals the catalogue's pattern (func-algebric
         c1003e2, MOE Monday 18.11.26). A wrong answer goes out as given. */
      var right = (typeof quizIsCorrect === 'function') && quizIsCorrect(q, st);
      var ins = (st.selectedSet || []).map(function (x) { return x == null ? '' : String(x).trim(); });
      var key = q.correctInputs || [];
      var keyedOk = ins.length === key.length && ins.every(function (v, i) { return v === String(key[i]); });
      if (right && !keyedOk && key.length) ins = key.map(String);
      return ins.length === 1 ? { value: ins[0], text: ins[0] } : { steps: ins, text: ins.join(' | ') };
    }
    return { text: JSON.stringify(st.selectedSet || st.selected || '') };
  } catch (e) { console.error('[xAPI] answer spec', q && q.screen, e); return { text: '' }; }
}

/* quizCheck(), after the verdict and BEFORE any marking, on every submit. isLast = correct ||
   attempts exhausted; the Retry gate makes attempt 2 a real second attempt. */
function onQuizAnswered(screen, q, st, correct) {
  var m = _qmap(screen);
  if (!m) return;
  var isLast = correct || st.attempts >= q.maxAttempts;
  xapiAnswered(m[0], m[1], correct, isLast, quizAnswerSpec(q, st));
}
/* quizCheck()'s tail, after the last commitment on every path (§8.3, D-13). */
function onQuizCommitted(screen) { flushResumeSave(); }
/* quizOpenHint(), after its done-guard: reported once per question (the hints ledger). */
function onQuizHint(screen) {
  var m = _qmap(screen);
  if (m) xapiRequestedHint(m[0], m[1]);
}

/* S8 (unit.js if3ViCheck): the value box f(2.4) = 7.2, two tries, no hint. `done` is true after a
   right answer or the second wrong one = the last answer. A right answer goes out keyed ('7.2'
   whatever the spelling: "7,2", "7.20"). */
function onViAnswered(correct, isLast, typed) {
  var m = _qmap(8);
  if (!m) return;
  xapiAnswered(m[0], m[1], !!correct, !!(correct || isLast), { value: correct ? '7.2' : _clean(typed), text: _clean(typed) });
  flushResumeSave();
}

/* The guided screens S15-22 (unit.js guidedAnswer): saved, never reported (§6.3c rule 8). */
function onGuidedAnswered(screen) { flushResumeSave(); }

/* A hand-built screen's state changed (accordion, applets; wired with resume). */
function onCustomState() { scheduleResumeSave(); }

/* An explicit result for every graded item's 'completed' (xapiItemResult, 20-xapi.js), from
   XAPI_Q_RESULTS: success = all its questions right, scaled = right / count. */
var XAPI_ITEM_RESULT = {};
Object.keys((typeof XAPI_EVAL_ITEMS !== 'undefined') ? XAPI_EVAL_ITEMS : {}).forEach(function (item) {
  XAPI_ITEM_RESULT[item] = function () {
    var keys = _partQKeys(true).filter(function (k) { return k.split('/')[0] === item; });
    var n = keys.filter(function (k) { return !!XAPI_Q_RESULTS[k]; }).length;
    return { success: keys.length > 0 && n === keys.length, score: { scaled: keys.length ? n / keys.length : 0 } };
  };
});

/* ═══════════════════ The end of the component ═══════════════════ */

/* The button whose click ends this component: the last question's own button (01 q25, 02 q35,
   03 q45, 05 q54) or the last screen's continue (04 s47 המשך, 06 s62 / 07 s70 סיימתי). */
function lastScreenButton() {
  var e = partEndScreen();
  if (_eq(e)) return document.getElementById('q' + e + '-check');
  return document.querySelector('.screen[data-screen="' + e + '"] .btn-continue');
}

/* The component result, from XAPI_Q_RESULTS (the same truth the 'answered' statements carried).
   Unanswered questions count as not correct.
   • PART_PASS { need, sets } (the opening promises "K of N": 02 = 3 of 4, 03 = 2 of 3): a set is
     one promised question and passes when every catalogue question in it is right;
     success = passed >= need, scaled = passed / sets. 03's two harder questions stay out.
   • PART_PASS { ratio } (05, 06, 07 - no bar on screen; the ministry's 08.10 rule, as
     func-algebric-01-05): success = right / graded >= ratio, scaled = right / graded.
   • no promise (01, the warm-up): success true, scaled = right / graded; 04 (no question):
     success true, no score. */
function _setsPassed(sets) {
  return sets.filter(function (set) {
    return set.every(function (k) { return XAPI_Q_RESULTS[k] === true; });
  }).length;
}
function partResult() {
  var pass = (typeof PART_PASS !== 'undefined') ? PART_PASS : null;
  if (pass && pass.sets) {
    var passed = _setsPassed(pass.sets);
    return { success: passed >= pass.need, score: { scaled: passed / pass.sets.length } };
  }
  var keys = _partQKeys(true);
  if (!keys.length) return { success: true };
  var n = keys.filter(function (k) { return !!XAPI_Q_RESULTS[k]; }).length;
  var scaled = n / keys.length;
  if (pass && typeof pass.ratio === 'number') return { success: scaled >= pass.ratio, score: { scaled: scaled } };
  return { success: true, score: { scaled: scaled } };
}

/* ── A mid-component stop (XAPI_STOP; only 03 declares one, at 41) ──
   s36 promises "3 שאלות ... ענו נכון על 2 שאלות ומעלה כדי להתקדם". Below that, the forward click off
   the last of them ends the component there ('completed', success:false) and the harder questions
   (s42-45) are not shown (guide §6.4, rule of 23.09.26). FAILS OPEN: every question of every set
   must have a recorded result before the verdict counts. */
function _stop() { return (typeof XAPI_STOP !== 'undefined' && XAPI_STOP) ? XAPI_STOP : null; }
function _stopFailed() {
  var s = _stop();
  if (!s || !s.sets) return false;
  var complete = s.sets.every(function (set) {
    return set.every(function (k) { return typeof XAPI_Q_RESULTS[k] === 'boolean'; });
  });
  if (!complete) return false;
  return _setsPassed(s.sets) < s.need;
}
function stopBlocks(n) { var s = _stop(); return !!s && n === s.at && inPart(n) && _stopFailed(); }
function stopButton() { var s = _stop(); return s ? document.getElementById('q' + s.at + '-check') : null; }

/* End the component HERE, on the stop screen. Idempotent (ledger-guarded); navigates nowhere. */
function endComponentAtStop() {
  var res = partResult();
  try { xapiEndComponent(res, stopButton()); } catch (e) { console.error('[xAPI] end at stop', e); }
  try { setUnitResult(partResultKey(), 'fail'); } catch (e) { console.error('[resume] result', e); }
  flushResumeSave();
}

function partResultKey() { return 'methodica_ar_math_intro_func_03_c' + currentPartSlug().slice(-2) + '_result'; }

/* engine.js goTo() calls this instead of hopping when n leaves [PART_FIRST, PART_LAST].
   Forward off the end screen = the learner's last click: report the component, disable the button,
   record the verdict, flush - and navigate NOWHERE (the platform owns routing, §8.12). Only a
   DEV_NAV walkthrough (?dev=1 without ?registration) goes on to the next component. */
function partExit(dir, n) {
  if (_restoring) return;
  if (dir < 0) {
    if (DEV_NAV) goToPrevPart();
    return;
  }
  var e = partEndScreen();
  if (currentScreen !== e) return;
  /* an engine question on the end screen must be answered */
  if (_eq(e) && !(quizState[e] && quizState[e].done)) return;
  var res = partResult();
  try { xapiEndComponent(res, lastScreenButton()); } catch (err) { console.error('[xAPI] end component', err); }
  try { setUnitResult(partResultKey(), res.success ? 'pass' : 'fail'); } catch (err) { console.error('[resume] result', err); }
  flushResumeSave();
  if (DEV_NAV && window.PART_CONFIG && window.PART_CONFIG.next) goToNextPart();
}

/* The keyboard is engine.js navArrow: an arrow presses the screen's own forward / back control,
   never past an unanswered question or a locked gate; under DEV_NAV the raw walk. */

/* ═══════════════════ Resume hooks ═══════════════════
   RESUME_ENABLED decides (10-identity.js). One state document per component (40-resume.js v6):
   where the learner is, the verdicts, every engine question's state (submitted AND pending, §8.8
   rule 4), and the unit's own screen state (unit.js), restored before the screen
   repaints. */

/* What an engine question needs to come back. lastWrongSig is this unit's Retry gate (it also
   carries the submitted wrong answer, which the pending painter reads back); tgl is the side of the
   answer toggle that shows; dndHintDone = the drag gesture was already shown. retryOk / retryVals /
   dndOk are NOT stored: the painters re-derive them through the engine's own markers. */
var RESUME_Q_FIELDS = ['attempts', 'done', 'wasCorrect', 'hintUsed', 'selected', 'selectedSet', 'lastWrongSig', 'tgl', 'drops', 'dndHintDone'];

function _copy(o) { return JSON.parse(JSON.stringify(o == null ? null : o)); }
function _pick(src, fields) {
  var o = {};
  fields.forEach(function (k) {
    if (src[k] === undefined) return;
    o[k] = (src[k] && typeof src[k] === 'object') ? _copy(src[k]) : src[k];
  });
  return o;
}

/* This component's payload. */
function capturePartPayload() {
  var qs = {};
  _partQuestions().forEach(function (q) { qs[q.screen] = _pick(quizState[q.screen], RESUME_Q_FIELDS); });
  var p = { currentScreen: currentScreen, qResults: _copy(XAPI_Q_RESULTS), q: qs };
  if (typeof auCaptureCustom === 'function') {
    try { var c = auCaptureCustom(); if (c && Object.keys(c).length) p.au = c; } catch (e) { console.error('[resume] capture custom', e); }
  }
  return p;
}

/* Refill an object in place - other files hold the reference. */
function _refill(target, src) {
  Object.keys(target).forEach(function (k) { delete target[k]; });
  Object.keys(src || {}).forEach(function (k) { target[k] = src[k]; });
}

/* Restores the variables. Idempotent - applyExecutionState runs it twice. Runs BEFORE goTo, so
   the screens' entry hooks already find the restored state. */
function applyResumeVars(st) {
  if (!st) return;
  if (st.qResults && typeof st.qResults === 'object') {
    _refill(XAPI_Q_RESULTS, {});
    Object.keys(st.qResults).forEach(function (k) { XAPI_Q_RESULTS[k] = !!st.qResults[k]; });
  }
  var qs = st.q || {};
  Object.keys(qs).forEach(function (key) {
    var n = Number(key), q = _pq(n);
    if (!q || !inPart(q.screen) || !quizState[n]) return;
    var src = qs[key] || {};
    RESUME_Q_FIELDS.forEach(function (k) {
      if (src[k] === undefined) return;
      quizState[n][k] = (src[k] && typeof src[k] === 'object') ? _copy(src[k]) : src[k];
    });
  });
  if (st.au && typeof auApplyCustom === 'function') {
    try { auApplyCustom(st.au); } catch (e) { console.error('[resume] apply custom', e); }
  }
}

/* Nothing here lives only in the DOM once the painters have run. */
function applyResumeDom(st) { /* intentionally empty - see restoreScreenUI */ }

/* The dispatch - a branch for every stateful screen type (§8.8 rule 11). Every painter repaints
   from state, never resets it, never reports, is idempotent and safe on a clean screen. */
function restoreScreenUI(n) {
  if (!inPart(n)) return;
  if (typeof auRestoreCustom === 'function') {
    try { auRestoreCustom(n); } catch (e) { console.error('[resume] custom painter', n, e); }
  }
  var q = _eq(n);
  if (q) paintQuestion(n, q);
}

/* ── this unit's own screen state (unit.js), per component, under `au` in the payload ──
     vi     S8 (01-004): the f(2.4) box - unit.js if3Vi {done, failed, tries, lastWrong, mine} and the
            value in the box (typed, pending or final). Gates S8's המשך.
     acc    S13: the accordion panels already opened (if3Acc.s13; the gate of המשך)
     app    S1, S4, S7, S10, S47: the applets FINISHED (if3AppletDone; the gate of המשך). An applet
            opened but not finished comes back on its card: its inner state lives in the producer's
            bundle and is not ours to read (as func-algebric-01's applets).
     g      S16, S20: the guided picks (guidedState {done, selected}); unscored, never reported
   Transient by design: the staged entrances (p3Fresh), the lobby revisit, the narration, the hints
   shown, which side of S8's answer toggle shows (it opens on the key, as live). */
var AU_APPLETS = [1, 4, 7, 10, 47];
function _viBox() { return document.getElementById('s8-input'); }
function auCaptureCustom() {
  var o = {};
  if (inPart(8) && typeof if3Vi !== 'undefined') {
    var inp = _viBox();
    var v = if3Vi.failed ? (if3Vi.mine || '') : (inp ? inp.value : '');
    if (if3Vi.done || if3Vi.tries || v) {
      o.vi = { done: !!if3Vi.done, failed: !!if3Vi.failed, tries: if3Vi.tries || 0,
               lastWrong: if3Vi.lastWrong != null ? String(if3Vi.lastWrong) : null, value: String(v || '') };
    }
  }
  if (inPart(13) && typeof if3Acc !== 'undefined' && if3Acc.s13) {
    var acc = Object.keys(if3Acc.s13).filter(function (k) { return if3Acc.s13[k]; });
    if (acc.length) o.acc = acc;
  }
  if (typeof if3AppletDone !== 'undefined') {
    var app = AU_APPLETS.filter(function (n) { return inPart(n) && if3AppletDone[n]; });
    if (app.length) o.app = app;
  }
  if (typeof guidedState !== 'undefined') {
    var g = {};
    Object.keys(guidedState).forEach(function (k) {
      var s = guidedState[k];
      if (inPart(Number(k)) && s && s.done) g[k] = { selected: s.selected };
    });
    if (Object.keys(g).length) o.g = g;
  }
  return o;
}
function auApplyCustom(c) {
  if (!c || typeof c !== 'object') return;
  if (c.vi && typeof c.vi === 'object' && inPart(8) && typeof if3Vi !== 'undefined') {
    if3Vi.done = !!c.vi.done;
    if3Vi.failed = !!c.vi.failed;
    if3Vi.tries = Number(c.vi.tries) || 0;
    if3Vi.lastWrong = typeof c.vi.lastWrong === 'string' ? c.vi.lastWrong : undefined;
    if3Vi.mine = c.vi.failed ? String(c.vi.value || '') : undefined;
    if3Vi.value = String(c.vi.value || '');
  }
  if (Array.isArray(c.acc) && inPart(13) && typeof if3Acc !== 'undefined') {
    if3Acc.s13 = if3Acc.s13 || {};
    c.acc.forEach(function (id) { if (typeof id === 'string') if3Acc.s13[id] = true; });
  }
  if (Array.isArray(c.app) && typeof if3AppletDone !== 'undefined') {
    c.app.forEach(function (n) { n = Number(n); if (AU_APPLETS.indexOf(n) !== -1 && inPart(n)) if3AppletDone[n] = true; });
  }
  if (c.g && typeof c.g === 'object' && typeof guidedState !== 'undefined') {
    Object.keys(c.g).forEach(function (k) {
      var st = guidedState[k], sel = c.g[k] && c.g[k].selected;
      if (!st || !inPart(Number(k)) || typeof sel !== 'number') return;
      st.done = true; st.selected = sel;
    });
  }
}
/* The painters for what the screens' own entry (resetScreenState) does not draw from state. */
function _paintVi() {
  var inp = _viBox(), sec = document.getElementById('s8');
  if (!inp || !sec || typeof if3Vi === 'undefined') return;
  var box = inp.closest('.if3-vi'), msg = document.getElementById('s8-retry'), chk = document.getElementById('s8-check');
  inp.value = if3Vi.failed ? '7.2' : (if3Vi.value || '');
  inp.readOnly = !!if3Vi.done;
  if (box) box.classList.toggle('is-right', !!if3Vi.done && !if3Vi.failed);
  if3ViEnter();   /* is-solved, המשך, the right line, the final-wrong view, the check pill */
  if (if3Vi.done) {
    if (chk) chk.hidden = true;
    if (box && !if3Vi.failed) box.classList.add('is-right');
    return;
  }
  /* the first wrong try, untouched since: the wrong look and the retry line, the check shut */
  if (if3Vi.lastWrong != null && inp.value === if3Vi.lastWrong) {
    if (box) box.classList.add('is-wrong');
    if (msg) msg.hidden = false;
    if (chk) chk.disabled = true;
  }
}
function _paintGuided(n) {
  var st = (typeof guidedState !== 'undefined') ? guidedState[n] : null;
  if (!st || !st.done || typeof GUIDED === 'undefined') return;
  var cfg = GUIDED.find(function (g) { return g.screen === n; });
  if (!cfg || !cfg.q) return;
  document.querySelectorAll('#g' + n + ' .gc-opt').forEach(function (o) {
    var idx = Number(o.dataset.idx);
    o.classList.add('locked');
    o.classList.remove('selected');
    o.setAttribute('aria-checked', idx === st.selected ? 'true' : 'false');
    o.classList.toggle('correct', idx === cfg.q.correct);
    o.classList.toggle('chosen', idx === st.selected && idx !== cfg.q.correct);
  });
  var b = document.getElementById('g' + n + '-check');
  if (b) b.disabled = false;
}
function auRestoreCustom(n) {
  if (n === 8) _paintVi();
  else if (typeof guidedState !== 'undefined' && guidedState[n]) _paintGuided(n);
  else if (n === 13 && typeof if3AccEnter === 'function') if3AccEnter('s13');
  else if (AU_APPLETS.indexOf(n) !== -1 && typeof if3AppletGate === 'function') if3AppletGate(n);
}

/* ── engine questions: single, multi, dropdown, dnd (the four types of this unit) ── */
function _hintBtn(n) { return document.getElementById('q' + n + '-hint'); }
function _retryTitle(q, partial) {
  return q.fb ? { title: partial ? (q.fb.retryPartial || FB_PARTIAL_RETRY) : q.fb.retry, body: '' } : null;
}
/* the answer the last wrong check was given: [selected, selectedSet, drops, tailValue] (quizAnswerSig) */
function _lastWrong(st) {
  try { var a = JSON.parse(st.lastWrongSig); return Array.isArray(a) ? a : []; } catch (e) { return []; }
}
function _viInputs(n) { return Array.prototype.slice.call(document.querySelectorAll('#q' + n + ' .vi-input')); }
function _ddSelects(n) { return Array.prototype.slice.call(document.querySelectorAll('#q' + n + ' .dd-select')); }
function _clearSlot(inp) {
  inp.classList.remove('wrong', 'correct', 'mark-ok', 'mark-bad');
  var slot = inp.parentNode;
  if (slot && slot.classList && slot.classList.contains('vi-slot')) delete slot.dataset.mark;
}

/* Put the learner's own answer back on the screen with no verdict marks: the state every marker
   of the engine starts from. A value box's `disabled` is left to the applet gate / the marker. */
function _paintAnswer(n, q, st) {
  var sec = document.getElementById('q' + n);
  sec.classList.remove('is-solved');
  var vals = st.selectedSet || [];
  if (q.type === 'single' || q.type === 'multi') {
    var picked = q.type === 'multi' ? vals : (st.selected ? [st.selected] : []);
    sec.querySelectorAll('.scq-opt').forEach(function (o) {
      o.classList.remove('selected', 'correct', 'wrong', 'locked');
      var on = picked.indexOf(o.dataset.id) !== -1;
      if (on) o.classList.add('selected');
      o.setAttribute('aria-checked', on ? 'true' : 'false');
    });
  } else if (q.type === 'dropdown') {
    _ddSelects(n).forEach(function (s, i) {
      s.value = vals[i] || '';
      if (!vals[i]) s.selectedIndex = 0;
      s.classList.remove('wrong', 'correct');
      s.disabled = false;
    });
    try { quizFitSelects(n); } catch (e) {}
  } else if (q.type === 'dnd') {
    st.heldToken = null;
    q.zones.forEach(function (_, i) {
      var box = document.getElementById('q' + n + '-zone-' + i);
      if (box) box.classList.remove('mark-ok', 'mark-bad');
    });
    sec.querySelectorAll('.dnd-bank .dnd-token').forEach(function (t) { t.disabled = false; });
    quizDndRender(n, q);
  } else if (q.type === 'value-input') {
    _viInputs(n).forEach(function (inp, i) { inp.value = vals[i] || ''; _clearSlot(inp); });
  }
}
function _hasAnswer(q, st) {
  if (q.type === 'single') return !!st.selected;
  if (q.type === 'dnd') return Object.keys(st.drops || {}).length > 0;
  return (st.selectedSet || []).some(function (v) { return !!v; });
}
/* what live play requires before צדקתי? opens (quizSelect / quizDropdownChange / quizInputChange) */
function _answerReady(q, st) {
  var vals = st.selectedSet || [];
  if (q.type === 'single') return !!st.selected;
  if (q.type === 'multi') return vals.length > 0;
  if (q.type === 'dnd') return Object.keys(st.drops || {}).length >= (q.minDrops || q.zones.length);
  if (q.type === 'value-input' && q.allowEmpty) return vals.some(function (v) { return !!v; });
  var need = q.type === 'dropdown' ? q.blanks.length : _viInputs(q.screen).length;
  return vals.length >= need && !vals.some(function (v) { return !v; });
}

/* The finished look: exactly what quizCheck's correct / final-wrong branches leave, in their
   order. `partial` is read BEFORE quizMarkOutcome, as quizCheck does. */
function _paintDone(n, q, st) {
  var hb = _hintBtn(n);
  if (hb) hb.style.display = 'none';
  if (st.wasCorrect) {
    quizMarkOutcome(n, q, true);
    quizShowFeedback(n, 'correct', q.fb && q.fb.correct);
  } else {
    var partial = quizIsPartial(q, st);
    quizMarkOutcome(n, q, false);
    var fb = q.fb ? Object.assign({}, q.fb.wrong) : null;
    if (fb && partial) fb.title = q.fb.finalPartial || FB_PARTIAL_FINAL;
    quizShowFeedback(n, 'wrong', fb);
    if (q.type === 'value-input' || q.type === 'dnd' || (q.type === 'dropdown' && q.answerToggle !== false)) quizAnswerToggleAdd(n, q);
    /* §8.10 - the toggle opens on the solution, exactly as live; "my answer" is re-applied by
       pressing it once (st.tgl is kept by initQuizFieldSaves' click listener) */
    var tb = document.querySelector('#q' + n + '-feedbox .fb-answer-toggle');
    if (st.tgl === 'answer' && tb) { tb.click(); st.tgl = 'answer'; }
  }
  quizFinish(n);   // stepper, locked options, the finished button; st.done is already true
}

/* The first-wrong look, or a plain pending answer. Each type keeps what live play keeps: the ✓ on
   what was right and is unchanged, the ✗ and the retry line only while nothing changed. */
function _paintPending(n, q, st) {
  var sec = document.getElementById('q' + n);
  var check = document.getElementById('q' + n + '-check');
  if (check) navLabel(check, 'هل إجابتي صحيحة؟');
  quizHideFeedback(n);
  var untouched = false;
  if (st.attempts > 0) {
    var hb = _hintBtn(n);
    if (hb && q.hintPolicy === 'after-wrong') hb.style.visibility = 'visible';
    if (st.lastWrongSig) {
      var lw = _lastWrong(st), lwSel = lw[0], lwSet = Array.isArray(lw[1]) ? lw[1] : [];
      if (q.type === 'single') {
        /* the retry took the wrong pick off: untouched while nothing is picked */
        if (!st.selected) {
          var w = lwSel ? sec.querySelector('.scq-opt[data-id="' + lwSel + '"]') : null;
          if (w) w.classList.add('wrong');
          quizShowFeedback(n, 'wrong', _retryTitle(q, false));
          untouched = true;
        }
      } else if (q.type === 'multi') {
        var picked = st.selectedSet || [];
        var kept = lwSet.filter(function (id) { return (q.correctSet || []).indexOf(id) !== -1; });
        kept.forEach(function (id) {
          if (picked.indexOf(id) === -1) return;
          var k = sec.querySelector('.scq-opt[data-id="' + id + '"]');
          if (k) k.classList.add('correct');
        });
        untouched = kept.length === picked.length && kept.every(function (id) { return picked.indexOf(id) !== -1; });
        if (untouched) {
          lwSet.forEach(function (id) {
            if (kept.indexOf(id) !== -1) return;
            var o = sec.querySelector('.scq-opt[data-id="' + id + '"]');
            if (o) o.classList.add('wrong');
          });
          quizShowFeedback(n, 'wrong', _retryTitle(q, kept.length > 0));
        }
      } else if (q.type === 'dnd') {
        /* live, every card stays after a wrong check (✓ locked, ✗ in place) until the learner
           touches one (quiz-engine.js quizMarkRetry, client 11.11.26) */
        if (quizAnswerSig(st) === st.lastWrongSig) {
          quizMarkRetry(n, q);
          quizShowFeedback(n, 'wrong', _retryTitle(q, quizIsPartial(q, st)));
          untouched = true;
        } else {
          /* edited since: live, the first touch takes every ✗ off (quizDndClearBad), the ✓ boxes and
             the retry line stay */
          var lwDrops = (lw[2] && typeof lw[2] === 'object') ? lw[2] : {};
          var wasOk = quizDndVerdicts(q, { drops: lwDrops });
          q.zones.forEach(function (_, i) {
            var box = document.getElementById('q' + n + '-zone-' + i);
            if (box) { box.classList.toggle('mark-ok', !!wasOk[i] && lwDrops[i] !== undefined); box.classList.remove('mark-bad'); }
          });
          quizShowFeedback(n, 'wrong', _retryTitle(q, wasOk.some(function (v, i) { return v && lwDrops[i] !== undefined; })));
        }
      } else if (q.type === 'dropdown' || q.type === 'value-input') {
        if (quizAnswerSig(st) === st.lastWrongSig) {
          /* still the submitted answer: the retry marks and line, through the engine's own marker
             (it also sets retryOk / retryVals for the next edit) */
          var partial = quizIsPartial(q, st);
          quizMarkRetry(n, q);
          quizShowFeedback(n, 'wrong', _retryTitle(q, partial));
          untouched = true;
        } else if (q.type === 'dropdown') {
          st.retryVals = lwSet.slice();
          st.retryOk = lwSet.map(function (v, i) { return !!q.blanks[i] && v === q.blanks[i].correct; });
          _ddSelects(n).forEach(function (s, i) { s.classList.toggle('correct', !!st.retryOk[i] && s.value === st.retryVals[i]); });
        } else {
          st.retryVals = lwSet.slice();
          st.retryOk = quizSlotVerdicts(q, { selectedSet: lwSet }).slotOk.slice();
          _viInputs(n).forEach(function (inp, i) { if (st.retryOk[i] && inp.value === st.retryVals[i]) quizPaintSlot(inp, true); });
        }
      }
    }
  }
  /* live, the check stays shut after a retry "until a new selection"; quizSetCheck adds the
     Retry gate (the same answer as the last wrong one) */
  quizSetCheck(n, untouched || !_answerReady(q, st));
}

function paintQuestion(n, q) {
  var st = quizState[n];
  if (!st || !document.getElementById('q' + n)) return;
  if (!st.done && !st.attempts && !_hasAnswer(q, st)) return;      // clean screen - leave untouched
  _paintAnswer(n, q, st);
  if (st.done) _paintDone(n, q, st);
  else _paintPending(n, q, st);
  try { quizStepperUpdate(n); } catch (e) {}
  if (st.dndHintDone) { var h = document.querySelector('#q' + n + ' .drag-hint'); if (h) h.classList.add('hidden'); }
}

/* Every navigation repaints the target screen from state (engine.js goTo, after
   resetScreenState). Skipped while restoring - applyExecutionState paints explicitly. */
function repaintScreen(n) {
  if (_restoring) return;
  beginRepaint();
  try {
    restoreScreenUI(n);
    restoreEndedButton();
  } catch (e) { console.error('[resume] repaintScreen', e); }
  finally { endRepaint(); }
}

/* Replay a saved payload onto this component (character-materials-02's). */
function applyExecutionState(st, screenOverride) {
  if (!st) return;
  _restoring = true;
  var _origSend = window.sendStatement720;
  window.sendStatement720 = function () {};
  var _inRange = function (v) {
    return typeof v === 'number' && v >= PART_FIRST && v <= PART_LAST &&
      !!document.querySelector('.screen[data-screen="' + v + '"]');
  };
  try {
    applyResumeVars(st);
    var _n = _inRange(screenOverride) ? screenOverride
           : (_inRange(st.currentScreen) ? st.currentScreen : PART_FIRST);
    goTo(_n);
    applyResumeVars(st);
    applyResumeDom(st);
    restoreScreenUI(currentScreen);
    restoreEndedButton();
  } catch (e) {
    console.error('[resume] apply', e);
  } finally {
    window.sendStatement720 = _origSend;
    _restoring = false;
  }
  try { xapiSeedAnsweredFromResume(); } catch (e) {}
  xapiCurrentItem = null;
}

/* Pending answers are saved as they are made (O-2): a pick, a drop or a typed value arms the
   debounced save. Bubble phase on document, so the element's own handler has already updated its
   state. */
function initQuizFieldSaves() {
  var arm = function (e) {
    var t = e && e.target;
    if (t && t.closest && t.closest('.quiz-screen, .screen')) scheduleResumeSave();
  };
  document.addEventListener('input', arm);
  document.addEventListener('change', arm);
  document.addEventListener('click', function (e) {
    var t = e && e.target, tg = t && t.closest ? t.closest('.fb-answer-toggle') : null;
    if (tg && !resumeIsPainting()) {
      var sec = tg.closest('.quiz-screen');
      var st = sec ? quizState[Number(sec.dataset.screen)] : null;
      if (st) st.tgl = tg.dataset.mode;
    }
    arm(e);
  });
  document.addEventListener('pointerup', arm);
}

/* ═══════════════════ YouTube ═══════════════════
   S11 (component 01, item 005): the iframe is in the markup with a FIXED youtube-nocookie URL,
   enablejsapi=1 and data-yt-item="005" - func-algebric-01's (itself character-materials-02 /
   percent-05 / ratio-04 / percent-08, incl. QA B-4). ytApplyOrigin adds origin=location.ORIGIN over
   http(s) only (nothing from location.href - the launch URL carries the reporting token, QA D-1,
   Documentation/reporting-and-resume/KNOWN-ISSUE-youtube-forigin-token-leak.md). ytWirePlayers
   attaches YT.Player to the FINISHED element with no videoId / playerVars, so the API never
   rebuilds it and never appends `forigin`. engine.js goTo() stops a wired player on leaving its
   screen (ytLeave: an open 'played' is closed with its 'paused' first).

   S41 (component 03, item XAPI_POPUP_VIDEO_ITEM = '003'): the explainer popup, outside the screens.
   unit.js sets its src on open (through ytPopupSrc: the same two parameters) and removes it on
   close. onExplainerOpen attaches the same kind of player to that element; onExplainerClose closes
   an open 'played' with its 'paused' and swaps in a clean copy of the iframe, so the next opening
   gets a fresh player on a fresh element (the API keeps one player per element). */
var YT_API_SRC = 'https://www.youtube.com/iframe_api';
function _ytOrigin() {
  return /^https?:$/.test(window.location.protocol) ? 'origin=' + encodeURIComponent(window.location.origin) : '';
}
function _ytWire(f, item) {
  if (f.__ytPlayer || !window.YT || !YT.Player) return;
  var title = f.getAttribute('title');
  try {
    f.__ytPlayer = new YT.Player(f, { events: {
      onReady: function () { try { if (title) f.setAttribute('title', title); } catch (_) {} },
      onStateChange: function (e) {
        try { xapiYouTubeState(e, item); } catch (_) {}
        try { if (title && f.getAttribute('title') !== title) f.setAttribute('title', title); } catch (_) {}
      } } });
  } catch (e) { console.error('[youtube] attach', e); }
}
/* Load the IFrame API once; run cb when it is ready (at once if it already is). */
function _ytApi(cb) {
  if (window.YT && YT.Player) { cb(); return; }
  var prev = window.onYouTubeIframeAPIReady;
  window.onYouTubeIframeAPIReady = function () {
    if (typeof prev === 'function') { try { prev(); } catch (e) {} }
    cb();
  };
  if (!document.querySelector('script[src="' + YT_API_SRC + '"]')) {
    var s = document.createElement('script');
    s.src = YT_API_SRC;
    s.onerror = function () { console.warn('[youtube] iframe API unavailable - the video plays, not reported'); };
    document.head.appendChild(s);
  }
}
function ytWirePlayers() {
  var frames = document.querySelectorAll('iframe[data-yt-item]');
  if (!frames.length) return;
  _ytApi(function () { frames.forEach(function (f) { _ytWire(f, f.getAttribute('data-yt-item')); }); });
}
/* Stop a WIRED player on leaving its screen. */
function ytLeave(f) {
  var p = f && f.__ytPlayer;
  if (!p) return false;
  if (typeof p.stopVideo !== 'function') {
    try {
      if (f.contentWindow) f.contentWindow.postMessage(JSON.stringify({ event: 'command', func: 'pauseVideo', args: [] }), 'https://www.youtube-nocookie.com');
    } catch (e) {}
    return true;
  }
  try {
    if (p.__xapiPlaying && window.YT && YT.PlayerState) xapiYouTubeState({ target: p, data: YT.PlayerState.PAUSED }, f.getAttribute('data-yt-item'));
    p.__xapiPlaying = false;
    p.stopVideo();
  } catch (e) { console.error('[youtube] leave', e); }
  return true;
}
function ytApplyOrigin() {
  var o = _ytOrigin();
  if (!o) return;   // file:// has origin "null" - YouTube rejects it
  document.querySelectorAll('iframe[data-yt-item]').forEach(function (f) {
    var s = f.getAttribute('src');
    if (!s || /[?&]origin=/.test(s) || !/youtube-nocookie\.com\/embed\//.test(s)) return;
    f.setAttribute('src', s + (s.indexOf('?') < 0 ? '?' : '&') + o);
  });
}

/* the popup's URL (unit.js IF3_EXPLAINER) with the API parameters - only where it is reported */
function _popupItem() { return (typeof XAPI_POPUP_VIDEO_ITEM !== 'undefined' && XAPI_POPUP_VIDEO_ITEM) || null; }
function ytPopupSrc(src) {
  if (!_popupItem() || !src || /[?&]enablejsapi=/.test(src)) return src;
  var o = _ytOrigin();
  return src + (src.indexOf('?') < 0 ? '?' : '&') + 'enablejsapi=1' + (o ? '&' + o : '');
}
function onExplainerOpen(f) {
  var item = _popupItem();
  if (!item || !f) return;
  f.setAttribute('data-yt-popup', item);
  _ytApi(function () { if (f.isConnected && f.getAttribute('src')) _ytWire(f, item); });
}
function onExplainerClose(f) {
  if (!f || !f.__ytPlayer) return;
  var p = f.__ytPlayer, item = f.getAttribute('data-yt-popup');
  try {
    if (p.__xapiPlaying && window.YT && YT.PlayerState) xapiYouTubeState({ target: p, data: YT.PlayerState.PAUSED }, item);
    p.__xapiPlaying = false;
  } catch (e) { console.error('[youtube] popup close', e); }
  /* a clean element for the next opening; unit.js then clears the old one's src (it is detached) */
  try {
    var fresh = document.createElement('iframe');
    ['id', 'title', 'allowfullscreen', 'allow', 'referrerpolicy', 'class'].forEach(function (a) {
      if (f.hasAttribute(a)) fresh.setAttribute(a, f.getAttribute(a));
    });
    if (f.parentNode) f.parentNode.replaceChild(fresh, f);
  } catch (e) { console.error('[youtube] popup swap', e); }
}

/* The part's own boot, called once from 90-boot.js (was engine.js's DOMContentLoaded block):
   build the question screens, scale, land. The guided screens were built by unit.js's own
   DOMContentLoaded listener, registered before 90-boot.js's. */
function partBoot() {
  if (typeof quizBuildScreens === 'function') quizBuildScreens();
  scaleApp();
  try { ytApplyOrigin(); } catch (e) { console.error('[boot] ytApplyOrigin', e); }
  /* NOT a hard goTo(0): goTo() treats n < PART_FIRST as leaving the component. */
  goTo(firstScreen());
  try { ytWirePlayers(); } catch (e) { console.error('[boot] ytWirePlayers', e); }
}
