// 3F 테라스 · RF 옥상정원 「구름 정원」(12-22) — 인테리어방향성(261126) 41~43P + 사용자 참고 이미지 2장(43P 고해상)을 우리 공간에 맞춰 덧입힘.
// 유지: 사신 3종(characters_pose.js) + 주작(공간팀 원래 모델). 그 밖의 3F · RF 가구 · 캐노피 · 해치 포토존 · 사람 실루엣은 숨김(visible=false, 지우지 않음).
// 새로 놓는 것(광원 추가 없음 — 장면 셰이더 재컴파일 방지):
//   3F  — 높낮이가 다른 도톰한 구름 캐노피 무리(pz/cg/canopy_*.glb) + 흰 원형 좌석(주작 자리 포함)
//   RF  — 포토존 구름 「구름 품」(cg_lira.js, 남산타워 배경 · 앉는 면 일체) · 작은 구름 무리(cloud_small) · 테라스를 내려다보는 라운지 구름(cloud_lounge) + 원형 좌석
//   구름 모델: model\clouds2.py(조형 — 구 합집합 → Voxel Remesh) · model\clouds.py(캐노피 — 메타볼), Blender 5.3
// 좌표: 장면 x, y(위), z. 3F 바닥 10.0 · RF 바닥 14.36. 끄기: 주소에 &cloud=0 · 콘솔 __cg.set(false)
(async () => {
  const q = new URLSearchParams(location.search);
  if (q.get('cloud') === '0' || window.__cg) return;
  const st = window.__cg = { started: Date.now(), ready: false };
  const wait = (ms) => new Promise(r => setTimeout(r, ms));
  for (;;) { try { if (window.__pz && window.__pz.ready && window.__app?.ctx?.scene && window.__pzPose?.ready) break; } catch (e) {} await wait(400); }
  try {
    const ctx = window.__app.ctx, S = ctx.scene, THREE = ctx.THREE;
    const F3 = 10.0, RF = 14.36;

    // ── 1) 숨김 ──
    const HIDE = [
      /^f3t\/furniture\/(?!model:char\/jujak)/, /^f3t\/arch-canopy\//,
      /^rf\/furniture\//, /^rf\/arch-canopy\//,
      /^pz\/(root|tripo|tripo-[\w-]+|spot-group|spot|stand|subject|subject-mark|backrest|haechi-v3|haechi-v4)$/,
    ];
    const hidden = [];
    const hideAll = () => { S.traverse(o => { if (o === S || !o.name || !o.visible) return; if (/^f3t\/furniture\/model:char\/jujak/.test(o.name)) return; if (HIDE.some(r => r.test(o.name))) { o.visible = false; hidden.push(o); } }); };
    hideAll();
    st.hidden = hidden.length;

    // ── 재질 ──
    const env = (() => {
      const es = new THREE.Scene(), sg = new THREE.SphereGeometry(50, 48, 24), cols = [], P = sg.attributes.position;
      for (let i = 0; i < P.count; i++) { const y = P.getY(i) / 50;
        const c = y > 0 ? new THREE.Color().lerpColors(new THREE.Color(1.2, 1.2, 1.18), new THREE.Color(0.55, 0.7, 1.0), Math.pow(y, 0.6))
                        : new THREE.Color().lerpColors(new THREE.Color(0.9, 0.89, 0.86), new THREE.Color(0.45, 0.44, 0.41), Math.min(1, -y * 3));
        cols.push(c.r, c.g, c.b); }
      sg.setAttribute('color', new THREE.Float32BufferAttribute(cols, 3));
      es.add(new THREE.Mesh(sg, new THREE.MeshBasicMaterial({ vertexColors: true, side: THREE.BackSide })));
      const add = (w, h, pos, c) => { const p = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ color: new THREE.Color(c, c, c * 0.98), side: THREE.DoubleSide })); p.position.set(...pos); p.lookAt(0, 0, 0); es.add(p); };
      add(60, 24, [0, 10, -40], 2.4); add(16, 8, [-20, 30, -15], 3.0); add(14, 8, [25, 25, 10], 1.8);
      const pm = new THREE.PMREMGenerator(ctx.renderer); const t = pm.fromScene(es, 0.02).texture; pm.dispose(); return t;
    })();
    const M = {
      // 흰 FRP(구름 조형 · 좌석) — 참고 이미지처럼 부드러운 반무광
      frp: new THREE.MeshPhysicalMaterial({ color: 0xf7f6f3, roughness: 0.42, clearcoat: 0.5, clearcoatRoughness: 0.25, envMap: env, envMapIntensity: 1.5, emissive: 0xffffff, emissiveIntensity: 0.2, sheen: 0.3, sheenColor: 0xffffff, sheenRoughness: 0.5 }),
      // 구름 캐노피(흰 도장, 밑면도 밝게 — 43P)
      canopy: new THREE.MeshPhysicalMaterial({ color: 0xf4f4f1, roughness: 0.55, clearcoat: 0.4, clearcoatRoughness: 0.3, envMap: env, envMapIntensity: 1.8, emissive: 0xffffff, emissiveIntensity: 0.58 }),   // 밑면이 그늘에서 회색으로 죽지 않게(바닥 반사광 흉내)
      pole: new THREE.MeshStandardMaterial({ color: 0xf2f2ef, roughness: 0.4, metalness: 0.1, envMap: env, envMapIntensity: 1.2, emissive: 0xffffff, emissiveIntensity: 0.45 }),
    };

    const root = new THREE.Group(); root.name = 'pz/cloud-garden';
    const add = (geo, mat, name, cast = true) => { const m = new THREE.Mesh(geo, mat); m.name = 'pz/cloud-garden/' + name; m.castShadow = cast; m.receiveShadow = true; root.add(m); return m; };

    // ── GLB(Blender 모델) 불러오기 ──
    async function appGLTFLoader() {
      for (let i = 0; i < 200; i++) {
        let url = performance.getEntriesByType('resource').map(e => e.name).find(n => /\/GLTFLoader-[\w-]+\.js(\?|$)/.test(n));
        if (url) { const mod = await import(url); const L = Object.values(mod).find(v => typeof v === 'function' && v.prototype && typeof v.prototype.parse === 'function'); if (L) return L; }
        await wait(500);
      }
      throw new Error('GLTFLoader 못 찾음');
    }
    const GL = await appGLTFLoader();
    const NAMES = ['canopy_a', 'canopy_b', 'canopy_c', 'cloud_seat'];
    const G = {};
    await Promise.all(NAMES.map(async n => { const g = await new GL().loadAsync('./pz/cg/' + n + '.glb'); let geo = null; g.scene.traverse(o => { if (o.isMesh && !geo) geo = o.geometry; }); G[n] = geo; }));
    // 모델 놓기: 원점 = 바닥(캐노피는 밑면) 가운데, yaw(도), s 배율(가로 sx · 세로 sy)
    function put(name, key, x, y, z, yaw = 0, sx = 1, sy = 1, mat = M.frp) {
      const m = add(G[key], mat, name); m.position.set(x, y, z); m.rotation.y = yaw * Math.PI / 180; m.scale.set(sx, sy, sx); return m;
    }
    // 구름 캐노피(참고 이미지 43P): 도톰한 구름 방석 + 흰 기둥(Ø0.12)
    function cloudCanopy(name, key, x, z, floor, h, yaw = 0, s = 1, collar = false) {
      put(name + '/top', key, x, floor + h, z, yaw, s, 1, M.canopy);
      const p = new THREE.CylinderGeometry(0.07, 0.07, h + 0.1, 24); p.deleteAttribute('uv'); p.translate(x, floor + (h + 0.1) / 2, z); add(p, M.pole, name + '/pole');
      // 벤치가 없는 기둥: 높이 0.3 칼라(눈에 띄게 · 앵커 받침 덮개)
      const b = collar ? new THREE.CylinderGeometry(0.2, 0.22, 0.3, 32) : new THREE.CylinderGeometry(0.16, 0.18, 0.04, 24);
      b.deleteAttribute('uv'); b.translate(x, floor + (collar ? 0.15 : 0.02), z); add(b, M.pole, name + '/base', false);
    }
    // 둥근 흰 좌석(참고 이미지의 원형 벤치): 모서리 둥근 원통, hole>0 이면 기둥을 두르는 링
    function roundSeat(name, x, z, floor, r = 0.8, h = 0.45, hole = 0) {
      const e = 0.09, pts = [];
      pts.push(new THREE.Vector2(hole > 0 ? hole : 0.001, 0));
      for (let i = 0; i <= 8; i++) { const a = -Math.PI / 2 + i / 8 * Math.PI / 2; pts.push(new THREE.Vector2(r - e + Math.cos(a) * e, e + Math.sin(a) * e)); }
      for (let i = 0; i <= 8; i++) { const a = i / 8 * Math.PI / 2; pts.push(new THREE.Vector2(r - e + Math.cos(a) * e, h - e + Math.sin(a) * e)); }
      if (hole > 0) { for (let i = 0; i <= 8; i++) { const a = Math.PI / 2 + i / 8 * Math.PI / 2; pts.push(new THREE.Vector2(hole + e + Math.cos(a) * e, h - e + Math.sin(a) * e)); } pts.push(new THREE.Vector2(hole, 0)); }
      else pts.push(new THREE.Vector2(0.001, h));
      const g = new THREE.LatheGeometry(pts, 64); g.deleteAttribute('uv'); g.translate(x, floor, z); add(g, M.frp, name);
    }

    // ── 2) 3F 큰 테라스(x -0.2~15.25, z -31.05~-20.3) — 4차(12-22): 8→6개, 크기·높이 대/중/소 3단 ──
    //   대 Ø3.8 · h3.4 (2) — 서·남 가운데, 위에서 보면 큰 구름 두 덩이
    //   중 Ø2.9 · h2.8~3.3 (2) — 북 가운데(청룡·백호 위로 높게) · 남동
    //   소 Ø2.35 · h2.5 (2) — 북서 · 북동(문A 옆), 벤치 위 낮은 구름
    //   북쪽 줄도 비지 않게(소·중·소), 동쪽 통로 x > 13.3 · 문 앞 1.5m 비움. 벤치 ≥1.2m(경계) · ≥0.9m(서로)
    cloudCanopy('t3/L1', 'canopy_a', 3.0, -25.6, F3, 3.4, 20, 1.3);           // 대
    cloudCanopy('t3/L2', 'canopy_b', 7.6, -28.8, F3, 3.4, 70, 1.12);          // 대
    cloudCanopy('t3/M1', 'canopy_a', 6.5, -22.7, F3, 3.3, 200, 1.0, true);    // 중(높게 — 사신 머리 위로)
    cloudCanopy('t3/M2', 'canopy_c', 11.4, -29.3, F3, 2.8, 130, 1.25, true);  // 중(RF 난간 가까이 낮게)
    cloudCanopy('t3/S1', 'canopy_c', 1.9, -22.4, F3, 2.5, 300, 1.0);          // 소
    cloudCanopy('t3/S2', 'canopy_c', 11.8, -23.2, F3, 2.5, 250, 1.0);         // 소 · 문A 옆
    roundSeat('t3/seat-L1', 3.0, -25.6, F3, 1.0, 0.43, 0.3);
    roundSeat('t3/seat-L2', 7.6, -28.8, F3, 1.0, 0.43, 0.3);
    roundSeat('t3/seat-S1', 1.9, -22.4, F3, 0.9, 0.43, 0.3);
    roundSeat('t3/seat-S2', 11.8, -23.2, F3, 0.85, 0.43, 0.3);
    roundSeat('t3/jujak-seat', 10.73, -26.82, F3, 1.05, 0.46, 0.35);  // 주작 자리(캐릭터 위치 고정)
    // 주작 키 0.95 → 1.0m(12-22: 1.3 → 1.0, 벤치에 앉은 사람(머리 약 1.3m)과 나란히 찍을 때 머리 하나쯤만 위) — 발 밑 중심을 고정하고 월드 기준으로 키움(엔진이 matrixAutoUpdate 를 끈 경우도 처리)
    { const J = S.getObjectByName('f3t/furniture/model:char/jujak-outdoor/0');
      if (J && !J.userData.cgScaled) { J.updateWorldMatrix(true, true); const b = new THREE.Box3().setFromObject(J), h = b.max.y - b.min.y;
        if (h > 0.2) { const f = 1.0 / h, c = new THREE.Vector3((b.min.x + b.max.x) / 2, b.min.y, (b.min.z + b.max.z) / 2);
          const W = new THREE.Matrix4().makeTranslation(c.x, c.y, c.z).multiply(new THREE.Matrix4().makeScale(f, f, f)).multiply(new THREE.Matrix4().makeTranslation(-c.x, -c.y, -c.z));
          const L = new THREE.Matrix4().copy(J.parent ? J.parent.matrixWorld : new THREE.Matrix4()).invert().multiply(W).multiply(J.matrixWorld);
          J.matrix.copy(L); L.decompose(J.position, J.quaternion, J.scale); J.updateWorldMatrix(false, true); J.userData.cgScaled = f; st.jujakScale = +f.toFixed(3); } } }
    // ── 3F 작은 테라스(x 24.25~35, z -7.35~0.55) — 문(33.6,-6.42) 앞 x 32.85~34.35 · z < -5.6 비움 ──
    cloudCanopy('t3s/c1', 'canopy_b', 26.6, -4.6, F3, 3.3, 30, 1.05);
    cloudCanopy('t3s/c2', 'canopy_c', 29.9, -5.4, F3, 2.6, 160, 1.05, true);
    cloudCanopy('t3s/c3', 'canopy_a', 33.4, -2.0, F3, 2.9, 300, 0.95, true);
    roundSeat('t3s/seat1', 26.6, -4.6, F3, 1.0, 0.43, 0.3);

    // ── 3) RF — 5차(12-22): 「A′ 구름 품」(cg_lira.js, O x41.00 · z-22.81 · 방위 -3°) — 리라초 가림 + 타워 포토 배경 + 앉는 면(h0.45) 일체형
    //   따로 놓던 앉는 구름(rf/photo-seat · ridge-seat-s/n)은 없앰(좌석이 조형에 붙음). 촬영 위치(바닥 링 Ø0.8) = (37.40, -23.00), 좌석까지 ≈3.1m
    { const g = new THREE.RingGeometry(0.3, 0.4, 48); g.rotateX(-Math.PI / 2); g.translate(37.40, RF + 0.012, -23.00); add(g, M.pole, 'rf/photo-spot', false); }
    // 서쪽 난간(3F 내려다보기) — 낮은 구름 좌석 2개, 난간과 ≥1.9m
    put('rf/view-seat1', 'cloud_seat', 18.6, RF, -24.0, 0);
    put('rf/view-seat2', 'cloud_seat', 18.6, RF, -27.3, 0);
    // 12-22 사용자 요청으로 RF 중앙 원형 벤치 2개 제거: roundSeat('rf/seat1', 24.5, -21.5, RF, 0.95, 0.43, 0.3);
    // roundSeat('rf/seat2', 28.5, -24.5, RF, 1.0, 0.43, 0.3);

    S.add(root);
    // 늦게 생기는 실루엣 · 가구도 다시 숨김(로딩 순서 대비)
    setTimeout(hideAll, 3000); setTimeout(hideAll, 9000);
    st.set = (on) => { root.visible = !!on; hidden.forEach(o => { o.visible = !on; }); st.on = !!on; };
    st.on = true; st.root = root; st.api = { THREE, M, G, GL, put, add, cloudCanopy, roundSeat, F3, RF };   // 다른 addon(cg_lira.js 등)이 같은 재질 · 모델 · 도우미로 놓을 수 있게
     st.ready = true; st.ms = Date.now() - st.started;
    console.log('[cloud] 구름 정원 놓음 · 숨김', hidden.length, st.ms + 'ms');
  } catch (e) { console.warn('[cloud] 실패', e); st.error = String(e); }
})();
