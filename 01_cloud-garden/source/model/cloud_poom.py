# RF 포토존 구름 「A′ 구름 품」(12-22, review/sketch/SPEC.md 추천안)
# 방식: 로브(타원체) SDF를 스무스 유니온(골 반경 0.10–0.22) → 좌석 상면 h0.45 평평하게(모서리 둥글게) → 바닥 y0 평면 컷
#       → OpenVDB 등위면 메시 → 삼각화 · 데시메이트(≈70k) → GLB(재질 없음).
# 원점 = 기준점 O(장면 x41.00, y14.36, z-22.81) 바닥, 로컬 +x = 촬영 방향(조형 축). 놓기: put(…, 41.00, RF, -22.81, yaw -3).
# blender -b -P cloud_poom.py -- <outdir>
import bpy, bmesh, sys, math, numpy as np, openvdb as vdb
out = sys.argv[sys.argv.index('--') + 1]
O = (41.00, 14.36, -22.81); YAW0 = -3.0
# SPEC 표 (이름, x, y, z, rr, ry, rt, yaw°, k=블렌드 반경 — 작게 잡아 골이 또렷하게: 큰 로브 0.11–0.14, 작은 퍼프 0.07–0.08)
L = [
 ('A1',    40.97, 15.41, -23.76, 0.80, 1.10, 0.95, 12, 0.13),
 ('A1cap', 40.78, 16.28, -24.10, 0.34, 0.30, 0.38, 18, 0.07),
 ('A2',    40.37, 15.18, -24.32, 0.58, 0.88, 0.62, 24, 0.11),
 ('A3',    39.79, 14.71, -24.55, 0.38, 0.38, 0.42, 33, 0.08),
 ('A4',    41.55, 15.26, -23.07, 0.68, 0.90, 0.95,  1, 0.14),
 ('A5',    41.30, 15.36, -22.38, 0.75, 1.02, 0.95, -9, 0.13),
 ('A6',    40.83, 15.24, -21.75, 0.62, 0.95, 0.65, -20, 0.11),
 ('A7',    40.24, 15.44, -21.42, 0.34, 0.42, 0.38, -29, 0.07),
 ('A7b',   40.26, 14.84, -21.35, 0.52, 0.52, 0.58, -30, 0.1),
 ('A8',    39.69, 14.68, -21.21, 0.38, 0.36, 0.42, -38, 0.08),
 ('base',  41.24, 14.68, -22.80, 0.75, 0.38, 1.60, -3, 0.16),
 ('base2', 40.61, 14.66, -24.11, 0.60, 0.36, 0.90, 19, 0.14),
 ('base3', 40.53, 14.66, -21.54, 0.60, 0.36, 0.90, -25, 0.14),
 # 등 뒤(난간 쪽) — 2차(12-22 사용자 요청): 매끈한 면 대신 구름 굴곡. 크기 다른 퍼프를 허리~어깨 높이에 볼록하게(아랫면이 안으로 말려 디딤 없음)
 ('backfill', 41.50, 14.90, -22.85, 0.50, 0.55, 1.45, -3, 0.20),
 ('B1',  41.98, 15.30, -23.62, 0.55, 0.62, 0.62, 10, 0.10),
 ('B2',  42.02, 15.88, -22.92, 0.45, 0.50, 0.55, 0, 0.09),
 ('B3',  41.98, 15.22, -22.18, 0.60, 0.64, 0.60, -8, 0.10),
 ('B4',  41.82, 15.78, -21.58, 0.40, 0.44, 0.44, -18, 0.08),
 ('B5',  41.92, 14.78, -22.95, 0.48, 0.42, 0.72, -3, 0.12),
 ('B6',  41.62, 16.08, -23.40, 0.38, 0.36, 0.40, 5, 0.07),
 ('B7',  41.55, 14.80, -24.45, 0.42, 0.42, 0.45, 25, 0.09),
 ('B8',  41.45, 14.85, -21.15, 0.40, 0.45, 0.42, -28, 0.09),
]
SEAT = ('SEAT', 40.43, 14.52, -22.63, 0.48, 0.36, 0.72, -7, 0.10)   # 정점 0.52 → 0.45에서 평평 컷(≈0.57×0.85 앉는 면)
SEAT_H = 0.45
VOX = 0.014

def to_local(x, z):
    dx, dz = x - O[0], z - O[2]; a = math.radians(YAW0)
    # three.js rotation.y(a): local(lx,lz) → (lx cos a + lz sin a, -lx sin a + lz cos a); 역변환
    return dx * math.cos(a) - dz * math.sin(a), dx * math.sin(a) + dz * math.cos(a)

def ell_sdf(P, c, r, phi):
    X, Y, Z = P; a = math.radians(phi)
    dx, dy, dz = X - c[0], Y - c[1], Z - c[2]
    ux = dx * math.cos(a) - dz * math.sin(a); uz = dx * math.sin(a) + dz * math.cos(a)
    qx, qy, qz = ux / r[0], dy / r[1], uz / r[2]
    k0 = np.sqrt(qx * qx + qy * qy + qz * qz)
    k1 = np.sqrt((qx / r[0]) ** 2 + (qy / r[1]) ** 2 + (qz / r[2]) ** 2) + 1e-9
    return k0 * (k0 - 1) / k1

def smin(a, b, k):
    h = np.maximum(k - np.abs(a - b), 0) / k; return np.minimum(a, b) - h * h * k * 0.25
def smax(a, b, k): return -smin(-a, -b, k)

def lobe(l):
    n, x, y, z, rr, ry, rt, yaw, k = l; lx, lz = to_local(x, z)
    return (lx, y - O[1], lz), (rr, ry, rt), yaw - YAW0, k

lob = [lobe(l) for l in L]; seat = lobe(SEAT)
lo = np.array([min(c[0] - max(r) for c, r, _, _ in lob) - 0.1, -0.05, min(c[2] - max(r) for c, r, _, _ in lob) - 0.1])
hi = np.array([max(c[0] + max(r) for c, r, _, _ in lob) + 0.1, 2.45, max(c[2] + max(r) for c, r, _, _ in lob) + 0.1])
n = np.ceil((hi - lo) / VOX).astype(int) + 1
xs = [lo[i] + np.arange(n[i], dtype=np.float32) * VOX for i in range(3)]
X, Y, Z = np.meshgrid(*xs, indexing='ij'); P = (X, Y, Z)
print('GRID', n, n.prod())
# 큰 로브부터 유니온(블렌드 반경은 두 로브 중 작은 쪽)
order = sorted(range(len(lob)), key=lambda i: -np.prod(lob[i][1]))
d = None; kprev = 1
for i in order:
    c, r, phi, k = lob[i]; e = ell_sdf(P, c, r, phi)
    d = e if d is None else smin(d, e, k); kprev = k
# 좌석: 타원체 위를 0.45에서 평평하게(모서리 r≈0.05) → 몸체와 0.14 블렌드
c, r, phi, k = seat
s = smax(ell_sdf(P, c, r, phi), Y - SEAT_H, 0.06)
d = smin(d, s, k)
d = np.maximum(d, -Y)                                   # 바닥 컷(평평한 밑면)
g = vdb.FloatGrid(1.0); g.copyFromArray(d.astype(np.float32))
pts, tris, quads = g.convertToPolygons(isovalue=0.0, adaptivity=0.0)
pts = pts * VOX + lo
print('ISO', pts.shape, tris.shape, quads.shape)

bpy.ops.wm.read_factory_settings(use_empty=True)
me = bpy.data.meshes.new('cloud_poom'); bm = bmesh.new()
V = [bm.verts.new((p[0], -p[2], p[1])) for p in pts]   # 로컬(x, y-up, z) → blender(x, -z, y)
for f in list(tris) + list(quads):
    try: bm.faces.new([V[j] for j in f])
    except ValueError: pass
bmesh.ops.remove_doubles(bm, verts=bm.verts, dist=1e-5)
bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
bmesh.ops.triangulate(bm, faces=bm.faces)
bm.to_mesh(me); bm.free()
m = bpy.data.objects.new('cloud_poom', me); bpy.context.collection.objects.link(m)
bpy.context.view_layer.objects.active = m; m.select_set(True)
n0 = len(me.polygons); TARGET = 72000
if n0 > TARGET:
    dm = m.modifiers.new('dec', 'DECIMATE'); dm.ratio = TARGET / n0; bpy.ops.object.modifier_apply(modifier='dec')
n1 = len(m.data.polygons); print('DECIMATE', n0, '->', n1, 'reduced' if n1 < n0 else 'NOT reduced')
for p in m.data.polygons: p.use_smooth = True
co = np.array([v.co[:] for v in m.data.vertices])
print('BOX local(x,y,z)', co[:, 0].min().round(3), co[:, 0].max().round(3), '| y', co[:, 2].min().round(3), co[:, 2].max().round(3), '| z', (-co[:, 1]).min().round(3), (-co[:, 1]).max().round(3))
# 좌석 상면 높이 확인(좌석 중심 ±0.15 안 최고점)
sc, _, _, _ = seat; msk = (np.abs(co[:, 0] - sc[0]) < 0.12) & (np.abs(-co[:, 1] - sc[2]) < 0.2) & (co[:, 2] < 0.8)
print('SEAT top', co[msk, 2].max().round(3) if msk.any() else None)
bpy.ops.export_scene.gltf(filepath=f'{out}/cloud_poom.glb', export_format='GLB', export_materials='NONE', use_selection=True)
print('MODEL cloud_poom', n1)
