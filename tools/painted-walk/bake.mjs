const { chromium } = await import(process.env.PW || 'playwright-core');
import fs from 'fs';
const jobs = JSON.parse(process.argv[2]), dpr = +(process.argv[3] || 1.25);
const b = await chromium.launch({ executablePath: '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome' });
for (const j of jobs) {
  const p = await b.newPage({ viewport: { width: j.w, height: j.h || 810 }, deviceScaleFactor: j.k || dpr });
  p.on('pageerror', e => console.log('ERR', e.message));
  await p.goto('http://localhost:8766/bake.html'); await p.evaluate(j => put(j), j); await p.waitForTimeout(200);
  const png = (await p.screenshot()).toString('base64'); const t = Date.now();
  const r = await p.evaluate(([d, j, k]) => paint(d, j, k), [png, j, j.k || dpr]);
  r.forEach((w, i) => { const f = `${j.out}${['', '-sketch'][i]}.webp`; fs.writeFileSync(f, Buffer.from(w, 'base64')); console.log(f, Math.round(w.length * .75 / 1024) + ' KB', Date.now() - t + 'ms'); });
  await p.close();
}
await b.close();
