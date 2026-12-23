# RF 구름 조형 v3 (12-22 2차 리뷰, 참고 사진: 구 덩어리가 또렷한 아치형 구름 + 앞의 낮은 구름 좌석)
# 폭(z) ≈ 7.0 · 깊이(x) ≈ 3.0 · 높이 ≈ 4.0m, 가운데 아래 통로(바닥 폭 ≈ 2.9 · 높이 ≈ 2.1)
import bpy, sys, os
sys.path.insert(0, os.path.dirname(__file__))
out = sys.argv[sys.argv.index('--') + 1]
exec(open(os.path.join(os.path.dirname(__file__), 'clouds2.py'), encoding='utf8').read().split('# 대형 구름')[0].split('out = sys.argv')[0])
def build(name, lobes, voxel=0.03, smooth=(0.5, 5), drop=0.0, faces=60000):
    bpy.ops.wm.read_factory_settings(use_empty=True)
    objs = []
    for L in lobes:
        x, y, z = L[0], L[1] - drop, L[2]; rx, ry, rz = (L[3], L[3], L[3]) if len(L) == 4 else L[3:6]
        bpy.ops.mesh.primitive_uv_sphere_add(segments=64, ring_count=32, radius=1, location=(x, -z, y))
        o = bpy.context.active_object; o.scale = (rx, rz, ry); objs.append(o)
    bpy.ops.object.select_all(action='DESELECT')
    for o in objs: o.select_set(True)
    bpy.context.view_layer.objects.active = objs[0]; bpy.ops.object.transform_apply(scale=True); bpy.ops.object.join()
    m = bpy.context.active_object; m.name = name
    r = m.modifiers.new('remesh', 'REMESH'); r.mode = 'VOXEL'; r.voxel_size = voxel; bpy.ops.object.modifier_apply(modifier='remesh')
    s = m.modifiers.new('sm', 'SMOOTH'); s.factor, s.iterations = smooth; bpy.ops.object.modifier_apply(modifier='sm')
    bpy.ops.object.mode_set(mode='EDIT'); bpy.ops.mesh.select_all(action='SELECT')
    bpy.ops.mesh.bisect(plane_co=(0, 0, 0), plane_no=(0, 0, 1), clear_inner=True, use_fill=True)
    bpy.ops.object.mode_set(mode='OBJECT')
    n = len(m.data.polygons)
    if n > faces:
        d = m.modifiers.new('dec', 'DECIMATE'); d.ratio = faces / n; bpy.ops.object.modifier_apply(modifier='dec')
    for p in m.data.polygons: p.use_smooth = True
    xs = [v.co for v in m.data.vertices]
    bb = [[round(min(v[i] for v in xs), 2) for i in range(3)], [round(max(v[i] for v in xs), 2) for i in range(3)]]
    bpy.ops.export_scene.gltf(filepath=f'{out}/{name}.glb', export_format='GLB', export_materials='NONE')
    print('MODEL', name, len(m.data.polygons), bb)

arch = [  # 실크기: 폭 ≈ 6.8 · 깊이 ≈ 3.1 · 높이 ≈ 4.1 · 통로 높이 2.1 · 윗 덩어리 앞뒤 2줄(묵직하게)
  # 다리
  (0.0, 1.05, -2.25, 1.1), (0.5, 1.75, -2.5, 0.8), (-0.5, 1.7, -2.3, 0.8), (0.0, 2.45, -2.65, 0.8), (0.65, 0.65, -1.85, 0.6), (-0.6, 0.7, -2.75, 0.65),
  (0.05, 1.0, 2.25, 1.05), (-0.45, 1.7, 2.45, 0.8), (0.5, 1.65, 2.3, 0.78), (0.0, 2.4, 2.7, 0.75), (-0.65, 0.6, 1.9, 0.6), (0.6, 0.7, 2.8, 0.62),
  # 윗 덩어리 앞줄(x+) · 뒷줄(x-) — 아랫면 ≈ 2.1
  (0.55, 3.05, -1.55, 0.95), (0.55, 3.1, -0.3, 1.0), (0.55, 3.05, 1.0, 0.95), (0.5, 2.95, 2.0, 0.85),
  (-0.55, 3.05, -1.0, 0.95), (-0.55, 3.1, 0.35, 1.0), (-0.5, 3.0, 1.55, 0.9), (-0.5, 2.95, -2.0, 0.85),
  # 꼭대기 혹(크기 대비)
  (0.1, 3.55, -0.9, 0.6), (-0.1, 3.5, 0.9, 0.6), (0.25, 3.45, 0.2, 0.55), (0.9, 3.3, 0.4, 0.45), (-0.85, 3.25, -0.3, 0.5),
]
build('cloud_arch', arch, voxel=0.025, smooth=(0.6, 6), faces=70000)
seat = [(0, 0.25, -0.6, 0.55, 0.3, 0.55), (0.05, 0.28, 0.3, 0.62, 0.33, 0.62), (-0.1, 0.22, 1.0, 0.45, 0.26, 0.45),
        (0.3, 0.2, -0.1, 0.5, 0.24, 0.5), (-0.3, 0.2, 0.0, 0.45, 0.22, 0.45), (0.2, 0.18, -1.05, 0.38, 0.2, 0.38)]
build('cloud_seat', seat, voxel=0.02, smooth=(0.5, 5), drop=0.04, faces=30000)
