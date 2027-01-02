const { chromium } = await import(process.env.PW || 'playwright-core');
const b = await chromium.launch({ executablePath: '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', headless: true, args: ['--use-angle=metal', '--enable-gpu', '--ignore-gpu-blocklist', '--enable-gpu-rasterization'] });
const p = await b.newPage({ viewport: { width: 1440, height: 810 }, deviceScaleFactor: 2 });
for (const st of (process.argv[2] || 'water,cut').split(',')) {
  await p.goto('http://localhost:8765/home/v3/ideas/?style=' + st, { waitUntil: 'networkidle' }); await p.waitForTimeout(1500);
  const r = await p.evaluate(async () => { const gl = document.createElement('canvas').getContext('webgl'), e = gl && gl.getExtension('WEBGL_debug_renderer_info'); const top = document.getElementById('walk').offsetTop; let d = [], last = performance.now(), y = top; await new Promise(res => { function f(t) { d.push(t - last); last = t; y += 8; scrollTo(0, y); if (y < top + 9200) requestAnimationFrame(f); else res(); } requestAnimationFrame(f); }); d = d.slice(5).sort((a, b) => a - b); return { gpu: e && gl.getParameter(e.UNMASKED_RENDERER_WEBGL), n: d.length, med: d[d.length >> 1], p95: d[Math.floor(d.length * .95)], p99: d[Math.floor(d.length * .99)], max: d[d.length - 1] }; });
  console.log(st, JSON.stringify(r)); }
await b.close();
