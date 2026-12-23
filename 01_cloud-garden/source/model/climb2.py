# 백호 · 현무 「다음 단 턱을 두 손으로 잡고 한 발 올려 오르기」(12-22)
# blender -b -P climb2.py -- in.glb out.glb who
# 블렌더 좌표: z 위, 정면 -y, +x = 캐릭터 왼쪽. 원래 모델 키 1.0(발 z=0).
# 1) 원래 팔을 몸통 쪽으로 눌러 넣음 2) 몸 색 새 팔(메타볼 캡슐 + 손)을 어깨 → 턱 위로 3) 한쪽 무릎 들기 4) 앞으로 조금 기울임
# 결과 JSON: riser(턱 벽면까지 정면 거리, 키 1 기준), ledge(턱 높이 비율)
import bpy, sys, math, json
from mathutils import Vector, Matrix
a = sys.argv[sys.argv.index('--')+1:]
src, out, who = a[0], a[1], a[2]
C = {
  'baekho':  dict(scale=1.4, ledge=0.9, armX=0.235, armZ=(0.11, 0.43), keepY=0.15, sh=(0.235, -0.03, 0.385), r=0.062, hand=0.085, handX=0.30,
                  lean=6, legSide=-1, legTop=0.15, hip=(0.11, -0.03, 0.16), legPitch=-48),
  'hyeonmu': dict(scale=1.6, ledge=0.9, armX=0.150, armZ=(0.19, 0.42), keepY=0.07, sh=(0.15, -0.02, 0.375), r=0.042, hand=0.058, handX=0.19,
                  lean=5, legSide=1, legTop=0.14, hip=(0.07, -0.02, 0.15), legPitch=-45),
}[who]
bpy.ops.wm.read_factory_settings(use_empty=True)
bpy.ops.import_scene.gltf(filepath=src)
o = [o for o in bpy.context.scene.objects if o.type == 'MESH'][0]
me = o.data
def ss(e0, e1, x):
    t = max(0.0, min(1.0, (x - e0) / (e1 - e0))); return t * t * (3 - 2 * t)
R = lambda ax, deg: Matrix.Rotation(math.radians(deg), 4, ax)
# 팔 색: 팔 자리 정점의 텍스처 색 평균
img = None
for n in me.materials[0].node_tree.nodes:
    if n.type == 'TEX_IMAGE': img = n.image
uv = me.uv_layers.active.data
px = list(img.pixels) if img else None; W, H = (img.size if img else (0, 0))
loop_v = {}
for li, l in enumerate(me.loops): loop_v.setdefault(l.vertex_index, li)
acc = [0, 0, 0, 0]
for v in me.vertices:
    c = v.co
    if abs(c.x) > C['armX'] + 0.04 and C['armZ'][0] + 0.05 < c.z < C['armZ'][1] - 0.05 and c.y < C['keepY'] and px:
        u, w_ = uv[loop_v[v.index]].uv; i = (int(min(H - 1, max(0, w_ * H))) * W + int(min(W - 1, max(0, u * W)))) * 4
        acc[0] += px[i]; acc[1] += px[i + 1]; acc[2] += px[i + 2]; acc[3] += 1
col = [acc[k] / acc[3] for k in range(3)] if acc[3] else [0.9, 0.9, 0.9]
# 줄무늬(백호)는 평균을 어둡게 만드니 밝은 쪽으로 당김
if who == 'baekho': col = [min(1, x * 1.06 + 0.02) for x in col]
print('ARMCOL', [round(x, 3) for x in col], acc[3])
# 1) 팔 눌러 넣기
for v in me.vertices:
    c = v.co; ax_ = abs(c.x)
    if ax_ > C['armX'] and c.y < C['keepY']:
        w = ss(C['armZ'][0] - 0.03, C['armZ'][0] + 0.03, c.z) * (1 - ss(C['armZ'][1] - 0.03, C['armZ'][1] + 0.02, c.z))
        if w > 0: c.x = math.copysign(C['armX'] + (ax_ - C['armX']) * (1 - 0.8 * w), c.x)
# 3) 무릎 들기
for v in me.vertices:
    c = v.co
    if C['legSide'] * c.x > 0.0 and c.z < C['legTop'] + 0.03:
        wl = (1 - ss(C['legTop'] - 0.07, C['legTop'] + 0.02, c.z)) * ss(0.0, 0.05, C['legSide'] * c.x)
        piv = Vector((C['legSide'] * C['hip'][0], C['hip'][1], C['hip'][2]))
        v.co = piv + (R('X', C['legPitch'] * wl) @ (c - piv).to_4d()).to_3d()
# 4) 기울임(발 기준, 위가 앞(-y)으로)
lean = R('X', C['lean'])
for v in me.vertices: v.co = (lean @ v.co.to_4d()).to_3d()
mz = min(v.co.z for v in me.vertices)
for v in me.vertices: v.co.z -= mz
zL = C['ledge'] / C['scale']
front = min(v.co.y for v in me.vertices if v.co.z < zL - 0.01)       # 턱 높이 아래 몸에서 가장 앞
riserY = front - 0.012                                               # 턱 벽면(몸 바로 앞)
hy = riserY - 0.075                                                  # 손: 턱 윗면 위, 벽면에서 안쪽으로
hz = zL + C['hand'] * 0.75
print('front', round(front, 3), 'riserY', round(riserY, 3), 'zL', round(zL, 3))
# 2) 새 팔(메타볼) — 어깨(기울임 적용) → 손
mb = bpy.data.metaballs.new('arms'); mb.resolution = 0.012; mb.render_resolution = 0.012; mb.threshold = 0.6
mo = bpy.data.objects.new('arms', mb); bpy.context.scene.collection.objects.link(mo)
for s in (-1, 1):
    S = (lean @ Vector((s * C['sh'][0], C['sh'][1], C['sh'][2])).to_4d()).to_3d(); S.z -= mz
    Hd = Vector((s * C['handX'], hy, hz))
    d = Hd - S; L = d.length; n = 7
    for k in range(n + 1):
        t = k / n; e = mb.elements.new(type='BALL'); e.co = S + d * t; e.radius = C['r'] * (1.0 + 0.15 * (1 - t)) * 1.6
    e = mb.elements.new(type='ELLIPSOID'); e.co = Hd + Vector((0, -0.01, -0.012)); e.size_x = 1.0; e.size_y = 1.25; e.size_z = 0.7; e.radius = C['hand'] * 1.55
bpy.context.view_layer.update()
dg = bpy.context.evaluated_depsgraph_get()
am = bpy.data.meshes.new_from_object(mo.evaluated_get(dg)); ao = bpy.data.objects.new('armsMesh', am); bpy.context.scene.collection.objects.link(ao)
bpy.data.objects.remove(mo)
mat = bpy.data.materials.new('arm'); mat.use_nodes = True
bsdf = mat.node_tree.nodes['Principled BSDF']; bsdf.inputs['Base Color'].default_value = (*col, 1); bsdf.inputs['Roughness'].default_value = 0.5
am.materials.append(mat)
for p in am.polygons: p.use_smooth = True
try:
    bpy.context.view_layer.objects.active = o; o.select_set(True); bpy.ops.mesh.customdata_custom_splitnormals_clear()
except Exception as e: print('normals', e)
for p in me.polygons: p.use_smooth = True
me.update()
bpy.ops.export_scene.gltf(filepath=out, export_format='GLB')
json.dump({'riser': -riserY, 'ledge': zL, 'handZ': hz, 'col': col}, open(out.replace('.glb', '.json'), 'w'))
print('OK', out)
