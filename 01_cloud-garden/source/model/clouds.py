# 구름 조형 · 캐노피 모델(12-22, 참고: 43P 고해상 2장) — 메타볼 타원체를 녹여 붙여 매끈한 큰 덩어리로.
# blender -b -P clouds.py -- <outdir>
# 정의 좌표는 장면 기준 (x, y 위, z) → 블렌더 (x, -z, y) 로 바꿔 넣음. 원점 = 바닥 가운데(캐노피는 밑면 가운데).
import bpy, sys, math, json, random
out = sys.argv[sys.argv.index('--') + 1]
def clear():
    bpy.ops.wm.read_factory_settings(use_empty=True)
def build(name, lobes, res=0.045, thr=0.3, floor_cut=None, faces=60000, drop=0.0, shrink=0.78):
    clear()
    lobes = [(x, y - drop, z, rx, ry, rz) for (x, y, z, rx, ry, rz) in lobes]
    mb = bpy.data.metaballs.new(name); mb.resolution = res; mb.render_resolution = res; mb.threshold = thr
    o = bpy.data.objects.new(name, mb); bpy.context.scene.collection.objects.link(o)
    K = 1 / shrink
    for (x, y, z, rx, ry, rz) in lobes:
        rx, ry, rz = rx * K, ry * K, rz * K
        e = mb.elements.new(type='ELLIPSOID'); e.co = (x, -z, y); r = max(rx, ry, rz); e.radius = r
        e.size_x = rx / r; e.size_y = rz / r; e.size_z = ry / r
    bpy.context.view_layer.update()
    dg = bpy.context.evaluated_depsgraph_get()
    me = bpy.data.meshes.new_from_object(o.evaluated_get(dg)); m = bpy.data.objects.new(name + '_mesh', me)
    bpy.context.scene.collection.objects.link(m); bpy.data.objects.remove(o)
    bpy.context.view_layer.objects.active = m; m.select_set(True)
    if floor_cut is not None:   # 바닥 아래 잘라 냄(바닥에 넓게 앉게)
        bpy.ops.object.mode_set(mode='EDIT'); bpy.ops.mesh.select_all(action='SELECT')
        bpy.ops.mesh.bisect(plane_co=(0, 0, floor_cut), plane_no=(0, 0, 1), clear_inner=True, use_fill=True)
        bpy.ops.object.mode_set(mode='OBJECT')
    n = len(me.polygons)
    if n > faces:
        d = m.modifiers.new('dec', 'DECIMATE'); d.ratio = faces / n; bpy.ops.object.modifier_apply(modifier='dec')
    for p in m.data.polygons: p.use_smooth = True
    xs = [v.co for v in m.data.vertices]
    bb = [[round(min(v[i] for v in xs), 2) for i in range(3)], [round(max(v[i] for v in xs), 2) for i in range(3)]]
    bpy.ops.export_scene.gltf(filepath=f'{out}/{name}.glb', export_format='GLB', export_normals=True, export_materials='NONE')
    print('MODEL', name, len(m.data.polygons), 'bbox(blender)', bb)

# (RF 구름 조형은 clouds2.py 로 옮김 — 구 합집합 방식)

# ── 3F 구름 캐노피(참고 1 · 2 앞): 도톰한 구름 방석, 두께 ≈ 0.55, 윗면 볼록 · 밑면 얕게 볼록. 원점 = 밑면 가운데 ──
def canopy(name, seed, size):
    # 리뷰 반영: 가장자리 얇게(≈0.25) · 가운데 두껍게(≈0.7), 윗면에 반구 lobe 5~6개로 몽글하게, 밑면은 얕게 둥근 평면
    random.seed(seed); L = [(0, 0.3, 0, size * 0.34, 0.24, size * 0.34)]
    n = 6
    for k in range(n):
        a = k / n * 2 * math.pi + random.uniform(-0.25, 0.25); d = size * random.uniform(0.27, 0.33); r = size * random.uniform(0.2, 0.25)
        L.append((math.cos(a) * d, 0.28, math.sin(a) * d, r, 0.23, r))
    for k in range(6):   # 윗면 lobe
        a = k / 6 * 2 * math.pi + random.uniform(-0.3, 0.3); d = size * random.uniform(0.05, 0.24); r = size * random.uniform(0.15, 0.2)
        L.append((math.cos(a) * d, 0.45 + random.uniform(0, 0.08), math.sin(a) * d, r, r * 0.75, r))
    L.append((0, 0.52, 0, size * 0.2, 0.26, size * 0.2))
    build(name, L, res=0.025, floor_cut=0.02, faces=26000)
canopy('canopy_a', 1, 2.8); canopy('canopy_b', 2, 3.4); canopy('canopy_c', 3, 2.3)
