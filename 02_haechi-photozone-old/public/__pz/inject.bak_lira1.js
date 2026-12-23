// RF 해치 포토존 — 공간팀 워킹 3D 장면에 덧입히기.
// 1) 기존 서 있는 해치 · 작은 구름 · 그 둘레 사람 셋을 숨긴다(지우지 않음, visible=false)
// 2) 구름 위에 앉은 광택 해치(haechi.glb) + 큰 구름(cloud.glb)을 남쪽 난간 앞에 놓는다
// 3) 포토 스팟(바닥 표시 + 폰 거치대)을, 주먹 · N서울타워 기둥 · 카메라가 한 줄에 오는 자리에 계산해 놓는다
// 광원은 추가하지 않는다(장면 전체 셰이더 재컴파일 방지). 기존 해 · 반사 환경으로만 비춘다.

const PZ = {
  tower: { x: 868.1, z: -66.9, y: 262 },   // 공간팀 장면의 타워 축 · 주먹이 쥘 높이(기둥 윗부분, 전망대 아래 y≈276)
  origin: { x: 44.2, z: -29.3 },          // (구역 안 탐색 후 갱신)
  camH: 1.5,                              // 촬영 높이(폰 거치대)
  scale: 0.7,                             // 조형 전체 배율 — 포토 스팟이 루버 담장 앞으로 나오게
  mirror: false,                          // A 컷과 같은 방향(보는 사람 기준 오른쪽 팔로 타워) —                           // 좌우 뒤집기 — 몸 · 구름이 타워 오른쪽 리라초를 덮게(올린 팔 = 왼팔)
  clearBox: null,                         // (필요할 때만) 시야를 막는 가구를 접어 숨길 상자 [[x,y,z],[x,y,z]]
  haechiInCloud: [-0.3, 1.55, -0.55],      // 구름 기준 해치 자리(A 컷처럼 가운데, 앉는 면 ≈1.15m)
  haechiScale: 1.2,                        // 구름 대비 해치 크기(A 컷 비율: 구름 폭 ≈ 해치 폭 × 2.3)
  fistInHaechi: [1.29, 4.3, -0.92],       // 해치 기준 주먹 중심(TripoSG 모델에서 계산)
  // 현장 사진(ref/현장_옥상에서본남산.jpg)에서 잰 리라초 노란 건물 — 기준 카메라(포토 스팟 부근)에서 본 각도
  // a: 타워 기준 좌우 각도(오른쪽 +), top: 지붕 올려본각, D: 거리(m, 공간팀 모델 거리 참고)
  liraRef: { cam: [34.6, 15.87, -28.0], blocks: [
    { name: '본관(리라 간판)', a: [-9, 15], top: 13.2, D: 95 },
    { name: '왼쪽 별관', a: [-25, -11], top: 10.5, D: 150 },
    { name: '왼쪽 낮은 동', a: [-31, -14], top: 5.8, D: 110 },
  ] },
  backrest: true,                         // 구름 등받이 v2(I_backrest 이미지형, 리라초 1x 98.7% / 2x 99.2%) — 버튼으로 켜고 끔
  subject: [2.6, 3.7],                    // 찍히는 사람 자리(구름 기준 x, z — 구름 앞단에서 약 0.6m 앞, 올린 팔 쪽)
  hide: [
    'rf/furniture/model:char/haechi-liberty-outdoor/0',
    'rf/furniture/paintMatte+t/0',
    'rf/furniture/people/stand-120c-hoodie2', 'rf/furniture/people/stand-120c-hoodie2/feet',
    'rf/furniture/people/hold-hand-170m-jacket1', 'rf/furniture/people/hold-hand-170m-jacket1/feet',
    'rf/furniture/people/child-reach-100c-2-81', 'rf/furniture/people/child-reach-100c-2-81/feet',
    'rf/furniture/people/photo-158f-jacket1', 'rf/furniture/people/photo-158f-jacket1/feet',   // 포토 스팟 시야 가운데
  ],
};

const wait = (ms) => new Promise(r => setTimeout(r, ms));
async function ready() {
  for (;;) {
    const a = window.__app, h = window.__hub;
    try { if (a?.ctx?.scene && h?.info && h.info().boot) return a.ctx; } catch (e) { /* 아직 */ }
    await wait(500);
  }
}

// 우리 GLB(위치 · 법선 · 정점색 · 인덱스, 재질 2개)를 장면과 같은 THREE 로 읽는다
async function loadGLB(THREE, url, mats) {
  const ab = await (await fetch(url)).arrayBuffer();
  const dv = new DataView(ab);
  const jl = dv.getUint32(12, true);
  const json = JSON.parse(new TextDecoder().decode(new Uint8Array(ab, 20, jl)));
  const binOff = 20 + jl + 8;
  const acc = (i) => {
    const a = json.accessors[i], bv = json.bufferViews[a.bufferView], off = binOff + (bv.byteOffset || 0);
    const n = { VEC3: 3, VEC4: 4, SCALAR: 1 }[a.type];
    if (a.componentType === 5126) return new THREE.BufferAttribute(new Float32Array(ab, off, a.count * n), n);
    if (a.componentType === 5121) return new THREE.BufferAttribute(new Uint8Array(ab, off, a.count * n), n, true);
    return new THREE.BufferAttribute(new Uint32Array(ab, off, a.count * n), 1);
  };
  const prims = json.meshes[0].primitives;
  const pos = acc(prims[0].attributes.POSITION), nor = acc(prims[0].attributes.NORMAL), col = acc(prims[0].attributes.COLOR_0);
  const g = new THREE.Group();
  prims.forEach((p, i) => {
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', pos); geo.setAttribute('normal', nor); geo.setAttribute('color', col);
    geo.setIndex(acc(p.indices));
    geo.computeBoundingBox(); geo.computeBoundingSphere();
    const m = new THREE.Mesh(geo, mats[p.material] || mats[0]);
    m.castShadow = true; m.receiveShadow = true;
    m.name = `pz/${url.split('/').pop()}/${i}`;
    g.add(m);
  });
  return g;
}

function spotTexture(THREE) {
  const c = document.createElement('canvas'); c.width = c.height = 512;
  const g = c.getContext('2d');
  g.clearRect(0, 0, 512, 512);
  g.fillStyle = '#ffffff'; g.beginPath(); g.arc(256, 256, 250, 0, Math.PI * 2); g.fill();
  g.strokeStyle = '#ef6aa6'; g.lineWidth = 26; g.beginPath(); g.arc(256, 256, 222, 0, Math.PI * 2); g.stroke();
  g.fillStyle = '#ef6aa6';
  // 카메라 그림
  g.beginPath(); g.roundRect(166, 170, 180, 120, 22); g.fill();
  g.beginPath(); g.roundRect(216, 146, 80, 34, 10); g.fill();
  g.fillStyle = '#fff'; g.beginPath(); g.arc(256, 230, 40, 0, Math.PI * 2); g.fill();
  g.fillStyle = '#ef6aa6'; g.beginPath(); g.arc(256, 230, 24, 0, Math.PI * 2); g.fill();
  g.fillStyle = '#2a2a2a'; g.font = 'bold 50px "SUIT Variable", "Malgun Gothic", sans-serif'; g.textAlign = 'center';
  g.fillText('PHOTO SPOT', 256, 365);
  g.font = 'bold 30px "SUIT Variable", "Malgun Gothic", sans-serif'; g.fillText('여기서 찍어요', 256, 408);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8;
  return t;
}

(async () => {
  const ctx = await ready();
  const THREE = ctx.THREE, S = ctx.scene;
  Object.assign(PZ, window.__pzOverride || {});
  // 다시 실행할 때 이전 것 치우기
  for (const n of ['pz/root', 'pz/spot-group', 'pz/lira-proxy']) { const o = S.getObjectByName(n); if (o) o.removeFromParent(); }
  document.getElementById('pzbar')?.remove();
  await wait(800);

  // 1) 기존 것 숨기기
  const hidden = [];
  for (const n of PZ.hide) { const o = S.getObjectByName(n); if (o) { o.visible = false; hidden.push(n); } }

  // 포토 스팟 앞을 막는 캐노피 · 벤치 1세트: 그 상자 안 점들을 접어 숨긴다(합쳐진 메시라 통째로 못 숨김)
  if (PZ.clearBox && !window.__pzCleared) {
    const [a, b] = PZ.clearBox, box = new THREE.Box3(new THREE.Vector3(...a), new THREE.Vector3(...b)), v = new THREE.Vector3(); let n = 0;
    S.traverse(o => { if (!o.isMesh || !/^rf\/furniture\//.test(o.name) || o.isInstancedMesh) return;
      const P = o.geometry.attributes.position, inv = o.matrixWorld.clone().invert(), far = new THREE.Vector3(0, -2000, 0).applyMatrix4(inv);
      let hit = false; for (let i = 0; i < P.count; i++) { v.fromBufferAttribute(P, i).applyMatrix4(o.matrixWorld); if (box.containsPoint(v)) { P.setXYZ(i, far.x, far.y, far.z); hit = true; n++; } }
      if (hit) { P.needsUpdate = true; o.geometry.computeBoundingSphere(); } });
    window.__pzCleared = n;
  }

  // 바닥 높이
  let floorY = 14.37;
  const floors = []; S.traverse(o => { if (o.isMesh && /^rf\/arch-floor\/stone/.test(o.name)) floors.push(o); });
  const rc = new THREE.Raycaster(new THREE.Vector3(PZ.origin.x, 30, PZ.origin.z), new THREE.Vector3(0, -1, 0));
  const hit = rc.intersectObjects(floors, false)[0]; if (hit) floorY = hit.point.y;

  // 2) 방향 · 자리 계산
  const T = new THREE.Vector3(PZ.tower.x, PZ.tower.y, PZ.tower.z);
  const O = new THREE.Vector3(PZ.origin.x, floorY, PZ.origin.z);
  const u = new THREE.Vector3(T.x - O.x, 0, T.z - O.z).normalize();   // 구름 → 타워
  const f = u.clone().negate();                                       // 조형이 보는 쪽(카메라 쪽)
  const yaw = Math.atan2(f.x, f.z);
  const toWorld = (l) => new THREE.Vector3(l[0], l[1], l[2]).applyAxisAngle(new THREE.Vector3(0, 1, 0), yaw).add(O);
  const mx = PZ.mirror ? -1 : 1;
  const sc = PZ.scale || 1;
  const hs = PZ.haechiScale || 1;
  const fistLocal = [0, 1, 2].map(a => sc * (a === 0 ? mx : 1) * (PZ.haechiInCloud[a] + hs * PZ.fistInHaechi[a]));
  const F = toWorld(fistLocal);
  const camY = floorY + PZ.camH;
  const s = (F.y - camY) / (T.y - F.y);
  const C = F.clone().sub(T.clone().sub(F).multiplyScalar(s));       // 카메라 · 주먹 · 타워가 한 줄

  // 재질
  // 우리 조형 전용 하늘 반사(공간팀 장면은 빛을 구워 둬서 새 물체에는 주변광이 거의 없다)
  let env = null;
  {
    const es = new THREE.Scene();
    const sg = new THREE.SphereGeometry(50, 64, 32), cols = [];
    const P = sg.attributes.position;
    for (let i = 0; i < P.count; i++) { const y = P.getY(i) / 50;
      const c = y > 0 ? new THREE.Color().lerpColors(new THREE.Color(1.25, 1.25, 1.22), new THREE.Color(0.45, 0.62, 1.05), Math.pow(y, 0.6))
                      : new THREE.Color().lerpColors(new THREE.Color(0.9, 0.88, 0.84), new THREE.Color(0.42, 0.4, 0.37), Math.min(1, -y * 3));
      cols.push(c.r, c.g, c.b); }
    sg.setAttribute('color', new THREE.Float32BufferAttribute(cols, 3));
    es.add(new THREE.Mesh(sg, new THREE.MeshBasicMaterial({ vertexColors: true, side: THREE.BackSide })));
    let sun = null; S.traverse(o => { if (o.name === 'dyn:sun') sun = o; });
    const sd = sun ? sun.position.clone().sub(sun.target.position).normalize() : new THREE.Vector3(0.34, 0.74, 0.58);
    const disc = new THREE.Mesh(new THREE.SphereGeometry(3, 16, 8), new THREE.MeshBasicMaterial({ color: new THREE.Color(40, 38, 34) }));
    disc.position.copy(sd.multiplyScalar(45)); es.add(disc);
    // 포토 스팟 쪽(카메라 뒤)에 큰 밝은 면 — 역광이라도 앞면이 A 컷처럼 밝게 보이게(광원 추가 없이 반사 환경으로만)
    const toCam = new THREE.Vector3(C.x - O.x, 0, C.z - O.z).normalize();
    const fill = new THREE.Mesh(new THREE.PlaneGeometry(60, 30), new THREE.MeshBasicMaterial({ color: new THREE.Color(3.2, 3.1, 3.0), side: THREE.DoubleSide }));
    fill.position.set(toCam.x * 40, 12, toCam.z * 40); fill.lookAt(0, 6, 0); es.add(fill);
    for (const [x, z] of [[-30, 20], [20, 30], [-25, -25]]) { const p = new THREE.Mesh(new THREE.PlaneGeometry(14, 8), new THREE.MeshBasicMaterial({ color: new THREE.Color(2.2, 2.2, 2.2), side: THREE.DoubleSide })); p.position.set(x, 18, z); p.lookAt(0, 0, 0); es.add(p); }
    const pm = new THREE.PMREMGenerator(ctx.renderer);
    env = pm.fromScene(es, 0.02).texture;
  }
  const gloss = new THREE.MeshPhysicalMaterial({ vertexColors: true, roughness: 0.3, metalness: 0, clearcoat: 1, clearcoatRoughness: 0.03, envMap: env, envMapIntensity: 1.9 });
  const matte = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.9, metalness: 0, envMap: env, envMapIntensity: 0.15 });
  const cloudGloss = new THREE.MeshPhysicalMaterial({ vertexColors: true, roughness: 0.18, metalness: 0, clearcoat: 1, clearcoatRoughness: 0.03, envMap: env, envMapIntensity: 1.8 });

  const root = new THREE.Group(); root.name = 'pz/root';
  root.position.copy(O); root.rotation.y = yaw; root.scale.set(mx * sc, sc, sc);
  const cloud = await loadGLB(THREE, '/__pz/cloud.glb', [cloudGloss]);
  const hae = await loadGLB(THREE, '/__pz/haechi.glb', [gloss, matte]);
  hae.position.set(...PZ.haechiInCloud); hae.scale.setScalar(hs);
  const backrest = await loadGLB(THREE, '/__pz/cloud_back.glb', [cloudGloss]); backrest.name = 'pz/backrest'; backrest.visible = PZ.backrest !== false;
  root.add(cloud, hae, backrest);

  // 3) 포토 스팟: 바닥 원 + 폰 거치대(스팟 뒤 0.45m)
  const spot = new THREE.Mesh(new THREE.CircleGeometry(0.6, 64), new THREE.MeshStandardMaterial({ map: spotTexture(THREE), transparent: true, roughness: 0.7 }));
  spot.rotation.x = -Math.PI / 2; spot.position.set(C.x, floorY + 0.006, C.z);
  spot.rotation.z = yaw + Math.PI; // 글자가 조형 쪽을 보고 읽히게
  spot.receiveShadow = true; spot.name = 'pz/spot';
  const back = new THREE.Vector3(C.x - F.x, 0, C.z - F.z).normalize().multiplyScalar(0.45);
  const metal = new THREE.MeshStandardMaterial({ color: 0xd9dcdf, roughness: 0.3, metalness: 0.9, envMap: env });
  const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, PZ.camH - 0.08, 24), metal);
  pole.position.set(C.x + back.x, floorY + (PZ.camH - 0.08) / 2, C.z + back.z);
  const base = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.22, 0.04, 40), metal);
  base.position.set(pole.position.x, floorY + 0.02, pole.position.z);
  const holder = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.17, 0.02), new THREE.MeshStandardMaterial({ color: 0x222222, roughness: 0.5 }));
  holder.position.set(pole.position.x, floorY + PZ.camH - 0.02, pole.position.z);
  holder.rotation.y = Math.atan2(F.x - C.x, F.z - C.z);
  for (const m of [pole, base, holder]) { m.castShadow = true; m.receiveShadow = true; m.name = 'pz/stand'; }
  const spotG = new THREE.Group(); spotG.name = 'pz/spot-group'; spotG.add(spot, pole, base, holder);

  // 리라초 보정 매스(현장 사진 기준) + 가림 계산용 표본점
  const lira = new THREE.Group(); lira.name = 'pz/lira-proxy'; const liraPts = [];
  { const c0 = new THREE.Vector3(...PZ.liraRef.cam), d = new THREE.Vector3(T.x - c0.x, 0, T.z - c0.z).normalize(), rt = new THREE.Vector3(-d.z, 0, d.x);
    const ym = new THREE.MeshStandardMaterial({ color: 0xd9a62b, roughness: 0.85, metalness: 0, envMap: env, envMapIntensity: 0.9 });
    const R = Math.PI / 180;
    for (const b of PZ.liraRef.blocks) {
      const am = (b.a[0] + b.a[1]) / 2 * R, hw = (b.a[1] - b.a[0]) / 2 * R;
      const dir = d.clone().multiplyScalar(Math.cos(am)).add(rt.clone().multiplyScalar(Math.sin(am)));
      const w = 2 * b.D * Math.tan(hw), yTop = c0.y + b.D * Math.tan(b.top * R), yb = -5, depth = 14;
      const m = new THREE.Mesh(new THREE.BoxGeometry(w, yTop - yb, depth), ym);
      const ctr = c0.clone().add(dir.clone().multiplyScalar(b.D + depth / 2)); m.position.set(ctr.x, (yTop + yb) / 2, ctr.z);
      m.rotation.y = Math.atan2(dir.x, dir.z); m.name = 'pz/lira-proxy/' + b.name; lira.add(m);
      const fc = c0.clone().add(dir.clone().multiplyScalar(b.D)), side = new THREE.Vector3(dir.z, 0, -dir.x);
      for (let i = 0; i <= 24; i++) for (let j = 0; j <= 10; j++) {
        const p = fc.clone().add(side.clone().multiplyScalar((i / 24 - 0.5) * w * 0.98)); p.y = c0.y - 1.2 + (yTop - (c0.y - 1.2)) * (j / 10) * 0.99;
        liraPts.push([p.x, p.y, p.z]); } } }
  window.__lira = liraPts;
  // 찍히는 사람 자리: 바닥 표시 + 1.7m 실루엣(무늬 없는 회색)
  const sp = toWorld([mx * sc * PZ.subject[0], 0, sc * PZ.subject[1]]);
  const subj = new THREE.Group(); subj.name = 'pz/subject';
  { const gm = new THREE.MeshStandardMaterial({ color: 0x55585c, roughness: 0.8, envMap: env, envMapIntensity: 0.6 });
    const add = (g, x, y, z) => { const m = new THREE.Mesh(g, gm); m.position.set(x, y, z); m.castShadow = true; subj.add(m); };
    add(new THREE.SphereGeometry(0.11, 24, 16), 0, 1.58, 0);
    add(new THREE.CapsuleGeometry(0.19, 0.5, 8, 16), 0, 1.15, 0);
    add(new THREE.CapsuleGeometry(0.075, 0.72, 6, 12), -0.1, 0.45, 0); add(new THREE.CapsuleGeometry(0.075, 0.72, 6, 12), 0.1, 0.45, 0);
    add(new THREE.CapsuleGeometry(0.06, 0.55, 6, 12), -0.26, 1.1, 0); add(new THREE.CapsuleGeometry(0.06, 0.55, 6, 12), 0.26, 1.1, 0);
    subj.position.set(sp.x, floorY, sp.z); subj.rotation.y = Math.atan2(C.x - sp.x, C.z - sp.z);
    const mk = new THREE.Mesh(new THREE.RingGeometry(0.32, 0.4, 48), new THREE.MeshStandardMaterial({ color: 0xef6aa6, roughness: 0.6 }));
    mk.rotation.x = -Math.PI / 2; mk.position.set(sp.x, floorY + 0.007, sp.z); mk.name = 'pz/subject-mark'; spotG.add(mk); }
  spotG.add(subj);
  S.add(root, spotG, lira);
  root.traverse(o => o.updateMatrixWorld?.());

  // 셰이더를 미리 굽기(처음 볼 때 멈칫 방지)
  try { await ctx.renderer.compileAsync(S, ctx.rig.camera); } catch (e) { /* 없으면 넘어감 */ }

  // 보기 버튼
  const dir = new THREE.Vector3(F.x - C.x, 0, F.z - C.z).normalize();
  const camYaw = Math.atan2(-dir.x, -dir.z);
  const views = {
    photo: { u: C.x, v: -C.z, h: PZ.camH, yaw: camYaw, pitch: 0.16 },
    side: (() => { const sd = new THREE.Vector3(-dir.z, 0, dir.x); const p = O.clone().add(f.clone().multiplyScalar(6)).add(sd.multiplyScalar(-7)); const d = O.clone().sub(p); return { u: p.x, v: -p.z, h: 1.6, yaw: Math.atan2(-d.x, -d.z), pitch: 0.08 }; })(),
    back: (() => { const p = O.clone().add(f.clone().multiplyScalar(18)); const d = O.clone().sub(p); return { u: p.x, v: -p.z, h: 1.6, yaw: Math.atan2(-d.x, -d.z), pitch: 0.05 }; })(),
  };
  async function go(name) {
    const v = views[name];
    if (name === 'photo') await window.__hub.setPose({ ...v, h: camY, free: true });   // 거치대 카메라 자리 그대로(걷기 모드는 몸 뒤로 물러남)
    else await window.__hub.setPose({ ...v, h: floorY + 1.5 });
  }
  const css = document.createElement('style');
  css.textContent = `#pzbar{position:fixed;right:16px;bottom:16px;z-index:99999;display:flex;gap:8px;font-family:"SUIT Variable","Malgun Gothic",sans-serif}
  #pzbar button{border:0;border-radius:999px;padding:10px 16px;font-size:14px;font-weight:700;cursor:pointer;background:rgba(255,255,255,.92);color:#222;box-shadow:0 2px 10px rgba(0,0,0,.18)}
  #pzbar button.main{background:#ef6aa6;color:#fff}`;
  document.head.appendChild(css);
  const bar = document.createElement('div'); bar.id = 'pzbar';
  bar.innerHTML = `<button class="main" data-v="photo">📷 해치 포토존 — 포토 스팟</button><button data-v="side">옆에서</button><button data-v="back">뒤로 물러서서</button><button data-v="backrest">구름 등받이 켜기/끄기</button><button data-v="lira">리라초(현장사진 기준) 켜기/끄기</button>`;
  bar.addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; if (b.dataset.v === 'lira') { lira.visible = !lira.visible; return; } if (b.dataset.v === 'backrest') { backrest.visible = !backrest.visible; return; } go(b.dataset.v); });
  document.body.appendChild(bar);

  window.__pz = { ready: true, go, views, subject: sp.toArray(), hidden, cleared: window.__pzCleared, floorY, C: C.toArray(), F: F.toArray(), O: O.toArray(), yaw, camY, distFist: Math.hypot(F.x - C.x, F.z - C.z) };
  console.log('[HZ] 해치 포토존 준비', JSON.stringify({ C: C.toArray().map(v => +v.toFixed(2)), F: F.toArray().map(v => +v.toFixed(2)), dist: +window.__pz.distFist.toFixed(2), hidden: hidden.length }));
})();
