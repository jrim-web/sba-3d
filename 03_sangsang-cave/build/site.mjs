// 1217 바깥 대지 · 지형 · 건물 외피 (GPU 없이 만든 모듈) — addSite(g, MATS) 한 번 부르면 끝
// 좌표: X = sx/1000+0.66, Y = sz/1000+5.4 (= EL − 62.20), Z = 36.08 − sy/1000 (스케치업 mm)
// 레벨 출처(도면 우선, 스케치업은 도면과 맞는 곳만):
//   소파로 보도 연석선 E — skp 19 도로·보도 '인도' 꼭짓점(EL 66.85 → 62.20 서쪽으로 내려감). A-433 GL-750(x≈18.6) · A-032 GL-550 과 맞음
//   남측 GL±0 테라스 + 계단 4단(300×4T) — A-433 외부계단(서측) 단면 · A-427 평면-5
//   썬큰계단(우물) x 24.4..55.96, z 36.9..41.0, 바닥 GL-12.9(지하3층) — A-425~428 (skp 선큰은 GL-6.4..+1 로 위 두 판이 없어 도면을 따름)
//   숲속마당(지하1층 주출입구 앞, ANI PLAZA) EL 62.50 — A-260 · A-301 · A-031('진입부 광장 GL-5,400')
//   남서 계단식 옹벽 테라스 62.70 / 64.40 / 65.30 / 66.10 / 66.70 / 67.60 — A-260 · A-021 (skp 는 비탈 잔디 64.5~65.3 으로 뭉개져 있음)
//   북측 GL±0(EL 67.60) — A-032 횡단면 (GL-2,751 · GL-366 은 가중평균지표면 표기이지 지반고가 아님)
//   동측 리라초 쪽 대지경계 너머 GL+8.8 까지 오름 — A-031 종단면
//   동측 · 남동(주차장 램프 일대) 지면 · 램프 · 측벽 — skp 20 대지·조경 / 1F 09 · 10 (도면 A-421 과 큰 어긋남 없음)
//   건물 외피 — skp 각 층 33 건축참고용 외벽·창호·테라스 + 지붕 슬래브(줄눈 · 잔 프레임 · 잔 난간 뺌, 유리는 불투명 어두운 유리)
import fs from 'node:fs';

const W0 = 5.39;                    // GL±0 바깥 바닥(실내 1F 바닥 5.40 과 겹침 피함)
const TERR_X = -7.5;                // 남서 계단식 테라스 서쪽 끝(옹벽선)
// 소파로 보도 바깥 연석선(동→서), [x,z,Y] — skp '인도' 꼭짓점
const E = [[140,46.1,5.3],[104,46.1,5.05],[100,46.1,5.0],[86,46.1,4.86],[72,46.1,4.86],[37,46.1,4.74],[17.7,46.1,4.65],[10.7,45.7,4.49],[3.5,45.0,4.09],[0.5,43.9,3.77],
  [-6.7,39.1,3.02],[-13.8,30.7,2.28],[-20.4,19.3,1.22],[-26.6,8.3,0.22],[-28.3,5.3,0.05],[-31.5,-1.8,0.0],[-36,-12,-0.3],[-42,-26,-0.8],[-50,-45,-1.5],[-58,-64,-2.2]];
// 2D 도구
const nrm2 = (a, b) => { const dx = b[0]-a[0], dz = b[1]-a[1], l = Math.hypot(dx, dz) || 1; return [dz/l, -dx/l] };   // 동→서 진행에서 바깥(도로 쪽)
function offset(L, d) {   // L=[[x,z,y]..], d: 수 또는 (i)=>수, 바깥(+) 방향
  return L.map((p, i) => { const a = L[Math.max(0, i-1)], b = L[Math.min(L.length-1, i+1)];
    let n0 = i > 0 ? nrm2(L[i-1], p) : null, n1 = i < L.length-1 ? nrm2(p, L[i+1]) : null; const n = n0 && n1 ? [(n0[0]+n1[0])/2, (n0[1]+n1[1])/2] : (n0 || n1);
    const k = Math.hypot(...n) || 1, c = n0 && n1 ? Math.max(.6, (n0[0]*n1[0]+n0[1]*n1[1]+1)/2) ** .5 : 1, dd = (typeof d === 'function' ? d(i, p) : d) / c;
    return [p[0] + n[0]/k*dd, p[1] + n[1]/k*dd, p[2]] });
}
// 보도 안쪽 선 I: 남쪽 직선부(x ≥ 10.7) 는 z = 41.0(썬큰 · 계단 끝), 곡선부는 폭 3 m
const I = offset(E, (i, p) => -(p[0] >= 10.7 ? p[1]-41.0 : p[0] > 0 ? 3.4 : 3.0)).map((p, i) => E[i][0] >= 10.7 ? [E[i][0], 41.0, p[2]] : p);
// I 를 z 로 찾기(서쪽 곡선부 x<11: z 가 단조 감소)
const IW = I.filter(p => p[0] < 11);
function atZ(z) { for (let i = 0; i < IW.length-1; i++) { const a = IW[i], b = IW[i+1]; if ((a[1]-z)*(b[1]-z) <= 0) { const t = (z-a[1])/((b[1]-a[1]) || 1e-9); return [a[0]+(b[0]-a[0])*t, z, a[2]+(b[2]-a[2])*t] } } return null }
function between(L, z0, z1) { return L.filter(p => p[1] > Math.min(z0, z1) && p[1] < Math.max(z0, z1)) }

export function addSite(g, MATS) {
  Object.assign(MATS, {
    siteAsph: { c: '#4b4c4f', r: .92, tex: 'mortar' }, siteWalk: { c: '#b3ada3', r: .78, tex: 'slab' }, siteStone: { c: '#c8c1b5', r: .62, tex: 'slab' },
    siteCurb: { c: '#a19d96', r: .7 }, siteGreen: { c: '#6d7b46', r: .96 }, siteConc: { c: '#aaa8a2', r: .85, tex: 'mortar' }, siteLine: { c: '#e7e3da', r: .6 },
    siteLineY: { c: '#d9a92e', r: .6 }, siteNbr: { c: '#d8d3ca', r: .9 }, siteNbrD: { c: '#b9b2a8', r: .9 }, siteGlazing: { c: '#46525c', r: .12, m: .45, two: 1 },
    siteLeaf: { c: '#5d6f3e', r: .95, two: 1 }, siteWellF: { c: '#9e9b95', r: .8, tex: 'mortar' }, siteStair: { c: '#bdb6aa', r: .65, tex: 'slab' } });
  const t0 = Object.values(g.parts).reduce((s, p) => s + p.idx.length/3, 0);
  // ── 다각형(귀 자르기, 가장 큰 법선 축을 버려 2D 로) ──
  function tri(pts) {
    let n = [0,0,0]; for (let i = 0; i < pts.length; i++) { const a = pts[i], b = pts[(i+1)%pts.length]; n[0] += (a[1]-b[1])*(a[2]+b[2]); n[1] += (a[2]-b[2])*(a[0]+b[0]); n[2] += (a[0]-b[0])*(a[1]+b[1]) }
    const ax = n.map(Math.abs), k = ax[0] > ax[1] && ax[0] > ax[2] ? 0 : ax[1] > ax[2] ? 1 : 2, [u, v] = [[1,2],[2,0],[0,1]][k], s = Math.sign(n[k]) || 1;
    const P = pts.map(p => [p[u], p[v]]), idx = pts.map((_, i) => i), T = [];
    const cr = (a, b, c) => ((P[b][0]-P[a][0])*(P[c][1]-P[a][1]) - (P[b][1]-P[a][1])*(P[c][0]-P[a][0])) * s;
    let guard = 0; while (idx.length > 3 && guard++ < 5000) { let cut = false;
      for (let i = 0; i < idx.length; i++) { const a = idx[(i+idx.length-1)%idx.length], b = idx[i], c = idx[(i+1)%idx.length]; if (cr(a, b, c) <= 1e-9) continue;
        let inside = false; for (const q of idx) { if (q === a || q === b || q === c) continue; if (cr(a, b, q) >= 0 && cr(b, c, q) >= 0 && cr(c, a, q) >= 0) { inside = true; break } }
        if (!inside) { T.push([a, b, c]); idx.splice(i, 1); cut = true; break } }
      if (!cut) { for (let i = 1; i < idx.length-1; i++) T.push([idx[0], idx[i], idx[i+1]]); idx.length = 0 } }
    if (idx.length === 3) T.push([idx[0], idx[1], idx[2]]);
    if (process.env.SITE_DEBUG) { const ar = (a, b, c) => Math.abs((P[b][0]-P[a][0])*(P[c][1]-P[a][1]) - (P[b][1]-P[a][1])*(P[c][0]-P[a][0]))/2; let A = 0; for (let i = 0; i < P.length; i++) { const a = P[i], b = P[(i+1)%P.length]; A += a[0]*b[1]-b[0]*a[1] } A = Math.abs(A)/2; const S = T.reduce((s, t) => s + ar(...t), 0); if (Math.abs(S-A) > .01*A+.01) console.warn('tri mismatch', A.toFixed(2), S.toFixed(2), JSON.stringify(pts.map(p => p.map(v => +v.toFixed(1))))) }
    return T;
  }
  // 거의 수평인 면은 위(+Y)를 보게 감김을 맞춘다
  const emit = (m, pts, T, o) => { let ny = 0, nn = 0; for (const t of T) { const a = pts[t[0]], b = pts[t[1]], c = pts[t[2]], u = [b[0]-a[0], b[1]-a[1], b[2]-a[2]], v = [c[0]-a[0], c[1]-a[1], c[2]-a[2]]; const n = [u[1]*v[2]-u[2]*v[1], u[2]*v[0]-u[0]*v[2], u[0]*v[1]-u[1]*v[0]]; ny += n[1]; nn += Math.hypot(...n) }
    if (nn > 0 && ny < -.3*nn) T = T.map(t => [t[0], t[2], t[1]]); g.poly(m, pts, T, o) };
  const pg = (m, pts, o = {}) => { if (pts.length < 3) return; const T = tri(pts); if (T.length) emit(m, pts, T, { dens: 1.2, ...o }) };
  const P3 = (x, z, y) => [x, y, z];
  // 띠: 두 선(같은 꼭짓점 수) 사이 사각형 묶음, ya/yb: 꼭짓점 높이
  function band(m, A, B, o = {}) { const pts = [...A, ...B], T = [], n = A.length; for (let i = 0; i < n-1; i++) T.push([i, i+1, n+i+1], [i, n+i+1, n+i]); emit(m, pts, T, { dens: 1, ...o }) }
  // 수직 벽: (x1,z1)-(x2,z2), 아래 · 위 높이(양끝)
  const wall = (m, x1, z1, x2, z2, b1, t1, b2, t2, o = {}) => { if (Math.max(t1-b1, t2-b2) < .02) return; pg(m, [P3(x1,z1,b1), P3(x2,z2,b2), P3(x2,z2,t2), P3(x1,z1,t1)], { dens: 1.5, two: true, ...o }) };
  const rail = (x1, z1, y1, x2, z2, y2, h = 1.1) => g.quad('glass', [x1, y1, z1], [x2-x1, y2-y1, z2-z1], [0, h, 0], { unlit: true, two: true });
  const box = (m, x0, x1, z0, z1, y0, y1) => g.box(m, [(x0+x1)/2, (y0+y1)/2, (z0+z1)/2], [x1-x0, y1-y0, z1-z0], { dens: .5, skip: 'y-' });

  // ══ 1. 소파로: 보도 · 연석 · 차도 · 건너편 보도 · 건너편 땅 ══
  const Ew = E.filter(p => p[0] <= 72.01), Ee = E.filter(p => p[0] >= 104);                 // x 72..104 은 skp 남동 지면(램프 입구)이 맡음
  const Iw = I.filter(p => p[0] <= 72.01);
  band('siteWalk', Iw.map(p => P3(p[0], p[1], p[2]+.02)), Ew.map(p => P3(p[0], p[1], p[2]+.02)), { dens: 1.5 });
  { const Ie = offset(Ee, -3); band('siteWalk', Ie.map(p => P3(p[0], p[1], p[2]+.02)), Ee.map(p => P3(p[0], p[1], p[2]+.02))) }
  const R1 = offset(E, 14.5), R2 = offset(E, 17.5), R3 = offset(E, 42), Rc1 = offset(E, 7.1), Rc2 = offset(E, 7.4);
  band('siteAsph', E.map(p => P3(p[0], p[1], p[2]-.13)), R1.map(p => P3(p[0], p[1], p[2]-.13)), { dens: .6 });
  band('siteLineY', Rc1.map(p => P3(p[0], p[1], p[2]-.12)), Rc2.map(p => P3(p[0], p[1], p[2]-.12)), { dens: .3, min: 2 });
  band('siteWalk', R1.map(p => P3(p[0], p[1], p[2]+.02)), R2.map(p => P3(p[0], p[1], p[2]+.02)), { dens: .5 });
  band('siteNbrD', R2.map(p => P3(p[0], p[1], p[2]+.02)), R3.map(p => P3(p[0], p[1], p[2]-2.5)), { dens: .25 });          // 건너편: 남산동 쪽으로 내려감(A-032)
  for (const L of [E, R1]) band('siteCurb', L.map(p => P3(p[0], p[1], p[2]-.13)), L.map(p => P3(p[0], p[1], p[2]+.02)), { dens: .8 });

  // ══ 2. 남측 전면: GL±0 테라스(P0) · 계단 · 썬큰 ══
  const zS = 36.9, zI = 41.0;
  // P0 = 남서 모서리 GL±0 판(+67.60, A-021): 건물 서면(x 0) · 남면(z 36.9) · 계단 시작선 · 보도 안쪽선 I
  const cW = [...IW.filter(p => p[0] < 10.7 && p[1] > 33.05)].map(p => P3(p[0], p[1], W0)), c33 = atZ(33);
  pg('siteStone', [P3(TERR_X, 29.5, W0), P3(0, 29.5, W0), P3(0, zS, W0), P3(24.4, zS, W0), P3(24.4, 39.2, W0), P3(10.7, 39.2, W0), P3(10.7, zI, W0), ...cW, P3(c33[0], 33, W0), P3(TERR_X, 33, W0)], { dens: 2 });
  // P0 바깥 옹벽(보도 쪽) + 유리 난간
  { const L = [[10.7, zI, 4.49], ...IW.filter(p => p[0] < 10.7 && p[1] > 33.05).map(p => [p[0], p[1], p[2]]), [c33[0], 33, c33[2]]];
    for (let i = 0; i < L.length-1; i++) { const a = L[i], b = L[i+1]; wall('siteConc', a[0], a[1], b[0], b[1], a[2], W0+.15, b[2], W0+.15); rail(a[0], a[1], W0+.15, b[0], b[1], W0+.15, 1.0) } }
  // 남측 계단 4단(x 10.7..24.4, z 39.2..41.0): GL±0 → 보도
  const sideY = x => { for (let i = 0; i < Ew.length-1; i++) { const a = Ew[i], b = Ew[i+1]; if ((a[0]-x)*(b[0]-x) <= 0) return a[2]+(b[2]-a[2])*(x-a[0])/((b[0]-a[0]) || 1) } return 4.7 };
  function steps(x0, x1, za, zb, n) {   // za(위, GL±0) → zb(아래, 보도) 쪽으로 내려감
    const y0 = sideY(x0)+.02, y1 = sideY(x1)+.02, d = (zb-za)/n;
    for (let i = 0; i < n; i++) { const t = (i+1)/n, z = za+d*i, ya0 = W0-(W0-y0)*t, ya1 = W0-(W0-y1)*t, yp0 = W0-(W0-y0)*i/n, yp1 = W0-(W0-y1)*i/n;
      g.quad('siteStair', [x0, yp0, z], [x1-x0, yp1-yp0, 0], [0, ya0-yp0, 0], { dens: 2 });   // 챌면
      pg('siteStair', [P3(x0, z, ya0), P3(x1, z, ya1), P3(x1, z+d, ya1), P3(x0, z+d, ya0)], { dens: 2 }) }
    wall('siteConc', x0, za, x0, zb, y0, W0, y0, W0); }
  steps(10.7, 24.4, 39.2, zI, 4);
  // 동쪽 GL±0 테라스(x 55.96..72) + 3단(A-433 평면-2, GL-450)
  pg('siteStone', [P3(55.96, zS, W0), P3(72, zS, W0), P3(72, 39.5, W0), P3(55.96, 39.5, W0)], { dens: 1.5 });
  steps(55.96, 72, 39.5, zI, 3);
  // 썬큰계단 우물(A-425~428): 열린 곳 z 36.9..39.28, 계단 띠 z 39.28..40.88, 바닥 GL-12.9
  const X0w = 24.4, X1w = 55.96, Yb = -7.5, zA = 39.28, zB = 40.88;
  pg('siteWellF', [P3(X0w, zS, Yb), P3(X1w, zS, Yb), P3(X1w, zI, Yb), P3(X0w, zI, Yb)], { dens: .8 });
  wall('siteConc', X0w, zS, X1w, zS, Yb, 0, Yb, 0, { dens: .8 });                                         // 북벽(건물 지하1층 벽 아래)
  wall('siteConc', 49.9, zS, X1w, zS, 0, W0, 0, W0);                                                        // x>50 은 context 가 지하1층 남벽을 안 그림
  wall('siteConc', X0w, zI, X1w, zI, Yb, sideY(X0w)+.15, Yb, sideY(X1w)+.15, { dens: .8 });                // 남벽(보도 밑)
  wall('siteConc', X0w, zS, X0w, zI, Yb, W0, Yb, W0); wall('siteConc', X1w, zS, X1w, zI, Yb, W0, Yb, W0);
  pg('siteStone', [P3(X0w, zI, sideY(X0w)+.15), P3(X1w, zI, sideY(X1w)+.15), P3(X1w, zI+.25, sideY(X1w)+.15), P3(X0w, zI+.25, sideY(X0w)+.15)], { dens: 1 });   // 갓돌
  rail(X0w, zI+.1, sideY(X0w)+.15, X1w, zI+.1, sideY(X1w)+.15, 1.2);
  // 계단 단면 윤곽(서쪽으로 내려감): [x, y] 꺾점 — A-428
  const prof = [[X1w, W0], [53.1, W0], [47.7, 3.09], [45.2, 3.09], [41.5, .695], [38.3, .695], [35.4, -1.696], [32.9, -1.696], [28.3, -4.175], [26.3, -4.175], [X0w, -5.33]];
  for (let i = 0; i < prof.length-1; i++) { const [xa, ya] = prof[i], [xb, yb] = prof[i+1];
    if (Math.abs(ya-yb) < .01) pg('siteStair', [P3(xa, zA, ya), P3(xb, zA, yb), P3(xb, zB, yb), P3(xa, zB, ya)], { dens: 2 });
    else { const n = Math.max(2, Math.round(Math.abs(ya-yb)/.17)), dx = (xb-xa)/n, dy = (yb-ya)/n;
      for (let k = 0; k < n; k++) { const x = xa+dx*k, y = ya+dy*k; g.quad('siteStair', [x, y+dy, zA], [0, -dy, 0], [0, 0, zB-zA], { dens: 2, two: true }); pg('siteStair', [P3(x, zA, y+dy), P3(x+dx, zA, y+dy), P3(x+dx, zB, y+dy), P3(x, zB, y+dy)], { dens: 2 }) } }
    rail(xa, zA, ya, xb, zA, yb, 1.1) }
  // 계단 밑 옆면(우물 쪽) · 계단 띠 남쪽 틈 채움
  pg('siteConc', [...prof.map(([x, y]) => P3(x, zA, y)), P3(X0w, zA, Yb), P3(X1w, zA, Yb)], { dens: .8, two: true });
  pg('siteConc', [P3(X0w, zB, Yb), P3(X1w, zB, Yb), P3(X1w, zI, Yb), P3(X0w, zI, Yb)], { dens: .3 });
  // 우물 위 남측 보도 쪽 가장자리 · 건물 쪽 끝(x 24.4 서쪽, 55.96 동쪽) GL±0 바닥과 이어짐

  // ══ 3. 서측 숲속마당(EL 62.50) · 남서 계단식 테라스 ══
  const bands = [[29.5, 33, 5.39], [27.5, 29.5, 4.5], [24.5, 27.5, 3.9], [21.5, 24.5, 3.1], [18.0, 21.5, 2.2], [16.3, 18.0, .5]];   // [z북, z남, Y]
  for (const [za, zb, y] of bands) {
    if (y !== W0) pg('siteStone', [P3(TERR_X, za, y), P3(0, za, y), P3(0, zb, y), P3(TERR_X, zb, y)], { dens: 1.5 });
    const ia = atZ(za), ib = atZ(zb), mid = between(IW, za, zb).sort((a, b) => b[1]-a[1]);
    pg('siteGreen', [P3(TERR_X, za, y), P3(TERR_X, zb, y), P3(ib[0], zb, ib[2]+.15), ...mid.map(p => P3(p[0], p[1], p[2]+.15)), P3(ia[0], za, ia[2]+.15)], { dens: .8 });   // 서쪽 비탈 식재
    // 북쪽 옹벽(아래 단과의 차) — 테라스 부분 + 비탈 부분(삼각)
    const yN = bands.find(b => b[1] === za)?.[2] ?? .3;
    wall('siteConc', TERR_X, za, 0, za, yN, y+.05, yN, y+.05);
    pg('siteConc', [P3(TERR_X, za, yN), P3(TERR_X, za, y+.05), P3(ia[0], za, ia[2]+.15)], { dens: 1, two: true });
    rail(TERR_X, za, y+.05, 0, za, y+.05, 1.0);
  }
  // 숲속마당: 건물 서면(x 0) ~ 보도 I, 북쪽은 대지경계(동랑예술원 쪽)
  const zC = 16.3, iC = atZ(zC), BN = [[15, -8.7], [2.3, -8.7]], iN = atZ(-3.0);
  const courtW = IW.filter(p => p[1] < zC && p[1] > -3.0).sort((a, b) => b[1]-a[1]);
  pg('siteStone', [P3(0, zC, .3), P3(0, -.25, .3), P3(14.9, -.25, .3), P3(14.9, -8.7, .3), P3(2.3, -8.7, .3), P3(iN[0], -3.0, iN[2]+.15), ...courtW.reverse().map(p => P3(p[0], p[1], p[2]+.15)), P3(iC[0], zC, iC[2]+.15)], { dens: 1.5 });
  // 숲속마당 북쪽 옹벽: x=15(GL±0 띠와) · 대지경계(이웃 대지 GL±0 → 길 쪽 0)
  wall('siteConc', 14.9, -4.5, 14.9, -8.7, .3, W0, .3, W0);
  wall('siteConc', 14.9, -8.7, 2.3, -8.7, .3, W0, .3, W0);
  wall('siteConc', 2.3, -8.7, -12, -6.1, .3, W0, .3, W0);
  { const a = -12, za = -6.1; wall('siteConc', a, za, iN[0], -3.0, .3, W0, iN[2]+.15, iN[2]+.6) }
  // 숲속마당 화단 몇 개(낮은 식재대) — 테라스 옆
  for (const [x0, x1, z0, z1] of [[-6.6, -4.6, 1.5, 7.5], [-13.1, -11.2, 1.6, 7.5]]) { box('siteConc', x0, x1, z0, z1, .3, .75); }

  // ══ 4. 북 · 동 · 이웃 ══
  // 북쪽 GL±0 판들(A-032 GL±0)
  pg('siteWalk', [P3(14.9, -4.5, W0), P3(27.5, -4.5, W0), P3(27.5, -2.97, W0), P3(33, -2.97, W0), P3(33, -.25, W0), P3(47, -.25, W0), P3(47, -21.7, W0), P3(104, -21.7, W0), P3(104, -64, W0), P3(14.9, -64, W0)], { dens: .4 });
  // 동쪽 바닥 밑깔개(skp 동측 지면 틈 메움, 램프 밖)
  pg('siteWalk', [P3(88.35, -21.7, W0-.03), P3(104, -21.7, W0-.03), P3(104, 17, W0-.03), P3(88.35, 17, W0-.03)], { dens: .3 });
  pg('siteWalk', [P3(47, -21.7, W0-.03), P3(88.35, -21.7, W0-.03), P3(88.35, 21.5, W0-.03), P3(48, 21.5, W0-.03), P3(48, -.25, W0-.03), P3(47, -.25, W0-.03)], { dens: .3 });   // 동쪽 중정 밑깔개
  pg('siteWalk', [P3(100, 17, W0-.03), P3(104, 17, W0-.03), P3(104, 46.1, 5.02), P3(100, 46.1, 5.0)], { dens: .3 });
  // 북서 이웃 땅: 대지경계에서 GL±0, 길 쪽으로 내려감
  const iNW = IW.filter(p => p[1] < -3.0).sort((a, b) => b[1]-a[1]);
  pg('siteNbrD', [P3(14.9, -8.7, W0), P3(14.9, -64, W0), P3(-12, -64, W0), P3(-12, -6.1, W0), P3(2.3, -8.7, W0)], { dens: .25 });
  pg('siteGreen', [P3(-12, -6.1, W0), P3(-12, -64, W0), ...iNW.reverse().map(p => P3(p[0], p[1], p[2]+.15)), P3(iN[0], -3.0, iN[2]+.6)], { dens: .25 });
  // 동쪽: 리라초 쪽 비탈(대지경계 x≈106 → +8.8) · 고원
  pg('siteGreen', [P3(104, -64, W0), P3(112, -64, 14.2), P3(112, 44.5, 14.2), P3(104, 44.5, W0)], { dens: .4 });
  pg('siteNbrD', [P3(112, -64, 14.2), P3(150, -64, 14.2), P3(150, 44.5, 14.2), P3(112, 44.5, 14.2)], { dens: .25 });
  wall('siteConc', 104, 44.5, 112, 44.5, 5.1, W0, 5.1, 14.2, { dens: .4 });
  wall('siteConc', 112, 44.5, 150, 44.5, 5.1, 14.2, 5.3, 14.2, { dens: .4 });
  // 이웃 덩어리(아주 단순)
  for (const [x0, x1, z0, z1, y0, h, m] of [[10, 40, -30, -17.5, W0, 12, 'siteNbr'], [50, 72, -37, -29, W0, 9, 'siteNbr'], [-20, 2, -30, -14, W0, 15, 'siteNbrD'], [118, 140, -25, 15, 14.2, 13, 'siteNbr'],
    [-75, -54, -10, 20, -1.5, 10, 'siteNbrD'], [-5, 18, 69, 82, 2.3, 11, 'siteNbr'], [24, 44, 70, 84, 2.4, 14, 'siteNbrD'], [50, 70, 69, 80, 2.5, 9, 'siteNbr'], [78, 100, 69, 83, 2.6, 12, 'siteNbrD'], [80, 104, -45, -30, W0, 6, 'siteNbrD']])
    box(m, Math.min(x0, x1), Math.max(x0, x1), z0, z1, y0-.3, y0+h);

  // ══ 5. skp 가져오기: 동 · 남동 지면(램프 일대) · 램프 · 측벽 · 나무 · 공공보행통로 승강기 · 건물 외피 ══
  const info = JSON.parse(fs.readFileSync('data/skp_mats.json'));
  // 지붕 덮인 곳(서쪽 동 · 남쪽 띠) — 동쪽 x 47..88 · z −21.7..21.5 는 GL±0 바깥 중정(skp 조경 · A-031 · A-032)이라 skp 지면을 쓴다
  const inFoot = (x, z) => (x > -.7 && x < 48 && z > -4.65 && z < 37.35) || (x >= 48 && x < 88.35 && z > 21.5 && z < 37.35);
  const inLib = (lo, hi) => lo[0] > -1.5 && hi[0] < 25.6 && lo[2] > -1.5 && hi[2] < 25.6;          // context.mjs 가 이미 그리는 1F 범위
  const skip = /meji|s_난간|_s_석재02|Metal_Pattern|창호_손잡이|창호_인지띠/;
  let nEnv = 0, nGround = 0;
  for (const l of fs.readFileSync('data/skp_faces.jsonl', 'utf8').split('\n')) { if (!l) continue; const f = JSON.parse(l), p = f.p;
    const site = p.startsWith('/대지'), ramp = /\/1F 지상1층\/(09 주차장램프|10 램프측벽)/.test(p);
    const env = (/33 건축참고용/.test(p) && !p.startsWith('/B1')) || /^\/(RF·PH 옥상·옥탑|3F 지상3층|2F 지상2층)\/01 슬래브/.test(p);
    if (!site && !ramp && !env) continue;
    const P = f.v.map(v => [v[0]/1000+.66, v[2]/1000+5.4, 36.08-v[1]/1000]); const lo = [0,1,2].map(i => Math.min(...P.map(q => q[i]))), hi = [0,1,2].map(i => Math.max(...P.map(q => q[i])));
    let T = f.t; const cen = t => [0,1,2].map(k => (P[t[0]][k]+P[t[1]][k]+P[t[2]][k])/3);
    const area = t => { const a = P[t[0]], b = P[t[1]], c = P[t[2]], u = [b[0]-a[0], b[1]-a[1], b[2]-a[2]], v = [c[0]-a[0], c[1]-a[1], c[2]-a[2]]; return Math.hypot(u[1]*v[2]-u[2]*v[1], u[2]*v[0]-u[0]*v[2], u[0]*v[1]-u[1]*v[0])/2 };
    let m, dens = 1, unlit = false;
    if (env) { if (skip.test(f.m)) continue; if (p.startsWith('/1F') && inLib(lo, hi) && lo[1] <= 10.2) continue;   // context 와 겹침 피함
      if (/frame|난간/.test(f.m)) T = T.filter(t => area(t) > .05); if (/1F/.test(p)) T = T.filter(t => cen(t)[2] < 38.5);
      nEnv += T.length; dens = /wall|바닥|top_slab/.test(f.m) ? 1.2 : .8 }
    else if (ramp) { dens = 1.2 }
    else if (/32 공공보행통로/.test(p)) { if (/frame/.test(f.m)) T = T.filter(t => area(t) > .05); }
    else { // 대지 · 도로: 동(x>88.35, z -21.7..17) · 남동(x>72, z>17, x<100) 만, 나무는 건물 밖 어디나
      const tree = /수목/.test(f.m); if (/s_난간$|_s_난간\b/.test(f.m) && !/유리/.test(f.m)) continue;
      T = T.filter(t => { const [x, y, z] = cen(t); if (inFoot(x, z)) return false; if (tree) return true;
        return (x > 88.35 && x < 104 && z > -21.7 && z <= 17) || (x > 72 && x < 104 && z > 17 && z < 46.15) || (x > 47 && x < 88.35 && z > -21.7 && z < 21.5 && !(x < 48 && z > -.25)) }); nGround += T.length; dens = .8 }
    if (!T.length) continue;
    const glass = /glass|유리/.test(f.m);
    if (glass) { m = env || /32 공공/.test(p) ? 'siteGlazing' : 'glass'; unlit = m === 'glass' }
    else if (/수목/.test(f.m)) m = 'siteLeaf';
    else { m = 'site:' + f.m; if (!MATS[m]) { const c = info[f.m] || [200, 200, 195]; MATS[m] = { c: '#' + c.slice(0, 3).map(x => x.toString(16).padStart(2, '0')).join(''), r: .85, two: 1 } } }
    const used = [...new Set(T.flat())], map = new Map(used.map((v, i) => [v, i]));
    const big = Math.max(hi[0]-lo[0], hi[2]-lo[2], hi[1]-lo[1]);
    g.poly(m, used.map(i => P[i]), T.map(t => t.map(i => map.get(i))), { dens: Math.min(dens, 120/big), two: true, unlit });
  }
  const tris = Object.values(g.parts).reduce((s, p) => s + p.idx.length/3, 0) - t0;
  console.log('site tris', tris, 'envelope', nEnv, 'skp ground', nGround, 'charts', g.charts.length);
  return { tris };
}

// 바깥 시점(뷰어 형식)
export const SITE_VIEWS = [
  { id: 'ext_sopa', name: '소파로 건너편 보도에서 남측 정면', pos: [40, 6.4, 62], target: [36, 9.5, 36], fov: 58 },
  { id: 'ext_sunken', name: '썬큰계단 위(보도)에서 우물 내려다보기', pos: [54.5, 6.6, 43.3], target: [38, -1.5, 38.6], fov: 62 },
  { id: 'ext_court', name: '숲속마당에서 상상케이브 통창 · 지하1층 주출입구', pos: [-13, 1.9, 13.5], target: [1, 2.6, 6], fov: 62 },
  { id: 'ext_sw', name: '남서 모퉁이 소파로 곡선 보도에서 계단식 테라스', pos: [-14, 3.9, 31.5], target: [-2, 3.2, 20], fov: 62 },
  { id: 'ext_north', name: '북쪽 GL±0 에서 건물 북면', pos: [30, 7.0, -13], target: [30, 8.5, 5], fov: 60 },
];
