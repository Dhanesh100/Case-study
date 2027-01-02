const { chromium } = await import(process.env.PW || 'playwright-core');
import fs from 'fs';
const styles = process.argv[2].split(','), only = process.argv[3] ? process.argv[3].split(',') : null, K = { water: 1.25, ink: 1.25, cut: 1, brush: 1.25 };
const b = await chromium.launch({ executablePath: '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome' });
const mf = fs.existsSync('man.json') ? JSON.parse(fs.readFileSync('man.json')) : {}; let tot = {};
const p0 = await b.newPage(); await p0.goto('http://localhost:8766/bake.html'); const info = await p0.evaluate(() => Object.fromEntries(Object.entries(LY).map(([a, v]) => [a, { w: v.w, l: v.l.map(q => ({ n: q.n, b: q.b, wide: q.wide, how: q.how })) }]))); await p0.close();
await Promise.all(Object.keys(info).map(async sn => { if (only && !only.includes(sn)) return; for (const st of styles) { const k = K[st];
  const p = await b.newPage({ viewport: { width: info[sn].w, height: 810 }, deviceScaleFactor: k }); p.on('pageerror', e => console.log('ERR', e.message)); await p.goto('http://localhost:8766/bake.html');
  for (let i = 0; i < info[sn].l.length; i++) { await p.evaluate(([s, i]) => putLayer(s, i), [sn, i]); await p.waitForTimeout(60); const png = (await p.screenshot({ omitBackground: true })).toString('base64');
    { const r = await p.evaluate(([d, s, i, st, k]) => bakeLayer(d, s, i, st, k), [png, sn, i, st, k]); fs.mkdirSync('out/' + st, { recursive: true }); mf[st] = mf[st] || {}; const key = sn + '-' + info[sn].l[i].n; mf[st][key] = {};
      r.forEach((q, ix) => { if (!q) return; const f = `out/${st}/${key}${ix ? '-s' : ''}.webp`; fs.writeFileSync(f, Buffer.from(q.d, 'base64')); tot[st] = (tot[st] || 0) + q.d.length * .75; mf[st][key][ix ? 's' : 'p'] = q.b; }); } }
  if (st !== 'cut' && st !== 'brush') { const q = await p.evaluate(k => sceneSketch(k), k); fs.writeFileSync(`out/${st}/${sn}-sketch.webp`, Buffer.from(q.d, 'base64')); mf[st][sn + '-sketch'] = { s: q.b }; tot[st] += q.d.length * .75; }
  await p.close(); } }));
mf.info = info; fs.writeFileSync('man.json', JSON.stringify(mf)); console.log(Object.fromEntries(Object.entries(tot).map(([a, v]) => [a, Math.round(v / 1024) + ' KB']))); await b.close();
