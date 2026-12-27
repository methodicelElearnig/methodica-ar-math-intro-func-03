/* ═══════════════════ verify-report - methodica-ar-math-intro-func-03 ═══════════════════
   NOT DEPLOYED. Every component booted through the REAL loader (harness.js) and walked by the
   scripted learner (drive.js) through the page's own handlers:
     right   - every question right at once: each answered.last response equals Kata's
               correctXapiResponsesPattern (_test/kata-patterns.json) character for character,
               every item opened and closed once, in screen order, the component 'completed' once,
               last, with the promised result.
     retry   - wrong once, then right: answered (false) then answered.last (true) per question with
               two attempts; one answered.last where there is one attempt.
     wrong   - wrong on every attempt: the result below every promise; 03 stops at screen 41.
   Plus: the pass lines one below / on the line (02, 05, 06, 07), the 03 stop, hints reported once,
   Back never closes an item, the guided picks report nothing, YouTube played / paused on the item
   (S11 and the S41 popup), nothing sent before the component 'initialized', no console error, no
   identifier declared in two files.
   Copied from methodica-science-air-uses-01 (2026-12-01; itself temp-volume-01's) and re-derived
   for this unit.

     NODE_PATH=%TEMP%/lomda-test-tf/node_modules node _test/verify-report.js [group,group]
   groups: walk, pass, stop, hint, back, video, names */
'use strict';
const H = require('./harness');
const DRIVE = require('./drive');
const fs = require('fs');
const path = require('path');
const R = H.makeReporter('verify-report');
const only = (process.argv[2] || '').split(',').filter(Boolean);
const want = g => !only.length || only.includes(g);

const KATA = JSON.parse(fs.readFileSync(path.join(__dirname, 'kata-patterns.json'), 'utf8'));
const cfg = (p, name) => p.json('typeof ' + name + ' === "undefined" ? null : ' + name);
/* the stub logs a question as opts.questionId, an item / component as objectId */
const objId = s => String((s.opts && s.opts.questionId) || s.objectId || '');
const itemOf = id => (String(id).replace(/\/$/, '').match(/-(\d{3})$/) || [])[1] || null;
const qKeyOf = id => { const m = String(id).match(/-(\d{3})\/(q\d+)\/?$/); return m ? m[1] + '/' + m[2] : null; };

async function bootDriven(c, opts) {
  const p = H.boot(c, opts);
  await p.ready;
  p.exec(DRIVE);
  return p;
}

/* expected component result for a plan */
/* the promises, written out here independently of script.js's PART_PASS */
/* 02: "3 of 4" (a station passes when all its questions are right); 03: "2 of 3", the harder pair
   out; 01 / 05 / 07: no bar - 60 % of the questions (the ministry's 08.10.26 rule); 06: 60 % = its "3 of 4". */
const SETS = {
  '02': [3, [['001/q1', '001/q2'], ['002/q1', '002/q2'], ['003/q1', '003/q2', '003/q3', '003/q4'], ['004/q1']]],
  '03': [2, [['001/q1'], ['002/q1', '002/q2'], ['003/q1', '003/q2']]],
};
const RATIO = { '01': 0.6, '05': 0.6, '06': 0.6, '07': 0.6 };
function expectResult(c, qmap, results) {
  if (c === '04') return { success: true, scaled: null };
  const pass = SETS[c];
  if (pass) {
    const passed = pass[1].filter(s => s.every(k => results[k] === true)).length;
    return { success: passed >= pass[0], scaled: passed / pass[1].length };
  }
  /* 01 (no promise, since 21.12.2026) and 05-07: 60 %. scaled = right / its questions */
  const keys = [...new Set(Object.values(qmap).map(m => m[0] + '/' + m[1]))];
  const n = keys.filter(k => results[k]).length;
  return { success: RATIO[c] ? n / keys.length >= RATIO[c] : true, scaled: n / keys.length };
}

async function walk(c, plan) {
  const tag = c + ':' + plan;
  const p = await bootDriven(c);
  const qmap = cfg(p, 'XAPI_QMAP') || {};
  const end = p.json('(function(){ __drive.walk({}, { plan: ' + JSON.stringify(plan) + ' }); return currentScreen; })()');
  const S = p.loadStmts();
  const verbs = S.map(s => s.verb);
  R.ok(tag, 'first statement is the component initialized', S[0] && S[0].verb === 'initialized' && S[0].objectType === 'onlinelesson', JSON.stringify(S[0]));
  /* answered statements */
  const ans = S.filter(s => /^answered/.test(s.verb));
  const keys = [...new Set(Object.values(qmap).map(m => m[0] + '/' + m[1]))];
  const maxOf = {};
  /* S8 is unit.js's own box (two tries), not a QUESTIONS entry */
  Object.keys(qmap).forEach(n => { maxOf[qmap[n][0] + '/' + qmap[n][1]] = Number(n) === 8 ? 2 : p.val('QUESTIONS.find(function (x) { return x.screen === ' + n + '; }).maxAttempts'); });
  /* the questions on screens up to where the walk ended (03 stops at 41 below its bar - under
     'retry' too: S39-41 allow one attempt, so only 1 of the 3 promised questions passes) */
  const reached = keys.filter(k => Object.keys(qmap).some(n => Number(n) <= end && qmap[n][0] + '/' + qmap[n][1] === k));
  if (c === '03') R.eq(tag, '03 ends where its bar says', end, plan === 'right' ? 45 : 41);
  reached.forEach(k => {
    const mine = ans.filter(s => qKeyOf(objId(s)) === k);
    const last = mine.filter(s => s.verb === 'answered.last');
    R.eq(tag, k + ' answered.last once', last.length, 1);
    if (plan === 'right') {
      R.eq(tag, k + ' response = Kata pattern', last[0] && last[0].result && last[0].result.response, KATA[c + '-' + k]);
      R.eq(tag, k + ' answered once in all', mine.length, 1);
      R.eq(tag, k + ' success', last[0] && last[0].result && last[0].result.success, true);
    } else if (plan === 'retry' && maxOf[k] > 1) {
      R.eq(tag, k + ' answered (wrong) then answered.last (right)', mine.map(s => [s.verb, s.result.success]), [['answered', false], ['answered.last', true]]);
      R.eq(tag, k + ' right response = Kata pattern', last[0] && last[0].result && last[0].result.response, KATA[c + '-' + k]);
    } else if (plan === 'retry') {
      /* one attempt (S28, S33, S39-44, S51, S53, S54, S66): the wrong first answer is final */
      R.eq(tag, k + ' one attempt: a single wrong answered.last', mine.map(s => [s.verb, s.result.success]), [['answered.last', false]]);
    } else {
      R.eq(tag, k + ' ends wrong', last[0] && last[0].result && last[0].result.success, false);
      R.ok(tag, k + ' wrong response differs from the pattern', last[0] && last[0].result && last[0].result.response !== KATA[c + '-' + k]);
    }
  });
  R.eq(tag, 'no answered for an unmapped question', ans.filter(s => !qKeyOf(objId(s)) || !keys.includes(qKeyOf(objId(s)))).length, 0);
  /* items: each opened and closed once, in screen order */
  const map = cfg(p, 'SCREEN_TO_SUBCONTENT') || {};
  const itemsSeen = [...new Set(Object.keys(map).map(Number).sort((a, b) => a - b).filter(n => n <= end).map(n => map[n] && map[n][0]).filter(Boolean))];
  const inits = S.filter(s => s.verb === 'initialized' && itemOf(objId(s))).map(s => itemOf(objId(s)));
  const comps = S.filter(s => s.verb === 'completed' && itemOf(objId(s))).map(s => itemOf(objId(s)));
  R.eq(tag, 'items initialized in screen order, once each', inits, itemsSeen);
  R.eq(tag, 'items completed once each', comps.slice().sort(), itemsSeen.slice().sort());
  /* the component */
  const compDone = S.filter(s => s.verb === 'completed' && s.objectType === 'onlinelesson');
  R.eq(tag, 'component completed once', compDone.length, 1);
  R.eq(tag, 'component completed is the last statement', verbs[verbs.length - 1], 'completed');
  const results = cfg(p, 'XAPI_Q_RESULTS') || {};
  const exp = expectResult(c, qmap, results);
  const r = compDone[0] && compDone[0].result || {};
  R.eq(tag, 'component success', r.success, exp.success);
  if (exp.scaled !== null) R.eq(tag, 'component scaled', r.score && r.score.scaled, exp.scaled);
  if (c === '03' && plan === 'wrong') R.eq(tag, 'the stop: the component ends on screen 41', end, 41);
  R.eq(tag, 'no warning from the response layer', (p.warns || []).filter(w => /\[xAPI\]/.test(w)), []);
  R.eq(tag, 'no console error', p.errors, []);
  p.close();
}

/* one below / on the pass line: the first `rightCount` promised questions right (every part of
   each), the rest wrong */
async function passLine(c, rightCount) {
  const tag = c + ':pass' + rightCount;
  const p = await bootDriven(c);
  const qmap = cfg(p, 'XAPI_QMAP');
  const keysAll = [...new Set(Object.values(qmap).map(m => m[0] + '/' + m[1]))];
  const sets = SETS[c] ? SETS[c][1] : keysAll.map(k => [k]);
  const plans = {};
  Object.keys(qmap).forEach(n => {
    const k = qmap[n][0] + '/' + qmap[n][1];
    const i = sets.findIndex(set => set.includes(k));
    plans[n] = i > -1 && i < rightCount ? 'right' : 'wrong';
  });
  p.exec('__drive.walk(' + JSON.stringify(plans) + ')');
  const done = p.loadStmts().filter(s => s.verb === 'completed' && s.objectType === 'onlinelesson');
  const need = SETS[c] ? SETS[c][0] : Math.ceil(RATIO[c] * keysAll.length - 1e-9);
  R.eq(tag, 'component completed once', done.length, 1);
  R.eq(tag, 'success at ' + rightCount + ' right (need ' + need + ')', done[0] && done[0].result.success, rightCount >= need);
  R.eq(tag, 'no console error', p.errors, []);
  p.close();
}

/* 03: two of the three promised questions wrong ends the component at 41 */
async function stopOne() {
  const tag = '03:stop-two';
  const p = await bootDriven('03');
  const end = p.json('__drive.walk({ 37: "right", 38: "wrong", 39: "right", 40: "right", 41: "wrong" })');
  const S = p.loadStmts();
  R.eq(tag, 'stops on 41', end, 41);
  const done = S.filter(s => s.verb === 'completed' && s.objectType === 'onlinelesson');
  R.eq(tag, 'completed once, success false, scaled 1/3', done.map(s => [s.result.success, s.result.score && s.result.score.scaled]), [[false, 1 / 3]]);
  R.eq(tag, 'the harder items never open', S.filter(s => s.verb === 'initialized' && /-00[45]\/$/.test(objId(s))).length, 0);
  R.eq(tag, 'the stop button is disabled', p.val('document.getElementById("q41-check").disabled'), true);
  p.close();
  const q = await bootDriven('03');
  const end2 = q.json('__drive.walk({ 37: "retry", 38: "right", 39: "right", 40: "wrong", 41: "right" })');
  R.eq('03:stop-pass', 'two of three right (one after a retry): no stop, the walk reaches 45', end2, 45);
  q.close();
}

/* hints: open twice, close, reported once */
async function hints() {
  for (const c of ['01', '02', '03', '05', '06', '07']) {
    const p = await bootDriven(c);
    const qmap = cfg(p, 'XAPI_QMAP');
    const n = p.json('(function(){ var m = XAPI_QMAP; var s = Object.keys(m).map(Number).find(function (k) { var q = QUESTIONS.find(function (x) { return x.screen === k; }); return q && q.hintPolicy && q.hintPolicy !== "none"; }); return s == null ? null : s; })()');
    if (n == null) { p.close(); continue; }
    p.exec('goTo(' + n + '); quizOpenHint(' + n + '); quizCloseHint(); quizOpenHint(' + n + '); quizCloseHint();');
    const req = p.loadStmts().filter(s => /^requested/.test(s.verb));
    R.eq(c + ':hint', 'screen ' + n + ': one requested statement for two opens', req.length, 1);
    R.eq(c + ':hint', 'on its question', req[0] && qKeyOf(objId(req[0])), qmap[n][0] + '/' + qmap[n][1]);
    p.close();
  }
}

/* Back never closes an item (guide §6.2, bug B). 01's first items ask nothing, so a wrong close
   would really be sent: s1 (002) -> s2 (003) -> Back to s1 must not close 003; forward again
   re-opens it. */
async function back() {
  const p = await bootDriven('01');
  p.exec('goTo(1); goTo(2); goTo(1);');
  let S = p.loadStmts();
  R.eq('01:back', 'item 003 not closed by Back to 002', S.filter(s => s.verb === 'completed' && itemOf(objId(s)) === '003').length, 0);
  R.eq('01:back', 'item 002 re-opened on Back', S.filter(s => s.verb === 'initialized' && itemOf(objId(s)) === '002').length, 2);
  p.exec('goTo(2);');
  S = p.loadStmts();
  /* The completed ledger (sendCompletedOnce) dedupes through the state document: with
     RESUME_ENABLED false it is not loaded, so passing 001 forward a second time closes it again.
     The resume phase tightens this to exactly once. */
  const c002 = S.filter(s => s.verb === 'completed' && itemOf(objId(s)) === '002').length;
  R.ok('01:back', 'forward again closes 002', p.val('RESUME_ENABLED') ? c002 === 1 : c002 >= 1, 'got ' + c002);
  R.eq('01:back', 'no console error', p.errors, []);
  p.close();
}

/* YouTube: a stand-in IFrame API (the harness serves no network). S11's film reports played / paused
   on 01-005; leaving S11 while it plays closes the 'played'; the S41 popup reports on 03-003, its
   close closes an open 'played' and leaves a fresh element for the next opening. */
const FAKE_YT = [
  'window.YT = { PlayerState: { PLAYING: 1, PAUSED: 2, ENDED: 0, BUFFERING: 3 }, __players: [],',
  '  Player: function (el, o) { this.el = el; this.o = o; this.t = 0; this.getCurrentTime = function () { return this.t; };',
  '    this.stopVideo = function () {}; this.fire = function (d) { this.o.events.onStateChange({ target: this, data: d }); };',
  '    YT.__players.push(this); } };'].join('\n');
async function video() {
  const T = /^(played|paused)$/;
  const p = await bootDriven('01', { beforeParse: w => { w.eval(FAKE_YT); } });
  R.eq('01:video', 'one player wired, on S11 (item 005)', p.json('YT.__players.map(function (x) { return x.el.getAttribute("data-yt-item"); })'), ['005']);
  R.ok('01:video', 'the S11 src carries enablejsapi and nothing from the launch URL', p.val('(function (s) { return /enablejsapi=1/.test(s) && !/registration|endpoint|auth|slxapi/.test(s); })(document.getElementById("s11-youtube-player").getAttribute("src"))'));
  p.exec('goTo(11); var P = YT.__players[0]; P.t = 3; P.fire(1); P.fire(3); P.fire(1); P.t = 9; P.fire(2); P.fire(2); P.fire(1); goTo(12);');
  const v = p.loadStmts().filter(s => T.test(s.verb));
  R.eq('01:video', 'played, paused, played, paused (the leave) - no orphan, no seek', v.map(s => s.verb), ['played', 'paused', 'played', 'paused']);
  R.ok('01:video', 'all on item 005', v.length > 0 && v.every(s => itemOf(objId(s)) === '005'), JSON.stringify(v.map(objId)));
  R.eq('01:video', 'no console error', p.errors, []);
  p.close();
  const q = await bootDriven('03', { beforeParse: w => { w.eval(FAKE_YT); } });
  q.exec('goTo(41); if3VideoOpen(); window.__src1 = document.getElementById("if3-video").getAttribute("src"); YT.__players[0].fire(1); if3VideoClose();');
  R.ok('03:video', 'the popup src had enablejsapi', q.val('/enablejsapi=1/.test(window.__src1 || "")'), q.val('window.__src1'));
  q.exec('if3VideoOpen(); YT.__players[1].fire(1); YT.__players[1].fire(2); if3VideoClose(); if3VideoClose();');
  const w2 = q.loadStmts().filter(s => T.test(s.verb));
  R.eq('03:video', 'two openings: played, paused (the close), played, paused', w2.map(s => s.verb), ['played', 'paused', 'played', 'paused']);
  R.ok('03:video', 'all on item 003', w2.length > 0 && w2.every(s => itemOf(objId(s)) === '003'), JSON.stringify(w2.map(objId)));
  R.eq('03:video', 'a fresh player per opening', q.val('YT.__players.length'), 2);
  R.eq('03:video', 'the popup is closed and holds no src', q.val('document.getElementById("if3-video").hasAttribute("src")'), false);
  R.eq('03:video', 'no console error', q.errors, []);
  q.close();
}

/* the guided picks (S16, S20) are saved, never reported */
async function guided() {
  const p = await bootDriven('01');
  p.exec('goTo(16); __drive.guided(16, 1); goTo(20); __drive.guided(20, 0);');
  const S = p.loadStmts();
  R.eq('01:guided', 'no answered from a guided pick', S.filter(s => /^answered/.test(s.verb)).length, 0);
  R.eq('01:guided', 'the picks are held', p.json('[guidedState[16].selected, guidedState[20].selected]'), [1, 0]);
  R.eq('01:guided', 'no console error', p.errors, []);
  p.close();
}

/* no top-level identifier declared in two shared files (the platform files and the engine share
   one global scope) */
function names() {
  const files = fs.readdirSync(path.join(H.BASE, 'unit-js')).filter(f => f.endsWith('.js'));
  const seen = {};
  files.forEach(f => {
    const src = fs.readFileSync(path.join(H.BASE, 'unit-js', f), 'utf8').replace(/\/\*[\s\S]*?\*\//g, '');
    for (const m of src.matchAll(/^(?:function\s+([A-Za-z_$][\w$]*)|(?:var|let|const)\s+([A-Za-z_$][\w$]*))/gm)) {
      const n = m[1] || m[2];
      (seen[n] = seen[n] || []).push(f);
    }
  });
  Object.entries(seen).forEach(([n, fs2]) => R.ok('names', n + ' declared once', fs2.length === 1, fs2.join(', ')));
}

(async () => {
  const comps = process.env.COMPS ? H.COMPONENTS.filter(c => new RegExp(process.env.COMPS).test(c)) : H.COMPONENTS;
  if (want('walk')) for (const c of comps) for (const plan of ['right', 'retry', 'wrong']) await walk(c, plan);
  if (want('pass')) { for (const [c, n] of [['01', 2], ['01', 1], ['01', 0], ['02', 3], ['02', 2], ['05', 4], ['05', 3], ['06', 3], ['06', 2], ['07', 3], ['07', 2]]) await passLine(c, n); }
  if (want('stop')) await stopOne();
  if (want('hint')) await hints();
  if (want('back')) await back();
  if (want('video')) { await video(); await guided(); }
  if (want('names')) names();
  R.done();
})();
