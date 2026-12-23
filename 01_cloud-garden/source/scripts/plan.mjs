// 탑뷰 렌더 + 월드 좌표 → 픽셀 투영. node scripts/plan.mjs out.png W H '{"eye":[u,v,h],"look":[u,v,h],"fov":f}' '[[x,y,z],...]' [js]
import { chromium } from 'playwright';
const [out, W, H, cam, pts, js] = process.argv.slice(2);
const b = await chromium.launch({ channel: 'chrome', args: ['--use-angle=d3d11','--enable-gpu','--ignore-gpu-blocklist'] });
const pg = await b.newPage({ viewport: { width: +W, height: +H } });
await pg.goto('http://localhost:5180/', { waitUntil: 'domcontentloaded' });
await pg.waitForFunction(() => window.__pz?.viewsReady && window.__cg?.ready && window.__cgPhoto?.variants?.B, null, { timeout: 300000 });
const r = await pg.evaluate(async ([cam, pts, js]) => {
  document.querySelectorAll('body > *:not(canvas)').forEach(e => { if (!e.querySelector('canvas')) e.style.display = 'none'; });
  const c = JSON.parse(cam); window.__hub.setCamera(c); const C = window.__app.ctx.camera; C.near = c.near || 1; C.far = 2000; C.updateProjectionMatrix();
  if (js) eval(js);
  await new Promise(r => setTimeout(r, 2500)); C.updateMatrixWorld(true);
  const T = window.__cg.api.THREE, cv = document.querySelector('canvas'), R = cv.getBoundingClientRect();
  return JSON.parse(pts).map(p => { const v = new T.Vector3(...p).project(C); return [(v.x + 1) / 2 * R.width, (1 - v.y) / 2 * R.height]; });
}, [cam, pts, js || '']);
await new Promise(r => setTimeout(r, 1500));
await pg.screenshot({ path: out });
console.log(JSON.stringify(r)); await b.close();
