// 사용: node scripts/shot.mjs <출력폴더> <시점키,...> [--dump] [--q=쿼리]
import { chromium } from 'playwright';
import fs from 'node:fs';
const [out = 'shots/tmp', keys = 't3_all', ...rest] = process.argv.slice(2);
const dump = rest.includes('--dump');
const q = (rest.find(a => a.startsWith('--q=')) || '--q=').slice(4);
const evalArg = (rest.find(a => a.startsWith('--eval=')) || '--eval=').slice(7);
fs.mkdirSync(out, { recursive: true });
const b = await chromium.launch({ channel: 'chrome', headless: true, args: ['--use-angle=d3d11', '--enable-gpu', '--ignore-gpu-blocklist'] });
const pg = await b.newPage({ viewport: { width: 1600, height: 900 } });
pg.on('console', m => { const t = m.text(); if (/\[(PZ|pose|cloud|CG)\]|Error|error/.test(t)) console.log('  >', t.slice(0, 300)); });
pg.on('pageerror', e => console.log('  PAGEERR', e.message));
let ci = 0; const t0 = Date.now();
await pg.goto('http://localhost:5180/' + (q ? '?' + q : ''), { waitUntil: 'domcontentloaded' });
await pg.waitForFunction(() => window.__pz && window.__pz.viewsReady && (!window.__cg || window.__cg.ready || window.__cg.error), null, { timeout: 600000, polling: 1000 });
console.log('ready', ((Date.now() - t0) / 1000).toFixed(0) + 's');
await pg.evaluate(() => document.documentElement.classList.add('pz-capture'));
if (evalArg) console.log(await pg.evaluate(evalArg));
if (dump) {
  const names = await pg.evaluate(() => { const S = window.__app.ctx.scene, m = {}; S.traverse(o => { if (!o.name) return; const k = o.name.split('/').slice(0, 3).join('/'); m[k] = (m[k] || 0) + 1; }); return m; });
  fs.writeFileSync(out + '/names.json', JSON.stringify(names, null, 1));
}
for (const k of keys.split('|')) {
  if (k.startsWith('!@')) { console.log('eval', await pg.evaluate(fs.readFileSync(k.slice(2), 'utf8'))); continue; }
  if (k.startsWith('!')) { console.log('eval', await pg.evaluate(k.slice(1))); continue; }
  if (k.startsWith('{')) { const v = JSON.parse(k); await pg.evaluate(v => { window.__pz.restoreView && window.__pz.restoreView(); window.__hub.setCamera(v); const c = window.__app.ctx.camera; c.near = v.near || 0.05; c.updateProjectionMatrix(); }, v); }
  else await pg.evaluate(k => window.__pz.show(k), k);
  await pg.waitForTimeout(2500);
  await pg.screenshot({ path: `${out}/${k.startsWith('{') ? 'cam' + (++ci) : k}.png` });
  console.log('shot', k);
}
await b.close();
