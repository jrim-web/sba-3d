// cg_lira — RF 포토존 A/B 비교 틀(12-22 6차). 각 안은 자기 파일에서 등록:
//   cg_photo_A.js (A 「구름 품」 키운 안) · cg_photo_B.js (B 레퍼런스형: 큰 구름 + 앞 앉는 구름)
//   등록: window.__cgPhoto.register('A', { objs:[mesh…], spot:[x,z], cam:{eye:[x,-z,y], look:[x,-z,y], fov}, label:'…' })
//   전환: __cgPhoto.show('A'|'B') — 그 안의 물체만 보이고, 포토 스팟 링 · rf_cloud 시점이 그 안 값으로 바뀜
(async () => {
  const wait = (ms) => new Promise(r => setTimeout(r, ms));
  for (let i = 0; i < 1500; i++) { if (window.__cg?.ready && window.__cg.api) break; if (window.__cg?.error) return; await wait(300); }
  const P = window.__cgPhoto = window.__cgPhoto || { variants: {}, cur: null };
  P.register = (k, v) => { P.variants[k] = v; v.objs.forEach(o => o.visible = false); if (!P.cur || P.cur === k) P.show(P.cur || k); window.dispatchEvent(new Event('cgphoto')); };
  P.show = (k) => {
    const v = P.variants[k]; if (!v) return false;
    for (const [kk, vv] of Object.entries(P.variants)) vv.objs.forEach(o => o.visible = kk === k);
    const S = window.__app.ctx.scene, ring = S.getObjectByName('pz/cloud-garden/rf/photo-spot');
    if (ring && v.spot) { ring.geometry.computeBoundingBox(); const c = new window.__app.ctx.THREE.Vector3(); ring.geometry.boundingBox.getCenter(c); ring.position.set(v.spot[0] - c.x, 0, v.spot[1] - c.z); }
    P.cur = k; window.dispatchEvent(new Event('cgphoto')); return true;
  };
  P.ready = true;
  window.__cgLira = { set: (on) => { for (const v of Object.values(P.variants)) v.objs.forEach(o => o.visible = on && P.cur && v === P.variants[P.cur]); }, ready: true };
})();
