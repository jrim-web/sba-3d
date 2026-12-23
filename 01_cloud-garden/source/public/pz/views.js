// 3F 테라스 + RF 옥상정원 「구름 정원」 시점 버튼(12-22). 원래 views.js(12-17, 해치 포토존 시점)를 대신함.
// cloud_garden.js(구름 조형) · characters_pose.js(사신) 가 준비된 뒤 오른쪽 아래 바(#pzbar)를 3F · RF 두 줄로 짠다.
// 탑뷰 · ISO 에서만 보기용으로 위층/지붕을 잠깐 숨기고(visible=false), 캐노피를 반투명으로 보인다 — 다른 시점으로 가거나 화면을 누르면 원래대로.
// 좌표는 공간팀 3D 기준 [u, v, h] = [x, -z, y] (m). 3F 바닥 ≈ 10.0, RF 바닥 ≈ 14.37.

const wait = (ms) => new Promise(r => setTimeout(r, ms));
async function ready() {
  for (;;) { if (window.__pz && window.__pz.ready && window.__hub && window.__app?.ctx?.scene && (window.__cg?.ready || window.__cg?.error)) return; await wait(400); }
}

(async () => {
  await ready();
  const ctx = window.__app.ctx, S = ctx.scene;
  const F3 = 10.0, RF = 14.37;

  // ── 사람 실루엣 전부 숨김(공간팀 3D · 2D 실루엣, 이름에 people) ──
  const PEOPLE = /(^|\/)people(\/|-|$)|-people(\/|$)|^pz\/subject$/i;
  function hidePeople() { let n = 0; S.traverse(o => { if (o !== S && o.visible && PEOPLE.test(o.name)) { o.visible = false; n++; } }); return n; }
  const nPeople = hidePeople();

  // ── 시점 ──
  const V = {
    t3_main:   { name: '3F 테라스 — 사신 · 구름 캐노피', eye: [1.2, 28.8, F3 + 1.5], look: [11.5, 21.5, 12.6], fov: 62 },   // 참고 사진(사신 액션) 구도
    t3_trio:   { name: '화단 계단을 오르는 사신 3종', eye: [7.0, 25.6, F3 + 1.6], look: [9.9, 19.8, 13.3], fov: 60 },
    t3_jujak:  { name: '구름 캐노피 아래 주작', eye: [7.4, 24.6, F3 + 1.5], look: [10.5, 26.9, F3 + 1.0], fov: 62 },
    t3_under:  { name: '캐노피 아래에서 올려다보기', eye: [9.4, 26.6, F3 + 1.4], look: [6.6, 29.0, F3 + 3.5], fov: 74 },
    t3_air:    { name: '3F · RF 조감(43P 구도)', eye: [-22, 48, 34], look: [14, 22, 13], fov: 42 },
    rf_cloud:  { name: 'RF 포토 스팟 — 구름 품 · 남산타워(폰 높이 1.45, 방위 -3° · 6° 올려봄)', eye: [37.4, 23.0, 15.81], look: [47.39, 22.48, 16.86], fov: 53 },
    rf_gate:   { name: '구름 품 옆에서', eye: [37.2, 28.2, RF + 1.6], look: [44, 23.9, RF + 1.9], fov: 64 },
    rf_lounge: { name: 'RF 북쪽 끝 — 사신 뒤에서 구름 내려다보기', eye: [10, 18.3, RF + 1.6], look: [8, 26, F3 + 2.5], fov: 66 },
    rf_down:   { name: 'RF 서쪽 난간 — 3F 캐노피 내려다보기', eye: [17.2, 25.6, RF + 1.65], look: [7.5, 26.0, F3 + 2.0], fov: 64 },
    t3_top:    { name: '3F 테라스 탑뷰', eye: [19.5, 18.2, 240], look: [19.5, 18.201, F3], fov: 10.2, near: 150, mode: 'top3F' },
    rf_top:    { name: 'RF 탑뷰', eye: [31.5, 20, 245], look: [31.5, 20.001, RF], fov: 12.4, near: 150, mode: 'topRF' },
    t3_iso:    { name: '3F 테라스 ISO', eye: [-38, 62, 58], look: [11, 20, 10.5], fov: 24, near: 5, mode: 'iso3F' },
    rf_iso:    { name: 'RF ISO', eye: [-30, 52, 44], look: [32, 20, 14], fov: 42, near: 5 },
  };

  // ── 보기 전용 숨김 / 반투명 ──
  const RF_LEVEL = /^rf\/|^pz\/cloud-garden\/rf\/|(^|\/)(frame|struct|ceiling|out-frame)-RF(\/|$)|ceiling|overhead/;
  const RF_ROOF = /^rf\/phx-rooms\/arch-overhead|ceiling/;
  const CANOPY3 = /^pz\/cloud-garden\/t3s?\/c\d+\/top$/;
  const touched = [];   // [obj, prop, 원래 값]
  function restore() { while (touched.length) { const [o, k, v] = touched.pop(); o[k] = v; } }
  function hideBy(re) { S.traverse(o => { if (o === S || !o.name || !o.visible) return; if (re.test(o.name)) { touched.push([o, 'visible', true]); o.visible = false; } }); }
  function ghost(re, op) {
    S.traverse(o => { if (!o.isMesh || !re.test(o.name)) return;
      const src = o.material, mk = (m) => { const c = m.clone(); c.onBeforeCompile = m.onBeforeCompile; c.customProgramCacheKey = m.customProgramCacheKey; c.transparent = true; c.opacity = op; c.depthWrite = false; return c; };
      touched.push([o, 'material', src]); o.material = Array.isArray(src) ? src.map(mk) : mk(src); });
  }
  function applyMode(mode) {
    restore();
    if (mode === 'top3F' || mode === 'iso3F') { hideBy(RF_LEVEL); if (mode === 'top3F') ghost(CANOPY3, 0.4); }
    if (mode === 'topRF') hideBy(RF_ROOF);
  }

  let cur = null;
  async function show(key) {
    const v = V[key]; if (!v) throw new Error('모르는 시점 ' + key);
    hidePeople(); applyMode(v.mode || null);
    window.__hub.setCamera({ eye: v.eye, look: v.look, fov: v.fov, frame: v.frame || 0 });
    const cam = ctx.camera; cam.near = v.near || 0.05; cam.updateProjectionMatrix();
    cur = key;
    document.querySelectorAll('#pzbar button[data-k]').forEach(b => b.classList.toggle('on', b.dataset.k === key));
    await wait(60);
    return key;
  }
  ctx.renderer.domElement.addEventListener('pointerdown', () => { if (cur && V[cur].mode) { restore(); ctx.camera.near = 0.05; ctx.camera.updateProjectionMatrix(); cur = null; } });

  // ── 오른쪽 아래 바 ──
  document.getElementById('pzbar')?.remove();
  const css = document.createElement('style');
  css.textContent = `#pzbar{position:fixed;right:16px;bottom:16px;z-index:99999;display:flex;flex-direction:column;align-items:flex-end;gap:6px;font-family:"SUIT Variable","Malgun Gothic",sans-serif}
  #pzbar .row{display:flex;gap:6px;align-items:center;flex-wrap:wrap;justify-content:flex-end}
  #pzbar .lab{font-size:12px;font-weight:800;color:#fff;background:#333a;border-radius:999px;padding:6px 10px}
  #pzbar button{border:0;border-radius:999px;padding:8px 13px;font-size:13px;font-weight:700;cursor:pointer;background:rgba(255,255,255,.92);color:#222;box-shadow:0 2px 10px rgba(0,0,0,.18)}
  #pzbar button.main{background:#5b8fd6;color:#fff}
  #pzbar button.on{outline:3px solid #5b8fd6}
  #pzbar button.tg{background:rgba(240,240,240,.85);font-weight:600}
  html.pz-capture #ui, html.pz-capture #pzbar, html.pz-capture #boot{display:none!important}`;
  document.head.appendChild(css);
  const bar = document.createElement('div'); bar.id = 'pzbar';
  const btn = (k, label, cls = '') => `<button data-k="${k}" class="${cls}">${label}</button>`;
  bar.innerHTML =
    `<div class="row"><span class="lab">3F 테라스</span>${btn('t3_main', '사신 · 구름 캐노피', 'main')}${btn('t3_trio', '계단 오르는 사신')}${btn('t3_jujak', '주작')}${btn('t3_under', '캐노피 아래')}${btn('t3_air', '조감')}${btn('t3_top', '탑뷰')}${btn('t3_iso', 'ISO')}</div>` +
    `<div class="row"><span class="lab">RF 옥상정원</span>${btn('rf_cloud', '구름 품 포토 스팟 · 남산타워', 'main')}${btn('rf_gate', '구름 품 옆에서')}${btn('rf_lounge', '사신 뒤 내려다보기')}${btn('rf_down', '난간에서 내려다보기')}${btn('rf_top', '탑뷰')}${btn('rf_iso', 'ISO')}` +
    `<button data-t="pA" class="tg">포토존 A</button><button data-t="pB" class="tg">포토존 B</button><button data-t="cloud" class="tg">구름 정원 켜기/끄기(원래 안 비교)</button></div>`;
  bar.addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return;
    if (b.dataset.t === 'cloud' && window.__cg?.set) { window.__cg.set(!window.__cg.on); return; }
    if (b.dataset.t === 'pA' || b.dataset.t === 'pB') { const k = b.dataset.t.slice(1); if (window.__cgPhoto?.show(k)) { const v = window.__cgPhoto.variants[k]; if (v.cam) { V.rf_cloud.eye = v.cam.eye; V.rf_cloud.look = v.cam.look; V.rf_cloud.fov = v.cam.fov || 53; } show('rf_cloud'); } return; }
    if (b.dataset.k) show(b.dataset.k); });
  document.body.appendChild(bar);

  Object.assign(window.__pz, { show, viewList: V, restoreView: () => { restore(); cur = null; }, viewsReady: true });
  console.log('[PZ] 구름 정원 시점 준비', Object.keys(V).join(','), '실루엣 숨김', nPeople);
  window.__pz.peopleHidden = nPeople;
})();
