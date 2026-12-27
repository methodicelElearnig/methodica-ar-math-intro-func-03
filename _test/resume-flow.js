/* ═══════════════════ resume-flow - methodica-ar-math-intro-func-03 ═══════════════════
   NOT DEPLOYED. Across a reload (a second boot carrying the first one's sessionStorage, where the
   stub keeps the state document and the statement log; localStorage is NOT carried, so what comes
   back comes from the document): what every kind of stateful screen SHOWS before and after -
   pending picks and values, the first-wrong look (single, multi, dropdown, value boxes, the drag),
   the edited retry, finished right and wrong with the answer toggle on either side, the S8 box in
   each state, the S13 accordion, the applets, the guided picks, the character, the stop, the ended
   button (S47's applet gate included) - plus: nothing reported twice, the item ledger, ?resetState,
   the document's size. The runner is air-uses-01's (itself temp-volume-01's); the scenarios are
   this unit's.

     NODE_PATH=%LOCALAPPDATA%/lomda-test-tf/node_modules node _test/resume-flow.js   (TAGS=dnd-retry,hyp: only those) */
'use strict';
const H = require('./harness');
const DRIVE = require('./drive');
const R = H.makeReporter('resume-flow');
const ONLY = process.env.TAGS ? process.env.TAGS.split(',') : null;
const want = tag => !ONLY || ONLY.indexOf(tag) !== -1;

/* What the active screen shows: every mark a learner can see, in document order. */
const LOOK = `(function () {
  var sc = document.querySelector('.screen.active'); if (!sc) return null;
  var out = [];
  sc.querySelectorAll('.scq-opt, .dd-select, .dnd-zone, .dnd-bank .dnd-token, button, .quiz-feedbox, textarea, input, .gc-opt, .acc-item, .if3-vi, #s8-retry, td').forEach(function (e) {
    var cls = ['selected','correct','wrong','locked','is-solved','mark-ok','mark-bad','is-filled','is-revealed','is-locked','chosen','is-right','is-wrong']   /* which S13 panel is open is transient (its gate resumes) */
      .filter(function (c) { return e.classList.contains(c); }).join('.');
    var v = (e.tagName === 'SELECT' || e.tagName === 'TEXTAREA' || e.tagName === 'INPUT') ? '=' + e.value + (e.readOnly ? '#ro' : '') : '';
    if (e.id === 's8-retry') v = e.hidden ? '#hid' : '"' + e.textContent.replace(/\\s+/g, ' ').trim().slice(0, 30) + '"';
    var d = (e.tagName === 'BUTTON' || e.tagName === 'SELECT') ? (e.disabled ? '#off' : '#on') + (e.hidden || e.style.display === 'none' || e.style.visibility === 'hidden' ? '#hid' : '') : '';
    var hid = e.classList.contains('dnd-token') ? (e.style.visibility === 'hidden' ? '#used' : '#free') : '';
    var t = /feedbox/.test(e.className) ? '"' + e.textContent.replace(/\\s+/g, ' ').trim().slice(0, 50) + '"' : '';
    var tok = e.classList.contains('dnd-zone') ? '@' + (e.dataset.tok || '') : '';
    var m = e.dataset && e.dataset.mode ? '@' + e.dataset.mode : '';
    if (e.tagName === 'TD' && !cls) return;
    out.push((e.id || String(e.className).split(' ')[0]) + ':' + cls + v + d + hid + t + tok + m);
  });
  return { screen: currentScreen, marks: out };
})()`;

async function boot(c, session, extra) {
  const p = H.boot(c, Object.assign({ session }, extra || {}));
  await p.ready;
  await H.sleep(80);
  p.exec(DRIVE);
  return p;
}
const answered = st => st.filter(s => /^answered/.test(s.verb)).length;
const compDone = st => st.filter(s => s.verb === 'completed' && s.objectType === 'onlinelesson');
const itemDone = (st, suf) => st.filter(s => s.verb === 'completed' && s.objectType !== 'onlinelesson' && new RegExp('-' + suf + '/?$').test(s.objectId || '')).length;

/* One scenario: act, read the look, reload, read it again. */
async function scenario(tag, c, act, check) {
  if (!want(tag)) return;
  const a = await boot(c);
  a.exec(act);
  await H.sleep(60);
  a.exec('flushResumeSave();');
  const before = a.json(LOOK), stBefore = a.stmts();
  const sess = a.session();
  a.close();
  const b = await boot(c, sess);
  const after = b.json(LOOK), stAfter = b.stmts();
  R.ok(tag, 'lands on the saved screen', after && before && after.screen === before.screen, (before && before.screen) + ' -> ' + (after && after.screen));
  R.eq(tag, 'the screen shows the same', after && after.marks, before && before.marks);
  R.eq(tag, 'no answer re-reported', answered(stAfter), answered(stBefore));
  R.eq(tag, 'no hint re-reported', stAfter.filter(s => s.verb === 'requested.1').length, stBefore.filter(s => s.verb === 'requested.1').length);
  R.ok(tag, 'no console error', a.errors.length === 0 && b.errors.length === 0, a.errors.concat(b.errors).slice(0, 2).join(' | '));
  if (check) await check(b, stBefore, stAfter);
  b.close();
}
/* the drag pick of a token, as a learner does it */
const place = (n, t, z) => `quizDndPick(${n}, ${t}); quizDndDrop(${n}, ${z});`;

(async () => {
  /* ── single choice (02 s28 one attempt, s30 two) ── */
  await scenario('pending', '02', `goTo(27); __drive.solve(27,'right');
    goTo(28); quizSelect(28, document.querySelector('#q28 .scq-opt'));`, async (b) => {
    R.ok('pending', 'the pending pick is back in state', !!b.val('quizState[28].selected'));
    R.ok('pending', 'צדקתי? open on the pending pick', b.val('document.getElementById("q28-check").disabled') === false);
    b.exec('goTo(27)');
    R.ok('pending', 'q27 still finished after Back', b.val('quizState[27].done') === true);
  });
  await scenario('retry', '02', `goTo(30); __drive.answer(30,'wrong'); quizCheck(30);`, async (b) => {
    const lw = b.json('JSON.parse(quizState[30].lastWrongSig)')[0];
    b.exec('quizSelect(30, document.querySelector(\'#q30 .scq-opt[data-id="' + lw + '"]\'))');
    R.ok('retry', 'the Retry gate survives: the same wrong pick keeps צדקתי? shut', b.val('document.getElementById("q30-check").disabled') === true);
    b.exec("__drive.answer(30,'right');");
    R.ok('retry', 'another pick opens it', b.val('document.getElementById("q30-check").disabled') === false);
  });
  await scenario('final-wrong', '02', `goTo(30); __drive.solve(30,'wrong');`);
  /* ── multi: 01 s25 (two attempts), 05 s52 ── */
  await scenario('multi-retry', '01', `goTo(25); __drive.answer(25,'wrong'); quizCheck(25);`);
  await scenario('multi-final', '05', `goTo(52); __drive.solve(52,'wrong');`, async (b) => {
    R.ok('multi-final', 's52 finished wrong', b.val('quizState[52].done') === true && b.val('quizState[52].wasCorrect') === false);
  });
  /* ── dropdowns: 02 s31 (one blank, two attempts), 05 s53 (two blanks, one attempt) ── */
  await scenario('dd-retry', '02', `goTo(31); __drive.answer(31,'wrong'); quizCheck(31);`, async (b) => {
    R.ok('dd-retry', 's31 is on its retry', b.val('quizState[31].attempts') === 1 && b.val('quizState[31].done') === false);
    R.ok('dd-retry', 'the same answer keeps צדקתי? shut', b.val('document.getElementById("q31-check").disabled') === true);
    b.exec("__drive.answer(31,'right');");
    R.ok('dd-retry', 'the right answer opens it', b.val('document.getElementById("q31-check").disabled') === false);
  });
  await scenario('dd-retry-edited', '02', `goTo(31); __drive.answer(31,'wrong'); quizCheck(31);
    (function () { var s = document.querySelector('#q31 .dd-select'); var q = QUESTIONS.find(function (x) { return x.screen === 31; });
      s.value = q.blanks[0].correct; s.dispatchEvent(new Event('change', { bubbles: true })); })();`);
  await scenario('dd-final', '05', `goTo(53); __drive.solve(53,'wrong');`);
  /* ── value boxes: 02 s27 (9 boxes), s32 (2), 03 s37, 05 s49 (one box) ── */
  await scenario('vi-pending', '02', `goTo(27); (function () { var ins = document.querySelectorAll('#q27 .vi-input'); ins[0].value = '2'; ins[1].value = '1'; quizInputChange(27); })();`, async (b) => {
    R.eq('vi-pending', 'the typed boxes are back', b.json('[].map.call(document.querySelectorAll("#q27 .vi-input"), function (i) { return i.value; }).slice(0, 3)'), ['2', '1', '']);
  });
  await scenario('vi-retry', '02', `goTo(32); __drive.answer(32,'wrong'); quizCheck(32);`, async (b) => {
    R.ok('vi-retry', 'the same values keep צדקתי? shut', b.val('document.getElementById("q32-check").disabled') === true);
    b.exec("__drive.answer(32,'right');");
    R.ok('vi-retry', 'the right values open it', b.val('document.getElementById("q32-check").disabled') === false);
  });
  await scenario('vi-retry-edited', '02', `goTo(32); __drive.answer(32,'wrong'); quizCheck(32);
    (function () { var i = document.querySelector('#q32 .vi-input'); i.value = '10'; quizInputChange(32); })();`);
  await scenario('vi-final', '02', `goTo(32); __drive.solve(32,'wrong');`);
  await scenario('vi-final-mine', '02', `goTo(32); __drive.solve(32,'wrong'); document.querySelector('#q32-feedbox .fb-answer-toggle').click();`, async (b) => {
    R.eq('vi-final-mine', 'the toggle stays on "my answer"', b.val('document.querySelector("#q32-feedbox .fb-answer-toggle").dataset.mode'), 'answer');
  });
  await scenario('vi-right', '03', `goTo(37); __drive.solve(37,'right');`);
  await scenario('numeric-retry', '05', `goTo(49); __drive.answer(49,'wrong'); quizCheck(49);`);
  /* ── drag: 02 s29 (two attempts) ── */
  await scenario('dnd-pending', '02', `goTo(29); ${place(29, 2, 0)}`, async (b) => {
    R.eq('dnd-pending', 'the card is back in its box', b.json('quizState[29].drops'), { 0: 2 });
  });
  await scenario('dnd-retry', '02', `goTo(29); __drive.answer(29,'wrong'); quizCheck(29);`, async (b) => {
    R.ok('dnd-retry', 'the same board keeps צדקתי? shut', b.val('document.getElementById("q29-check").disabled') === true);
    b.exec("__drive.answer(29,'right');");
    R.ok('dnd-retry', 'the right board opens it', b.val('document.getElementById("q29-check").disabled') === false);
  });
  await scenario('dnd-retry-edited', '02', `goTo(29); __drive.answer(29,'wrong'); quizCheck(29); ${place(29, 0, 1)}`);
  await scenario('dnd-final', '02', `goTo(29); __drive.solve(29,'wrong');`);
  /* ── S8: unit.js's own value box ── */
  await scenario('vi8-pending', '01', `goTo(8); document.getElementById('s8-input').value = '5'; if3ViInput();`, async (b) => {
    R.eq('vi8-pending', 'the typed value is back', b.val('document.getElementById("s8-input").value'), '5');
    R.ok('vi8-pending', 'S8 המשך still shut', b.val('document.querySelector("#s8 .btn-continue").disabled') === true);
  });
  await scenario('vi8-retry', '01', `goTo(8); __drive.viAnswer('6');`, async (b) => {
    R.ok('vi8-retry', 'the wrong look and the retry line', b.val('document.querySelector("#s8 .if3-vi").classList.contains("is-wrong") && !document.getElementById("s8-retry").hidden') === true);
    R.ok('vi8-retry', 'the same value keeps the check shut', b.val('document.getElementById("s8-check").disabled') === true);
    b.exec("__drive.viAnswer('7.2');");
    R.ok('vi8-retry', 'the second try counts as the last: done, right', b.val('if3Vi.done && !if3Vi.failed') === true);
    R.eq('vi8-retry', 'two answers in all, the last right', b.stmts().filter(s => /^answered/.test(s.verb)).map(s => [s.verb, s.result.success]), [['answered', false], ['answered.last', true]]);
  });
  /* the try count survives: a wrong second try after the reload is the LAST one (2 tries in all) */
  await scenario('vi8-retry-wrong', '01', `goTo(8); __drive.viAnswer('6');`, async (b) => {
    b.exec("__drive.viAnswer('8');");
    R.ok('vi8-retry-wrong', 'the second wrong try ends S8: the key shows', b.val('if3Vi.done && if3Vi.failed') === true);
    R.eq('vi8-retry-wrong', 'answered (wrong), then answered.last (wrong)', b.stmts().filter(s => /^answered/.test(s.verb)).map(s => [s.verb, s.result.success]), [['answered', false], ['answered.last', false]]);
  });
  await scenario('vi8-right', '01', `goTo(8); __drive.viAnswer('7,2');`, async (b) => {
    R.ok('vi8-right', 'S8 solved: the box read-only, המשך open', b.val('document.getElementById("s8-input").readOnly && !document.querySelector("#s8 .btn-continue").disabled && document.getElementById("s8").classList.contains("is-solved")') === true);
  });
  await scenario('vi8-failed', '01', `goTo(8); __drive.viAnswer('6'); __drive.viAnswer('8');`, async (b) => {
    R.eq('vi8-failed', 'the key shows, "my answer" is kept', b.json('[document.getElementById("s8-input").value, if3Vi.mine]'), ['7.2', '8']);
    b.exec('if3ViShow(true)');
    R.eq('vi8-failed', 'the toggle shows the learner\'s 8', b.val('document.getElementById("s8-input").value'), '8');
  });
  /* ── this unit's other screens ── */
  await scenario('acc-part', '01', `goTo(13); if3AccToggle(document.querySelector('#s13 .acc-item .acc-head'));`, async (b) => {
    R.ok('acc-part', 'S13 המשך still shut', b.val('document.querySelector("#s13 .btn-continue").disabled') === true);
  });
  await scenario('acc-all', '01', `goTo(13); document.querySelectorAll('#s13 .acc-item .acc-head').forEach(function (h) { if3AccToggle(h); });`, async (b) => {
    R.ok('acc-all', 'S13 המשך open after the reload', b.val('document.querySelector("#s13 .btn-continue").disabled') === false);
  });
  await scenario('applet', '01', `goTo(4); if3AppletFinish(4);`, async (b) => {
    R.ok('applet', 'the S4 applet counts as finished: המשך open', b.val('if3AppletDone[4] === true && !document.querySelector("#s4 .btn-continue").disabled') === true);
  });
  await scenario('applet-open', '01', `goTo(7); if3AppletOpen(7);`, async (b) => {
    R.ok('applet-open', 'an applet opened but not finished comes back on its card, המשך shut', b.val('!document.getElementById("s7").classList.contains("is-applet") && document.querySelector("#s7 .btn-continue").disabled') === true);
  });
  await scenario('guided', '01', `goTo(16); __drive.guided(16, 1);`, async (b) => {
    R.eq('guided', 'the pick is back', b.json('[guidedState[16].done, guidedState[16].selected]'), [true, 1]);
    R.ok('guided', 'its המשך open', b.val('document.getElementById("g16-check").disabled') === false);
    R.eq('guided', 'nothing reported', b.stmts().filter(s => /^answered/.test(s.verb)).length, 0);
  });
  /* the character: chosen on S0, back from the DOCUMENT on a fresh device (no localStorage) */
  await scenario('character', '01', `goTo(0); selectOption(document.querySelector('#s0 .option-card[data-value="character-green"]'));`, async (b) => {
    R.eq('character', 'the green companion is back', b.val('window.lomdaState.selectedCharacter'), 'character-green');
    R.ok('character', 'its card is selected and המשך open', b.val('document.querySelector(\'#s0 .option-card[data-value="character-green"]\').classList.contains("selected") && !document.getElementById("s0-continue").disabled') === true);
    R.eq('character', 'the document holds it', b.json('(__state() || {}).ui'), { character: 'character-green' });
  });
  /* ── hints ── */
  await scenario('hint', '02', `goTo(30); __drive.answer(30,'wrong'); quizCheck(30); quizOpenHint(30); quizCloseHint();`, async (b) => {
    b.exec('quizOpenHint(30); quizCloseHint();');
    R.eq('hint', 'the hint is not reported again after a reload', b.stmts().filter(s => s.verb === 'requested.1').length, 1);
  });
  /* ── the end, and the stop ── */
  await scenario('ended', '06', `__drive.walk({}, { plan: 'right' });`, async (b, s0, s1) => {
    R.eq('ended', 'one component completed in all', compDone(s1).length, 1);
    R.ok('ended', 'the last button stays disabled', b.val('lastScreenButton().disabled') === true);
    b.exec('lastScreenButton().click(); goTo(61); goTo(62);');
    R.eq('ended', 'a second click sends nothing', compDone(b.stmts()).length, 1);
    R.ok('ended', 'still disabled after Back / forward', b.val('lastScreenButton().disabled') === true);
  });
  /* 04 ends on the applet screen: an applet message or the poll after the end click must not re-open
     its button (materials-uses-01 9ab13fc), live and after a reload */
  await scenario('ended-04', '04', `goTo(47); if3AppletFinish(47); __drive.forward(); if3AppletGate(47);`, async (b, s0, s1) => {
    R.eq('ended-04', 'one component completed, success true', compDone(s1).map(s => s.result && s.result.success), [true]);
    R.ok('ended-04', 'the last button stays disabled', b.val('lastScreenButton().disabled') === true);
    b.exec('if3AppletGate(47); window.postMessage({ type: "if3-applet-done", applet: "galileo" }, "*");');
    await H.sleep(30);
    R.ok('ended-04', 'still disabled after the applet gate runs again', b.val('lastScreenButton().disabled') === true);
  });
  await scenario('ended-04-live', '04', `goTo(47); if3AppletFinish(47); __drive.forward(); if3AppletGate(47);`, async (b) => {
    R.ok('ended-04-live', 'the gate re-run in the same page left it disabled', b.val('lastScreenButton().disabled') === true);
  });
  await scenario('stop', '03', `__drive.walk({}, { plan: 'wrong' });`, async (b, s0, s1) => {
    R.eq('stop', 'lands on 41', b.val('currentScreen'), 41);
    R.eq('stop', 'one component completed, success false', compDone(s1).map(s => s.result.success), [false]);
    R.ok('stop', 'the stop button stays disabled', b.val('stopButton().disabled') === true);
    b.exec('stopButton().click();');
    R.eq('stop', 'a click after the reload sends nothing', compDone(b.stmts()).length, 1);
  });
  /* ── item ledger: an item closed before the reload is not closed again after it (§6.2) ── */
  await scenario('items', '01', `goTo(1); goTo(2);`, async (b, s0) => {
    R.eq('items', 'lands on 2', b.val('currentScreen'), 2);
    R.eq('items', '002 completed once before the reload', itemDone(s0, '002'), 1);
    b.exec('goTo(1); goTo(2); goTo(1); goTo(2);');
    R.eq('items', '002 still completed once after Back / forward', itemDone(b.stmts(), '002'), 1);
  });
  /* ── ?resetState ── */
  if (want('reset')) {
    const a = await boot('02');
    a.exec(`goTo(27); __drive.solve(27,'right'); flushResumeSave();`);
    const sess = a.session(); a.close();
    const b = H.boot('02', { session: sess, search: '?slxapi=1&registration=REG-02&xapiLib=../_test/xapi-720-l.js&resetState' });
    await b.ready; await H.sleep(60);
    R.eq('reset', '?resetState lands on the first screen', b.val('currentScreen'), 26);
    R.eq('reset', '?resetState forgets the answers', b.val('quizState[27].done'), false);
    R.ok('reset', '?resetState is stripped from the URL', !/resetState/.test(b.val('location.search')));
    b.close();
  }
  /* ── the document stays small: a full 01 walk with retries and every custom screen done ── */
  if (want('size')) {
    const a = await boot('01');
    a.exec("goTo(0); selectOption(document.querySelector('#s0 .option-card[data-value=\"character-green\"]')); [1, 4, 7, 10].forEach(function (n) { goTo(n); if3AppletDone[n] = false; if3AppletFinish(n); }); goTo(13); document.querySelectorAll('#s13 .acc-item .acc-head').forEach(function (h) { if3AccToggle(h); }); goTo(0); __drive.walk({}, { plan: 'retry' }); flushResumeSave();");
    const st = a.state() || {}, size = JSON.stringify(st).length;
    R.ok('size', 'a full 01 document is small (' + size + ' bytes)', size > 0 && size < 20000);
    const au = (st.payload && st.payload.au) || {};
    R.ok('size', 'it holds S8, the accordion, the four applets and both guided picks',
      !!au.vi && Array.isArray(au.acc) && JSON.stringify(au.app) === '[1,4,7,10]' && Object.keys(au.g || {}).length === 2, JSON.stringify(au).slice(0, 300));
    a.close();
  }
  R.done();
})().catch(e => { console.error(e); process.exitCode = 2; });
