# RF 구름 조형(12-22, 참고: 43P 고해상 2장) — 큰 구(타원체)를 합집합 → Voxel Remesh → 살짝 다듬어 「또렷한 둥근 덩어리 + 부드러운 주름」.
# blender -b -P clouds2.py -- <outdir>
# 정의 좌표: 장면 (x, y 위, z) · (rx, ry, rz) → 블렌더 (x, -z, y). 원점 = 바닥 가운데.
import bpy, sys
out = sys.argv[sys.argv.index('--') + 1]
def build(name, lobes, voxel=0.035, smooth=(0.6, 8), drop=0.0, faces=60000):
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

# 대형 구름(참고 1 가운데, 리뷰 반영): 수평으로 넓고 깊은 덩어리 — 폭(z) ≈ 11m, 깊이(x) ≈ 5.5m, 높이 ≈ 5.2m(놓을 때 0.92배)
#   바닥을 덮는 큰 다리 덩어리 + 납작한 윗 덩어리를 촘촘히 겹침, 가운데 아래 통로(폭 ≈ 3.6 · 높이 ≈ 2.6, x 방향으로 지나감)
big = [
  (0.6, 1.1, -3.9, 1.7), (-1.2, 1.0, -3.6, 1.5), (0.1, 1.0, -4.5, 1.3), (1.4, 0.8, -2.9, 1.0), (-0.3, 2.4, -3.7, 1.35),
  (-0.5, 1.15, 3.9, 1.75), (1.2, 1.0, 3.5, 1.5), (0.0, 1.0, 4.5, 1.3), (-1.4, 0.8, 2.9, 1.0), (0.3, 2.45, 3.7, 1.35),
  (0.0, 3.75, -2.5, 1.45, 1.15, 1.45), (1.25, 3.55, -1.4, 1.25, 1.0, 1.25), (-1.2, 3.6, -1.1, 1.3, 1.05, 1.3),
  (0.15, 3.9, -0.3, 1.5, 1.2, 1.5), (0.0, 3.85, 1.1, 1.5, 1.2, 1.5), (1.2, 3.55, 1.6, 1.25, 1.0, 1.25), (-1.25, 3.5, 1.9, 1.25, 1.0, 1.25), (0.0, 3.7, 2.6, 1.4, 1.1, 1.4),
  (0.45, 4.75, 0.2, 1.05, 0.85, 1.05), (-0.5, 4.55, -1.5, 0.95, 0.8, 0.95), (0.35, 4.55, 1.9, 0.95, 0.8, 0.95), (-0.6, 4.5, 0.9, 0.85, 0.7, 0.85),
]
build('cloud_big', big, voxel=0.045, smooth=(0.75, 24), drop=0.0, faces=70000)
# 작은 구름 무리(참고 1 오른쪽 뒤): 폭 ≈ 4.8m, 높이 ≈ 1.9m
small = [(0, 0.75, -1.45, 0.85), (0.1, 0.9, 0.05, 1.0), (0, 0.7, 1.5, 0.8), (0.55, 1.6, -0.55, 0.7), (-0.4, 1.6, 0.7, 0.68), (-0.85, 0.5, -0.5, 0.6)]
build('cloud_small', small, voxel=0.03, drop=0.25, smooth=(0.75, 20))
# 가장자리 라운지 구름(참고 2): 앞(-x) 낮은 덩어리 = 좌석(윗면 ≈ 0.5), 뒤(+x) 큰 덩어리 = 등받이(≈ 2.4)
lounge = [
  (-0.95, 0.24, -1.5, 0.9, 0.45, 0.9), (-1.0, 0.24, 0.15, 1.0, 0.47, 1.0), (-0.95, 0.24, 1.75, 0.85, 0.43, 0.85),
  (0.45, 0.72, -1.95, 1.0), (0.55, 0.95, -0.35, 1.2), (0.5, 0.78, 1.3, 1.05), (0.45, 0.55, 2.6, 0.78),
  (0.7, 1.85, -1.1, 0.8), (0.65, 1.8, 0.75, 0.78), (1.1, 0.45, -0.9, 0.7), (1.1, 0.45, 0.6, 0.7),
]
build('cloud_lounge', lounge, voxel=0.03, drop=0.08, smooth=(0.75, 20))
