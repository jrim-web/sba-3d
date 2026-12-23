# RF 포토존 B안 「레퍼런스형: 큰 구름 + 앞 앉는 구름」(12-22, review/B_sketch/SPEC.md)
# cloud_poom.py 파이프라인(타원체 SDF → smin 유니온 → 바닥 컷 → OpenVDB 등위면 → 데시메이트 → GLB) 복사.
# 두 메시, 각자 원점(바닥, SPEC 로컬 좌표 그대로): cloud_refB_big (O_B, yaw +16) · cloud_refB_seat (O_S, yaw +24)
# 스케치 제안 수정 반영: R7 · R8 +0.10 m (1x 세로에서 리라초 가림). 블렌드 k 작게 = 또렷한 골.
# blender -b -P cloud_refB.py -- <outdir>
import bpy, bmesh, sys, math, numpy as np, openvdb as vdb
out = sys.argv[sys.argv.index('--') + 1]
VOX = 0.012
# (이름, x, y, z, rx, ry, rz, rot°, k) — 로컬(+x 안쪽/난간, +z 사진 오른쪽, y 바닥 위)
BIG = [
 ('L1', 0.00, 0.72, -2.30, 0.95, 0.90, 0.90, 10, 0.10),
 ('L2', -0.15, 1.55, -2.62, 0.62, 0.58, 0.58, 0, 0.07),
 ('L3', 0.75, 0.85, -2.35, 0.70, 0.95, 0.70, -15, 0.09),
 ('L4', 0.15, 1.80, -2.00, 0.50, 0.42, 0.50, 0, 0.06),
 ('N1', 0.80, 1.05, -0.85, 0.70, 1.05, 0.75, 0, 0.09),
 ('N3', 0.55, 1.60, -1.55, 0.60, 0.50, 0.60, 0, 0.07),
 ('N2', -0.05, 0.22, -0.85, 0.55, 0.38, 0.60, 0, 0.08),
 ('C1', -0.10, 1.85, -1.25, 0.75, 0.55, 0.70, 5, 0.08),
 ('C2', -0.35, 1.80, -0.10, 0.80, 0.70, 0.75, 0, 0.09),
 ('C3', 0.45, 2.15, -0.55, 0.60, 0.35, 0.55, 10, 0.06),
 ('C4', 0.35, 1.85, 0.75, 0.70, 0.50, 0.65, -5, 0.07),
 ('C5', -0.85, 1.45, 0.25, 0.42, 0.40, 0.42, 0, 0.06),
 ('BK', 0.85, 1.25, 0.15, 0.65, 1.00, 0.85, 0, 0.10),
 ('R1', -0.05, 0.85, 0.55, 0.95, 0.95, 0.85, 0, 0.10),
 ('R2', 0.10, 1.20, 1.85, 0.95, 1.05, 0.85, -8, 0.10),
 ('R3', -0.25, 1.80, 1.45, 0.55, 0.42, 0.52, 0, 0.06),
 ('R4', -0.15, 1.65, 2.65, 0.50, 0.48, 0.50, 0, 0.06),
 ('R5', 0.05, 0.55, 2.75, 0.65, 0.65, 0.50, -15, 0.07),
 ('R7', 0.25, 1.25, 3.05, 0.60, 0.95, 0.50, -10, 0.08),   # +0.10
 ('R8', 0.45, 1.88, 3.00, 0.50, 0.42, 0.48, 0, 0.06),     # +0.10
 ('R6', 0.85, 1.05, 1.60, 0.70, 1.05, 0.95, 0, 0.10),
]
SEAT = [
 ('S1', 0.00, 0.22, 0.00, 0.62, 0.28, 0.78, 0, 0.07),
 ('S2', 0.05, 0.20, -0.78, 0.50, 0.27, 0.42, 10, 0.06),
 ('S3', -0.05, 0.22, 0.75, 0.55, 0.28, 0.42, -10, 0.06),
 ('S4', -0.42, 0.12, -0.40, 0.30, 0.19, 0.40, 0, 0.05),
 ('S5', -0.44, 0.11, 0.35, 0.28, 0.18, 0.42, 0, 0.05),
 ('S6', 0.38, 0.20, 0.15, 0.30, 0.24, 0.62, 0, 0.05),
]
SEAT_H = 0.48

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

def build(name, L, target, flat=None):
    lob = [((x, y, z), (rx, ry, rz), rot, k) for _, x, y, z, rx, ry, rz, rot, k in L]
    lo = np.array([min(c[0] - max(r) for c, r, _, _ in lob) - 0.08, -0.04, min(c[2] - max(r) for c, r, _, _ in lob) - 0.08])
    hi = np.array([max(c[0] + max(r) for c, r, _, _ in lob) + 0.08, max(c[1] + r[1] for c, r, _, _ in lob) + 0.06, max(c[2] + max(r) for c, r, _, _ in lob) + 0.08])
    n = np.ceil((hi - lo) / VOX).astype(int) + 1
    xs = [(lo[i] + np.arange(n[i]) * VOX).astype(np.float32) for i in range(3)]
    P = np.meshgrid(*xs, indexing='ij'); Y = P[1]
    print(name, 'GRID', n, n.prod())
    order = sorted(range(len(lob)), key=lambda i: -np.prod(lob[i][1]))
    d = None
    for i in order:
        c, r, phi, k = lob[i]; e = ell_sdf(P, c, r, phi)
        d = e if d is None else smin(d, e, k)
    if flat is not None: d = smax(d, Y - flat, 0.05)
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
    n1 = len(m.data.polygons); print(name, 'DECIMATE', n0, '->', n1, 'reduced' if n1 < n0 else 'NOT reduced')
    for p in m.data.polygons: p.use_smooth = True
    co = np.array([v.co[:] for v in m.data.vertices]); lx, ly, lz = co[:, 0], co[:, 2], -co[:, 1]
    print(name, 'BOX x', lx.min().round(3), lx.max().round(3), '| y', ly.min().round(3), ly.max().round(3), '| z', lz.min().round(3), lz.max().round(3),
          '| size', (lx.max() - lx.min()).round(3), (lz.max() - lz.min()).round(3), ly.max().round(3))
    fl = ly < 0.03
    print(name, 'FOOT x', lx[fl].min().round(3), lx[fl].max().round(3), 'z', lz[fl].min().round(3), lz[fl].max().round(3))
    np.save(f'{out}/{name}_verts.npy', np.stack([lx, ly, lz], 1).astype(np.float32))
    if flat is not None:
        msk = (np.abs(lx) < 0.3) & (np.abs(lz) < 0.4); print(name, 'SEAT top', ly[msk].max().round(3), 'min in top zone', ly[msk & (ly > 0.3)].min().round(3))
    bpy.ops.export_scene.gltf(filepath=f'{out}/{name}.glb', export_format='GLB', export_materials='NONE', use_selection=True)
    print('MODEL', name, n1)

build('cloud_refB_big', BIG, 66000)
build('cloud_refB_seat', SEAT, 20000, flat=SEAT_H)
