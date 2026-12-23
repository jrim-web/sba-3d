# RF 리라초 가림 「구름 바다(운해) 띠」 (12-22)
# 동쪽 난간(x≈47) 안쪽 2.5m 선(x ≤ 44.5)을 따라 낮게 깔린 구름 띠 — 아치(41.6,-27.05)가 이 띠에서 솟아오르는 구성.
#  · cloud_lira_n : 아치 북쪽 다리 ~ 북쪽 끝(z -17)  — 폭(x) ≈ 2.3 · 길이(z) ≈ 7.3 · 높이 2.4–3.1
#  · cloud_lira_s : 아치 뒤(난간 쪽) ~ 남쪽 화단 앞(z -31.8) — 폭 ≈ 1.1–2.3 · 길이 ≈ 6.4 · 높이 2.4–2.7
# 원점 = 장면 (43.4, RF, -24), yaw 0. 로브 좌표는 장면 축 (x, y위, z) 기준 상대값.
# 실행: blender -b -P cloud_lira.py -- <outdir>
import bpy, sys, math, random
out = sys.argv[sys.argv.index('--') + 1]
random.seed(7)

def build(name, lobes, voxel=0.03, smooth=(0.6, 6), faces=60000):
    bpy.ops.wm.read_factory_settings(use_empty=True)
    objs = []
    for L in lobes:
        x, y, z = L[0], L[1], L[2]; rx, ry, rz = (L[3], L[3], L[3]) if len(L) == 4 else L[3:6]
        bpy.ops.mesh.primitive_uv_sphere_add(segments=48, ring_count=24, radius=1, location=(x, -z, y))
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
    vs = [v.co for v in m.data.vertices]
    bb = [[round(min(v[i] for v in vs), 2) for i in range(3)], [round(max(v[i] for v in vs), 2) for i in range(3)]]
    bpy.ops.export_scene.gltf(filepath=f'{out}/{name}.glb', export_format='GLB', export_materials='NONE')
    print('MODEL', name, len(m.data.polygons), 'blender bbox', bb)

def jit(a): return (random.random() * 2 - 1) * a

# ── 북쪽 띠: 아치 북쪽 다리(local z≈-0.9) → 북쪽 끝 local z ≈ +7.3 ──
# 2차: 같은 간격 반복(애벌레처럼 보임) → 크기가 다른 뭉게구름 3덩이 + 사이 골(높이 ≥2.4 유지: 포토스팟→리라초 시선 높이 2.35)
north = [
  # 바닥 덩어리(앞 x- · 뒤 x+ 엇갈림, 크기 제각각)
  (-0.5, 0.72, -0.2, 0.9, 0.78, 0.9), (0.3, 0.75, 0.5, 0.78, 0.8, 0.78), (-0.6, 0.68, 1.3, 0.8, 0.72, 0.8), (0.25, 0.8, 1.9, 0.82),
  (-0.35, 0.7, 2.7, 0.95, 0.74, 0.9), (0.3, 0.72, 3.5, 0.78), (-0.55, 0.75, 4.2, 0.88, 0.8, 0.88), (0.2, 0.7, 4.9, 0.85, 0.72, 0.85),
  (-0.45, 0.66, 5.7, 0.8, 0.7, 0.8), (0.2, 0.7, 6.3, 0.78), (-0.2, 0.55, 6.95, 0.7, 0.6, 0.6),
  # 덩이 1 (아치 옆, 꼭대기 3.05)
  (-0.15, 1.95, 0.9, 1.1), (0.35, 1.7, 0.0, 0.75), (-0.85, 1.35, 0.4, 0.6), (-0.6, 2.45, 1.6, 0.55),
  # 골 1 (2.45)
  (-0.1, 1.75, 2.55, 0.7), (-0.8, 1.3, 2.4, 0.5),
  # 덩이 2 (꼭대기 2.95, 앞으로 볼록)
  (0.0, 1.85, 3.9, 1.1), (-0.75, 1.45, 3.4, 0.65), (-0.7, 1.6, 4.5, 0.6), (0.3, 2.55, 3.4, 0.45), (-0.45, 2.45, 4.25, 0.5),
  # 골 2 (2.4)
  (-0.15, 1.7, 5.25, 0.7),
  # 덩이 3 (북쪽 끝, 꼭대기 2.7)
  (-0.1, 1.8, 6.0, 0.9), (-0.75, 1.25, 5.9, 0.55), (0.1, 1.35, 6.8, 0.6),
]

# ── 남쪽: 아치 뒤(난간 쪽, local x 0~1.1) + 남쪽 끝 덩어리 ──
south = []
for i, z in enumerate([-1.4 - k * 0.75 for k in range(6)]):            # -1.4 … -5.15
    south.append((0.34 + jit(0.04), 0.7, z, 0.72, 0.72, 0.72))
    south.append((0.32 + jit(0.05), 1.5, z - 0.35, 0.66))
    south.append((0.3, 2.2 + (0.12 if i % 2 else 0), z - 0.1, 0.45))
south += [(-0.55, 0.72, -6.2, 0.82, 0.76, 0.82), (0.35, 0.75, -6.0, 0.75), (-0.3, 0.7, -7.15, 0.68, 0.66, 0.62), (0.4, 0.68, -7.1, 0.64),
          (-0.15, 1.6, -6.4, 0.82), (0.25, 2.1, -5.7, 0.55), (-0.4, 1.95, -6.9, 0.5)]
build('cloud_lira_n', north, voxel=0.03)
build('cloud_lira_s', south, voxel=0.03)
