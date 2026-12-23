// 리라초가 산 지형에 파묻힌 것 고치기(12-17, 담당 F). inject.js 가 준비된 뒤(window.__pz.ready) 장면을 런타임에 고친다. inject.js · views.js 는 건드리지 않음.
// 1) 지형: 리라초 캠퍼스(OSM 경계) ∪ 공간팀 리라초 건물 평면(+3m) 안의 지형 · 길 정점을 학교 바닥 레벨(G)로 낮춤. 경계 밖은 margin 평지 뒤 slope 경사로 원래 지형에 이음.
//    낮추기만 함(올리지 않음) → inject.js 의 liraDig(같은 0.6 레벨)와 겹쳐도 안전. 다른 산 · 건물은 그대로(경사 구간에 걸린 이웃 건물은 벽 밑단만 새 땅까지 내림).
// 2) 건물: 공간팀 리라초 블록(near-buildings 중 캠퍼스 안 덩어리, 원래 바닥 y≈8.2 단 위에 얹혀 있었음) + 그 창(ctx-windows) + inject 이음동(pz/lira-ext)을 숨기고,
//    플레이랩 lira_model.js 의 school() 방식(노란 외벽 · 복도 난간 · 창 · 슬래브 · 기둥, 같은 색)으로 공간팀 평면 자리에 다시 세움.
//    위치는 공간팀 평면(OSM · 위성 기준) — lira_model 위치는 15~40m 어긋남(아래 FIX.reg 참고), 층고 · 색 · 구성 · 바닥 레벨만 lira_model 에서.
//    새 건물은 pz/lira-proxy 그룹 안에 넣음 → phone_sim.js 가 그대로 리라초로 셈(뷰의 「뒤편 건물 켜기/끄기」는 이제 학교 전체를 켜고 끔).
// 3) 운동장(ext/ctx-schoolyard, 원래 y≈8.6)도 새 바닥 레벨로 내림. 파낸 땅 위의 나무는 걷거나(캠퍼스 안) 땅과 같이 내림(경사 구간).
// 끄기: 주소에 &lirafix=0
(async () => {
  if (new URLSearchParams(location.search).get('lirafix') === '0') return;
  if (window.__liraFix) return;
  window.__liraFix = { started: Date.now() };
  const wait = (ms) => new Promise(r => setTimeout(r, ms));
  for (;;) { try { if (window.__pz && window.__pz.ready && window.__app?.ctx?.scene) break; } catch (e) {} await wait(400); }
  // 캡처.py · phone_sim.py 는 __pz.viewsReady 만 기다림 → 이 고침이 끝날 때까지 viewsReady 를 false 로 보이게(views.js 가 true 를 넣어도 값은 기억해 둠)
  { let vr = !!window.__pz.viewsReady; try { Object.defineProperty(window.__pz, 'viewsReady', { configurable: true, enumerable: true, get: () => vr && !!(window.__liraFix && window.__liraFix.ready), set: (x) => { vr = x; } }); } catch (e) {} }
  await wait(300);
  const t1 = performance.now();
  try {
  const ctx = window.__app.ctx, S = ctx.scene, THREE = ctx.THREE;

  const FIX = {
    G: 0.6,             // 새 땅 높이(지형 면). lira_model.js 학교 바닥 z0 = 1.0, inject liraDig 0.9-0.3 = 0.6 과 같게
    base: 0.6,          // 새 건물 1층 바닥
    margin: 3,          // 파낸 구역 둘레 평지(m)
    slope: 0.7,         // 그 밖 경사(높이/수평 m)
    reach: 45,          // 경사가 원래 지형과 만나는 최대 거리
    fh: 3.95, floors: 5, // lira_model A 동 층고 3.95 · 공간팀 지붕 21.1 → 5층(바닥 0.6 + 5×3.95 = 20.35, 난간 꼭대기 21.4)
    campus: [[98.86, -10.44], [100.6, -25.93], [100.96, -29.03], [105.12, -65.96], [105.82, -72.3], [115.93, -79.34], [126.19, -86.49], [129.65, -75.63], [134.25, -76.91], [156.35, -83.07], [167.45, -36.56], [108.02, -5.2], [103.43, -7.82]],   // OSM 리라초 캠퍼스(모델 x, z)
    // 공간팀 리라초 평면(모델 x, z) — near-buildings 꼭짓점에서 읽음. bar: 길가 긴 동(북서→동), south: 남쪽 동 + inject 이음동 자리까지(공간팀 남쪽 동 끝 → 캠퍼스 남쪽 끝)
    bar: { n0: [118.8, 0.3], n1: [156.0, -19.9], s0: [110.6, -12.8] },
    south: { a0: [164.3, -35.1], a1: [151.3, -87.3], w0: [147.8, -34.3] },
  };
  const ins = (x, z, P) => { let c = false; for (let i = 0, j = P.length - 1; i < P.length; j = i++) { const [x1, z1] = P[i], [x2, z2] = P[j]; if ((z1 > z) !== (z2 > z) && x < (x2 - x1) * (z - z1) / (z2 - z1) + x1) c = !c; } return c; };
  const segD = (x, z, P) => { let d = Infinity; for (let i = 0, j = P.length - 1; i < P.length; j = i++) { const [x1, z1] = P[j], [x2, z2] = P[i], dx = x2 - x1, dz = z2 - z1, t = Math.max(0, Math.min(1, ((x - x1) * dx + (z - z1) * dz) / (dx * dx + dz * dz))); d = Math.min(d, Math.hypot(x - x1 - t * dx, z - z1 - t * dz)); } return d; };

  // ── 블록 틀(lira_model.js 의 Blk 와 같음, 단 좌표는 모델 x, z 그대로) ──
  const rect = (o, along, across, La, Lb) => { const a = [along[0], along[1]], l = Math.hypot(...a); a[0] /= l; a[1] /= l; let n = [-a[1], a[0]]; if (n[0] * across[0] + n[1] * across[1] < 0) n = [-n[0], -n[1]]; return { O: o, a, b: n, La, Lb }; };
  const sub = (p, q) => [p[0] - q[0], p[1] - q[1]], dot = (p, q) => p[0] * q[0] + p[1] * q[1];
  const B1 = (() => { const { n0, n1, s0 } = FIX.bar, al = sub(n1, n0), L = Math.hypot(...al), u = [al[0] / L, al[1] / L], w = sub(s0, n0), nn = [-u[1], u[0]], Lb = Math.abs(dot(w, nn)); return rect(n0, al, w, L, Lb); })();
  const B2 = (() => { const { a0, a1, w0 } = FIX.south, al = sub(a1, a0), L = Math.hypot(...al), u = [al[0] / L, al[1] / L], w = sub(w0, a0), nn = [-u[1], u[0]], Lb = Math.abs(dot(w, nn)); return rect(a0, al, w, L, Lb); })();
  const corners = (B, m = 0) => [[-m, -m], [B.La + m, -m], [B.La + m, B.Lb + m], [-m, B.Lb + m]].map(([p, q]) => [B.O[0] + B.a[0] * p + B.b[0] * q, B.O[1] + B.a[1] * p + B.b[1] * q]);
  const fpBar = corners(B1), fpSouth = corners(B2);
  // 동쪽 모서리(긴 동 끝 ~ 남쪽 동 머리) 메우기
  const fpJoint = [[156.0, -19.9], [164.3, -35.1], [147.8, -34.3], [143, -26]];
  const FP = [fpBar, fpSouth, fpJoint];
  const inFP = (x, z, m = 0) => FP.some(P => ins(x, z, P) || (m > 0 && segD(x, z, P) <= m));
  // 파낼 구역까지 거리(0 = 안)
  const zoneD = (x, z) => { if (ins(x, z, FIX.campus) || FP.some(P => ins(x, z, P))) return 0; return Math.min(segD(x, z, FIX.campus), ...FP.map(P => segD(x, z, P))); };
  const tgt = (x, z, d = zoneD(x, z)) => FIX.G + Math.max(0, d - FIX.margin) * FIX.slope;
  window.__liraFixZoneD = zoneD;

  const v = new THREE.Vector3(), inv = new THREE.Matrix4();
  const terr = []; S.traverse(o => { if (o.isMesh && /^ext\/context-terrain/.test(o.name)) terr.push(o); });
  const rc = new THREE.Raycaster();
  const groundAt = (x, z, list = terr) => { rc.set(new THREE.Vector3(x, 600, z), new THREE.Vector3(0, -1, 0)); const h = rc.intersectObjects(list, false)[0]; return h ? h.point.y : null; };

  // ── 1) 지형 · 길 낮추기. 지형 꼭짓점마다 깎은 깊이를 4m 칸에 기록 → 나무 · 이웃 건물은 그 값(거리 가중)으로 내림(광선 없이 빠르게) ──
  let nTer = 0, maxCut = 0; const CUT = new Map(), CK = (x, z) => Math.floor(x / 4) + ',' + Math.floor(z / 4);
  S.traverse(o => { if (!o.isMesh || !/^ext\/context-(terrain|roads)/.test(o.name)) return; const isRoad = /roads/.test(o.name), lift = isRoad ? 0.12 : 0;
    const p = o.geometry.attributes.position; o.updateMatrixWorld(); inv.copy(o.matrixWorld).invert(); let ch = false;
    for (let i = 0; i < p.count; i++) { v.fromBufferAttribute(p, i).applyMatrix4(o.matrixWorld); const d = zoneD(v.x, v.z); if (d > FIX.reach + 8) continue; const t = tgt(v.x, v.z, d) + lift, c = Math.max(0, v.y - t);
      if (!isRoad) { const k = CK(v.x, v.z); (CUT.get(k) || CUT.set(k, []).get(k)).push(v.x, v.z, c); }
      if (c > 0.01) { maxCut = Math.max(maxCut, c); v.y = t; v.applyMatrix4(inv); p.setXYZ(i, v.x, v.y, v.z); nTer++; ch = true; } }
    if (ch) { p.needsUpdate = true; o.geometry.computeVertexNormals(); o.geometry.computeBoundingSphere(); o.geometry.computeBoundingBox(); if (o.geometry.boundsTree) o.geometry.computeBoundsTree?.(); } });
  // 그 자리에서 땅이 내려간 깊이(주변 지형 꼭짓점 거리 가중 평균, 8m 안)
  const cut = (x, z) => { const cx = Math.floor(x / 4), cz = Math.floor(z / 4); let sw = 0, s = 0;
    for (let a = -2; a <= 2; a++) for (let b = -2; b <= 2; b++) { const L = CUT.get((cx + a) + ',' + (cz + b)); if (!L) continue;
      for (let i = 0; i < L.length; i += 3) { const dd = Math.hypot(L[i] - x, L[i + 1] - z); if (dd > 8) continue; const w = 1 / (dd * dd + 0.5); sw += w; s += w * L[i + 2]; } }
    return sw ? s / sw : 0; };
  const TREE = /^ext\/ctx-(canopy|yard|hill-crowns|blanket)/;
  const treeObjs = []; S.traverse(o => { if (o.isMesh && TREE.test(o.name)) treeObjs.push(o); });
  const treePre = new Map();
  for (const o of treeObjs) { o.updateMatrixWorld();
    if (o.isInstancedMesh) { const m4 = new THREE.Matrix4(), list = []; for (let i = 0; i < o.count; i++) { o.getMatrixAt(i, m4); v.setFromMatrixPosition(m4).applyMatrix4(o.matrixWorld); const d = zoneD(v.x, v.z); if (d < FIX.reach) list.push([i, d, cut(v.x, v.z)]); } treePre.set(o, list); }
    else { const p = o.geometry.attributes.position, list = []; for (let i = 0; i < p.count; i++) { v.fromBufferAttribute(p, i).applyMatrix4(o.matrixWorld); const d = zoneD(v.x, v.z); if (d < FIX.reach) list.push([i, d, cut(v.x, v.z)]); } treePre.set(o, list); } }

  // ── 2) 나무: 캠퍼스 · 건물 자리(+margin) 안은 걷고, 경사 구간은 땅과 같이 내림 ──
  let nTreeCut = 0, nTreeDrop = 0; const zero = new THREE.Matrix4().makeScale(0, 0, 0);
  for (const [o, list] of treePre) {
    if (o.isInstancedMesh) { const m4 = new THREE.Matrix4(); let ch = false;
      for (const [i, d, c] of list) { if (c < 0.05) continue;
        if (d <= FIX.margin + 1 || c > 6) { o.setMatrixAt(i, zero); nTreeCut++; ch = true; }
        else { o.getMatrixAt(i, m4); const e = m4.elements; e[13] -= c / (o.matrixWorld.elements[5] || 1); o.setMatrixAt(i, m4); nTreeDrop++; ch = true; } }
      if (ch) { o.instanceMatrix.needsUpdate = true; o.computeBoundingSphere?.(); } continue; }
    const g = o.geometry, p = g.attributes.position, ix = g.index; inv.copy(o.matrixWorld).invert(); const kill = new Uint8Array(p.count); let ch = false;
    for (const [i, d, c] of list) { if (c < 0.05) continue;
      if (d <= FIX.margin + 1 || c > 6) { kill[i] = 1; continue; }
      v.fromBufferAttribute(p, i).applyMatrix4(o.matrixWorld); v.y -= c; v.applyMatrix4(inv); p.setXYZ(i, v.x, v.y, v.z); nTreeDrop++; ch = true; }
    const tri = ix ? ix.count / 3 : p.count / 3, gi = k => ix ? ix.getX(k) : k;
    for (let t = 0; t < tri; t++) { const a = gi(3 * t), b = gi(3 * t + 1), c = gi(3 * t + 2); if (!(kill[a] || kill[b] || kill[c])) continue;
      if (ix) { ix.setX(3 * t + 1, a); ix.setX(3 * t + 2, a); } else { p.setXYZ(b, p.getX(a), p.getY(a), p.getZ(a)); p.setXYZ(c, p.getX(a), p.getY(a), p.getZ(a)); } nTreeCut++; ch = true; }
    if (ch) { if (ix) ix.needsUpdate = true; p.needsUpdate = true; g.computeBoundingSphere(); g.computeBoundingBox(); } }

  // ── 3) 공간팀 리라초 블록 숨기기(덩어리별) + 이웃 건물 벽 밑단 내리기 ──
  const near = S.getObjectByName('ext/context-near-buildings/facadeWhite+t+nb/0');
  const liraBox = [];   // 숨긴 덩어리 상자(창 고르기용)
  let nHidTri = 0, nDrop = 0;
  if (near) { near.updateMatrixWorld(); inv.copy(near.matrixWorld).invert();
    const g = near.geometry, p = g.attributes.position, idx = g.index, n = p.count, W = new Float32Array(n * 3);
    for (let i = 0; i < n; i++) { v.fromBufferAttribute(p, i).applyMatrix4(near.matrixWorld); W[i * 3] = v.x; W[i * 3 + 1] = v.y; W[i * 3 + 2] = v.z; }
    const par = new Int32Array(n).map((_, i) => i), f = i => { while (par[i] !== i) { par[i] = par[par[i]]; i = par[i]; } return i; }, un = (a, b) => { a = f(a); b = f(b); if (a !== b) par[a] = b; };
    const key = new Map(); for (let i = 0; i < n; i++) { const k = Math.round(W[i * 3] * 20) + ',' + Math.round(W[i * 3 + 1] * 20) + ',' + Math.round(W[i * 3 + 2] * 20); if (key.has(k)) un(i, key.get(k)); else key.set(k, i); }
    for (let t = 0; t < idx.count; t += 3) { un(idx.getX(t), idx.getX(t + 1)); un(idx.getX(t), idx.getX(t + 2)); }
    const C = new Map(); for (let i = 0; i < n; i++) { const r = f(i); const c = C.get(r) || { n: 0, sx: 0, sz: 0, x0: 1e9, x1: -1e9, z0: 1e9, z1: -1e9 }; c.n++; c.sx += W[i * 3]; c.sz += W[i * 3 + 2]; c.x0 = Math.min(c.x0, W[i * 3]); c.x1 = Math.max(c.x1, W[i * 3]); c.z0 = Math.min(c.z0, W[i * 3 + 2]); c.z1 = Math.max(c.z1, W[i * 3 + 2]); C.set(r, c); }
    const hideR = new Set(); for (const [r, c] of C) { const cx = c.sx / c.n, cz = c.sz / c.n; if (ins(cx, cz, FIX.campus) || inFP(cx, cz, 1)) { hideR.add(r); if (c.n > 6) liraBox.push([c.x0 - 1, c.x1 + 1, c.z0 - 1, c.z1 + 1]); } }
    for (let t = 0; t < idx.count; t += 3) { const a = idx.getX(t); if (!hideR.has(f(a))) continue; idx.setX(t + 1, a); idx.setX(t + 2, a); nHidTri++; }
    idx.needsUpdate = true;
    // 이웃 건물: 땅이 내려간 자리의 벽 밑단(같은 x, z 기둥의 가장 낮은 점, 기둥 높이 3m 넘음)을 새 땅 - 0.15 까지
    const col = new Map(); for (let i = 0; i < n; i++) { if (hideR.has(f(i))) continue; const x = W[i * 3], z = W[i * 3 + 2]; if (zoneD(x, z) > FIX.reach) continue; const k = Math.round(x * 10) + ',' + Math.round(z * 10); const c = col.get(k) || [1e9, -1e9]; c[0] = Math.min(c[0], W[i * 3 + 1]); c[1] = Math.max(c[1], W[i * 3 + 1]); col.set(k, c); }
    for (let i = 0; i < n; i++) { const x = W[i * 3], y = W[i * 3 + 1], z = W[i * 3 + 2]; const c = col.get(Math.round(x * 10) + ',' + Math.round(z * 10)); if (!c || c[1] - c[0] < 3 || y > c[0] + 0.01) continue;
      if (cut(x, z) < 0.05) continue; const gN = groundAt(x, z); if (gN == null || gN - 0.15 >= y) continue; v.set(x, gN - 0.15, z).applyMatrix4(inv); p.setXYZ(i, v.x, v.y, v.z); nDrop++; }
    p.needsUpdate = true; g.computeBoundingSphere(); g.computeBoundingBox(); if (g.boundsTree) g.computeBoundsTree?.(); }
  // 리라초 창(ctx-windows) 숨기기
  let nWin = 0;
  S.traverse(o => { if (!o.isMesh || !/^ext\/ctx-windows\//.test(o.name)) return; o.updateMatrixWorld();
    const g = o.geometry, p = g.attributes.position, ix = g.index, tri = ix ? ix.count / 3 : p.count / 3, gi = k => ix ? ix.getX(k) : k, c = new THREE.Vector3(); let ch = false;
    for (let t = 0; t < tri; t++) { c.set(0, 0, 0); for (let k = 0; k < 3; k++) { v.fromBufferAttribute(p, gi(3 * t + k)).applyMatrix4(o.matrixWorld); c.add(v); } c.multiplyScalar(1 / 3);
      if (!(liraBox.some(([x0, x1, z0, z1]) => c.x >= x0 && c.x <= x1 && c.z >= z0 && c.z <= z1) && (ins(c.x, c.z, FIX.campus) || inFP(c.x, c.z, 2)))) continue;
      const a = gi(3 * t); if (ix) { ix.setX(3 * t + 1, a); ix.setX(3 * t + 2, a); } else { p.setXYZ(3 * t + 1, p.getX(a), p.getY(a), p.getZ(a)); p.setXYZ(3 * t + 2, p.getX(a), p.getY(a), p.getZ(a)); } nWin++; ch = true; }
    if (ch) { if (ix) ix.needsUpdate = true; p.needsUpdate = true; } });
  // 운동장(ctx-schoolyard) 내리기: 원래 8.6 단 → 새 바닥 + 0.05
  let yardDrop = 0;
  { const sy = S.getObjectByName('ext/ctx-schoolyard/facadeWhite+t+nb/0');
    if (sy) { sy.updateMatrixWorld(); const p = sy.geometry.attributes.position; let mn = 1e9; for (let i = 0; i < p.count; i++) { v.fromBufferAttribute(p, i).applyMatrix4(sy.matrixWorld); mn = Math.min(mn, v.y); }
      yardDrop = Math.max(0, mn - (FIX.base + 0.05)); if (yardDrop > 0) { sy.position.y -= yardDrop / (sy.parent ? sy.parent.matrixWorld.elements[5] || 1 : 1); sy.updateMatrixWorld(true); } } }

  // ── 4) 새 리라초(lira_model.js school() 방식) ──
  // 하늘 반사(inject.js 와 같은 방식의 간단한 하늘 — 공간팀 장면은 빛이 구워져 있어 새 물체엔 주변광이 거의 없음)
  let env = null;
  { const es = new THREE.Scene(), sg = new THREE.SphereGeometry(50, 48, 24), cols = [], P = sg.attributes.position;
    for (let i = 0; i < P.count; i++) { const y = P.getY(i) / 50; const c = y > 0 ? new THREE.Color().lerpColors(new THREE.Color(1.25, 1.25, 1.22), new THREE.Color(0.5, 0.65, 1.0), Math.pow(y, 0.6)) : new THREE.Color().lerpColors(new THREE.Color(0.9, 0.88, 0.84), new THREE.Color(0.42, 0.4, 0.37), Math.min(1, -y * 3)); cols.push(c.r, c.g, c.b); }
    sg.setAttribute('color', new THREE.Float32BufferAttribute(cols, 3)); es.add(new THREE.Mesh(sg, new THREE.MeshBasicMaterial({ vertexColors: true, side: THREE.BackSide })));
    const pm = new THREE.PMREMGenerator(ctx.renderer); env = pm.fromScene(es, 0.02).texture; }
  const bx = [];
  const box = (x, z, h, su, sh, sv, phi, c) => bx.push([x, z, h, su, sh, sv, phi, c]);
  // Blk: O(모델 x,z), a(길이 방향), b(폭 방향) — lira_model 의 B.b(p0,p1,q0,q1,h0,h1,c) 그대로
  const Blk = (R, z0) => { const { O, a, b, La, Lb } = R, phi = Math.atan2(-a[1], a[0]);   // 모델 (x,z) → 회전: x축 기준, z 는 아래로
    return { La, Lb, z0, b: (p0, p1, q0, q1, h0, h1, c) => { const p = (p0 + p1) / 2, q = (q0 + q1) / 2; box(O[0] + a[0] * p + b[0] * q, O[1] + a[1] * p + b[1] * q, z0 + (h0 + h1) / 2, p1 - p0, h1 - h0, q1 - q0, phi, c); } }; };
  const Y = '#d3a64a', Y2 = '#c19643', Y3 = '#a98642', GL = '#3f4c56', GL2 = '#56656f', WH = '#cfd0cd';
  let sd = 7; const Rn = () => { sd = (sd * 16807) % 2147483647; return sd / 2147483647; };
  function railF(B, h) { const { La, Lb } = B, c = Y; for (const hh of [1.02, .55, .18]) { for (const q of [-.25, Lb + .25]) B.b(-.25, La + .25, q - .04, q + .04, h + hh - .05, h + hh + .05, c); for (const p of [-.25, La + .25]) B.b(p - .04, p + .04, -.25, Lb + .25, h + hh - .05, h + hh + .05, c); }
    for (let p = 0; p <= La; p += .55) for (const q of [-.25, Lb + .25]) B.b(p - .03, p + .03, q - .03, q + .03, h, h + 1.05, c); for (let q = 0; q <= Lb; q += .55) for (const p of [-.25, La + .25]) B.b(p - .03, p + .03, q - .03, q + .03, h, h + 1.05, c); }
  function school(B, n, fh, o = {}) { const { La, Lb } = B, r = 1.3; const rail = o.noRail ? () => {} : railF;
    for (let f = 0; f < n; f++) { const h = f * fh;
      B.b(r, La - r, r, Lb - r, h, h + fh, Y3);                                                     // 안쪽 벽(복도 안)
      for (const [q0, q1] of [[r - .06, r + .1], [Lb - r - .1, Lb - r + .06]])                       // 두 긴 면 창(lira_model 은 앞면만 — 여기선 양쪽)
        for (let p = r + .5; p < La - r - 2; p += 3.3) { B.b(p, p + 2.6, q0, q1, h + 1, h + fh - .75, Rn() < .5 ? GL : GL2); B.b(p + 1.25, p + 1.35, q0 - .04, q1 + .04, h + 1, h + fh - .75, Y2); }
      for (let q = r + .5; q < Lb - r - 2; q += 3.3) for (const e of [0, 1]) B.b(e ? La - r - .1 : r - .06, e ? La - r + .06 : r + .1, q, q + 2.6, h + 1, h + fh - .75, Rn() < .5 ? GL : GL2);
      if (f) rail(B, h);
      B.b(-.35, La + .35, -.35, Lb + .35, h + fh - .42, h + fh, Y);                                   // 슬래브
      for (let p = 0; p <= La + .01; p += La / Math.round(La / 4.2)) for (const q of [.22, Lb - .22]) B.b(Math.max(0, p - .2), Math.min(La, p + .2), q - .2, q + .2, h, h + fh - .4, Y2);
      for (let q = 0; q <= Lb + .01; q += Lb / Math.round(Lb / 4.2)) for (const p of [.22, La - .22]) B.b(p - .2, p + .2, Math.max(0, q - .2), Math.min(Lb, q + .2), h, h + fh - .4, Y2); }
    rail(B, n * fh); }
  const n = FIX.floors, fh = FIX.fh, top = n * fh;
  // 길가 긴 동(lira_model A 동 구성: 옥탑 + 1층 흰 현관)
  const A = Blk(B1, FIX.base); school(A, n, fh);
  A.b(8, 13, 4, 9, top, top + 2.3, Y); A.b(5, 8, -2.6, 0, 0, 3.1, WH); A.b(4.6, 8.4, -3, 0, 3.1, 3.6, '#b3b2ac');
  // 남쪽 동(+이음동 자리까지, lira_model B2 동 구성: 지붕 청록 간판)
  const Bs = Blk(B2, FIX.base); school(Bs, n, fh);
  Bs.b(8, 20, 4, 9, top, top + 1.4, '#2f7f7a'); for (let p = 8; p < 20; p += 1) Bs.b(p, p + .12, 3.95, 9.05, top, top + 1.46, '#8fb9b4');
  Bs.b(6, 22, 3, 12, top, top + 4.2, '#c9c4b4');   // 공간팀 모델의 남쪽 동 옥상 매스(꼭대기 25.1)
  // 동쪽 모서리 잇는 동(lira_model K 동: 잇는 동) — 긴 동 끝과 남쪽 동 머리 사이
  { const K = Blk(rect([156.0, -19.9], [8.3, -15.2], [-8, -1], Math.hypot(8.3, 15.2), 12), FIX.base); school(K, n, fh, { noRail: true }); }
  // 상자를 한 번에(InstancedMesh, 색은 인스턴스 색)
  const grp = new THREE.Group(); grp.name = 'pz/lira-fix';
  { const mat = new THREE.MeshStandardMaterial({ roughness: 0.82, metalness: 0, envMap: env, envMapIntensity: 0.9 });
    const m = new THREE.InstancedMesh(new THREE.BoxGeometry(1, 1, 1), mat, bx.length), M = new THREE.Matrix4(), q = new THREE.Quaternion(), up = new THREE.Vector3(0, 1, 0), c = new THREE.Color();
    bx.forEach((b, i) => { q.setFromAxisAngle(up, b[6]); M.compose(new THREE.Vector3(b[0], b[2], b[1]), q, new THREE.Vector3(b[3], b[4], b[5])); m.setMatrixAt(i, M); m.setColorAt(i, c.set(b[7])); });
    m.instanceMatrix.needsUpdate = true; if (m.instanceColor) m.instanceColor.needsUpdate = true; m.castShadow = m.receiveShadow = true; m.frustumCulled = false; m.name = 'pz/lira-fix/school';
    m.computeBoundingSphere?.(); grp.add(m); }
  // 지붕 면(옥상 바닥, 밝은 회색) — 위에서 볼 때 상자 틈이 안 보이게
  { const rm = new THREE.MeshStandardMaterial({ color: 0xc8c3b8, roughness: 0.95, metalness: 0, envMap: env, envMapIntensity: 0.5 });
    for (const R of [B1, B2]) { const P = corners(R), sh = new THREE.Shape(P.map(([x, z]) => new THREE.Vector2(x, -z))), gg = new THREE.ShapeGeometry(sh); gg.rotateX(-Math.PI / 2); gg.translate(0, FIX.base + top - 0.43, 0); const mm = new THREE.Mesh(gg, rm); mm.receiveShadow = true; mm.name = 'pz/lira-fix/roof'; grp.add(mm); } }
  // pz/lira-proxy 에 넣음(phone_sim.js 가 리라초로 셈). inject 이음동(옛 매스)은 숨김
  let proxy = S.getObjectByName('pz/lira-proxy'); if (!proxy) { proxy = new THREE.Group(); proxy.name = 'pz/lira-proxy'; S.add(proxy); }
  for (const ch of [...proxy.children]) ch.visible = false;
  proxy.add(grp); grp.updateMatrixWorld(true);
  // 가림 표본점(inject 의 window.__lira 형식): 두 동의 바깥 면
  const pts = []; for (const R of [B1, B2]) { const P = corners(R, 0.3); for (let i = 0; i < 4; i++) { const [x1, z1] = P[i], [x2, z2] = P[(i + 1) % 4]; for (let t = 0; t <= 1; t += 0.05) for (let j = 0; j <= 10; j++) pts.push([x1 + (x2 - x1) * t, FIX.base + top * j / 10 * 0.99, z1 + (z2 - z1) * t]); } }
  window.__lira = pts;

  try { await ctx.renderer.compileAsync(S, ctx.camera); } catch (e) {}

  // ── 5) lira_model.js 와 정합(기록용) ──
  // lira_model 좌표(u, v)는 플레이랩 2F 좌표 = 공간팀 장면과 같은 틀(u = x, v = -z; 원본데이터\extract.js 가 hub-3d 에서 그대로 뽑음). 기준점: 2F 눈 E1 = (32, 4) · 남산타워 방위.
  const E1 = [32, 4], T = [868.1, 66.9];
  const towerAz = Math.atan2(T[1] - E1[1], T[0] - E1[0]) * 180 / Math.PI;   // lira_model 4.3°
  const LM = { // lira_model 블록 중심(u, v) · 바닥 z0 · 지붕
    A: { c: [94.2, 2.44], z0: 1, roof: 16.8, fl: 4, fh: 3.95 }, K: { c: [101.2, 20.4], z0: 1, roof: 12.25, fl: 3, fh: 3.75 }, B2: { c: [100.2, 39.6], z0: 1, roof: 15, fl: 4, fh: 3.5 }, C: { c: [140.3, 52.2], z0: 16.5, roof: 28.5, fl: 4, fh: 3 } };
  const ctr = (R) => { const P = corners(R); return [(P[0][0] + P[2][0]) / 2, -(P[0][1] + P[2][1]) / 2]; };
  const HB = { A: ctr(B1), K: [158.6, 30.2], B2: ctr(B2), C: [207, 57] };   // C(위쪽 동, z0 16.5)는 공간팀 장면에서 캠퍼스 밖 동쪽 언덕 위 황토색 동(x 188~226, z -37~-77, 바닥 26.7 · 지붕 46.6)에 해당하는 것으로 봄
  const pol = (p) => { const du = p[0] - E1[0], dv = p[1] - E1[1]; return { az: +(Math.atan2(dv, du) * 180 / Math.PI).toFixed(1), d: +Math.hypot(du, dv).toFixed(1) }; };
  const reg = {}; for (const k in LM) { const a = pol(LM[k].c), b = pol(HB[k]); reg[k] = { lira_model: { uv: LM[k].c, ...a, z0: LM[k].z0, roof: LM[k].roof }, hub: { uv: HB[k].map(x => +x.toFixed(1)), ...b }, err_m: +Math.hypot(LM[k].c[0] - HB[k][0], LM[k].c[1] - HB[k][1]).toFixed(1), dAz: +(b.az - a.az).toFixed(1), distRatio: +(b.d / a.d).toFixed(2) }; }

  Object.assign(window.__liraFix, { ready: true, ms: Date.now() - window.__liraFix.started, workMs: Math.round(performance.now() - t1), FIX, towerAz: +towerAz.toFixed(2), reg,
    terrainVerts: nTer, maxCut: +maxCut.toFixed(2), treesCut: nTreeCut, treesDropped: nTreeDrop, hubTriHidden: nHidTri, windowsHidden: nWin, neighbourWallDrops: nDrop, yardDrop: +yardDrop.toFixed(2), boxes: bx.length,
    bar: { La: +B1.La.toFixed(1), Lb: +B1.Lb.toFixed(1) }, south: { La: +B2.La.toFixed(1), Lb: +B2.Lb.toFixed(1) }, roofTop: +(FIX.base + top).toFixed(2) });
  console.log('[LIRA-FIX] 뒤편 지형 · 건물 고침', JSON.stringify({ terrain: nTer, maxCut: +maxCut.toFixed(1), hubTri: nHidTri, win: nWin, trees: [nTreeCut, nTreeDrop], yard: +yardDrop.toFixed(2), boxes: bx.length }));
  } catch (e) { console.warn('[LIRA-FIX] 실패', e); Object.assign(window.__liraFix, { ready: true, error: String(e && e.stack || e) }); }
})();
