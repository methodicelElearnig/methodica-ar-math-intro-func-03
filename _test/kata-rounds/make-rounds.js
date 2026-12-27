/* NOT DEPLOYED. Writes the live Kata round files of methodica-ar-math-intro-func-03 (27.12.2026): the Hebrew unit's
   round set of 1.12.2026 with the Arabic ids and new learners, plus Arabic digits, the real YouTube player and Slow 4G.
     node _test/kata-rounds/make-rounds.js [day, default 1227]   -> rounds/*.txt
     M720_LINK_TOOL=<New-KataLaunchLinks.ps1> M720_KATA_KEYFILE=<key file> [M720_HOST_RULES="MAP host ipv4"]
       node _test/kata-rounds/run-rounds.mjs <out folder> [round prefix ...]
   A re-run needs a new day (new learner ids), otherwise the learner has already finished. */
'use strict';
const fs = require('fs'), path = require('path');
const B64 = Buffer.from(require('../drive.js') + '\n' + fs.readFileSync(path.join(__dirname, '..', 'live-drive.js'), 'utf8')).toString('base64');
const LOAD = `(0, eval)(new TextDecoder().decode(Uint8Array.from(atob("${B64}"), function (c) { return c.charCodeAt(0); })))`;
const BASE = 'https://lomdot.education.gov.il/metodica/720/ar/math/intro-func/03/methodica-ar-math-intro-func-03-';
const DAY = process.argv[2] || '1227';
const OUT = path.join(__dirname, 'rounds'); fs.mkdirSync(OUT, { recursive: true });
const walk = (plans, until) => `await __live.walk(${JSON.stringify(plans || {})}${until === undefined ? '' : ', ' + until})`;
const END = (n, btn) => { const e = `@expect currentScreen === ${n} && ${btn || 'lastScreenButton()'}.disabled === true`; return ['@wait 1500', e, '@mark', '@reload', '@nonew', e]; };
const STOP = END(41, 'stopButton()');
const RELOAD = e => ['@wait 1500', '@mark', '@reload', '@nonew', '@expect ' + e, LOAD];
const W = (...n) => Object.fromEntries(n.map(x => [x, 'wrong']));
const DONE = n => [`await __live.sleep(700)`, `@expect quizState[${n}].done === true && quizState[${n}].isCorrect !== false`];
/* the real player: the page's own YT.Player on the live frame, 4 seconds of play, then a pause */
const PLAY = sel => [`window.__yt = async function () { for (var i = 0; i < 60; i++) { var f = document.querySelector('${sel}'), p = f && f.__ytPlayer; if (p && p.playVideo) { p.playVideo(); await __live.sleep(5000); var t = p.getCurrentTime(); p.pauseVideo(); await __live.sleep(1200); return t; } await __live.sleep(250); } return -1; }`,
  `window.__ytT = await __yt()`, '@print window.__ytT', '@expect window.__ytT > 1'];
const SNAP = ['@wait 6000', `sessionStorage.setItem('snap', __live.look())`, '@mark', '@reload', LOAD, `@expect __live.look() === sessionStorage.getItem('snap')`, '@print __live.look().slice(0, 300)', '@nonew'];
const R = {
  '01-RIGHT': { c: '01', expect: 'true 1', steps: ['@expect currentScreen === 0', LOAD, walk({}, 8), `__live.arabic(8)`, '@wait 600', '@expect if3Vi.done === true', walk({}, 24), ...RELOAD('currentScreen === 24 && if3Vi.done === true'), walk({}, 25), `__live.reverse(25)`, '@wait 600', ...DONE(25), walk(), ...END(25)] },
  '01-VIDEO': { c: '01', expect: 'none', steps: [LOAD, walk({}, 11), ...PLAY('#s11-youtube-player')] },
  '01-K': { c: '01', expect: 'true 0.667', steps: [LOAD, walk(W(8)), ...END(25)] },
  '01-K1': { c: '01', expect: 'false 0.333', steps: [LOAD, walk(W(8, 24)), ...END(25)] },
  '01-WRONG': { c: '01', expect: 'false 0', steps: [LOAD, walk(W(8, 24, 25)), ...END(25)] },
  '02-RIGHT': { c: '02', expect: 'true 1', steps: [LOAD, walk({}, 27), `__live.arabic(27)`, '@wait 600', ...DONE(27), walk({}, 32), ...RELOAD('currentScreen === 32 && quizState[29].done === true && quizState[32].done === false'), walk(), ...END(35)] },
  '02-K': { c: '02', expect: 'true 0.75', steps: [LOAD, walk(W(35)), ...END(35)] },
  '02-K1': { c: '02', expect: 'false 0.5', steps: [LOAD, walk(W(29, 35)), ...END(35)] },
  '03-RIGHT': { c: '03', expect: 'true 1', steps: [LOAD, walk({}, 40), ...RELOAD('currentScreen === 40 && quizState[39].done === true'), walk(), ...END(45)] },
  '03-VIDEO': { c: '03', expect: 'none', steps: [LOAD, walk({}, 41), `__drive.solve(41, 'wrong')`, 'if3VideoOpen()', ...PLAY('#if3-video'), 'if3VideoClose()', '@wait 500'] },
  '03-K': { c: '03', expect: 'true 0.667', steps: [LOAD, walk(W(37)), ...END(45)] },
  '03-MOE': { c: '03', expect: 'true 0.667', steps: [LOAD, walk(W(37, 43, 44, 45)), ...END(45)] },
  '03-STOP': { c: '03', expect: 'false 0.333', steps: [LOAD, walk(W(37, 41)), ...STOP] },
  '04-RIGHT': { c: '04', expect: 'true', steps: [LOAD, walk({}, 47), ...RELOAD('currentScreen === 47'), walk(), ...END(47)] },
  '05-RIGHT': { c: '05', expect: 'true 1', steps: [LOAD, walk({}, 52), `__live.reverse(52)`, '@wait 600', ...DONE(52), walk({}, 53), ...RELOAD('currentScreen === 53 && quizState[52].done === true'), walk(), ...END(54)] },
  '05-K': { c: '05', expect: 'true 0.667', steps: [LOAD, walk(W(49, 52)), ...END(54)] },
  '05-K1': { c: '05', expect: 'false 0.5', steps: [LOAD, walk(W(49, 52, 53)), ...END(54)] },
  '06-RIGHT': { c: '06', expect: 'true 1', steps: [LOAD, walk({}, 60), ...RELOAD('currentScreen === 60 && quizState[58].done === true'), walk(), ...END(62)] },
  '06-K': { c: '06', expect: 'true 0.75', steps: [LOAD, walk(W(57)), ...END(62)] },
  '06-K1': { c: '06', expect: 'false 0.5', steps: [LOAD, walk(W(57, 60)), ...END(62)] },
  '07-RIGHT': { c: '07', expect: 'true 1', steps: [LOAD, walk({}, 68), ...RELOAD('currentScreen === 68 && quizState[66].done === true'), `__live.arabic(68)`, '@wait 600', ...DONE(68), walk(), ...END(70)] },
  '07-K': { c: '07', expect: 'true 0.75', steps: [LOAD, walk(W(65)), ...END(70)] },
  '07-K1': { c: '07', expect: 'false 0.5', steps: [LOAD, walk(W(65, 66)), ...END(70)] },
  '01-SLOW4G': { c: '01', net: 1, expect: 'none', steps: [LOAD, walk({}, 25), ...SNAP] },
  '03-SLOW4G': { c: '03', net: 1, expect: 'none', steps: [LOAD, walk(W(37), 38), `__drive.answer(38, 'wrong')`, `quizCheck(38)`, ...SNAP, '@expect currentScreen === 38 && quizState[37].done === true'] },
};
for (const k of Object.keys(R)) { const r = R[k];
  fs.writeFileSync(path.join(OUT, `ar-if03-${k}.txt`), [`# comp ${BASE}${r.c}/`, `# student M720-QA-IF03-AR${k.replace('-', '')}-${DAY}`, `# expect ${r.expect}`, ...(r.net ? ['# net slow4g'] : []), ...r.steps].join('\n') + '\n'); }
console.log(Object.keys(R).length + ' rounds, learners …-' + DAY);
