# RF 포토존 구름 「A3 큰 구름 품」(12-22, review/A_sketch/SPEC.md) — cloud_poom.py 복사본
# (이전 A′ 머리주석)
# 방식: 로브(타원체) SDF를 스무스 유니온(골 반경 0.10–0.22) → 좌석 상면 h0.45 평평하게(모서리 둥글게) → 바닥 y0 평면 컷
#       → OpenVDB 등위면 메시 → 삼각화 · 데시메이트(≈70k) → GLB(재질 없음).
# 원점 = 기준점 O(장면 x41.00, y14.36, z-22.81) 바닥, 로컬 +x = 촬영 방향(조형 축). 놓기: put(…, 41.00, RF, -22.81, yaw -3).
# blender -b -P cloud_poom.py -- <outdir>
import bpy, bmesh, sys, math, numpy as np, openvdb as vdb
out = sys.argv[sys.argv.index('--') + 1]
O = (41.60, 14.36, -22.78); YAW0 = -3.0
L = [
 ('LL arm', 41.03, 15.26, -25.31, 0.82, 0.90, 0.85, 23, 0.16),
 ('LL back', 42.09, 15.36, -24.41, 0.98, 1.00, 1.10, 11, 0.18),
 ('LC back', 42.41, 15.36, -22.94, 0.95, 1.00, 1.05, -1, 0.18),
 ('LR back', 41.88, 15.36, -21.36, 0.95, 1.00, 1.05, -15, 0.18),
 ('LR arm', 40.77, 15.14, -20.42, 0.78, 0.78, 0.80, -29, 0.16),
 ('tipL', 40.51, 14.86, -25.79, 0.50, 0.50, 0.52, 29, 0.10),
 ('tipR', 40.16, 14.76, -20.05, 0.44, 0.40, 0.46, -35, 0.10),
 ('U1 top', 41.97, 16.24, -24.16, 0.62, 0.62, 0.64, 11, 0.12),
 ('U1b', 41.52, 15.86, -25.04, 0.55, 0.55, 0.57, 21, 0.10),
 ('U2 notch', 42.47, 16.06, -23.18, 0.48, 0.45, 0.62, -1, 0.10),
 ('U3', 42.12, 16.16, -22.20, 0.60, 0.60, 0.62, -9, 0.12),
 ('U6', 41.98, 15.91, -21.51, 0.45, 0.45, 0.47, -13, 0.09),
 ('U4', 41.66, 16.08, -21.02, 0.52, 0.52, 0.54, -19, 0.10),
 ('U5', 40.93, 15.78, -20.46, 0.38, 0.38, 0.40, -27, 0.08),
 ('base', 42.05, 14.68, -22.76, 1.00, 0.40, 2.20, -3, 0.18),
 ('baseL', 41.21, 14.66, -24.90, 0.80, 0.38, 1.00, 22, 0.15),
 ('baseR', 40.99, 14.66, -20.71, 0.80, 0.38, 1.00, -28, 0.15),
 ('B1', 42.90, 15.41, -23.76, 0.60, 0.68, 0.65, 5, 0.10),
 ('B2', 42.75, 15.36, -21.87, 0.60, 0.66, 0.66, -9, 0.10),
 ('Bfill', 42.65, 14.91, -22.73, 0.62, 0.55, 1.80, -3, 0.18),
]
SEAT = ('SEAT', 40.73, 14.56, -22.48, 0.50, 0.36, 0.85, -7, 0.10)
SEAT_H = 0.45
VOX = 0.018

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
hi = np.array([max(c[0] + max(r) for c, r, _, _ in lob) + 0.1, 2.55, max(c[2] + max(r) for c, r, _, _ in lob) + 0.1])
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
# 바닥면적(대략, 정점 xz 볼록 아님 → 격자 투영)
import collections
occ=set((int(np.floor(x/0.05)),int(np.floor(z/0.05))) for x,z in zip(co[:,0],-co[:,1]))
print('FOOT approx m2', round(len(occ)*0.0025,2), '(shell projection)')
bpy.ops.export_scene.gltf(filepath=f'{out}/cloud_poomA3.glb', export_format='GLB', export_materials='NONE', use_selection=True)
print('MODEL cloud_poomA3', n1)
