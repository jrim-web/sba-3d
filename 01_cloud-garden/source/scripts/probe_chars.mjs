import { chromium } from 'playwright';
const b = await chromium.launch({ channel: 'chrome', args: ['--use-angle=d3d11','--enable-gpu','--ignore-gpu-blocklist'] });
const pg = await b.newPage({ viewport: { width: 800, height: 600 } });
await pg.goto('http://localhost:5180/', { waitUntil: 'domcontentloaded' });
await pg.waitForFunction(() => window.__pzPose?.ready && window.__cg?.ready, null, { timeout: 300000 });
const r = await pg.evaluate(() => {
  const T = window.__cg.api.THREE, S = []; let scene;
  const root = (window.__hub?.scene) || null;
  const out = {};
  const walk = (o) => { o.traverse(x => { if (/^pz\/pose-(cheongryong|baekho|hyeonmu)$/.test(x.name) || (/(jujak|char\/)/i.test(x.name) && x.visible && !/\/\d+$/.test(x.name)===false)) { const bb = new T.Box3().setFromObject(x); if (!bb.isEmpty()) out[x.name] = { s: x.scale.x, size: bb.getSize(new T.Vector3()).toArray().map(v => +v.toFixed(2)), minY: +bb.min.y.toFixed(2), maxY: +bb.max.y.toFixed(2) }; } }); };
  walk(window.__app.ctx.scene);
  return out;
});
console.log(JSON.stringify(r, null, 1)); await b.close();
