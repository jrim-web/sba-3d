// 검토 묶음: node scripts/pack.mjs <out> <spec.json>
// spec: [{name, view?:key, cam?:{eye,look,fov,near}, keepMode?:bool, w?,h?, marks?:[[x,y,z,label,color]], js?:string}]
import { chromium } from 'playwright';
import fs from 'node:fs';
const [out, specf] = process.argv.slice(2);
const spec = JSON.parse(fs.readFileSync(specf, 'utf8'));
fs.mkdirSync(out, { recursive: true });
const b = await chromium.launch({ channel: 'chrome', headless: true, args: ['--use-angle=d3d11', '--enable-gpu', '--ignore-gpu-blocklist'] });
const pg = await b.newPage({ viewport: { width: 1600, height: 900 } });
pg.on('pageerror', e => console.log('  PAGEERR', e.message));
pg.on('console', m => { const t = m.text(); if (/\[(cloud|CG)\]|Error/.test(t)) console.log('  >', t.slice(0, 200)); });
await pg.goto('https://sba-3f-rf-cloud-garden.vercel.app/', { waitUntil: 'domcontentloaded' });
await pg.waitForFunction(() => window.__pz && window.__pz.viewsReady && window.__cg && (window.__cg.ready || window.__cg.error), null, { timeout: 600000, polling: 1000 });
await pg.evaluate(() => document.documentElement.classList.add('pz-capture'));
let curW = 1600, curH = 900;
for (const s of spec) {
  const w = s.w || 1600, h = s.h || 900;
  if (w !== curW || h !== curH) { await pg.setViewportSize({ width: w, height: h }); curW = w; curH = h; await pg.waitForTimeout(800); }
  await pg.evaluate(s => {
    document.querySelectorAll('.annot').forEach(e => e.remove());
    if (s.view) window.__pz.show(s.view); else window.__pz.restoreView && window.__pz.restoreView();
    if (s.cam) { window.__hub.setCamera(s.cam); const c = window.__app.ctx.camera; c.near = s.cam.near || 0.05; c.updateProjectionMatrix(); }
    const S = window.__app.ctx.scene, T = window.__app.ctx.THREE;
    S.children.filter(o => o.name === 'pack-people').forEach(o => S.remove(o));
    if (s.people) { const g = new T.Group(); g.name = 'pack-people'; const m = new T.MeshStandardMaterial({ color: 0x8a8f99, roughness: 0.7 });
      for (const [x, y, z, h = 1.65] of s.people) { const body = new T.Mesh(new T.CapsuleGeometry(0.2, h - 0.62, 6, 12), m); body.position.set(x, y + (h - 0.22) / 2, z); const head = new T.Mesh(new T.SphereGeometry(0.11, 16, 12), m); head.position.set(x, y + h - 0.11, z); g.add(body, head); }
      S.add(g); }
    if (s.js) (0, eval)(s.js);
  }, s);
  await pg.waitForTimeout(2600);
  if (s.marks) await pg.evaluate(marks => {
    const { camera: c, THREE: T, renderer: r } = window.__app.ctx, rc = r.domElement.getBoundingClientRect();
    c.updateMatrixWorld();
    for (const [x, y, z, label, col] of marks) {
      const p = new T.Vector3(x, y, z).project(c); if (p.z > 1) continue;
      const d = document.createElement('div'); d.className = 'annot';
      d.style.cssText = `position:fixed;z-index:99999;left:${rc.left + (p.x + 1) / 2 * rc.width}px;top:${rc.top + (1 - p.y) / 2 * rc.height}px;transform:translate(-50%,-50%);font:bold 13px sans-serif;color:#fff;background:${col || '#e0245e'};padding:2px 6px;border-radius:4px;white-space:nowrap;box-shadow:0 1px 3px #0008`;
      d.textContent = label; document.body.appendChild(d);
    }
  }, s.marks);
  await pg.waitForTimeout(200);
  await pg.screenshot({ path: `${out}/${s.name}.png` });
  console.log('shot', s.name);
}
await b.close();
