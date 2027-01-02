const { chromium } = await import(process.env.PW || 'playwright-core'); import fs from 'fs';
const b = await chromium.launch({ executablePath: '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome' }); const p = await b.newPage();
await p.goto('http://localhost:8766/bake.html'); fs.writeFileSync('img/edge.webp', Buffer.from(await p.evaluate(() => brushEdge(1.25)), 'base64')); await b.close();
