// cg_photo_A — A안 「A3 큰 구름 품」(12-22, review/A_sketch/SPEC.md · model/cloud_poomA3.py). 등록만: window.__cgPhoto.register('A', …)
(async () => {
  const wait = (ms) => new Promise(r => setTimeout(r, ms));
  for (let i = 0; i < 1500; i++) { if (window.__cgPhoto?.ready && window.__cg?.api) break; await wait(300); }
  const api = window.__cg.api, { G, GL, put, RF } = api;
  if (!G.cloud_poomA3) { const g = await new GL().loadAsync('./pz/cg/cloud_poomA3.glb'); let geo = null; g.scene.traverse(o => { if (o.isMesh && !geo) geo = o.geometry; }); G.cloud_poomA3 = geo; }
  const r = put('rf/photoA/cloud', 'cloud_poomA3', 41.60, RF, -22.78, -3);
  window.__cgPhoto.register('A', { objs: [r], spot: [36.21, -23.06], label: 'A 큰 구름 품',
    cam: { eye: [36.21, 23.06, RF + 1.45], look: [46.19, 22.54, RF + 2.5], fov: 53 } });
})();
