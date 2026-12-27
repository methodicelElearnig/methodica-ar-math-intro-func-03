/* What only the Arabic twin must guarantee (27.12.26; from methodica-ar-math-read-visual-rep-03).
 * Real Chrome, subpath, stand-in library. Not deployed. Needs puppeteer-core.
 *   1 static    no Hebrew letter in shipped html / js / css / svg outside comments; no Hebrew-twin id
 *   2 metadata  ids, languages; no Hebrew outside informationToBot
 *   3 pages     every screen, both companions' DOM, applet frames, the issue form after each choice: no Hebrew
 *   4 digits    S8 and S27: Arabic-Indic and Persian digits become 0-9
 *   5 marks     direction marks never reach an answer
 *   SHOTS=<dir>  also saves a picture of every screen
 *   COMPS=01|02  only these components (run several at once) */
'use strict';
const fs = require('fs'), path = require('path'), http = require('http');
const puppeteer = require('puppeteer-core');
const ROOT = path.resolve(process.argv[2] || path.join(__dirname, '..'));
const CHROME = process.env.CHROME || 'C:/Program Files/Google/Chrome/Application/chrome.exe';
const SUB = '/720/ar/math/intro-func/03/', UNIT = 'methodica-ar-math-intro-func-03';
const PREFIX = 'https://lomdot.education.gov.il/metodica' + SUB;
const HEB = /[\u0590-\u05ff\ufb1d-\ufb4f]/, ARB = /[\u0600-\u06ff]/;
let pass = 0; const fails = [];
const ok = (t, c, m, d) => { if (c) pass++; else fails.push('  [' + t + '] ' + m + (d !== undefined ? '  ->  ' + JSON.stringify(d).slice(0, 300) : '')); };
const read = p => fs.readFileSync(path.join(ROOT, p), 'utf8');
const walk = d => fs.readdirSync(path.join(ROOT, d)).flatMap(n => fs.statSync(path.join(ROOT, d, n)).isDirectory() ? walk(d + '/' + n) : [d + '/' + n]);
const PARTS = ['01', '02', '03', '04', '05', '06', '07'].filter(p => !process.env.COMPS || new RegExp(process.env.COMPS).test(p));
const T = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.png': 'image/png', '.jpg': 'image/jpeg', '.json': 'application/json', '.svg': 'image/svg+xml', '.mp4': 'video/mp4', '.woff2': 'font/woff2', '.mp3': 'audio/mpeg' };
const strip = s => s.replace(/<!--[\s\S]*?-->/g, '').replace(/\/\*[\s\S]*?\*\//g, '').replace(/(^|[\s;{}])\/\/[^\n]*/g, '$1');

for (const f of ['unit-js', 'unit-css', 'unit-assets'].concat(['01', '02', '03', '04', '05', '06', '07'].map(p => UNIT + '-' + p)).flatMap(walk).filter(f => /\.(js|css|svg|html)$/.test(f))) {
  const code = strip(read(f));
  const he = code.split('\n').filter(l => HEB.test(l));
  ok('static', !he.length, f + ': no Hebrew outside comments', he.slice(0, 2).map(l => l.trim().slice(0, 120)));
  ok('static', !/720active\/math|methodica[-_]math[-_]intro/.test(code), f + ': no Hebrew-twin id');
}
for (const p of PARTS) {
  const m = JSON.parse(read('metadata/' + UNIT + '-' + p + '.json'));
  ok('metadata', m.id === PREFIX + UNIT + '-' + p + '/' && m.learningUnitId === UNIT, p + ': ids', m.id);
  ok('metadata', JSON.stringify(m.languages) === '["Arabic"]', p + ': languages');
  const seen = JSON.stringify(m, (k, v) => k === 'informationToBot' ? undefined : v);
  ok('metadata', !HEB.test(seen), p + ': no Hebrew outside informationToBot', (seen.match(/.{0,30}[\u0590-\u05ff].{0,30}/) || [])[0]);
}
for (const p of PARTS) {
  const v = (read(UNIT + '-' + p + '/index.html').match(/unit\.js\?v=(\w+)/) || [])[1];
  ok('metadata', v && read(UNIT + '-' + p + '/script.js').includes(UNIT + '-' + p + ".json?v=" + v + "'"), p + ': XAPI_METADATA_FILE carries the pages\' ?v=', v);
}
const server = http.createServer((q, r) => {
  const u = decodeURIComponent(q.url.split('?')[0]);
  const f = u.startsWith(SUB) ? path.join(ROOT, u.slice(SUB.length)) : null;
  if (!f || !f.startsWith(ROOT) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { r.writeHead(404); return r.end(); }
  r.writeHead(200, { 'Content-Type': T[path.extname(f).toLowerCase()] || 'application/octet-stream' });
  r.end(fs.readFileSync(f));
});
const sleep = ms => new Promise(r => setTimeout(r, ms));
const SCAN = `(() => { const H = /[\\u0590-\\u05ff\\ufb1d-\\ufb4f]/, out = [];
  const w = document.createTreeWalker(document.documentElement, NodeFilter.SHOW_ELEMENT | NodeFilter.SHOW_TEXT);
  for (let n = w.currentNode; n; n = w.nextNode()) {
    if (n.nodeType === 3) { if (!/^(SCRIPT|STYLE)$/.test(n.parentNode.nodeName) && H.test(n.data)) out.push(n.data.trim().slice(0, 80)); }
    else for (const a of n.attributes) if (H.test(a.value)) out.push(n.nodeName + '[' + a.name + ']=' + a.value.slice(0, 80)); }
  return out; })()`;
(async () => {
  await new Promise(r => server.listen(0, '127.0.0.1', r));
  const base = 'http://127.0.0.1:' + server.address().port + SUB;
  const browser = await puppeteer.launch({ executablePath: CHROME, headless: 'new' });
  try {
    for (const p of PARTS) {
      const page = await (await browser.createBrowserContext()).newPage();
      await page.setViewport({ width: 1280, height: 710 });
      const errs = [], applets = new Set();
      page.on('pageerror', e => errs.push(e.message));
      page.on('response', r => { if (r.status() >= 400 && !/favicon/.test(r.url())) errs.push(r.status() + ' ' + r.url().replace(base, '')); });
      await page.goto(base + UNIT + '-' + p + '/index.html?slxapi=1&registration=AR-' + p + '&xapiLib=../_test/xapi-720-l.js', { waitUntil: 'load' });
      await sleep(1500);
      const root = await page.evaluate('({ dir: getComputedStyle(document.body).direction, lang: document.documentElement.lang })');
      ok(p, root.dir === 'rtl' && /^ar/.test(root.lang), 'dir=rtl, lang=ar', root);
      const [a, z] = await page.evaluate('[PART_CONFIG.start, PART_CONFIG.end]');
      for (let n = a; n <= z; n++) {
        await page.evaluate('goTo(' + n + ')'); await sleep(process.env.SHOTS ? 1500 : 250);
        if ([4, 7, 10].includes(n)) { await page.evaluate('if3AppletOpen(' + n + ')'); await sleep(1500); if (process.env.SHOTS) await page.screenshot({ path: path.join(process.env.SHOTS, 'a' + n + '.png') }); }   /* the room applets load only when opened */
        for (const fr of page.frames()) { if (/^https:/.test(fr.url())) continue; /* YouTube's own frame (channel name) is not ours */ let h = null; try { h = await Promise.race([fr.evaluate(SCAN), sleep(2500).then(() => null)]); } catch (e) { continue; } if (!h) { if (fr === page.mainFrame()) ok(p, false, 'S' + n + ': the page did not answer'); continue; } /* a lazy frame not opened yet never answers */ if (fr !== page.mainFrame() && fr.url() !== 'about:blank') applets.add(fr.url().split('/').pop().split('?')[0]); ok(p, !h.length, 'S' + n + (fr === page.mainFrame() ? '' : ' (applet)') + ': no Hebrew', h.slice(0, 3)); }
        if (process.env.SHOTS) await page.screenshot({ path: path.join(process.env.SHOTS, 's' + String(n).padStart(2, '0') + '.png') });
      }
      const lab = await page.evaluate(`(() => { const s = document.getElementById('report-type'); return [...s.options].map(o => o.text); })()`);
      ok(p, lab.length >= 3 && lab.every(t => ARB.test(t) && !HEB.test(t)), 'issue form options are Arabic', lab);
      const DIGITS = [['\u0667\u066b\u0662', '7.2'], ['\u06f7\u066b\u06f2', '7.2'], ['7.2', '7.2'], ['\u0662a', '2']];
      if (p === '01') for (const [v, want] of DIGITS) {
        const got = await page.evaluate(v => { goTo(8); const i = document.getElementById('s8-input'); i.value = v; i.dispatchEvent(new Event('input', { bubbles: true })); return i.value; }, v);
        ok('digits', got === want, 'S8: typed ' + v + ' becomes ' + want, got);
      }
      if (p === '02') for (const [v, want] of DIGITS) {
        const got = await page.evaluate(v => { goTo(27); const i = document.querySelector('#q27 .vi-input'); i.value = v; i.dispatchEvent(new Event('input', { bubbles: true })); return [i.value, quizState[27].selectedSet[0]]; }, v);
        ok('digits', got[0] === want && got[1] === want, 'S27: typed ' + v + ' becomes ' + want, got);
      }
      const want = { '01': ['scooter.html', 'data-room.html', 'graph-plot.html', 'control-room.html'], '04': ['galileo.html'] }[p];
      for (const w of want || []) ok(p, applets.has(w), 'the applet was scanned: ' + w, [...applets]);
      if (p === '01') ok('marks', await page.evaluate("_xapiFree('\\u200f\\u2067\\u0646\\u0639\\u0645\\u2069\\ufeff') === '\\u0646\\u0639\\u0645'"), 'direction marks are stripped');
      ok(p, !errs.length, 'no page error, no 404', errs.slice(0, 3));
      await page.close();
    }
  } finally { await browser.close(); server.close(); }
  console.log('\nverify-arabic: ' + pass + ' passed, ' + fails.length + ' failed');
  if (fails.length) { console.log(fails.join('\n')); process.exitCode = 1; }
})().catch(e => { console.error(e); process.exit(1); });
