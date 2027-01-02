const { chromium } = await import(process.env.PW || 'playwright-core');
const [out, w = 1440, h = 900, dpr = 1, ...jobs] = process.argv.slice(2);
const b = await chromium.launch({ executablePath: '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome' });
const p = await b.newPage({ viewport: { width: +w, height: +h }, deviceScaleFactor: +dpr, reducedMotion: process.env.RM ? 'reduce' : 'no-preference' });
p.on('pageerror', e => console.log('ERR', e.message)); p.on('response', r => { if (r.status() >= 400 && !/favicon/.test(r.url())) console.log(r.status(), r.url()); });
await p.goto('http://localhost:8765/home/v3/ideas/', { waitUntil: 'load' }); await p.waitForTimeout(800);
await p.evaluate(async () => { document.querySelectorAll('img[loading]').forEach(i => i.loading = 'eager'); await Promise.all([...document.images].map(i => i.complete ? 0 : new Promise(r => { i.onload = i.onerror = r; }))); });
for (const j of jobs) { const [name, kind, a, c] = j.split('~');
  if (kind === 'door') { await p.evaluate(k => document.querySelector('.dr[data-k=' + k + ']').scrollIntoView({ block: 'center' }), a); await p.waitForTimeout(200); await p.evaluate(k => { const e = document.querySelector('.dr[data-k=' + k + ']'); e.__done = true; }, a); await p.waitForTimeout(450); for (const t of c.split('/')) { await p.evaluate(([k, t]) => { const e = document.querySelector('.dr[data-k=' + k + ']'); e.__r(Math.max(0, +t - .01)); e.__r(+t); }, [a, t]); await p.waitForTimeout(60); await p.locator('.dr[data-k=' + a + ']').screenshot({ path: `t/${out}-${name}-${t}.png` }); } }
  else if (kind === 'el') { const l = p.locator(a); await l.scrollIntoViewIfNeeded(); await p.waitForTimeout(700); await l.screenshot({ path: `t/${out}-${name}.png` }); }
  else if (kind === 'fl') { await p.evaluate(v => { const f = [...document.querySelectorAll('.fl')].map(e => { const r = e.getBoundingClientRect(); return r.top + scrollY + r.height / 2; }); const i = Math.floor(v), y = f[i] + ((f[i + 1] || f[i]) - f[i]) * (v - i); scrollTo(0, y - innerHeight / 2); }, +a); await p.waitForTimeout(1300); await p.screenshot({ path: `t/${out}-${name}.png` }); }
  else if (kind === 'map') { await p.evaluate(i => { document.getElementById('trail').scrollIntoView({ block: 'center' }); document.getElementById('trail').__go(i); }, +a); await p.waitForTimeout(400); await p.locator('#trail').screenshot({ path: `t/${out}-${name}.png` }); }
  else if (kind === 'pg') { await p.evaluate(() => document.querySelectorAll('.dr').forEach(e => { e.__done = true; e.__r(.5); })); await p.evaluate(() => { document.getElementById('walk').style.display = 'none'; }); await p.waitForTimeout(500); await p.screenshot({ path: `t/${out}-${name}.png`, fullPage: true }); }
  else if (kind === 'full') await p.screenshot({ path: `t/${out}-${name}.png`, fullPage: true }); }
await b.close();
