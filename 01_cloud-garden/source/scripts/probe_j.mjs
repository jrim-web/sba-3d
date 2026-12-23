import { chromium } from 'playwright';
const b = await chromium.launch({ channel: 'chrome', args: ['--use-angle=d3d11','--enable-gpu','--ignore-gpu-blocklist'] });
const pg = await b.newPage({ viewport: { width: 400, height: 300 } });
await pg.goto('http://localhost:5180/', { waitUntil: 'domcontentloaded' });
await pg.waitForFunction(() => window.__cg?.ready, null, { timeout: 300000 });
console.log(JSON.stringify(await pg.evaluate(() => { const S = window.__app.ctx.scene, T = window.__cg.api.THREE; const r = {};
 for (const n of ['f3t/furniture/model:char/jujak-outdoor/0']) { const o = S.getObjectByName(n); const bb = new T.Box3().setFromObject(o); r[n] = [bb.min.toArray(), bb.max.toArray()].map(a => a.map(v => +v.toFixed(2))); }
 S.traverse(o => { if (/jujak-seat/.test(o.name)) { const bb = new T.Box3().setFromObject(o); r[o.name] = [bb.min.toArray(), bb.max.toArray()].map(a => a.map(v => +v.toFixed(2))); } }); return r; })));
await b.close();
