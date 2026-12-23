// cg_photo_B — B안 「레퍼런스형: 큰 구름 + 앞 앉는 구름」(12-22, review/B_sketch/SPEC.md · model/cloud_refB.py). 등록만: window.__cgPhoto.register('B', …)
(async () => {
  const wait = (ms) => new Promise(r => setTimeout(r, ms));
  for (let i = 0; i < 1500; i++) { if (window.__cgPhoto?.ready && window.__cg?.api) break; await wait(300); }
  const api = window.__cg.api, { G, GL, put, RF } = api;
  const load = async (k) => { if (G[k]) return; const g = await new GL().loadAsync(`./pz/cg/${k}.glb`); let geo = null; g.scene.traverse(o => { if (o.isMesh && !geo) geo = o.geometry; }); G[k] = geo; };
  await Promise.all([load('cloud_refB_big'), load('cloud_refB_seat')]);
  const big = put('rf/photoB/big', 'cloud_refB_big', 42.13, RF, -24.33, 16);     // 6.75 × 2.82 × H2.50
  const seat = put('rf/photoB/seat', 'cloud_refB_seat', 39.77, RF, -22.77, 24);  // 2.38 × 1.40 × H0.48(평평 상면)
  window.__cgPhoto.register('B', { objs: [big, seat], spot: [35.40, -22.40], label: 'B 레퍼런스형',
    cam: { eye: [35.40, 22.40, RF + 1.45], look: [45.013, 25.156, 16.861], fov: 53 } });
})();
