// rail_fix — RF 외곽 난간(HE-3, A-548/A-557①)을 도면 높이로 낮춤. 원본 번들은 건드리지 않고 런타임 패치.
// 도면: 마감바닥 ~ Ø38 파이프 상단 1,330.  3D: RF 바닥 y=14.36 → 목표 상단 15.69 (원래 16.07, 1.71m).
// 방법: 세로 구간 맵 f(y) — 코핑 위 앵커(A=14.87) 이하는 그대로, 파이프 구간(y≥B=16.0)은 −0.38 평행이동,
//       그 사이(메시·포스트)는 선형 압축. 대상은 rf/garden 의 난간 전용 메시만(모든 정점이 난간선 15cm 이내 확인).
(() => {
  const A = 14.87, B = 16.0, DROP = 0.38;          // 16.07 → 15.69
  const K = (B - DROP - A) / (B - A);
  const f = y => (y <= A ? y : y >= B ? y - DROP : A + (y - A) * K);
  const MERGED = ['rf/garden/steelWhite+t/0', 'rf/garden/steelWhite+t/1', 'rf/garden/model:rail-veil/steelWhite+t+nb/0'];
  const INST_MOVE = ['rf/garden/arch-rail/plug42~1rgowew', 'rf/garden/arch-rail/bolt~1rgowew'];
  const WIRES = 'rf/garden/arch-rail/wireF~1rgowew';

  function run() {
    const ctx = window.__app.ctx, S = ctx.scene, T = ctx.THREE;
    const byName = {}; S.traverse(o => { if (o.isMesh && o.name && o.name.startsWith('rf/garden/')) byName[o.name] = o; });
    const done = [], skip = [], miss = [];
    const ident = new T.Matrix4();
    const mark = o => { if (o.userData.railFix) { skip.push(o.name); return false; } if (!o.matrixWorld.equals(ident)) { console.warn('[rail] non-identity matrixWorld, skip', o.name); skip.push(o.name); return false; } o.userData.railFix = { A, B, DROP, K }; return true; };
    const refit = g => { g.computeBoundingBox(); g.computeBoundingSphere(); if (g.boundsTree) { try { g.boundsTree.refit ? g.boundsTree.refit() : g.computeBoundsTree && g.computeBoundsTree(); } catch (e) { g.computeBoundsTree && g.computeBoundsTree(); } } };

    for (const n of MERGED) {
      const o = byName[n]; if (!o) { miss.push(n); continue; } if (!mark(o)) continue;
      const p = o.geometry.attributes.position;
      for (let i = 0; i < p.count; i++) p.setY(i, f(p.getY(i)));
      p.needsUpdate = true; refit(o.geometry); done.push(n + ' v' + p.count);
    }
    const m = new T.Matrix4(), pos = new T.Vector3(), q = new T.Quaternion(), s = new T.Vector3(), e1 = new T.Vector3();
    for (const n of INST_MOVE) {
      const o = byName[n]; if (!o) { miss.push(n); continue; } if (!mark(o)) continue;
      for (let i = 0; i < o.count; i++) { o.getMatrixAt(i, m); m.decompose(pos, q, s); pos.y = f(pos.y); m.compose(pos, q, s); o.setMatrixAt(i, m); }
      o.instanceMatrix.needsUpdate = true; o.computeBoundingBox && o.computeBoundingBox(); o.computeBoundingSphere && o.computeBoundingSphere(); done.push(n + ' x' + o.count);
    }
    { // 와이어: 지오메트리 x축 0..1 = 길이. 양 끝점에 f 적용 후 길이 재설정(세로선 압축, 가로선 높이 이동)
      const o = byName[WIRES];
      if (!o) miss.push(WIRES); else if (mark(o)) {
        for (let i = 0; i < o.count; i++) {
          o.getMatrixAt(i, m); m.decompose(pos, q, s);
          e1.set(1, 0, 0).applyMatrix4(m);
          const p0 = pos.clone(); p0.y = f(p0.y); e1.y = f(e1.y);
          s.x = p0.distanceTo(e1) || s.x;
          m.compose(p0, q, s); o.setMatrixAt(i, m);
        }
        o.instanceMatrix.needsUpdate = true; o.computeBoundingBox && o.computeBoundingBox(); o.computeBoundingSphere && o.computeBoundingSphere(); done.push(WIRES + ' x' + o.count);
      }
    }
    const top = f(16.07);
    window.__railFix = { ready: true, floor: 14.36, topBefore: 16.07, topAfter: +top.toFixed(3), heightAfter: +(top - 14.36).toFixed(3), meshRange: [+f(15.052).toFixed(3), +f(16.013).toFixed(3)], K: +K.toFixed(4), done, skip, miss };
    console.log('[rail] RF 난간 높이 보정', JSON.stringify(window.__railFix));
  }

  let tries = 0;
  const tick = () => {
    try {
      if (window.__pz?.ready && window.__app?.ctx?.scene) {
        let found = false; window.__app.ctx.scene.traverse(o => { if (o.name === 'rf/garden/arch-rail/wireF~1rgowew') found = true; });
        if (found) return run();
      }
    } catch (e) { console.error('[rail] error', e); window.__railFix = { ready: false, error: String(e) }; return; }
    if (++tries < 2400) setTimeout(tick, 250); else { window.__railFix = { ready: false, error: 'timeout' }; console.warn('[rail] timeout'); }
  };
  tick();
})();
