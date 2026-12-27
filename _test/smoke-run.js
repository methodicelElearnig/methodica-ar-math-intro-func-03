/* Every component in real Chrome with the stand-in library, served from a SUBPATH: _test/smoke.js __run(plan)
 * answers every question (R = right, W = wrong, per attempt), goes past the last screen, and the right `answered`
 * responses are held against Kata's patterns (_test/kata-patterns.json). A TOOL for the manual pass, not a suite.
 *
 *   node _test/smoke-run.js                       all components, every answer right
 *   COMPS=03 PLAN='{"21":"W","22":"W"}' node _test/smoke-run.js
 *
 * Prints per component: where the run ended, the component's `completed` result, every right answer that is not
 * Kata's pattern, page errors. Written for methodica-ar-math-read-visual-rep-03 (2026-12-13). Needs puppeteer-core.
 */
'use strict';
const fs = require('fs'), path = require('path'), http = require('http');
const puppeteer = require('puppeteer-core');
const ROOT = path.resolve(path.join(__dirname, '..'));
const CHROME = process.env.CHROME || 'C:/Program Files/Google/Chrome/Application/chrome.exe';
const SUB = '/720/ar/math/intro-func/03/';
const T = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.png': 'image/png', '.jpg': 'image/jpeg', '.json': 'application/json', '.svg': 'image/svg+xml', '.mp4': 'video/mp4', '.woff2': 'font/woff2', '.mp3': 'audio/mpeg' };
const server = http.createServer((q, r) => {
  const u = decodeURIComponent(q.url.split('?')[0]);
  const f = u.startsWith(SUB) ? path.join(ROOT, u.slice(SUB.length)) : null;
  if (!f || !f.startsWith(ROOT) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { r.writeHead(404); return r.end(); }
  r.writeHead(200, { 'Content-Type': T[path.extname(f).toLowerCase()] || 'application/octet-stream' });
  r.end(fs.readFileSync(f));
});
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const PATS = JSON.parse(fs.readFileSync(path.join(__dirname, 'kata-patterns.json'), 'utf8'));

(async () => {
  await new Promise((r) => server.listen(0, '127.0.0.1', r));
  const base = 'http://127.0.0.1:' + server.address().port + SUB;
  const browser = await puppeteer.launch({ executablePath: CHROME, headless: 'new' });
  const comps = fs.readdirSync(ROOT).filter((d) => /^methodica-.*-\d\d$/.test(d)).sort()
    .filter((d) => !process.env.COMPS || new RegExp(process.env.COMPS).test(d.slice(-2)));
  const plan = process.env.PLAN ? JSON.parse(process.env.PLAN) : {};
  let bad = 0;
  try {
    for (const comp of comps) {
      const ctx = await browser.createBrowserContext(); const page = await ctx.newPage();
      await page.setViewport({ width: 1280, height: 710 });
      const errs = [];
      page.on('pageerror', (e) => errs.push(e.message));
      page.on('console', (m) => { if (m.type() === 'error' && !/Failed to load resource/.test(m.text())) errs.push('console: ' + m.text().slice(0, 160)); });
      page.on('response', (res) => { if (res.status() >= 400 && !/favicon/.test(res.url())) errs.push(res.status() + ': ' + res.url().replace(base, '')); });
      await page.goto(base + comp + '/index.html?slxapi=1&registration=smoke-' + comp + '&xapiLib=../_test/xapi-720-l.js', { waitUntil: 'load' });
      await sleep(1500);
      await page.addScriptTag({ url: base + '_test/smoke.js' });
      const r = await page.evaluate(async (plan) => {
        if (window.__reset) window.__reset();
        const end = await window.__run(plan);
        const st = window.__stmts();
        const comp = XAPI_COMP_SLUG.slice(-2);
        const answered = st.filter((s) => /^answered/.test(s.verb)).map((s) => {
          const p = String(s.opts.questionId).replace(/\/$/, '').split('/');
          return { key: comp + '-' + p[p.length - 2].slice(-3) + '/' + p[p.length - 1], verb: s.verb, ok: s.result.success, r: s.result.response };
        });
        const done = st.filter((s) => s.verb === 'completed' && !(s.opts && s.opts.objectId)).map((s) => s.result || null);
        return { end, answered, done, trace: window.__trace() };
      }, plan);
      const diffs = r.answered.filter((a) => a.ok && !(PATS[a.key] || []).includes(a.r) && (PATS[a.key] || []).length);
      console.log(`${comp.slice(-2)}: ${r.end}  answered ${r.answered.length} (right ${r.answered.filter((a) => a.ok).length})  component ${JSON.stringify(r.done)}`);
      diffs.forEach((d) => { bad++; console.log(`   DIFF ${d.key}: "${d.r}" != "${(PATS[d.key] || [])[0]}"`); });
      errs.forEach((e) => { bad++; console.log('   ERROR ' + e); });
      if (process.env.TRACE) r.trace.forEach((t) => console.log('     ' + t));
      await ctx.close();
    }
  } finally { await browser.close(); server.close(); }
  console.log(bad ? `${bad} problems` : 'no problems');
  process.exit(bad ? 1 : 0);
})();
