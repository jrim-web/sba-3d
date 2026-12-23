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
  // 12-17 Tripo 일체형 모델(기본). 재질은 유광 클리어코트로 바꿔 씀
  // 12-17 FRP 유광: 거칠기 0.18 · 클리어코트 1.0(거칠기 0.05) · 반사 2.6 · 자체 밝기(그늘 회색 탁함 덜기) 0.14 · 진주빛 sheen(흰 구름) · 채도 1.22배(분홍 · 민트 바래지 않게, 흰색은 그대로)
  tripo: { roughness: 0.18, clearcoatRoughness: 0.05, envMapIntensity: 2.6, colorBoost: 1.18, glow: 0.1, sheen: 0.22, sheenColor: 0xfff1f6, sheenRoughness: 0.35, sat: 1.22 },   // colorBoost: Tripo 흰색(텍스처 226)이 회색으로 보여 전체 1.2배
  // 12-17 Tripo 모델 목록(첫 번째가 기본, 포토 스팟은 기본 모델의 주먹에 맞춤). hatchH: 해치 높이(m, 해치 바닥 ~ 주먹 꼭대기) — 이걸로 균등 배율을 정함
  //   lat: 조형 · 포토 스팟을 함께 남쪽(정렬선에 직각)으로 옮기는 거리(m). 스팟은 타워 · 새 주먹 줄 위에서 다시 잡으므로 정렬은 그대로. 주소 ?tlat=0 으로 시험 가능
  tripos: [
    // v13b: v13 의 들어 올린 주먹만 손목 중심 0.75배(_model\fist_shrink.py). 배율 · 자리는 v13 그대로(scaleRef) → 주먹 꼭대기만 내려가고 포토 스팟을 다시 잡음
    { id: 'tripo', label: 'Tripo v13b(주먹 0.75)', url: './pz/haechi_cloud_tripo_v13b.glb', json: './pz/haechi_cloud_tripo_v13b.json', scaleRef: './pz/haechi_cloud_tripo_v13.json', hatchH: 3.8, lat: 1.0, yawOff: 10 },   // 12-17 사용자 결정: 정면을 폰 화면 왼쪽(북)으로 10° (구름 바닥 중심 회전, 스팟은 타워 · 주먹 줄 위로 다시 잡음)
    { id: 'tripo-v13', label: 'Tripo v13(넓은 구름)', url: './pz/haechi_cloud_tripo_v13.glb', json: './pz/haechi_cloud_tripo_v13.json', hatchH: 3.8, lat: 1.0 },
    { id: 'tripo-old', label: '이전 Tripo', url: './pz/haechi_cloud_tripo.glb', json: './pz/haechi_cloud_tripo.json', hatchH: 3.8, lat: 1.0 },
  ],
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
  // 12-17 사용자 평면(01_정리\ref\사용자_캐노피벤치배치_A270.png) 기준 배치: RF 해치 옆 캐노피+벤치는 도면 자리(약 37.1, -24.5)가 폰 1배 화면에 들어와
  //   가장 가까운 포장면(잔디 · 다른 벤치 · 난간 이격 1.2m 이상, 1배 화면 밖)으로 비켜 놓음: 벤치 중심 (35.4, -25.6) → (37.25, -22.75). 나머지 세트는 공간팀 자리가 도면과 같아 그대로
  //   12-17 추가 지시: 폰 0.5배(13mm) 화면에도 세트 · 그림자(해가 남동쪽 위 → 그림자는 북서쪽)가 안 걸리게 남쪽으로 3.0m 더 → (37.5, -19.75). 렌더 비교로 0.5 · 1 · 2배 모두 0px 확인
  furnMove: { from: [35.4, -25.6], to: [37.5, -19.75] },
  liraClear: [[108, -28], [168, -28], [168, -38], [160, -92], [108, -100]],
  // 공간팀 모델 리라초 본관(ㄱ자, 바닥 y≈0.9) 둘레 — 이 안의 지형을 건물 바닥까지 파내고 바깥 경사와 이음
  liraYard: [[141.1, -62.7], [147.8, -34.3], [130, -28], [112, -42], [110, -96], [135.3, -86]],
  // 12-17: 캠퍼스(OSM 경계) 안 지형 전체를 건물 바닥 레벨로 — 동쪽 날개 이음 · 작은 동이 산에 묻혀 포토 스팟에서 안 보이던 것 수정. 둘레는 margin(m) 평지 뒤 slope 로 원래 지형에 이음
  // 12-17 리라초 캠퍼스(OSM) 지형을 운동장 · 건물 바닥 레벨(liraDig.base 0.9 ≈ 플레이랩 lira_model.js 학교 바닥 z0 1.0)로 파냄 + 벽 밑단 내리기 + 파낸 땅 위 나무 걷기. 끄려면 이 줄을 주석으로
  // 12-17 담당 변경: 리라초 지형은 addons\lira_fix.js(F) 담당 → 여기서는 끔(원래 지형). 다시 켜려면 주석 해제
  // liraCampusDig: [[98.86, -10.44], [100.6, -25.93], [100.96, -29.03], [105.12, -65.96], [105.82, -72.3], [115.93, -79.34], [126.19, -86.49], [129.65, -75.63], [134.25, -76.91], [156.35, -83.07], [167.45, -36.56], [108.02, -5.2], [103.43, -7.82]],
  liraDig: { base: 0.9, margin: 4, slope: 0.7, poly: [[118.8, 0.3], [135.3, -8.6], [160, -33.2], [164.3, -35.2], [151.3, -87.3], [135.3, -86], [141.1, -62.7], [147.8, -34.3], [110.6, -12.8]] },
  // 산에 덮였던 동쪽 날개를 같은 방향 · 같은 높이로 이어 붙임(공간팀 ㄱ자 동 동쪽 끝 → 24m)
  liraExt: [{ name: "본관 동쪽 날개 이음", pts: [[157.1, -64], [151.3, -87.3], [135.3, -86], [141.1, -62.7]], base: 0.9, roof: 21.35, floors: 6 }],
  liraBlocks: false && [   // 12-16 사용자 지시: 리라초는 공간팀 원래 모델 형태가 맞음 → 직접 만든 매스는 끔
    { name: "본관",        px: [425, 912, 925, 1330], D: 60, depth: 16, fl: 4 },
    { name: "본관 맨 위층(간판·옥탑)", px: [540, 890, 858, 925],  D: 63, depth: 11, fl: 1, sign: true, rail: true },
    { name: "본관 왼쪽 꺾인 동",      px: [292, 432, 1040, 1330], D: 58, depth: 12, fl: 4 },
    { name: "왼쪽 낮은 긴 동",        px: [-120, 300, 1003, 1290], D: 66, depth: 14, fl: 4 },
    { name: "왼쪽 뒤 별관",           px: [118, 388, 905, 1003], D: 170, depth: 18, fl: 5 },
  ],


  backrest: false,                        // 12-17: A 컷에는 등받이 없음 → 기본 끔(버튼으로 켤 수 있음). 이전: 구름 등받이 v2(I_backrest 이미지형, 리라초 1x 98.7% / 2x 99.2%) — 버튼으로 켜고 끔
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

// 공간팀 앱이 쓰는 GLTFLoader 모듈을 그대로 가져온다(같은 THREE 인스턴스). 파일 이름의 해시는 판마다 달라서 찾아서 씀
async function appGLTFLoader() {
  let url = performance.getEntriesByType('resource').map(e => e.name).find(n => /\/GLTFLoader-[\w-]+\.js(\?|$)/.test(n));
  if (!url) { const html = await (await fetch(new URL('view.html', document.baseURI))).text(); const m = html.match(/app\/GLTFLoader-[\w-]+\.js/); if (m) url = new URL(m[0], document.baseURI).href; }
  if (!url) throw new Error('GLTFLoader 모듈을 못 찾음');
  const mod = await import(url);
  const L = Object.values(mod).find(v => typeof v === 'function' && v.prototype && typeof v.prototype.parse === 'function');
  if (!L) throw new Error('GLTFLoader 클래스를 못 찾음');
  return L;
}

// 우리 GLB(위치 · 법선 · 정점색 · 인덱스, 재질 2개)를 장면과 같은 THREE 로 읽는다
async function loadGLB(THREE, url, mats) {
  if (/(haechi_v[34]|cloud_v3|cloud_back)\.glb$/.test(url)) return new THREE.Group();   // 번들: 이전 판 모델은 뺌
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
  t.center.set(0.5, 0.5); t.rotation = Math.PI;   // 해치를 향해 선 사람이 바로 읽게 180° (글자 아래가 사람 쪽)
  return t;
}

(async () => {
  const ctx = await ready();
  const THREE = ctx.THREE, S = ctx.scene;
  Object.assign(PZ, window.__pzOverride || {}); PZ.tripos = PZ.tripos.slice(0, 1);   // 번들: 기본 모델만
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
  const gloss = new THREE.MeshPhysicalMaterial({ vertexColors: true, roughness: 0.22, metalness: 0, clearcoat: 1, clearcoatRoughness: 0.02, envMap: env, envMapIntensity: 2.2 });   // 12-17: 유광 FRP 반사 강하게
  const matte = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.9, metalness: 0, envMap: env, envMapIntensity: 0.15 });
  const cloudGloss = new THREE.MeshPhysicalMaterial({ vertexColors: true, roughness: 0.15, metalness: 0, clearcoat: 1, clearcoatRoughness: 0.02, envMap: env, envMapIntensity: 2.2 });   // 12-17: 진주빛 유광 강하게

  const root = new THREE.Group(); root.name = 'pz/root';
  root.position.copy(O); root.rotation.y = yaw; root.scale.set(mx * sc, sc, sc);
  const cloud = await loadGLB(THREE, './pz/cloud_v3.glb', [cloudGloss]);
  // 12-17 v4: A 컷 쪽으로 다듬은 해치(얼굴 · 주먹 · 색 · 구름에 푹 앉음). 주소에 ?haechi=v3 이면 이전 판. 둘 다 불러 두고 __pz.setHaechi('v3'|'v4') 로 전환
  //   v4 유광: 하이라이트는 또렷하게, 회색 환경 반사는 줄임(envMapIntensity 2.2 → 1.3)
  const glossV4 = new THREE.MeshPhysicalMaterial({ vertexColors: true, roughness: 0.3, metalness: 0, clearcoat: 1, clearcoatRoughness: 0.03, envMap: env, envMapIntensity: 1.3 });
  const haeV3 = await loadGLB(THREE, './pz/haechi_v3.glb', [gloss, matte]);
  const haeV4 = await loadGLB(THREE, './pz/haechi_v4.glb', [glossV4, matte]);
  haeV3.name = 'pz/haechi-v3'; haeV4.name = 'pz/haechi-v4';
  for (const h of [haeV3, haeV4]) { h.position.set(...PZ.haechiInCloud); h.scale.setScalar(hs); }
  const hae = new THREE.Group(); hae.add(haeV3, haeV4);
  const backrest = await loadGLB(THREE, './pz/cloud_back.glb', [cloudGloss]); backrest.name = 'pz/backrest'; backrest.visible = PZ.backrest !== false;
  root.add(cloud, hae, backrest);

  // 12-17 Tripo 해치+구름 일체형(등받이 포함) — 기본값. 이전 판(v4 · v3 + cloud_v3 + 등받이)은 남겨 두고 전환
  //   새 Tripo 모델은 _model\tripo_prep.py 로 .glb + .json 을 만든 뒤 PZ.tripos 맨 앞에 넣으면 기본이 됨
  //   배치(12-17 v13): 균등 배율 = hatchH / (모델 해치 바닥 ~ 주먹 꼭대기), 모델 바닥을 옥상 바닥에, 정면(코 쪽)이 포토 스팟을 봄.
  //   주먹 꼭대기 중심(수평)을 기존 주먹 자리 F 에서 남쪽으로 lat(m) 옮긴 곳에 둠 → F 를 새 주먹 꼭대기로 바꾸고
  //   포토 스팟 C 를 타워 · 주먹 줄 위(높이 1.5m)에서 다시 잡음. 모델 정보는 _model\tripo_prep.py 가 만든 .glb + .json
  //   목록의 첫 모델이 기본(포토 스팟 기준). 다른 모델은 같은 방식으로 놓되 스팟은 기본 모델 기준 그대로
  const tripos = [];
  let tripo = null, tripoInfo = null;
  {
    const TPm = PZ.tripo, q = new URLSearchParams(location.search);
    const F0 = F.clone(), d = new THREE.Vector3(C.x - F.x, 0, C.z - F.z).normalize();
    const south = new THREE.Vector3(-d.z, 0, d.x); if (south.z < 0) south.negate();
    const Yax = new THREE.Vector3(0, 1, 0);
    let GLTFLoader = null;
    for (const [i, TP] of PZ.tripos.entries()) {
      try {
        const info = await (await fetch(TP.json)).json();
        GLTFLoader = GLTFLoader || await appGLTFLoader();
        const gl = await new GLTFLoader().loadAsync(TP.url);
        const g = new THREE.Group(); g.name = i === 0 ? 'pz/tripo' : 'pz/' + TP.id; g.add(gl.scene);
        gl.scene.traverse(o => { if (!o.isMesh) return; const m0 = o.material;
          // Tripo 텍스처(색 · 노멀)는 그대로, 거칠기 · 금속 맵은 빼고 유광 클리어코트(A 컷 장난감 광택, 회색 반사는 약하게)
          o.material = new THREE.MeshPhysicalMaterial({ map: m0.map, normalMap: m0.normalMap, normalScale: m0.normalScale, roughness: TPm.roughness, metalness: 0,
            clearcoat: 1, clearcoatRoughness: TPm.clearcoatRoughness, envMap: env, envMapIntensity: TPm.envMapIntensity });
          if (TPm.colorBoost) o.material.color.setScalar(TPm.colorBoost);
          if (TPm.glow && m0.map) { o.material.emissiveMap = m0.map; o.material.emissive.setScalar(1); o.material.emissiveIntensity = TPm.glow; }
          if (TPm.sheen) { o.material.sheen = TPm.sheen; o.material.sheenColor.setHex(TPm.sheenColor || 0xffffff); o.material.sheenRoughness = TPm.sheenRoughness || 0.4; }
          if (TPm.sat) { const sv = TPm.sat; o.material.onBeforeCompile = sh => { sh.fragmentShader = sh.fragmentShader.replace('#include <map_fragment>', '#include <map_fragment>\n  { float l = dot(diffuseColor.rgb, vec3(0.2126, 0.7152, 0.0722)); diffuseColor.rgb = max(mix(vec3(l), diffuseColor.rgb, ' + sv.toFixed(3) + '), 0.0); }'); }; o.material.customProgramCacheKey = () => 'pzsat' + sv; }
          o.castShadow = true; o.receiveShadow = true; o.name = g.name + '-mesh'; });
        const ft = info.fistTop, hm = info.hatchMin, cm = info.cloudMax, b0 = info.bboxMin, b1 = info.bboxMax;
        // scaleRef: 손만 고친 모델(v13b 등)은 원래 모델(v13)의 배율 · 주먹 기준점을 그대로 써서 몸 · 구름 자리가 안 바뀌게
        const ref = TP.scaleRef ? await (await fetch(TP.scaleRef)).json() : info;
        const k = TP.hatchH / (ref.fistTop[1] - ref.hatchMin[1]);
        const lat = q.has('tlat') ? +q.get('tlat') : (TP.lat || 0);
        const fv = { '+x': [1, 0], '-x': [-1, 0], '+z': [0, 1], '-z': [0, -1] }[info.front] || [1, 0];
        let th = Math.atan2(-d.z, d.x) - Math.atan2(-fv[1], fv[0]);
        const fw = new THREE.Vector3(...ref.fistTop).multiplyScalar(k).applyAxisAngle(Yax, th);
        const anchor = F0.clone().addScaledVector(south, lat);
        g.rotation.y = th; g.scale.setScalar(k);
        g.position.set(anchor.x - fw.x, floorY - k * info.minY, anchor.z - fw.z);
        S.add(g); g.updateMatrixWorld(true);
        let fistW = new THREE.Vector3(...ft).applyMatrix4(g.matrixWorld);
        // 12-17 탐색: 포토 스팟을 왼쪽(폰 화면 기준 = 북쪽)으로 sshift(m) 옮기고, 조형을 그 스팟 → 타워 줄 위(주먹 꼭대기 높이에서 그 줄이 지나는 곳)로 옮겨
        //   정면이 새 스팟을 보게 돌림. 주소 ?sshift=1.5 또는 TP.spotShift
        const ss = i === 0 ? (q.has('sshift') ? +q.get('sshift') : (TP.spotShift || 0)) : 0;
        if (i === 0 && ss) {
          const s0 = (fistW.y - camY) / (T.y - fistW.y), C0 = fistW.clone().sub(T.clone().sub(fistW).multiplyScalar(s0));
          const C1 = C0.clone().addScaledVector(south, -ss);                       // 새 스팟(높이 camY)
          const u = (fistW.y - camY) / (T.y - camY), F1 = C1.clone().lerp(T, u);    // 줄 위에서 주먹 높이인 점
          const d1 = new THREE.Vector3(C1.x - F1.x, 0, C1.z - F1.z).normalize();
          th = Math.atan2(-d1.z, d1.x) - Math.atan2(-fv[1], fv[0]);
          const fw1 = new THREE.Vector3(...ft).multiplyScalar(k).applyAxisAngle(Yax, th);
          g.rotation.y = th; g.position.set(F1.x - fw1.x, g.position.y, F1.z - fw1.z); g.updateMatrixWorld(true);
          fistW = new THREE.Vector3(...ft).applyMatrix4(g.matrixWorld);
        }
        // 12-17 yaw: 조형 정면을 왼쪽(폰 화면 기준 = 북쪽)으로 yo 도 돌림. 회전 중심 = 구름 바닥 중심(수평 상자 중심). 스팟은 아래에서 타워 · 새 주먹 줄 위로 다시 잡음
        //   주소 ?tyaw=6 또는 TP.yawOff
        const yo = i === 0 ? (q.has('tyaw') ? +q.get('tyaw') : (TP.yawOff || 0)) : 0;
        if (yo) {
          const b0w = new THREE.Box3().setFromObject(g), P = b0w.getCenter(new THREE.Vector3());
          const a = -yo * Math.PI / 180;   // 정면(서쪽)을 북쪽(-z)으로
          const rel = new THREE.Vector3(g.position.x - P.x, 0, g.position.z - P.z).applyAxisAngle(Yax, a);
          g.position.set(P.x + rel.x, g.position.y, P.z + rel.z); g.rotation.y += a; th += a; g.updateMatrixWorld(true);
          fistW = new THREE.Vector3(...ft).applyMatrix4(g.matrixWorld);
        }
        const bb =new THREE.Box3().setFromObject(g);
        info.placed = { scale: k, lat, yaw: th, fist: fistW.toArray(), worldBox: [bb.min.toArray(), bb.max.toArray()],
          hatchHeight: k * (ft[1] - hm[1]), fistTopAboveFloor: k * (ft[1] - info.minY), cloudTopAboveFloor: k * (cm[1] - info.minY),
          sizeAlongFront: k * (fv[0] ? b1[0] - b0[0] : b1[2] - b0[2]), sizeAcross: k * (fv[0] ? b1[2] - b0[2] : b1[0] - b0[0]), totalHeight: k * (b1[1] - b0[1]) };
        tripos.push({ id: TP.id, label: TP.label, g, info });
        if (!tripo) {   // 기본 모델: 주먹 · 포토 스팟 다시 잡기
          tripo = g; tripoInfo = info;
          F.copy(fistW);
          const s2 = (F.y - camY) / (T.y - F.y); C.copy(F.clone().sub(T.clone().sub(F).multiplyScalar(s2)));
          window.__pzSouth = new THREE.Vector3(fistW.x - F0.x, 0, fistW.z - F0.z);   // 찍히는 사람 자리도 조형과 같이 옮김
          info.placed.spotShift = ss; info.placed.yawOff = yo;
        }
      } catch (e) { console.warn('[HZ] Tripo 모델 못 불러옴', TP.url, e); }
    }
  }
  const HAE_IDS = [...tripos.map(t => t.id), 'v4', 'v3'];
  const setHaechi = v => {
    if (!HAE_IDS.includes(v)) v = HAE_IDS[0];
    const old = v === 'v3' || v === 'v4';
    cloud.visible = old; haeV3.visible = v === 'v3'; haeV4.visible = v === 'v4';
    if (!old) backrest.visible = false; else if (window.__pz && window.__pz.haechi && !/^v[34]$/.test(window.__pz.haechi)) backrest.visible = PZ.backrest !== false;
    for (const t of tripos) t.g.visible = t.id === v;
    if (window.__pz) window.__pz.haechi = v;
  };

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
    const inP = (x, z, Q) => { let c = false; for (let i = 0, j = Q.length - 1; i < Q.length; j = i++) { const [x1, z1] = Q[i], [x2, z2] = Q[j]; if ((z1 > z) !== (z2 > z) && x < (x2 - x1) * (z - z1) / (z2 - z1) + x1) c = !c; } return c; };
    const segD = (x, z, Q) => { let d = Infinity; for (let i = 0, j = Q.length - 1; i < Q.length; j = i++) { const [x1, z1] = Q[j], [x2, z2] = Q[i], dx = x2 - x1, dz = z2 - z1, t = Math.max(0, Math.min(1, ((x - x1) * dx + (z - z1) * dz) / (dx * dx + dz * dz))); d = Math.min(d, Math.hypot(x - x1 - t * dx, z - z1 - t * dz)); } return d; };
    const CP = PZ.liraCampusDig;
    const dist = (x, z) => { if (ins(x, z) || insY(x, z) || (CP && inP(x, z, CP))) return 0; return Math.min(segD(x, z, P), CP ? segD(x, z, CP) : Infinity); };
    window.__liraDigDist = dist;
    let n = 0; const v = new THREE.Vector3(), inv = new THREE.Matrix4(), LG = new Map(); window.__liraLowered = LG;
    S.traverse(o => { if (!o.isMesh || !/^ext\/context-(terrain|roads)/.test(o.name)) return; const lift = /roads/.test(o.name) ? 0.12 : 0; const p = o.geometry.attributes.position; o.updateMatrixWorld(); inv.copy(o.matrixWorld).invert(); let ch = false;
      for (let i = 0; i < p.count; i++) { v.fromBufferAttribute(p, i).applyMatrix4(o.matrixWorld); const d = dist(v.x, v.z); if (d > 60) continue; const tgt = base - 0.3 + lift + Math.max(0, d - margin) * slope;
        if (v.y > tgt) { if (!lift) { const kk = Math.round(v.x / 2) + ',' + Math.round(v.z / 2); LG.set(kk, Math.max(LG.get(kk) || 0, v.y - tgt)); } v.y = tgt; v.applyMatrix4(inv); p.setXYZ(i, v.x, v.y, v.z); n++; ch = true; } }
      if (ch) { p.needsUpdate = true; o.geometry.computeVertexNormals(); o.geometry.computeBoundingSphere(); o.geometry.computeBoundingBox(); if (o.geometry.boundsTree) o.geometry.computeBoundsTree?.(); } });
    window.__liraDug = n; }
  // 12-17: 리라초 건물(공간팀 near-buildings 중 캠퍼스 3m 안) 벽 밑단을 파낸 땅까지 내림 — 원래 비탈을 따라 비스듬했던 밑단이 뜨거나 1층 창이 허공에 뜨지 않게.
  //   같은 수평 자리(x, z)의 점 중 가장 낮은 점 = 벽 밑단(그 자리 높이 차 6m 넘는 벽만, 옥상 구조물 제외)을 그 자리 지형 높이 - 0.15m 로
  if (PZ.liraCampusDig && window.__liraDigDist) {
    const DD = window.__liraDigDist, ter = []; S.traverse(o => { if (o.isMesh && /^ext\/context-terrain/.test(o.name)) ter.push(o); });
    const rc = new THREE.Raycaster(), gy = (x, z) => { rc.set(new THREE.Vector3(x, 400, z), new THREE.Vector3(0, -1, 0)); const h = rc.intersectObjects(ter, false)[0]; return h ? h.point.y : null; };
    let n = 0; const v = new THREE.Vector3(), inv = new THREE.Matrix4();
    S.traverse(o => { if (!o.isMesh || !/^ext\/(context-near-buildings|ctx-windows)/.test(o.name)) return; const p = o.geometry.attributes.position; o.updateMatrixWorld(); inv.copy(o.matrixWorld).invert();
      const W = new Float32Array(p.count * 3), col = new Map();
      for (let i = 0; i < p.count; i++) { v.fromBufferAttribute(p, i).applyMatrix4(o.matrixWorld); W.set([v.x, v.y, v.z], i * 3); if (DD(v.x, v.z) > 3) continue;
        const k = Math.round(v.x * 10) + ',' + Math.round(v.z * 10); const c = col.get(k) || [1e9, -1e9]; c[0] = Math.min(c[0], v.y); c[1] = Math.max(c[1], v.y); col.set(k, c); }
      if (/windows/.test(o.name)) return;   // 창은 그대로(벽이 내려오면 1층 창이 벽 위에 놓임)
      let ch = false;
      for (let i = 0; i < p.count; i++) { const x = W[i * 3], y = W[i * 3 + 1], z = W[i * 3 + 2]; const c = col.get(Math.round(x * 10) + ',' + Math.round(z * 10)); if (!c || c[1] - c[0] < 6 || c[0] > 12 || y > c[0] + 0.01) continue;
        const g = gy(x, z); if (g == null || g - 0.15 >= y) continue; v.set(x, g - 0.15, z).applyMatrix4(inv); p.setXYZ(i, v.x, v.y, v.z); n++; ch = true; }
      if (ch) { p.needsUpdate = true; o.geometry.computeBoundingSphere(); o.geometry.computeBoundingBox(); if (o.geometry.boundsTree) o.geometry.computeBoundsTree?.(); } });
    window.__liraWallsDropped = n; }
  // 12-17 사용자 결정: 포토 스팟 화면(폰 1배 · 2배, 05)에 걸리던 파라솔 + 원형 벤치 한 세트(북쪽 줄 동쪽, 벤치 중심 35.4, -25.6)를
  //   PZ.furnMove.to 로 옮김(위 설정 참고). 공간팀 병합 메시라 자리로 골라 꼭짓점만 옮김
  { const fm = new URLSearchParams(location.search).get('fmove'); if (fm && PZ.furnMove) PZ.furnMove = { ...PZ.furnMove, to: fm.split(',').map(Number) }; }   // 시험: &fmove=x,z
  if (PZ.furnMove) { const { from: [fx, fz], to: [tx, tz] } = PZ.furnMove, dx = tx - fx, dz = tz - fz; let n = 0; const v = new THREE.Vector3(), inv = new THREE.Matrix4();
    S.traverse(o => { if (!o.isMesh) return; const can = /^rf\/arch-canopy\//.test(o.name), fur = /^rf\/furniture\/(powderCoat|rubberDark|alu)/.test(o.name);
      if (o.name === 'rf/furniture/rf.n.be/slats') { const p = o.parent; p.updateMatrixWorld(); const w = o.getWorldPosition(new THREE.Vector3()).add(new THREE.Vector3(dx, 0, dz)); o.position.copy(p.worldToLocal(w)); o.updateMatrixWorld(true); n++; return; }
      if (!can && !fur) return; const p = o.geometry.attributes.position; o.updateMatrixWorld(); inv.copy(o.matrixWorld).invert(); let ch = false;
      for (let i = 0; i < p.count; i++) { v.fromBufferAttribute(p, i).applyMatrix4(o.matrixWorld);
        const pick = can ? v.x > fx - 2.9 && v.z < fz + 2.2 && v.z > fz - 3 : Math.hypot(v.x - fx, v.z - fz) < 1.9 && v.z < fz + 1.4;
        if (!pick) continue; v.x += dx; v.z += dz; v.applyMatrix4(inv); p.setXYZ(i, v.x, v.y, v.z); n++; ch = true; }
      if (ch) { p.needsUpdate = true; o.geometry.computeBoundingSphere(); o.geometry.computeBoundingBox(); if (o.geometry.boundsTree) o.geometry.computeBoundsTree?.(); } });
    window.__pzFurnMoved = n; }
  // 12-17 사용자 지시(3F 테라스): ① 주작 엉덩이가 고리 벤치(f3t.t3.n.b3, 중심 11.017, -27.102) 좌판을 뚫고 들어가 있음 →
  //   벤치 바깥쪽으로 8cm(안쪽 등받이 링 r 0.40~0.48 과 4cm 띄움) + 위로 9.3cm(엉덩이 최저점이 좌판 윗면 ≈10.45~10.47 에 얹힘). 공간팀 원래 메시 위치만 옮김
  //   ② 주작 있는 큰 테라스 바닥(coatFloor, 파란 코팅) → 작은 테라스와 같은 판석(f3t/arch-floor/stone) 재질로 교체
  if (PZ.jujakSeat !== false) (async () => {
    const t0 = Date.now(); let jj, cf, st;
    while (Date.now() - t0 < 900000) { jj = S.getObjectByName('f3t/furniture/model:char/jujak-outdoor/0'); cf = S.getObjectByName('f3t/arch-floor/coatFloor+t/0'); st = S.getObjectByName('f3t/arch-floor/stone+t/0'); if (jj && cf && st && (S.getObjectByName('rf/arch-floor/stone+t/0') || Date.now() - t0 > 120000)) break; await new Promise(r => setTimeout(r, 500)); }
    if (jj && !jj.userData.pzSeated) {   // 정적 메시(행렬 고정)라 꼭짓점을 세계 좌표로 옮김
      const D = new THREE.Vector3(-0.0773, 0.093, 0.0205), v = new THREE.Vector3(), inv = new THREE.Matrix4(), p = jj.geometry.attributes.position;
      jj.updateMatrixWorld(true); inv.copy(jj.matrixWorld).invert();
      for (let i = 0; i < p.count; i++) { v.fromBufferAttribute(p, i).applyMatrix4(jj.matrixWorld).add(D).applyMatrix4(inv); p.setXYZ(i, v.x, v.y, v.z); }
      p.needsUpdate = true; jj.geometry.computeBoundingSphere(); jj.geometry.computeBoundingBox(); if (jj.geometry.boundsTree) jj.geometry.computeBoundsTree?.(); jj.userData.pzSeated = true; }
    // 3F 테라스 바닥 = 도면 마감(조경 L-304 포장계획도-03(L3F)):
    //   큰 테라스 「판석포장 F : 119.69㎡ (T50x500x500, 고흥석)」 + 「판석포장 G : 45.14㎡ (T50x345x1,000, 포천석)」
    //   작은 테라스 「판석포장 F : 44.37㎡ (T50x500x500, 고흥석)」 + 「판석포장 G : 13.65㎡ (T50x345x1,000, 포천석)」, 「* 판석포장재 마감은 잔다듬이다.」
    //   평면 패턴: 진회색 정사각 판(F 고흥석 500각) 사이를 밝은 띠(G 포천석 345×1000 두 줄 ≈ 0.69m)가 격자로 나눔, 한 모듈 약 3.95m(1/500 도면 실측)
    //   → 바닥 UV 를 세계 좌표(m)로 다시 깔고 한 모듈을 그린 캔버스 텍스처를 반복(모듈 원점 = 각 테라스 서쪽 · 북쪽 끝)
    //   그늘색: 큰 테라스 파란 바닥은 꼭짓점 색(0.04/0.19/0.49)에 파랑이 구워져 있고, 그늘은 f3t 반사 환경맵(envMap, 파란 캐노피 · 하늘 반사)만 받아 남색으로 뜸
    //   → envMap 0, 판석 색 자체발광 1.6 으로 중성 회색 그늘, 직사광 쪽 밝기는 꼭짓점 색 0.45배로 맞춤(RF 판석 그늘 정도)
    const floorTex = (() => {
      const MOD = 3.95, BAND = 0.69, PX = 1024, k = PX / MOD;
      const cv = document.createElement('canvas'); cv.width = cv.height = PX; const g = cv.getContext('2d');
      const speck = (x0, y0, w, h, base, n) => { g.fillStyle = base; g.fillRect(x0, y0, w, h); for (let i = 0; i < n; i++) { g.fillStyle = Math.random() < 0.5 ? 'rgba(40,40,40,0.16)' : 'rgba(255,255,255,0.14)'; g.fillRect(x0 + Math.random() * w, y0 + Math.random() * h, 1.5, 1.5); } };
      speck(0, 0, PX, PX, '#d3cfc7', 26000);                                         // G 포천석(밝은 회백 화강석, 잔다듬)
      const q0 = BAND * k, qs = PX - q0;
      speck(q0, q0, qs, qs, '#8e8d89', 30000);                                       // F 고흥석(진회색 화강석, 잔다듬)
      g.strokeStyle = 'rgba(70,66,60,0.55)'; g.lineWidth = 1.6;
      const line = (x1, y1, x2, y2) => { g.beginPath(); g.moveTo(x1, y1); g.lineTo(x2, y2); g.stroke(); };
      for (let s = 0; s <= qs + 1; s += 0.5 * k) { line(q0 + s, q0, q0 + s, PX); line(q0, q0 + s, PX, q0 + s); }   // F 500각 줄눈
      line(0, 0, PX, 0); line(0, 0, 0, PX); line(0, 0.345 * k, PX, 0.345 * k); line(0.345 * k, 0, 0.345 * k, PX);   // G 띠 두 줄(345폭)
      for (let s = 0; s < PX; s += 1.0 * k) { line(s, 0, s, 0.345 * k); line(s + 0.5 * k, 0.345 * k, s + 0.5 * k, q0); line(0, s, 0.345 * k, s); line(0.345 * k, s + 0.5 * k, q0, s + 0.5 * k); }   // G 1000 길이 줄눈(엇갈림)
      const t = new THREE.CanvasTexture(cv); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(1 / MOD, 1 / MOD); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; t.needsUpdate = true; return t; })();
    const rsVC = (() => { const rs = S.getObjectByName('rf/arch-floor/stone+t/0'), a = rs && rs.geometry.attributes.color; if (!a) return [0.29, 0.287, 0.274];
      const X = [], Y = [], Z = []; for (let i = 0; i < a.count; i += Math.max(1, a.count >> 12)) { X.push(a.getX(i)); Y.push(a.getY(i)); Z.push(a.getZ(i)); } const md = (q) => q.sort((u, w) => u - w)[q.length >> 1]; return [md(X), md(Y), md(Z)]; })();
    const VC = 0.45, EM = 1.6;
    const floorFinish = (mesh, srcMat, X0, Z0) => {
      if (!mesh || mesh.userData.pzFloor) return;
      const m = srcMat.clone(); m.name = srcMat.name + '@pz-L304'; mesh.material = m;
      const P = mesh.geometry.attributes.position, uv = mesh.geometry.attributes.uv, v = new THREE.Vector3(); mesh.updateMatrixWorld(true);
      for (let i = 0; i < P.count; i++) { v.fromBufferAttribute(P, i).applyMatrix4(mesh.matrixWorld); uv.setXY(i, v.x - X0, v.z - Z0); } uv.needsUpdate = true;
      const cc = mesh.geometry.attributes.color;
      if (cc) { const L = []; for (let i = 0; i < cc.count; i++) L.push(cc.getX(i) * 0.2126 + cc.getY(i) * 0.7152 + cc.getZ(i) * 0.0722);
        const med = [...L].sort((a, b) => a - b)[L.length >> 1] || 1;   // 원래 그늘 명암은 40%만
        for (let i = 0; i < cc.count; i++) { const f = VC * Math.min(1.05, Math.max(0.85, 1 + (L[i] / med - 1) * 0.4)); cc.setXYZ(i, rsVC[0] * f, rsVC[1] * f, rsVC[2] * f); } cc.needsUpdate = true; }
      m.map = floorTex; m.roughness = 0.85; m.envMapIntensity = 0;
      m.emissive = new THREE.Color(1, 0.98, 0.95); m.emissiveMap = floorTex; m.emissiveIntensity = EM; m.needsUpdate = true;
      mesh.userData.pzFloor = true; };
    if (cf && st) { const stMat = st.material;
      floorFinish(cf, stMat, -0.2, -31.05);     // 큰 테라스(주작 · 캐노피)
      floorFinish(st, stMat, 24.25, -7.35); }   // 작은 테라스
    window.__pzJujak = { seated: !!jj?.userData.pzSeated, floor: !!cf?.userData.pzFloor };
  })();
  // 리라초 앞 나무 덩어리 걷어내기
  if (PZ.liraClear) { const P = PZ.liraClear, DD = window.__liraDigDist; const ins0 = (x, z) => { let c = false; for (let i = 0, j = P.length - 1; i < P.length; j = i++) { const [x1, z1] = P[i], [x2, z2] = P[j]; if ((z1 > z) !== (z2 > z) && x < (x2 - x1) * (z - z1) / (z2 - z1) + x1) c = !c; } return c; };
    const LG = window.__liraLowered, low = (x, z) => { if (!LG) return 0; let m = 0; const cx = Math.round(x / 2), cz = Math.round(z / 2); for (let a = -1; a <= 1; a++) for (let b = -1; b <= 1; b++) m = Math.max(m, LG.get((cx + a) + ',' + (cz + b)) || 0); return m; };
    const ins = (x, z) => ins0(x, z) || (PZ.liraCampusDig && ((DD && DD(x, z) < 9) || low(x, z) > 0.4));   // 12-17: 파낸 땅(캠퍼스 + 둘레 비탈) 위에 뜨는 나무도 걷음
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
  if (window.__pzSouth) sp.add(window.__pzSouth);   // 조형과 같이 남쪽으로
  const subj = new THREE.Group(); subj.name = 'pz/subject';
  { const gm = new THREE.MeshStandardMaterial({ color: 0x55585c, roughness: 0.8, envMap: env, envMapIntensity: 0.6 });
    const add = (g, x, y, z) => { const m = new THREE.Mesh(g, gm); m.position.set(x, y, z); m.castShadow = true; subj.add(m); };
    add(new THREE.SphereGeometry(0.11, 24, 16), 0, 1.58, 0);
    add(new THREE.CapsuleGeometry(0.19, 0.5, 8, 16), 0, 1.15, 0);
    add(new THREE.CapsuleGeometry(0.075, 0.72, 6, 12), -0.1, 0.45, 0); add(new THREE.CapsuleGeometry(0.075, 0.72, 6, 12), 0.1, 0.45, 0);
    add(new THREE.CapsuleGeometry(0.06, 0.55, 6, 12), -0.26, 1.1, 0); add(new THREE.CapsuleGeometry(0.06, 0.55, 6, 12), 0.26, 1.1, 0);
    subj.position.set(sp.x, floorY, sp.z); subj.rotation.y = Math.atan2(C.x - sp.x, C.z - sp.z);
    const mk = new THREE.Mesh(new THREE.RingGeometry(0.32, 0.4, 48), new THREE.MeshStandardMaterial({ color: 0xef6aa6, roughness: 0.6 }));
    mk.rotation.x = -Math.PI / 2; mk.position.set(sp.x, floorY + 0.007, sp.z); mk.name = 'pz/subject-mark'; mk.visible = false; spotG.add(mk); }   // 12-17: 탑뷰의 두 번째 분홍 원(찍히는 사람 자리 표시) — A 컷에 없는 요소라 숨김
  subj.visible = false;   // 12-17 사용자 지시: 사람 실루엣 전부 제거(바닥 분홍 표시만 남김)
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
  bar.innerHTML = `<button class="main" data-v="photo">📷 해치 포토존 — 포토 스팟</button><button data-v="side">옆에서</button><button data-v="back">뒤로 물러서서</button><button data-v="backrest">구름 등받이 켜기/끄기</button><button data-v="lira">뒤편 건물 켜기/끄기</button>`;
  bar.addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; if (b.dataset.v === 'lira') { lira.visible = !lira.visible; return; } if (b.dataset.v === 'backrest') { backrest.visible = !backrest.visible; return; } go(b.dataset.v); });
  document.body.appendChild(bar);

  window.__pz = { ready: true, go, views, subject: sp.toArray(), hidden, cleared: window.__pzCleared, floorY, C: C.toArray(), F: F.toArray(), O: O.toArray(), yaw, camY, distFist: Math.hypot(F.x - C.x, F.z - C.z), setHaechi, haeIds: HAE_IDS, tripo: tripoInfo, tripos: tripos.map(t => ({ id: t.id, label: t.label, info: t.info })) };
  setHaechi(new URLSearchParams(location.search).get('haechi') || HAE_IDS[0]);   // ?haechi=tripo-old · v4 · v3 이면 이전 판
  console.log('[HZ] 해치 포토존 준비', JSON.stringify({ C: C.toArray().map(v => +v.toFixed(2)), F: F.toArray().map(v => +v.toFixed(2)), dist: +window.__pz.distFist.toFixed(2), hidden: hidden.length }));
})();
