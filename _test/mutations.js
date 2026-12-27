/* ═══════════════════ mutations - methodica-ar-math-intro-func-03 ═══════════════════
   NOT DEPLOYED. Negative tests (ADDING-REPORTING-AND-RESUME §10.4): each mutation breaks ONE thing
   in the real source, runs the suite that should notice, and requires it to FAIL with the expected
   tag. Every file is restored byte for byte afterwards (also on a crash). The runner is
   air-uses-01's (itself temp-volume-01's); the mutations are this unit's.

     NODE_PATH=%LOCALAPPDATA%/lomda-test-tf/node_modules node _test/mutations.js [reporting|resume] */
'use strict';
const fs = require('fs');
const path = require('path');
const { spawnSync } = require('child_process');
const ROOT = path.resolve(__dirname, '..');
const C1 = 'methodica-ar-math-intro-func-03-';
const group = process.argv[2] || '';

const REPORTING = [
  { name: 'engine answers never reported', file: 'unit-js/70-platform.js',
    from: "  xapiAnswered(m[0], m[1], correct, isLast, quizAnswerSpec(q, st));", to: '',
    run: ['verify-report.js', 'walk'], env: { COMPS: '02' }, expect: '[02:right]' },
  { name: 'the quizCheck hook removed', file: 'unit-js/quiz-engine.js',
    from: "    try { onQuizAnswered(screen, q, st, correct); }", to: "    try { void 0; }",
    run: ['verify-report.js', 'walk'], env: { COMPS: '05' }, expect: '[05:right]' },
  { name: 'value boxes reported in reverse step order (S27)', file: 'unit-js/70-platform.js',
    from: "{ steps: ins, text: ins.join(' | ') }", to: "{ steps: ins.slice().reverse(), text: ins.join(' | ') }",
    run: ['verify-report.js', 'walk'], env: { COMPS: '02' }, expect: '001/q1 response = Kata pattern' },
  { name: 'S8 sends the spelling typed ("7,2"), not the keyed form', file: 'unit-js/70-platform.js',
    from: "{ value: correct ? '7.2' : _clean(typed),", to: "{ value: _clean(typed),",
    run: ['verify-report.js', 'walk'], env: { COMPS: '01' }, expect: '004/q1 response = Kata pattern' },
  { name: 'the S8 hook removed from unit.js', file: 'unit-js/unit.js',
    from: "    try { onViAnswered(", to: "    try { void (",
    run: ['verify-report.js', 'walk'], env: { COMPS: '01' }, expect: '004/q1 answered.last once' },
  { name: 'dropdown steps in the wrong order (S53)', file: 'unit-js/70-platform.js',
    from: "        steps: vals.slice(),", to: "        steps: vals.slice().reverse(),",
    run: ['verify-report.js', 'walk'], env: { COMPS: '05' }, expect: '005/q1 response = Kata pattern' },
  { name: 'a one-blank dropdown reports the next option (S31)', file: 'unit-js/70-platform.js',
    from: "        choices: vals[0] ? [_poolIndex(", to: "        choices: vals[0] ? [1 + _poolIndex(",
    run: ['verify-report.js', 'walk'], env: { COMPS: '02' }, expect: '003/q1 response = Kata pattern' },
  { name: 'a drag zone map drifts (S29)', file: C1 + '02/script.js',
    from: "  29: { tokens: 'source', zones: [0, 1, 2] }", to: "  29: { tokens: 'source', zones: [1, 0, 2] }",
    run: ['verify-report.js', 'walk'], env: { COMPS: '02' }, expect: '002/q1 response = Kata pattern' },
  { name: 'a drag bank read from the wrong pool (S29)', file: C1 + '02/script.js',
    from: "  29: { tokens: 'source',", to: "  29: { tokens: 'target',",
    run: ['verify-metadata.js'], expect: 'FAIL' },
  { name: 'two question screens swapped in the map', file: C1 + '02/script.js',
    from: "  28: ['001', 'q2'],", to: "  28: ['003', 'q2'],",
    run: ['verify-metadata.js'], expect: 'FAIL' },
  { name: 'a key drifts from the catalogue (S32)', file: 'unit-js/questions.js',
    from: "    correctInputs: ['10', '900'],", to: "    correctInputs: ['10', '901'],",
    run: ['verify-metadata.js'], expect: 'FAIL' },
  { name: 'the 02 pass line moved', file: C1 + '02/script.js',
    from: 'var PART_PASS = { need: 3,', to: 'var PART_PASS = { need: 2,',
    run: ['verify-report.js', 'pass'], expect: '[02:pass2]' },
  { name: 'the 01 pass rule dropped (success true at any score)', file: C1 + '01/script.js',
    from: 'var PART_PASS = { ratio: 0.6 };', to: '',
    run: ['verify-report.js', 'pass'], expect: '[01:pass1]' },
  { name: 'the 05 pass ratio moved', file: C1 + '05/script.js',
    from: 'var PART_PASS = { ratio: 0.6 };', to: 'var PART_PASS = { ratio: 0.5 };',
    run: ['verify-report.js', 'pass'], expect: '[05:pass3]' },
  { name: 'the 07 pass ratio moved', file: C1 + '07/script.js',
    from: 'var PART_PASS = { ratio: 0.6 };', to: 'var PART_PASS = { ratio: 0.8 };',
    run: ['verify-report.js', 'pass'], expect: '[07:pass3]' },
  { name: 'the 03 stop removed', file: C1 + '03/script.js',
    from: 'var XAPI_STOP = { at: 41,', to: 'var XAPI_STOP_OFF = { at: 41,',
    run: ['verify-report.js', 'stop'], expect: '[03:stop-two]' },
  { name: 'hints never reported', file: 'unit-js/70-platform.js',
    from: "  if (m) xapiRequestedHint(m[0], m[1]);", to: '',
    run: ['verify-report.js', 'hint'], expect: ':hint]' },
  { name: 'Back closes an item (B-2 off)', file: 'unit-js/20-xapi.js',
    from: '  if (fromScreen != null && toScreen != null) return Number(toScreen) < Number(fromScreen);', to: '  return false;',
    run: ['verify-report.js', 'back'], expect: '[01:back]' },
  { name: 'the item scope never moves (engine goTo hook off)', file: 'unit-js/engine.js',
    from: "  if (typeof xapiOnScreen === 'function') { try", to: "  if (false) { try",
    run: ['verify-report.js', 'walk'], env: { COMPS: '03' }, expect: '[03:right]' },
  { name: 'the end click never reports the component', file: 'unit-js/70-platform.js',
    from: "  try { xapiEndComponent(res, lastScreenButton()); }", to: "  try { void res; }",
    run: ['verify-report.js', 'walk'], env: { COMPS: '06' }, expect: 'component completed once' },
  { name: 'the popup close leaves its played open (S41)', file: 'unit-js/70-platform.js',
    from: "    if (p.__xapiPlaying && window.YT && YT.PlayerState) xapiYouTubeState({ target: p, data: YT.PlayerState.PAUSED }, item);\n    p.__xapiPlaying = false;\n  } catch (e) { console.error('[youtube] popup close', e); }",
    to: "  } catch (e) { console.error('[youtube] popup close', e); }",
    run: ['verify-report.js', 'video'], expect: '[03:video]' },
  { name: 'the S11 film not wired', file: C1 + '01/index.html',
    from: 'data-yt-item="005"', to: 'data-yt-off="005"',
    run: ['verify-report.js', 'video'], expect: '[01:video]' },
  { name: 'a guided pick reported', file: 'unit-js/70-platform.js',
    from: "function onGuidedAnswered(screen) { flushResumeSave(); }", to: "function onGuidedAnswered(screen) { xapiAnswered('007', 'q1', true, true, { text: 'x' }); flushResumeSave(); }",
    run: ['verify-report.js', 'video'], expect: '[01:guided]' },
  { name: 'a shared name declared twice', file: 'unit-js/70-platform.js',
    from: "function _copy(o)", to: "function quizCheck() {}\nfunction _copy(o)",
    run: ['verify-report.js', 'names'], expect: '[names]' },
  { name: 'the component id drifts from the metadata', file: C1 + '04/script.js',
    from: "var XAPI_COMP_SLUG     = 'methodica-ar-math-intro-func-03-04';", to: "var XAPI_COMP_SLUG     = 'methodica-math-intro-func03-04';",
    run: ['verify-metadata.js'], expect: 'FAIL' },
];
const RESUME = [
  { name: 'resume switched off', file: 'unit-js/10-identity.js',
    from: 'var RESUME_ENABLED = true;', to: 'var RESUME_ENABLED = false;',
    run: ['resume-flow.js'], env: { TAGS: 'pending' }, expect: '[pending]' },
  { name: 'the engine Retry gate dropped from the payload', file: 'unit-js/70-platform.js',
    from: "'selected', 'selectedSet', 'lastWrongSig', 'tgl', 'drops', 'dndHintDone'];", to: "'selected', 'selectedSet', 'tgl', 'drops', 'dndHintDone'];",
    run: ['resume-flow.js'], env: { TAGS: 'retry' }, expect: '[retry]' },
  { name: 'the drag board dropped from the payload', file: 'unit-js/70-platform.js',
    from: "'selected', 'selectedSet', 'lastWrongSig', 'tgl', 'drops', 'dndHintDone'];", to: "'selected', 'selectedSet', 'lastWrongSig', 'tgl', 'dndHintDone'];",
    run: ['resume-flow.js'], env: { TAGS: 'dnd-pending' }, expect: '[dnd-pending]' },
  { name: 'value boxes painted empty', file: 'unit-js/70-platform.js',
    from: "_viInputs(n).forEach(function (inp, i) { inp.value = vals[i] || ''; _clearSlot(inp); });", to: "_viInputs(n).forEach(function (inp, i) { inp.value = ''; _clearSlot(inp); });",
    run: ['resume-flow.js'], env: { TAGS: 'vi-pending' }, expect: '[vi-pending]' },
  { name: 'the unit own screen state not saved', file: 'unit-js/70-platform.js',
    from: "if (c && Object.keys(c).length) p.au = c;", to: "void c;",
    run: ['resume-flow.js'], env: { TAGS: 'applet' }, expect: '[applet]' },
  { name: 'the S8 value not restored', file: 'unit-js/70-platform.js',
    from: "    if3Vi.value = String(c.vi.value || '');", to: "    if3Vi.value = '';",
    run: ['resume-flow.js'], env: { TAGS: 'vi8-pending' }, expect: '[vi8-pending]' },
  { name: 'the S8 first-wrong look not painted', file: 'unit-js/70-platform.js',
    from: "    if (box) box.classList.add('is-wrong');", to: '',
    run: ['resume-flow.js'], env: { TAGS: 'vi8-retry' }, expect: '[vi8-retry]' },
  { name: 'the S8 tries not restored (a third try)', file: 'unit-js/70-platform.js',
    from: "    if3Vi.tries = Number(c.vi.tries) || 0;", to: "    if3Vi.tries = 0;",
    run: ['resume-flow.js'], env: { TAGS: 'vi8-retry-wrong' }, expect: '[vi8-retry-wrong]' },
  { name: 'the accordion not restored', file: 'unit-js/70-platform.js',
    from: "c.acc.forEach(function (id) { if (typeof id === 'string') if3Acc.s13[id] = true; });", to: "void 0;",
    run: ['resume-flow.js'], env: { TAGS: 'acc-all' }, expect: '[acc-all]' },
  { name: 'the applets not restored', file: 'unit-js/70-platform.js',
    from: "if (AU_APPLETS.indexOf(n) !== -1 && inPart(n)) if3AppletDone[n] = true;", to: "void n;",
    run: ['resume-flow.js'], env: { TAGS: 'applet' }, expect: '[applet]' },
  { name: 'a guided pick not painted', file: 'unit-js/70-platform.js',
    from: "  var b = document.getElementById('g' + n + '-check');\n  if (b) b.disabled = false;", to: '',
    run: ['resume-flow.js'], env: { TAGS: 'guided' }, expect: '[guided]' },
  { name: 'the character pick bypasses the document', file: 'unit-js/unit.js',
    from: "    try { setUnitCharacter(cardEl.dataset.value); }", to: "    try { localStorage.setItem(CHARACTER_STORAGE_KEY, cardEl.dataset.value); }",
    run: ['resume-flow.js'], env: { TAGS: 'character' }, expect: '[character]' },
  { name: 'a dropdown painted empty', file: 'unit-js/70-platform.js',
    from: "      s.value = vals[i] || '';", to: "      s.value = '';",
    run: ['resume-flow.js'], env: { TAGS: 'dd-retry-edited' }, expect: '[dd-retry-edited]' },
  { name: 'the answer toggle not rebuilt', file: 'unit-js/70-platform.js',
    from: "    if (q.type === 'value-input' || q.type === 'dnd' || (q.type === 'dropdown' && q.answerToggle !== false)) quizAnswerToggleAdd(n, q);", to: '',
    run: ['resume-flow.js'], env: { TAGS: 'vi-final' }, expect: '[vi-final]' },
  { name: 'the toggle side forgotten', file: 'unit-js/70-platform.js',
    from: "    if (st.tgl === 'answer' && tb) { tb.click(); st.tgl = 'answer'; }", to: '',
    run: ['resume-flow.js'], env: { TAGS: 'vi-final-mine' }, expect: '[vi-final-mine]' },
  { name: 'the ended button re-enabled after a reload', file: 'unit-js/20-xapi.js',
    from: "  var btn = typeof lastScreenButton === 'function' ? lastScreenButton() : null;", to: '  var btn = null;',
    run: ['resume-flow.js'], env: { TAGS: 'ended' }, expect: '[ended]' },
  { name: 'the S47 applet gate re-opens the ended button', file: 'unit-js/unit.js',
    from: "  if (typeof restoreEndedButton === 'function' && currentScreen === n) { try { restoreEndedButton(); } catch (e) {} }", to: '',
    run: ['resume-flow.js'], env: { TAGS: 'ended-04-live' }, expect: '[ended-04-live]' },
  { name: 'a failed read does not close the writes', file: 'unit-js/40-resume.js',
    from: 'if (_resumeReadFailed) {', to: 'if (false) {',
    run: ['write-guard.js'], expect: 'FAIL' },
  { name: 'the -l preload dropped from a page', file: C1 + '03/index.html',
    from: '<link rel="preload" as="script" fetchpriority="high" href="https://lomdot.education.gov.il/metodica/720active/common/xapi-720-l.js">', to: '',
    run: ['write-guard.js'], expect: 'FAIL' },
];
/* PART=2/6: only every 6th mutation, starting at the 2nd - each part on ITS OWN COPY of the repo (files are edited in place) */
const [PI, PN] = (process.env.PART || '1/1').split('/').map(Number);
const M = (group === 'reporting' ? REPORTING : group === 'resume' ? RESUME : REPORTING.concat(RESUME)).filter((m, i) => i % PN === PI - 1);

const originals = {};
function restore() { Object.keys(originals).forEach(f => fs.writeFileSync(path.join(ROOT, f), originals[f])); }
process.on('exit', restore);
process.on('SIGINT', () => { restore(); process.exit(2); });

let pass = 0, fail = 0;
for (const m of M) {
  const f = path.join(ROOT, m.file);
  const src = originals[m.file] || fs.readFileSync(f);
  originals[m.file] = src;
  const text = src.toString('utf8');
  if (text.split(m.from).length !== 2) { console.log('  BROKEN  ' + m.name + ': anchor not found once in ' + m.file); fail++; continue; }
  fs.writeFileSync(f, text.replace(m.from, m.to));
  const r = spawnSync(process.execPath, [path.join(__dirname, m.run[0])].concat(m.run.slice(1)), {
    cwd: ROOT, env: Object.assign({}, process.env, m.env || {}), encoding: 'utf8', maxBuffer: 64 * 1024 * 1024 });
  fs.writeFileSync(f, src);
  const out = (r.stdout || '') + (r.stderr || '');
  const caught = r.status !== 0 && out.includes(m.expect);
  if (caught) { pass++; console.log('  caught  ' + m.name); }
  else { fail++; console.log('  MISSED  ' + m.name + ' (exit ' + r.status + ')'); }
}
restore();
console.log('\nmutations: ' + pass + ' caught, ' + fail + ' missed');
process.exitCode = fail ? 1 : 0;
