// 3F 화단 사신(청룡 · 백호 · 현무) 액팅 자세(12-17). inject.js · views.js · server.mjs 는 건드리지 않음.
// 12-22 크기 기준: 공식 라인업 순서(백호≥현무>청룡>주작) 유지, 차이는 1.8배 안으로 — 백호 2.3 · 현무 2.2(루프탑 난간 위로 상반신) · 청룡 1.8 · 주작 1.0(cloud_garden.js, 앉은 사람과 사진 기준)
// 원래 캐릭터(f3t/furniture/model:char/*-outdoor/0)는 숨기고(visible=false) 자세 GLB 를 놓음.
// v2(&pose=2, 사용자 피드백 1차): 계단식 화단을 아래→위로 올라가는 행렬
//   청룡: 둘째 단에서 셋째 단 턱(단 사이 벽 위 모서리)에 턱 · 두 팔 · 배를 걸치고 기어오름, 하체 · 뒷다리는 벽에 붙고 꼬리는 둘째 단 위로. 입은 원래 웃는 입선
//   백호: 셋째 단에서 한 발을 맨 윗단 턱에 올리며 몸을 일으킴, 한 팔은 머리 위로(공을 막 던진 손), 다른 팔은 윗단 쪽으로
//   현무: 맨 윗단 가장자리에서 백호 쪽을 내려다보며 한 손은 끌어올려 주듯 아래로, 한 손은 공을 받으려 위로
//   공(하늘 · 흰 비치볼): 백호 손 → 현무 받는 손 사이 공중(이 파일에서 만듦)
// v3(기본, 참고2 사용자_캐릭터액팅_참고2.png): 청룡 턱 위에 엎드려 앞으로 쭉 · 입 벌려 웃음(안쪽 남색), 백호 공중 점프(한 팔 위 주먹 · 한 팔 옆 · 무릎 접어 발 앞), 공은 청룡 쪽 공중, 현무 v1
// &pose=2: v2(위 설명) / v1(&pose=1): 각자 단 위에 선 자세(현무 검은 공 안기 · 백호 옆으로 던지기 · 청룡 앞 턱에 기대기)
// 모델: public\__pz\pose3_*.glb(v3) · pose2_*.glb(v2) · pose_*.glb(v1) — 02_3D\_model\characters\pose3.py · pose2.py · pose.py · build_all.ps1 (원래 캐릭터 GLB 를 Blender 로 자세만 바꿈)
// 재질: 원래 텍스처 + FRP 유광(MeshPhysicalMaterial 클리어코트). 광원은 추가하지 않음(셰이더 재컴파일 방지), 반사 환경만 따로.
// 끄기: 주소에 &pose=0 → 원래 캐릭터. 콘솔: __pzPose.set(false|true)
(async () => {
  const q = new URLSearchParams(location.search);
  if (q.get('pose') === '0') return;
  if (window.__pzPose) return;
  const VER = q.get('pose') === '1' ? 1 : q.get('pose') === '2' ? 2 : 3;
  const V1 = VER !== 2;   // v1 · v3 는 「바닥 중심 원점 + 단 윗면 레이캐스트」 배치, v2 는 단 사이 벽 기준
  const st = window.__pzPose = { started: Date.now(), ready: false, version: VER };
  const wait = (ms) => new Promise(r => setTimeout(r, ms));
  const ORIG = (id) => `f3t/furniture/model:char/${id}-outdoor/0`;

  // 화단(장면 좌표: y 위, 테라스 -z 쪽): 둘째 단 x 3.5~7.4(윗면 12.15) · 셋째 단 7.4~11.4(13.05) · 맨 윗단 11.4~15.3(13.95)
  //   단 앞 턱(벽 갓돌) z -20.25 ~ -19.3, 그 뒤는 흙(0.25 낮음). 단 사이 벽(x 7.4 · 11.4)은 실행 때 레이캐스트로 다시 잡음
  // v2: 모델 원점 = 단 사이 벽 선(위 단 앞 모서리). yaw 90 = 정면 +x(위쪽으로 오름), -90 = 정면 -x(아래를 봄)
  const CH = VER === 3 ? [
    // v3(참고2): 청룡은 둘째 단 턱 위에 길게 엎드림(정면 +x = 화면 왼쪽 백호 쪽), 백호는 셋째 단 위 공중 점프(꼬리 끝이 턱을 짚음), 현무는 v1 그대로
    { id: 'cheongryong', url: './pz/pose3_cheongryong.glb', scale: 1.8, x: 6.3, z: -19.77, yaw: 90 },
    // 12-22(참고 사진 · 위에서 본 컷): 백호는 셋째 단에서 맨 윗단 턱을 두 손으로 잡고 오름(정면 +x = 루프탑 쪽), 현무는 맨 윗단에서 루프탑 쪽을 보고 섬(테라스에서는 등껍질이 보임)
    //   climb: 턱 벽면(riser) 앞에 몸을 붙임 — x 는 실행 때 벽면 x - 정면 거리로 다시 잡음
    { id: 'baekho',      url: './pz/climb_baekho.glb',      scale: 2.3,  x: 10.7, z: -19.85, yaw: 100, climb: { riser: 1, d: 0.476 } },
    { id: 'hyeonmu',     url: './pz/stand_hyeonmu.glb',     scale: 2.2,  x: 13.9, z: -19.85, yaw: 72 },
  ] : VER === 1 ? [
    { id: 'cheongryong', url: './pz/pose_cheongryong.glb', scale: 1.68, x: 5.55, z: -20.25, yaw: 180, ground: [5.55, -19.95] },
    { id: 'baekho',      url: './pz/pose_baekho.glb',      scale: 1.4,  x: 10.25, z: -19.85, yaw: 203 },
    { id: 'hyeonmu',     url: './pz/pose_hyeonmu.glb',     scale: 1.6,  x: 13.4, z: -19.85, yaw: 212 },
  ] : [
    { id: 'cheongryong', url: './pz/pose2_cheongryong.glb', json: './pz/pose2_cheongryong.json', scale: 1.68, riser: 0, z: -19.72, yaw: 90, top: 'upper' },
    { id: 'baekho',      url: './pz/pose2_baekho.glb',      json: './pz/pose2_baekho.json',      scale: 1.4,  riser: 1, z: -19.95, yaw: 118, top: 'lower' },   // 정면을 화단사신 카메라 쪽으로 28° 돌림(올린 발은 모서리 근처라 그대로 윗단 위)
    { id: 'hyeonmu',     url: './pz/pose2_hyeonmu.glb',     json: './pz/pose2_hyeonmu.json',     scale: 1.6,  riser: 1, z: -19.8, yaw: -90, top: 'upper', back: 0.75 },   // back: 모서리에서 뒤로(m) — 백호 올린 발 · 팔과 안 겹치게
  ];
  const RISERS = [{ x: 7.4, lo: 12.15, hi: 13.05, from: 5.0 }, { x: 11.4, lo: 13.05, hi: 13.95, from: 9.0 }];
  const FRP = { roughness: 0.24, clearcoat: 1, clearcoatRoughness: 0.05, envMapIntensity: 2.2, glow: 0.12 };

  let ctx;
  for (;;) { try { ctx = window.__app?.ctx; if (ctx?.scene && ctx.THREE && ctx.renderer) break; } catch (e) {} await wait(400); }
  const THREE = ctx.THREE, S = ctx.scene;

  async function appGLTFLoader() {
    for (let i = 0; i < 200; i++) {
      let url = performance.getEntriesByType('resource').map(e => e.name).find(n => /\/GLTFLoader-[\w-]+\.js(\?|$)/.test(n));
      if (!url) { try { const html = await (await fetch(new URL('view.html', document.baseURI))).text(); const m = html.match(/app\/GLTFLoader-[\w-]+\.js/); if (m) url = new URL(m[0], document.baseURI).href; } catch (e) {} }
      if (url) { const mod = await import(url); const L = Object.values(mod).find(v => typeof v === 'function' && v.prototype && typeof v.prototype.parse === 'function'); if (L) return L; }
      await wait(500);
    }
    throw new Error('GLTFLoader 못 찾음');
  }

  function makeEnv() {   // 하늘 그라데이션 + 밝은 면(테라스 쪽 · 위) — inject.js 해치용과 같은 방식
    const es = new THREE.Scene();
    const sg = new THREE.SphereGeometry(50, 48, 24), cols = [], P = sg.attributes.position;
    for (let i = 0; i < P.count; i++) { const y = P.getY(i) / 50;
      const c = y > 0 ? new THREE.Color().lerpColors(new THREE.Color(1.2, 1.2, 1.18), new THREE.Color(0.5, 0.66, 1.0), Math.pow(y, 0.6))
                      : new THREE.Color().lerpColors(new THREE.Color(0.85, 0.84, 0.8), new THREE.Color(0.4, 0.39, 0.36), Math.min(1, -y * 3));
      cols.push(c.r, c.g, c.b); }
    sg.setAttribute('color', new THREE.Float32BufferAttribute(cols, 3));
    es.add(new THREE.Mesh(sg, new THREE.MeshBasicMaterial({ vertexColors: true, side: THREE.BackSide })));
    const add = (w, h, pos, c) => { const p = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ color: new THREE.Color(c, c, c * 0.98), side: THREE.DoubleSide })); p.position.set(...pos); p.lookAt(0, 0, 0); es.add(p); };
    add(60, 24, [0, 10, -40], 2.6); add(16, 8, [-20, 30, -15], 3.2); add(14, 8, [25, 25, 10], 2.0);
    const pm = new THREE.PMREMGenerator(ctx.renderer); const t = pm.fromScene(es, 0.02).texture; pm.dispose(); return t;
  }
  const frp = (env, m0) => {
    const m = new THREE.MeshPhysicalMaterial({ map: m0.map || null, color: m0.map ? new THREE.Color(1, 1, 1) : m0.color.clone(), metalness: 0,
      roughness: FRP.roughness, clearcoat: FRP.clearcoat, clearcoatRoughness: FRP.clearcoatRoughness, envMap: env, envMapIntensity: FRP.envMapIntensity });
    if (FRP.glow) { m.emissive = m0.map ? new THREE.Color(1, 1, 1) : m0.color.clone(); if (m0.map) m.emissiveMap = m0.map; m.emissiveIntensity = FRP.glow; }   // 그늘 회색 탁함 덜기
    return m;
  };

  try {
    const GLTFLoader = await appGLTFLoader();
    const env = makeEnv();
    const loaded = await Promise.all(CH.map(async c => {
      try { const g = await new GLTFLoader().loadAsync(c.url); const info = c.json ? await (await fetch(c.json)).json() : {}; return { c, g, info }; }
      catch (e) { console.warn('[pose] 못 불러옴', c.url, e); return null; }
    }));

    let origs;
    for (let i = 0; ; i++) { origs = CH.map(c => S.getObjectByName(ORIG(c.id))); if (origs.every(Boolean) || i > 600) break; await wait(500); }

    const ground = []; S.traverse(o => { if (o.isMesh && /^f3t\/(shell|arch-floor)\//.test(o.name)) ground.push(o); });
    const rc = new THREE.Raycaster();
    const hit = (o, d) => { rc.set(o, d); return rc.intersectObjects(ground, false)[0] || null; };
    const topAt = (x, z) => { const h = hit(new THREE.Vector3(x, 30, z), new THREE.Vector3(0, -1, 0)); return h && h.point.y < 20 ? h.point.y : null; };
    // 단 사이 벽 x: 아래 단 위 높이에서 +x 로 쏴서 벽면, 단 높이는 벽 앞뒤 윗면
    const risers = RISERS.map(r => {
      const h = hit(new THREE.Vector3(r.from, (r.lo + r.hi) / 2, -19.8), new THREE.Vector3(1, 0, 0));
      const x = h && Math.abs(h.point.x - r.x) < 0.6 ? h.point.x : r.x;
      return { x, lo: topAt(x - 0.3, -19.8) ?? r.lo, hi: topAt(x + 0.3, -19.8) ?? r.hi };
    });
    st.risers = risers;

    const root = new THREE.Group(); root.name = 'pz/chars-pose';
    st.placed = {};
    const groups = {};
    for (const it of loaded) {
      if (!it) continue;
      const { c, g, info } = it;
      const grp = new THREE.Group(); grp.name = 'pz/pose-' + c.id; grp.add(g.scene);
      g.scene.traverse(o => { if (!o.isMesh) return; o.material = frp(env, o.material); o.castShadow = true; o.receiveShadow = true; o.name = grp.name + '/' + (o.name || 'mesh'); });
      if (V1) {
        let x = c.x;
        if (c.climb && risers[c.climb.riser]) { const r = risers[c.climb.riser], yr = c.yaw * Math.PI / 180; x = r.x - c.climb.d * c.scale * Math.sin(yr) - 0.02; }
        const y = c.climb && risers[c.climb.riser] ? risers[c.climb.riser].lo : (topAt(...(c.ground || [x, c.z])) ?? 12.5);
        grp.position.set(x, y, c.z);
      } else {
        const r = risers[c.riser];
        grp.position.set(r.x + (c.back || 0), c.top === 'upper' ? r.hi : r.lo, c.z);
      }
      grp.rotation.y = c.yaw * Math.PI / 180;
      grp.scale.setScalar(c.scale);
      root.add(grp); grp.updateMatrixWorld(true);
      groups[c.id] = { grp, info };
      const bb = new THREE.Box3().setFromObject(grp);
      st.placed[c.id] = { pos: grp.position.toArray().map(v => +v.toFixed(3)), box: [bb.min.toArray().map(v => +v.toFixed(3)), bb.max.toArray().map(v => +v.toFixed(3))] };
    }
    // 공: 백호 던진 손 → 현무 받는 손 사이 공중(받는 손 쪽 60%, 살짝 위로 포물선)
    if (!V1 && groups.baekho?.info.throwHand && groups.hyeonmu?.info.catchHand) {
      const m2w = (id, p) => new THREE.Vector3(p[0], p[2], -p[1]).applyMatrix4(groups[id].grp.matrixWorld);   // 블렌더(x, y, z) → glTF(x, z, -y) → 장면
      const A = m2w('baekho', groups.baekho.info.throwHand), Bp = m2w('hyeonmu', groups.hyeonmu.info.catchHand);
      const P = A.clone().lerp(Bp, 0.6); P.y += 0.22;
      const geo = new THREE.SphereGeometry(0.12, 48, 24), cols = [], Pp = geo.attributes.position;
      const sky = new THREE.Color(0x8fd3f5), wht = new THREE.Color(0xf6f8fa);
      for (let i = 0; i < Pp.count; i++) { const a = (Math.atan2(Pp.getZ(i), Pp.getX(i)) + Math.PI) / (2 * Math.PI); const c = Math.floor(a * 6) % 2 ? sky : wht; cols.push(c.r, c.g, c.b); }
      geo.setAttribute('color', new THREE.Float32BufferAttribute(cols, 3));
      const ball = new THREE.Mesh(geo, new THREE.MeshPhysicalMaterial({ vertexColors: true, roughness: 0.2, clearcoat: 1, clearcoatRoughness: 0.05, envMap: env, envMapIntensity: FRP.envMapIntensity, emissive: new THREE.Color(0.1, 0.1, 0.1) }));
      ball.name = 'pz/pose-ball'; ball.position.copy(P); ball.rotation.set(0.5, 0.3, 0.4); ball.castShadow = true;
      root.add(ball);
      st.placed.ball = { pos: P.toArray().map(v => +v.toFixed(3)), from: A.toArray().map(v => +v.toFixed(3)), to: Bp.toArray().map(v => +v.toFixed(3)) };
    }
    S.add(root);
    const set = (on) => { root.visible = !!on; origs.forEach(o => { if (o) o.visible = !on; }); st.on = !!on; };
    set(true);
    st.set = set; st.ready = true; st.ms = Date.now() - st.started;
    console.log('[pose] 사신 액팅 자세 놓음', st);
  } catch (e) { console.warn('[pose] 실패', e); st.error = String(e); }
})();
