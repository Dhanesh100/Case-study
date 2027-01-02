const { chromium } = await import(process.env.PW || 'playwright-core');
const [out, list, w = 1440, h = 810, dpr = 1, rm] = process.argv.slice(2);
const b = await chromium.launch({ executablePath: '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome' });
const p = await b.newPage({ viewport: { width: +w, height: +h }, deviceScaleFactor: +dpr, reducedMotion: rm ? 'reduce' : 'no-preference' });
p.on('pageerror', e => console.log('ERR', e.message)); p.on('response', r => { if (r.status() >= 400 && !/favicon/.test(r.url())) console.log(r.status(), r.url()); });
await p.goto('http://localhost:8765/home/v3/ideas/' + (process.env.Q||''), { waitUntil: 'networkidle' }); await p.waitForTimeout(500);
const s = h / 810, top = await p.evaluate(() => document.getElementById('walk').offsetTop);
for (const q of list.split(',')) { // name:x:mode(ms still, or v=walk step)
  const [name, x, m = '60'] = q.split(':'); const y = top + (+x - 250) * s;
  if (m[0] === 'v') { const step = +m.slice(1); await p.evaluate(y => scrollTo(0, y), y - step * 40); await p.waitForTimeout(300); for (let i = 1; i <= 40; i++) { await p.evaluate(y => scrollTo(0, y), y - step * (40 - i)); await p.waitForTimeout(16); } }
  else { await p.evaluate(y => scrollTo(0, y), y); await p.waitForTimeout(+m + 500); }
  await p.screenshot({ path: `${out}-${name}.png` });
}
await b.close();
