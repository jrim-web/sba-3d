# RF 포토존 B안 v2 (12-22) — 승인 이미지 04_포토존B_v2.png 형태: 큰 매끈한 볼륨 몇 개 + 관통 아치 + 앞 낮은 앉는 구름.
# cloud_refB.py 파이프라인 그대로(타원체 SDF → smin 유니온(k 크게 = 부드러운 골) → 아치 터널 smooth 빼기 → 바닥 컷 → OpenVDB → 데시메이트 → GLB).
# 로컬: +x 안쪽(난간/타워 쪽, 카메라에서 멀어짐), +z 사진 오른쪽, y 바닥 위. 배치는 cg_photo_B.js (big yaw +16, seat yaw +24).
# blender -b -P cloud_refB2.py -- <outdir>
import bpy, bmesh, sys, math, numpy as np, openvdb as vdb
out = sys.argv[sys.argv.index('--') + 1]
VOX = 0.014
# (이름, x, y, z, rx, ry, rz, rot°, k)
BIG = [
 # 왼쪽 덩어리
 ('LA', -0.05, 1.35, -2.75, 0.72, 0.70, 0.68, 0, 0.22),   # 맨 왼쪽 볼록
 ('LB', -0.30, 0.62, -2.20, 0.80, 0.70, 0.85, 0, 0.22),   # 왼발(앞)
 ('LC', 0.00, 1.85, -1.75, 0.78, 0.66, 0.80, 0, 0.22),    # 왼쪽 위
 ('LK', 0.60, 0.95, -2.30, 0.80, 0.95, 0.90, 0, 0.22),    # 왼쪽 뒤(뒷발)
 # 가운데(브리지 + 위 돔)
 ('CE', -0.45, 1.68, -0.35, 0.72, 0.70, 1.00, 0, 0.22),   # 앞 가운데 큰 공
 ('CD', 0.15, 1.95, -0.35, 0.80, 0.55, 0.85, 0, 0.22),    # 위 큰 돔
 ('CF', 0.00, 1.88, 0.95, 0.80, 0.62, 0.75, 0, 0.22),     # 위 돔 오른쪽
 ('CL', 0.70, 1.70, 0.20, 0.70, 0.70, 1.30, 0, 0.22),     # 뒤 가운데
 # 오른쪽 덩어리
 ('RH', -0.25, 1.55, 2.40, 0.75, 0.75, 0.75, 0, 0.22),    # 오른쪽 위 큰 공
 ('RI', -0.25, 0.62, 2.25, 0.80, 0.70, 0.85, 0, 0.22),    # 오른발(앞)
 ('RJ', 0.05, 1.00, 2.95, 0.62, 0.55, 0.50, 0, 0.22),     # 맨 오른쪽 볼록
 ('RM', 0.60, 1.05, 2.25, 0.80, 1.00, 0.90, 0, 0.22),     # 오른쪽 뒤(뒷발)
]
ARCH = (0.00, 1.10, 1.00, 0.18)   # 터널 중심 z, 반폭 rz, 높이 ry, smooth-빼기 k (x 방향으로 관통)
SEAT = [
 ('S1', 0.00, 0.20, 0.00, 0.55, 0.27, 0.65, 0, 0.15),
 ('S2', 0.05, 0.19, -0.72, 0.48, 0.26, 0.48, 0, 0.15),
 ('S3', 0.00, 0.19, 0.75, 0.46, 0.26, 0.46, 0, 0.15),
 ('F1', -0.38, 0.15, -0.35, 0.32, 0.22, 0.40, 0, 0.14),
 ('F2', -0.40, 0.15, 0.35, 0.30, 0.22, 0.40, 0, 0.14),
 ('B1', 0.35, 0.18, 0.00, 0.32, 0.24, 0.60, 0, 0.14),
]
SEAT_H = 0.47

def ell_sdf(P, c, r, phi):
    X, Y, Z = P; a = math.radians(phi)
    dx, dy, dz = X - c[0], Y - c[1], Z - c[2]
    ux = dx * math.cos(a) - dz * math.sin(a); uz = dx * math.sin(a) + dz * math.cos(a)
    qx, qy, qz = ux / r[0], dy / r[1], uz / r[2]
    k0 = np.sqrt(qx * qx + qy * qy + qz * qz)
    k1 = np.sqrt((qx / r[0]) ** 2 + (qy / r[1]) ** 2 + (qz / r[2]) ** 2) + 1e-9
    return k0 * (k0 - 1) / k1
def ell2(Y, Z, cz, rz, ry):   # 2D 타원(z,y) 근사 SDF, x 방향 무한
    qz, qy = (Z - cz) / rz, Y / ry
    k0 = np.sqrt(qz * qz + qy * qy); k1 = np.sqrt((qz / rz) ** 2 + (qy / ry) ** 2) + 1e-9
    return k0 * (k0 - 1) / k1
def smin(a, b, k):
    h = np.maximum(k - np.abs(a - b), 0) / k; return np.minimum(a, b) - h * h * k * 0.25
def smax(a, b, k): return -smin(-a, -b, k)

def build(name, L, target, flat=None, arch=None):
    lob = [((x, y, z), (rx, ry, rz), rot, k) for _, x, y, z, rx, ry, rz, rot, k in L]
    lo = np.array([min(c[0] - max(r) for c, r, _, _ in lob) - 0.12, -0.04, min(c[2] - max(r) for c, r, _, _ in lob) - 0.12])
    hi = np.array([max(c[0] + max(r) for c, r, _, _ in lob) + 0.12, max(c[1] + r[1] for c, r, _, _ in lob) + 0.12, max(c[2] + max(r) for c, r, _, _ in lob) + 0.12])
    n = np.ceil((hi - lo) / VOX).astype(int) + 1
    xs = [(lo[i] + np.arange(n[i]) * VOX).astype(np.float32) for i in range(3)]
    P = np.meshgrid(*xs, indexing='ij'); Y = P[1]
    print(name, 'GRID', n, n.prod())
    order = sorted(range(len(lob)), key=lambda i: -np.prod(lob[i][1]))
    d = None
    for i in order:
        c, r, phi, k = lob[i]; e = ell_sdf(P, c, r, phi)
        d = e if d is None else smin(d, e, k)
    if arch is not None:
        cz, rz, ry, k = arch; d = smax(d, -ell2(Y, P[2], cz, rz, ry), k)
    if flat is not None: d = smax(d, Y - flat, 0.10)
    d = np.maximum(d, -Y)
    g = vdb.FloatGrid(1.0); g.copyFromArray(d.astype(np.float32))
    pts, tris, quads = g.convertToPolygons(isovalue=0.0, adaptivity=0.0)
    pts = pts * VOX + lo
    bpy.ops.wm.read_factory_settings(use_empty=True)
    me = bpy.data.meshes.new(name); bm = bmesh.new()
    V = [bm.verts.new((p[0], -p[2], p[1])) for p in pts]
    for f in list(tris) + list(quads):
        try: bm.faces.new([V[j] for j in f])
        except ValueError: pass
    bmesh.ops.remove_doubles(bm, verts=bm.verts, dist=1e-5)
    bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
    bmesh.ops.triangulate(bm, faces=bm.faces)
    bm.to_mesh(me); bm.free()
    m = bpy.data.objects.new(name, me); bpy.context.collection.objects.link(m)
    bpy.context.view_layer.objects.active = m; m.select_set(True)
    n0 = len(me.polygons)
    if n0 > target:
        dm = m.modifiers.new('dec', 'DECIMATE'); dm.ratio = target / n0; bpy.ops.object.modifier_apply(modifier='dec')
    n1 = len(m.data.polygons); print(name, 'DECIMATE', n0, '->', n1)
    for p in m.data.polygons: p.use_smooth = True
    co = np.array([v.co[:] for v in m.data.vertices]); lx, ly, lz = co[:, 0], co[:, 2], -co[:, 1]
    print(name, 'BOX x', lx.min().round(3), lx.max().round(3), '| y', ly.min().round(3), ly.max().round(3), '| z', lz.min().round(3), lz.max().round(3),
          '| size W', (lz.max() - lz.min()).round(3), 'D', (lx.max() - lx.min()).round(3), 'H', ly.max().round(3))
    np.save(f'{out}/{name}_verts.npy', np.stack([lx, ly, lz], 1).astype(np.float32))
    if arch is not None:   # 아치 개구: 중앙 단면에서 비어 있는 높이/폭
        sl = np.abs(lz - arch[0]) < 0.05; print(name, 'ARCH min y at center', ly[sl & (ly > 0.02)].min().round(3))
        lowv = ly < 0.03; inner = lz[lowv]; print(name, 'FOOT gap z', inner[inner < arch[0]].max().round(3), inner[inner > arch[0]].min().round(3))
    if flat is not None:
        msk = (np.abs(lx) < 0.3) & (np.abs(lz) < 0.4); print(name, 'SEAT top', ly[msk].max().round(3))
    bpy.ops.export_scene.gltf(filepath=f'{out}/{name}.glb', export_format='GLB', export_materials='NONE', use_selection=True)
    print('MODEL', name, n1)

build('cloud_refB2_big', BIG, 60000, arch=ARCH)
build('cloud_refB2_seat', SEAT, 16000, flat=SEAT_H)
