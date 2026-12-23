// RF 해치 포토존 — 공간팀 워킹 3D 장면에 덧입히기.
// 1) 기존 서 있는 해치 · 작은 구름 · 그 둘레 사람 셋을 숨긴다(지우지 않음, visible=false)
// 2) 구름 위에 앉은 광택 해치(haechi.glb) + 큰 구름(cloud.glb)을 남쪽 난간 앞에 놓는다
// 3) 포토 스팟(바닥 표시 + 폰 거치대)을, 주먹 · N서울타워 기둥 · 카메라가 한 줄에 오는 자리에 계산해 놓는다
// 광원은 추가하지 않는다(장면 전체 셰이더 재컴파일 방지). 기존 해 · 반사 환경으로만 비춘다.

const PZ = {
  tower: { x: 868.1, z: -66.9, y: 262 },   // 공간팀 장면의 타워 축 · 주먹이 쥘 높이(기둥 윗부분, 전망대 아래 y≈276)
  origin: { x: 44.2, z: -29.3 },          // (구역 안 탐색 후 갱신)
  pullBack: 3,                            // 12-16: 난간에서 3m 더 떼어 놓음(타워 축을 따라 북쪽으로, 포토 스팟도 같이 물러남)
  camH: 1.5,                              // 촬영 높이(폰 거치대)
  scale: 0.7,                             // 조형 전체 배율 — 포토 스팟이 루버 담장 앞으로 나오게
  mirror: false,                          // A 컷과 같은 방향(보는 사람 기준 오른쪽 팔로 타워) —                           // 좌우 뒤집기 — 몸 · 구름이 타워 오른쪽 리라초를 덮게(올린 팔 = 왼팔)
  clearBox: null,                         // (필요할 때만) 시야를 막는 가구를 접어 숨길 상자 [[x,y,z],[x,y,z]]
  haechiInCloud: [-0.3, 1.55, -0.55],      // 구름 기준 해치 자리(A 컷처럼 가운데, 앉는 면 ≈1.15m)
  haechiScale: 1.2,                        // 구름 대비 해치 크기(A 컷 비율: 구름 폭 ≈ 해치 폭 × 2.3)
  fistInHaechi: [1.09, 4.26, -1.01],       // 해치 기준 주먹 중심(TripoSG 모델에서 계산)
  // 리라초 — 현장 사진(ref/현장_옥상에서본남산.jpg, 1050×1400)의 건물 윤곽을 그대로 3D로 되살림.
  // 사진 카메라: cam 위치에서 타워보다 4.5° 왼쪽을 보고 22.9° 올려봄, 세로 화각 73.7°(폰 1배).
  // px: [왼쪽 x, 오른쪽 x, 윗선 y, 아랫선 y](사진 픽셀), D: 앞면까지 거리(m) — 공간팀 모델의 리라초 자리(75~105m)에 두고, 밑은 지형에 앉히고, 지붕 높이는 사진 각도로
  liraRef: { cam: [34.6, 15.87, -28.0], vfov: 56, podY: 760, towerX: 598, img: [1050, 1400], blocks: [] },
  // 리라초 실제 건물 — 위성사진(Esri World Imagery) 윤곽을 따라 그린 평면(모델 좌표 x, z), 밑은 지형에 앉힘.
  // roof(지붕 높이 y)는 현장 사진(해치 포토존 자리에서 촬영, 화각 약 56°) 실루엣과 맞춰 구함 — 본관 · 길가 동 약 5층(웹 자료 "5층 교사"와 일치)
  liraCampus: null && [[98.86, -10.44], [100.6, -25.93], [100.96, -29.03], [105.12, -65.96], [105.82, -72.3], [115.93, -79.34], [126.19, -86.49], [129.65, -75.63], [134.25, -76.91], [156.35, -83.07], [167.45, -36.56], [108.02, -5.2], [103.43, -7.82], [98.86, -10.44]],   // OSM 리라초 캠퍼스 경계(모델 좌표) — 공간팀 모델의 옛 리라초 매스는 이 안에서 땅 밑으로 내림
  // 리라초 — 해치 포토존 자리에서 찍은 현장 사진(화각 약 56°)을 기준으로 사진에 보이는 그대로 세움.
  // px: [왼 x, 오른 x, 지붕선 y, 보이는 아랫선 y](사진 1050×1400), D: 앞면 거리(m, 사진 속 층 간격으로 계산), fl: 층수, depth: 깊이(m)
  // 리라초 왼쪽을 덮던 산(나무 덩어리)을 걷어내는 범위(모델 x, z) — 리라초 형태는 공간팀 원래 모델 그대로
  liraClear: [[108, -28], [168, -28], [168, -38], [160, -92], [108, -100]],
  // 공간팀 모델 리라초 본관(ㄱ자, 바닥 y≈0.9) 둘레 — 이 안의 지형을 건물 바닥까지 파내고 바깥 경사와 이음
  liraYard: [[141.1, -62.7], [147.8, -34.3], [130, -28], [112, -42], [110, -96], [135.3, -86]],
  liraDig: { base: 0.9, margin: 4, slope: 0.7, poly: [[118.8, 0.3], [135.3, -8.6], [160, -33.2], [164.3, -35.2], [151.3, -87.3], [135.3, -86], [141.1, -62.7], [147.8, -34.3], [110.6, -12.8]] },
  // 산에 덮였던 동쪽 날개를 같은 방향 · 같은 높이로 이어 붙임(공간팀 ㄱ자 동 동쪽 끝 → 24m)
  liraExt: [{ name: "본관 동쪽 날개 이음", pts: [[157.1, -64], [151.3, -87.3], [135.3, -86], [141.1, -62.7]], base: 0.9, roof: 21.35, floors: 6 }],
  liraBlocks: false && [   // 12-16 사용자 지시: 리라초는 공간팀 원래 모델 형태가 맞음 → 직접 만든 매스는 끔
    { name: "본관(리라 간판)",        px: [425, 912, 925, 1330], D: 60, depth: 16, fl: 4 },
    { name: "본관 맨 위층(간판·옥탑)", px: [540, 890, 858, 925],  D: 63, depth: 11, fl: 1, sign: true, rail: true },
    { name: "본관 왼쪽 꺾인 동",      px: [292, 432, 1040, 1330], D: 58, depth: 12, fl: 4 },
    { name: "왼쪽 낮은 긴 동",        px: [-120, 300, 1003, 1290], D: 66, depth: 14, fl: 4 },
    { name: "왼쪽 뒤 별관",           px: [118, 388, 905, 1003], D: 170, depth: 18, fl: 5 },
  ],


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
  O.addScaledVector(u, -(PZ.pullBack || 0));                         // 난간에서 떼기(타워 축을 따라 북쪽으로)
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

  // 리라초(현장 사진 윤곽 기준) + 가림 계산용 표본점
  const lira = new THREE.Group(); lira.name = "pz/lira-proxy"; const liraPts = [];
  { const L = PZ.liraRef, R = Math.PI / 180, c0 = new THREE.Vector3(...L.cam);
    const azT = Math.atan2(-(T.x - c0.x), -(T.z - c0.z)), eul = new THREE.Euler(L.pitch * R, azT + L.yawOff * R, 0, "YXZ");
    const f = L.img[1] / 2 / Math.tan(L.vfov / 2 * R);
    const ray = (x, y) => new THREE.Vector3((x - L.img[0] / 2) / f, -(y - L.img[1] / 2) / f, -1).normalize().applyEuler(eul);
    // 앞면 평면 위 점: 카메라에서 수평거리 D 인 연직 평면과 광선의 교점
    const fwd = new THREE.Vector3(-Math.sin(azT), 0, -Math.cos(azT));
    const onPlane = (x, y, D) => { const r = ray(x, y); const t = D / r.dot(fwd); return c0.clone().add(r.multiplyScalar(t)); };
    const facadeTex = (floors, sign) => { const cv = document.createElement("canvas"); cv.width = 512; cv.height = 512; const g = cv.getContext("2d");
      g.fillStyle = "#d9a531"; g.fillRect(0, 0, 512, 512);
      const fh = 512 / floors;
      for (let i = 0; i < floors; i++) { const y0 = i * fh;                                   // 한 층 = 슬래브 / 깊은 발코니 그늘 / 노란 난간
        g.fillStyle = "#2f2d27"; g.fillRect(0, y0 + fh * 0.14, 512, fh * 0.86);                 // 발코니 안쪽 그늘
        g.fillStyle = "#4f5b58"; for (let x = 20; x < 512; x += 128) g.fillRect(x, y0 + fh * 0.22, 92, fh * 0.42); // 안쪽 창(어둡게)
        g.fillStyle = "#e2b236"; g.fillRect(0, y0, 512, fh * 0.14);                             // 슬래브 앞면
        g.fillStyle = "#d6a530"; g.fillRect(0, y0 + fh * 0.62, 512, fh * 0.05);                 // 난간 윗대
        for (let x = 0; x < 512; x += 10) g.fillRect(x, y0 + fh * 0.62, 3, fh * 0.38);         // 난간 살
        g.fillStyle = "#dcaa33"; for (let x = 0; x < 512; x += 128) g.fillRect(x, y0, 16, fh);  // 기둥
      }
      const t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace; t.wrapS = t.wrapT = THREE.RepeatWrapping; t.anisotropy = 8; return t; };
    const terrM = []; S.traverse(o => { if (o.isMesh && /context-terrain/.test(o.name)) terrM.push(o); }); const trc = new THREE.Raycaster();
    const plain = new THREE.MeshStandardMaterial({ color: 0xcf9c2c, roughness: 0.9, metalness: 0, envMap: env, envMapIntensity: 0.6 });
    // 사진 카메라: 타워 포드가 사진 (towerX, podY)에 오도록 방향 결정
    const f56 = L.img[1] / 2 / Math.tan(L.vfov / 2 * R);
    const elT = Math.atan2(T.y - c0.y, Math.hypot(T.x - c0.x, T.z - c0.z));
    const eulP = new THREE.Euler(elT + Math.atan((L.podY - L.img[1] / 2) / f56), azT + Math.atan((L.towerX - L.img[0] / 2) / f56), 0, "YXZ");
    const rayP = (x, y) => new THREE.Vector3((x - L.img[0] / 2) / f56, -(y - L.img[1] / 2) / f56, -1).normalize().applyEuler(eulP);
    const onP = (x, y, D) => { const r = rayP(x, y); const t = D / r.dot(fwd); return c0.clone().add(r.multiplyScalar(t)); };
    const Y = new THREE.MeshStandardMaterial({ color: 0xd9a12a, roughness: 0.75, metalness: 0, envMap: env, envMapIntensity: 0.8 });
    const Yl = new THREE.MeshStandardMaterial({ color: 0xe6b23a, roughness: 0.7, metalness: 0, envMap: env, envMapIntensity: 0.8 });
    const railTex = (() => { const cv = document.createElement("canvas"); cv.width = 256; cv.height = 64; const g = cv.getContext("2d"); g.clearRect(0, 0, 256, 64); g.fillStyle = "#fff";
      g.fillRect(0, 0, 256, 8); g.fillRect(0, 56, 256, 8); for (let x = 0; x < 256; x += 16) g.fillRect(x, 0, 4, 64); const t = new THREE.CanvasTexture(cv); t.wrapS = THREE.RepeatWrapping; return t; })();
    const railM = new THREE.MeshStandardMaterial({ color: 0xdca92f, alphaMap: railTex, transparent: true, alphaTest: 0.4, side: THREE.DoubleSide, roughness: 0.7, envMap: env, envMapIntensity: 0.8 });
    const glassTex = (() => { const cv = document.createElement("canvas"); cv.width = 256; cv.height = 128; const g = cv.getContext("2d"); g.fillStyle = "#b9a77e"; g.fillRect(0, 0, 256, 128);                       // 복도 안쪽 벽(밝은 베이지)
      g.fillStyle = "#56605e"; for (let x = 6; x < 256; x += 64) g.fillRect(x, 20, 50, 74);  // 교실 창
      g.fillStyle = "#8d9a97"; for (let x = 6; x < 256; x += 64) g.fillRect(x + 3, 23, 12, 68); g.fillStyle = "#d9c79c"; for (let x = 6; x < 256; x += 64) g.fillRect(x + 24, 20, 3, 74);
      g.fillStyle = "#7c6a48"; g.fillRect(0, 0, 256, 10); const t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace; t.wrapS = THREE.RepeatWrapping; return t; })();
    const signM = new THREE.MeshStandardMaterial({ color: 0x3e8a4d, roughness: 0.5 });
    const box = (w, h, d, m, x, y, z, rot, parent) => { const o = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), m); o.position.set(x, y, z); o.rotation.y = rot; o.castShadow = o.receiveShadow = true; parent.add(o); return o; };
    for (const b of (PZ.liraBlocks || [])) {
      const [x0, x1, yt, yb] = b.px, D = b.D;
      const TL = onP(x0, yt, D), TR = onP(x1, yt, D), BL = onP(x0, yb, D);
      const w = Math.hypot(TR.x - TL.x, TR.z - TL.z), yTop = (TL.y + TR.y) / 2, mid = TL.clone().lerp(TR, 0.5);
      // 앞면이 카메라를 보도록(좌우 끝 두 점을 잇는 선 기준)
      const rot = Math.atan2(-(TR.z - TL.z), TR.x - TL.x);
      const nrm = new THREE.Vector3(-Math.sin(rot) * -1, 0, -Math.cos(rot) * -1); // 앞(카메라 쪽) 방향
      const toCam = c0.clone().sub(mid).setY(0).normalize(); if (nrm.dot(toCam) < 0) nrm.multiplyScalar(-1);
      // 지형
      let gMin = Infinity; for (const [u, v] of [[0, 0], [1, 0], [0.5, 0], [0, 1], [1, 1]]) { const q = TL.clone().lerp(TR, u).add(nrm.clone().multiplyScalar(-v * b.depth)); trc.set(new THREE.Vector3(q.x, 400, q.z), new THREE.Vector3(0, -1, 0)); const hit = trc.intersectObjects(terrM, true)[0]; if (hit) gMin = Math.min(gMin, hit.point.y); }
      const yBot = Math.min(isFinite(gMin) ? gMin - 2 : BL.y - 4, BL.y - 2), fh = (yTop - Math.max(BL.y, yBot)) / b.fl;
      const g = new THREE.Group(); g.name = "pz/lira-proxy/" + b.name; lira.add(g);
      const ctr = mid.clone().add(nrm.clone().multiplyScalar(-b.depth / 2));
      const along = new THREE.Vector3(Math.cos(rot), 0, -Math.sin(rot));
      const P = (s, y, d) => ctr.clone().add(along.clone().multiplyScalar(s)).add(nrm.clone().multiplyScalar(d)).setY(y);
      // 안쪽 몸체(유리 · 그늘): 앞면에서 2m 들어감
      const coreM = new THREE.MeshStandardMaterial({ map: glassTex.clone(), roughness: 0.6, envMap: env, envMapIntensity: 0.5 }); coreM.map.needsUpdate = true; coreM.map.repeat.set(Math.max(1, Math.round(w / 7)), 1);
      const coreH = yTop - yBot; const core = box(w - 1, coreH, b.depth - 4, [Y, Y, Y, Y, coreM, Y], 0, 0, 0, rot, g); core.position.copy(P(0, yBot + coreH / 2, 0));
      core.material = [Y, Y, Y, Y, coreM, coreM];
      coreM.map.repeat.set(Math.max(1, Math.round(w / 7)), (coreH) / fh);
      // 층 슬래브 · 난간 · 기둥(앞면, 1.8m 튀어나옴)
      const nCol = Math.max(2, Math.round(w / 6.5));
      for (let i = 0; i <= b.fl; i++) { const y = yTop - i * fh; if (y < yBot) break;
        const sl = box(w + 0.6, 0.45, b.depth + 0.4, i === 0 ? Yl : Y, 0, 0, 0, rot, g); sl.position.copy(P(0, y - 0.22, 0.2));
        if (i > 0 || b.rail) { const rl = new THREE.Mesh(new THREE.PlaneGeometry(w, 1.1), railM.clone()); rl.material.alphaMap = railTex.clone(); rl.material.alphaMap.needsUpdate = true; rl.material.alphaMap.repeat.set(w / 2.2, 1);
          rl.position.copy(P(0, y + 0.55, b.depth / 2 + 0.38)); rl.rotation.y = rot + (nrm.dot(new THREE.Vector3(Math.sin(rot), 0, Math.cos(rot))) < 0 ? Math.PI : 0); g.add(rl);
          const rt2 = box(w, 0.12, 0.12, Y, 0, 0, 0, rot, g); rt2.position.copy(P(0, y + 1.1, b.depth / 2 + 0.38)); } }
      for (let k = 0; k < nCol; k++) { const s = -w / 2 + 0.3 + k * (w - 0.6) / (nCol - 1); const c = box(0.55, yTop - yBot, 0.55, Y, 0, 0, 0, rot, g); c.position.copy(P(s, (yTop + yBot) / 2, b.depth / 2 + 0.1)); }
      // 옆 · 뒤 난간 띠
      if (b.sign) { const sg = box(w * 0.5, 1.4, 0.25, signM, 0, 0, 0, rot, g); sg.position.copy(P(w * 0.1, yTop + 0.2, b.depth / 2 + 0.6)); }
      b._wedge = [onP(x0, yt, 48), onP(x1, yt, 48), onP(x1, yt, D + b.depth + 8), onP(x0, yt, D + b.depth + 8)].map(p => [p.x, p.z]);
      b._fp = [P(-w / 2 - 2, 0, b.depth / 2 + 2), P(w / 2 + 2, 0, b.depth / 2 + 2), P(w / 2 + 2, 0, -b.depth / 2 - 2), P(-w / 2 - 2, 0, -b.depth / 2 - 2)].map(p => [p.x, p.z]);
      b._dbg = { yTop: +yTop.toFixed(1), yBot: +yBot.toFixed(1), fh: +fh.toFixed(2), w: +w.toFixed(1) };
      for (let i = 0; i <= 24; i++) for (let j = 0; j <= 10; j++) { const p = P(-w / 2 + w * i / 24, Math.max(BL.y, yBot) + (yTop - Math.max(BL.y, yBot)) * j / 10 * 0.99, b.depth / 2 + 0.4); liraPts.push([p.x, p.y, p.z]); }
    } }
  // 공간팀 모델의 옛 리라초 매스 정리: 캠퍼스 경계 · 새 건물 평면(2m 여유) 안의 꼭짓점을 땅 밑으로
  { const polys = [PZ.liraCampus, ...(PZ.liraBlocks || []).filter(b => b._fp).map(b => b._fp), ...(PZ.liraBlocks || []).filter(b => b._wedge).map(b => b._wedge)].filter(Boolean);
    const ins = (x, z, P) => { let c = false; for (let i = 0, j = P.length - 1; i < P.length; j = i++) { const [x1, z1] = P[i], [x2, z2] = P[j]; if ((z1 > z) !== (z2 > z) && x < (x2 - x1) * (z - z1) / (z2 - z1) + x1) c = !c; } return c; };
    let moved = 0; const v = new THREE.Vector3(), inv = new THREE.Matrix4();
    S.traverse(o => { if (!o.isMesh || !/^ext\/(context-near-buildings|ctx-windows)/.test(o.name)) return; const p = o.geometry.attributes.position; o.updateMatrixWorld(); inv.copy(o.matrixWorld).invert(); let ch = false;
      for (let i = 0; i < p.count; i++) { v.fromBufferAttribute(p, i).applyMatrix4(o.matrixWorld); if (v.y > -20 && polys.some(P => ins(v.x, v.z, P))) { v.y = -30; v.applyMatrix4(inv); p.setXYZ(i, v.x, v.y, v.z); moved++; ch = true; } }
      if (ch) { p.needsUpdate = true; o.geometry.computeBoundingSphere(); o.geometry.computeBoundingBox(); if (o.geometry.boundsTree) o.geometry.computeBoundsTree?.(); } });
    window.__liraMoved = moved; }
  // 리라초 동쪽 날개 이음(공간팀 건물 색 · 창 띠에 맞춤)
  if (PZ.liraExt) { const cv = document.createElement("canvas"); cv.width = 256; cv.height = 256; const g = cv.getContext("2d");
    g.fillStyle = "#c2a052"; g.fillRect(0, 0, 256, 256); g.fillStyle = "#8d9aa6"; for (let x = 14; x < 256; x += 64) g.fillRect(x, 96, 40, 84); g.fillStyle = "#cfae5e"; g.fillRect(0, 0, 256, 26);
    const tx = new THREE.CanvasTexture(cv); tx.colorSpace = THREE.SRGBColorSpace; tx.wrapS = tx.wrapT = THREE.RepeatWrapping;
    const wm = new THREE.MeshStandardMaterial({ map: tx, roughness: 0.85, metalness: 0, envMap: env, envMapIntensity: 0.6, side: THREE.DoubleSide });
    const rm = new THREE.MeshStandardMaterial({ color: 0xd6d2ca, roughness: 0.9, metalness: 0, envMap: env, envMapIntensity: 0.4, side: THREE.DoubleSide });
    for (const e of PZ.liraExt) { const P = e.pts, fh = (e.roof - e.base) / e.floors, pos = [], uv = [], idx = []; let s0 = 0;
      for (let i = 0; i < P.length; i++) { const [x1, z1] = P[i], [x2, z2] = P[(i + 1) % P.length], len = Math.hypot(x2 - x1, z2 - z1), k = pos.length / 3;
        pos.push(x1, e.roof, z1, x2, e.roof, z2, x2, e.base - 1, z2, x1, e.base - 1, z1); uv.push(s0 / 12, e.floors, (s0 + len) / 12, e.floors, (s0 + len) / 12, -1 / fh, s0 / 12, -1 / fh); idx.push(k, k + 1, k + 2, k, k + 2, k + 3); s0 += len; }
      const wg = new THREE.BufferGeometry(); wg.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); wg.setAttribute("uv", new THREE.Float32BufferAttribute(uv, 2)); wg.setIndex(idx); wg.computeVertexNormals();
      const wmesh = new THREE.Mesh(wg, wm); wmesh.name = "pz/lira-ext/" + e.name; wmesh.castShadow = wmesh.receiveShadow = true; lira.add(wmesh);
      const rg = new THREE.ShapeGeometry(new THREE.Shape(P.map(([x, z]) => new THREE.Vector2(x, -z)))); rg.rotateX(-Math.PI / 2); rg.translate(0, e.roof, 0); const rmesh = new THREE.Mesh(rg, rm); rmesh.receiveShadow = true; lira.add(rmesh);
      for (let i = 0; i < P.length; i++) { const [x1, z1] = P[i], [x2, z2] = P[(i + 1) % P.length]; for (let t = 0; t <= 1; t += 0.1) for (let j = 0; j <= 8; j++) liraPts.push([x1 + (x2 - x1) * t, e.base + (e.roof - e.base) * j / 8 * 0.99, z1 + (z2 - z1) * t]); } } }
  // 리라초 본관 둘레 지형 파내기(지형만 낮춤, 높이지 않음)
  if (PZ.liraDig) { const { poly: P, base, margin, slope } = PZ.liraDig;
    const ins = (x, z) => { let c = false; for (let i = 0, j = P.length - 1; i < P.length; j = i++) { const [x1, z1] = P[i], [x2, z2] = P[j]; if ((z1 > z) !== (z2 > z) && x < (x2 - x1) * (z - z1) / (z2 - z1) + x1) c = !c; } return c; };
    const Y = PZ.liraYard, insY = (x, z) => { if (!Y) return false; let c = false; for (let i = 0, j = Y.length - 1; i < Y.length; j = i++) { const [x1, z1] = Y[i], [x2, z2] = Y[j]; if ((z1 > z) !== (z2 > z) && x < (x2 - x1) * (z - z1) / (z2 - z1) + x1) c = !c; } return c; };
    const dist = (x, z) => { if (ins(x, z) || insY(x, z)) return 0; let d = Infinity; for (let i = 0, j = P.length - 1; i < P.length; j = i++) { const [x1, z1] = P[j], [x2, z2] = P[i], dx = x2 - x1, dz = z2 - z1, t = Math.max(0, Math.min(1, ((x - x1) * dx + (z - z1) * dz) / (dx * dx + dz * dz))); d = Math.min(d, Math.hypot(x - x1 - t * dx, z - z1 - t * dz)); } return d; };
    let n = 0; const v = new THREE.Vector3(), inv = new THREE.Matrix4();
    S.traverse(o => { if (!o.isMesh || !/^ext\/context-(terrain|roads)/.test(o.name)) return; const lift = /roads/.test(o.name) ? 0.12 : 0; const p = o.geometry.attributes.position; o.updateMatrixWorld(); inv.copy(o.matrixWorld).invert(); let ch = false;
      for (let i = 0; i < p.count; i++) { v.fromBufferAttribute(p, i).applyMatrix4(o.matrixWorld); const d = dist(v.x, v.z); if (d > 60) continue; const tgt = base - 0.3 + lift + Math.max(0, d - margin) * slope;
        if (v.y > tgt) { v.y = tgt; v.applyMatrix4(inv); p.setXYZ(i, v.x, v.y, v.z); n++; ch = true; } }
      if (ch) { p.needsUpdate = true; o.geometry.computeVertexNormals(); o.geometry.computeBoundingSphere(); o.geometry.computeBoundingBox(); } });
    window.__liraDug = n; }
  // 리라초 앞 나무 덩어리 걷어내기
  if (PZ.liraClear) { const P = PZ.liraClear; const ins = (x, z) => { let c = false; for (let i = 0, j = P.length - 1; i < P.length; j = i++) { const [x1, z1] = P[i], [x2, z2] = P[j]; if ((z1 > z) !== (z2 > z) && x < (x2 - x1) * (z - z1) / (z2 - z1) + x1) c = !c; } return c; };
    let n = 0; const v = new THREE.Vector3(), inv = new THREE.Matrix4(), m4 = new THREE.Matrix4(), zero = new THREE.Matrix4().makeScale(0, 0, 0);
    S.traverse(o => { if (!o.isMesh || !/^ext\/ctx-(canopy|yard|hill-crowns|blanket)/.test(o.name)) return; o.updateMatrixWorld();
      if (o.isInstancedMesh) { for (let i = 0; i < o.count; i++) { o.getMatrixAt(i, m4); v.setFromMatrixPosition(m4).applyMatrix4(o.matrixWorld); if (ins(v.x, v.z)) { o.setMatrixAt(i, zero); n++; } } o.instanceMatrix.needsUpdate = true; o.computeBoundingSphere?.(); return; }
      const p = o.geometry.attributes.position, ix = o.geometry.index, tri = ix ? ix.count / 3 : p.count / 3, g = k => ix ? ix.getX(k) : k; let ch = false;
      const inn = new Uint8Array(p.count); for (let i = 0; i < p.count; i++) { v.fromBufferAttribute(p, i).applyMatrix4(o.matrixWorld); inn[i] = ins(v.x, v.z) ? 1 : 0; }
      for (let t = 0; t < tri; t++) { const a = g(3 * t), b = g(3 * t + 1), c = g(3 * t + 2); if (!(inn[a] || inn[b] || inn[c])) continue;
        if (ix) { ix.setX(3 * t + 1, a); ix.setX(3 * t + 2, a); } else { p.setXYZ(b, p.getX(a), p.getY(a), p.getZ(a)); p.setXYZ(c, p.getX(a), p.getY(a), p.getZ(a)); } n++; ch = true; }
      if (ch) { if (ix) ix.needsUpdate = true; p.needsUpdate = true; o.geometry.computeBoundingSphere(); o.geometry.computeBoundingBox(); } });
    window.__liraCleared = n; }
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
  bar.innerHTML = `<button class="main" data-v="photo">📷 해치 포토존 — 포토 스팟</button><button data-v="side">옆에서</button><button data-v="back">뒤로 물러서서</button><button data-v="backrest">구름 등받이 켜기/끄기</button><button data-v="lira">리라초 이음동 켜기/끄기</button>`;
  bar.addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; if (b.dataset.v === 'lira') { lira.visible = !lira.visible; return; } if (b.dataset.v === 'backrest') { backrest.visible = !backrest.visible; return; } go(b.dataset.v); });
  document.body.appendChild(bar);

  window.__pz = { ready: true, go, views, subject: sp.toArray(), hidden, cleared: window.__pzCleared, floorY, C: C.toArray(), F: F.toArray(), O: O.toArray(), yaw, camY, distFist: Math.hypot(F.x - C.x, F.z - C.z) };
  console.log('[HZ] 해치 포토존 준비', JSON.stringify({ C: C.toArray().map(v => +v.toFixed(2)), F: F.toArray().map(v => +v.toFixed(2)), dist: +window.__pz.distFist.toFixed(2), hidden: hidden.length }));
})();
