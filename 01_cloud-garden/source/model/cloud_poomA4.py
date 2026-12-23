# RF 포토존 구름 「A4 큰 덩어리 구름」(12-22) — 승인 이미지 03_포토존A_v3.png 기준 재모델링.
# A3(작은 방울 많음 · 깊은 골) → 큰 매끈한 타원체 8개 + 중간 3개, 스무스 유니온 k 0.18–0.30(부드러운 골).
# 파이프라인: 타원체 SDF → smooth-min → 좌석 상면 0.45 평평 → 바닥 y0 컷 → OpenVDB 등위면 → 데시메이트 → GLB(재질 없음).
# 로컬 좌표(x, y-up, z): 원점 = 장면 (41.60, RF 14.36, -22.78) 바닥, -x = 촬영자 쪽(앞), +x = 뒤, z = 폭(-z = 앞에서 봐서 왼쪽).
# 놓기: put(…, 41.60, RF, -22.78, yaw -3) (cg_photo_A.js). Blender (x, -z, y).
# blender -b -P cloud_poomA4.py -- <outdir>
import bpy, bmesh, sys, math, numpy as np, openvdb as vdb
out = sys.argv[sys.argv.index('--') + 1]
# name, (x, y, z) centre, (rx, ry, rz) radii, yaw(deg, about y), k(blend)
L = [
 # 아래 단 — 큰 덩어리. 평면은 완만한 C(양 팔이 앞으로), 바닥 쪽은 안으로 말림(중심 높음, 바닥 컷은 적도 아래)
 ('L arm',   (-0.62, 0.72, -2.50), (0.84, 0.82, 0.84),  15, 0.26),
 ('L mid',   (-0.12, 0.94, -1.50), (1.00, 1.00, 0.98),   0, 0.26),
 ('C back',  ( 0.55, 0.98, -0.05), (1.12, 1.02, 1.22),   0, 0.26),
 ('R mid',   (-0.22, 0.92,  1.30), (1.00, 0.98, 1.00),   0, 0.26),
 ('R arm',   (-0.66, 0.84,  2.30), (0.88, 0.90, 0.92), -15, 0.26),
 ('back L',  ( 1.00, 0.86, -1.62), (0.80, 0.86, 0.92),   0, 0.24),
 ('back R',  ( 0.98, 0.84,  1.32), (0.80, 0.82, 0.96),   0, 0.24),
 ('base',    ( 0.25, 0.50,  0.00), (1.05, 0.55, 2.35),   0, 0.24),
 # 위 단 — 큰 돔(가운데가 최고점)
 ('top C',   ( 0.10, 1.60, -0.30), (1.04, 0.92, 1.04),   0, 0.26),
 ('up L',    ( 0.14, 1.50, -1.80), (0.74, 0.58, 0.74),   0, 0.22),
 ('up R',    (-0.12, 1.56,  1.26), (0.80, 0.66, 0.82),   0, 0.22),
 # 실루엣 중간 덩어리
 ('back top',( 0.90, 1.52,  0.66), (0.70, 0.60, 0.76),   0, 0.20),
]
SEATS = [((-1.20, 0.24, -0.14), (0.50, 0.30, 0.46)), ((-1.14, 0.24, 0.30), (0.50, 0.30, 0.44))]
SEAT = ('SEAT', (-1.17, 0.24, 0.08), (0.5, 0.3, 0.7), 0, 0.12)
SEAT_H = 0.45
VOX = 0.018
HMAX = 2.50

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

allL = L + [SEAT]
lo = np.array([min(c[0] - max(r) for _, c, r, _, _ in allL) - 0.15, -0.05, min(c[2] - max(r) for _, c, r, _, _ in allL) - 0.15])
hi = np.array([max(c[0] + max(r) for _, c, r, _, _ in allL) + 0.15, HMAX + 0.15, max(c[2] + max(r) for _, c, r, _, _ in allL) + 0.15])
n = np.ceil((hi - lo) / VOX).astype(int) + 1
xs = [lo[i] + np.arange(n[i], dtype=np.float32) * VOX for i in range(3)]
X, Y, Z = np.meshgrid(*xs, indexing='ij'); P = (X, Y, Z)
print('GRID', n, n.prod())
order = sorted(range(len(L)), key=lambda i: -np.prod(L[i][2]))
d = None
for i in order:
    _, c, r, phi, k = L[i]; e = ell_sdf(P, c, r, phi)
    d = e if d is None else smin(d, e, k)
_, c, r, phi, k = SEAT
s = smin(ell_sdf(P, *SEATS[0], 0), ell_sdf(P, *SEATS[1], 0), 0.16)   # 두 덩어리 구름 좌석
s = smax(s, Y - SEAT_H, 0.08)                           # 좌석 상면 평평(모서리 둥글게)
d = smin(d, s, k)
d = np.maximum(d, -Y)                                     # 바닥 컷
g = vdb.FloatGrid(1.0); g.copyFromArray(d.astype(np.float32))
pts, tris, quads = g.convertToPolygons(isovalue=0.0, adaptivity=0.0)
pts = pts * VOX + lo
print('ISO', pts.shape, tris.shape, quads.shape)

bpy.ops.wm.read_factory_settings(use_empty=True)
me = bpy.data.meshes.new('cloud_poomA4'); bm = bmesh.new()
V = [bm.verts.new((p[0], -p[2], p[1])) for p in pts]
for f in list(tris) + list(quads):
    try: bm.faces.new([V[j] for j in f])
    except ValueError: pass
bmesh.ops.remove_doubles(bm, verts=bm.verts, dist=1e-5)
bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
bmesh.ops.triangulate(bm, faces=bm.faces)
bm.to_mesh(me); bm.free()
m = bpy.data.objects.new('cloud_poomA4', me); bpy.context.collection.objects.link(m)
bpy.context.view_layer.objects.active = m; m.select_set(True)
n0 = len(me.polygons); TARGET = 60000
if n0 > TARGET:
    dm = m.modifiers.new('dec', 'DECIMATE'); dm.ratio = TARGET / n0; bpy.ops.object.modifier_apply(modifier='dec')
n1 = len(m.data.polygons); print('DECIMATE', n0, '->', n1)
for p in m.data.polygons: p.use_smooth = True
co = np.array([v.co[:] for v in m.data.vertices])
x, y, z = co[:, 0], co[:, 2], -co[:, 1]
print('BOX x', x.min().round(3), x.max().round(3), '| y', y.min().round(3), y.max().round(3), '| z', z.min().round(3), z.max().round(3))
print('SIZE WxDxH (z,x,y)', (z.max() - z.min()).round(3), (x.max() - x.min()).round(3), y.max().round(3))
sc = SEAT[1]; msk = (x < -1.05) & (np.abs(z - sc[2]) < 0.4) & (y < 0.9)
print('SEAT top', y[msk].max().round(3) if msk.any() else None)
# 좌석 상면 평평 영역 폭(높이 0.43 이상인 정점의 z 범위, 좌석 앞쪽 x)
fl = (y > 0.40) & (y < 0.5) & (x < -0.95) & (np.abs(z - sc[2]) < 0.9)
print('SEAT flat z-range', z[fl].min().round(3) if fl.any() else None, z[fl].max().round(3) if fl.any() else None, 'x-range', x[fl].min().round(3) if fl.any() else None, x[fl].max().round(3) if fl.any() else None)
bpy.ops.export_scene.gltf(filepath=f'{out}/cloud_poomA4.glb', export_format='GLB', export_materials='NONE', use_selection=True)
print('MODEL cloud_poomA4', n1)
