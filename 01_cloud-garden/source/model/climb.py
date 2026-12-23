# 백호 · 현무 「턱 잡고 오르기」 자세 — 원래 서 있는 GLB(뼈대 없음)를 정점 회전으로 바꿈.
# blender -b -P climb.py -- in.glb out.glb <who>
# 좌표(블렌더): z 위, 정면 -y, 캐릭터 오른쪽 = -x. 키 1.0 으로 정규화된 모델.
import bpy, sys, math
from mathutils import Vector, Matrix
a = sys.argv[sys.argv.index('--')+1:]
src, out, who = a[0], a[1], a[2]
bpy.ops.wm.read_factory_settings(use_empty=True)
bpy.ops.import_scene.gltf(filepath=src)
o = [o for o in bpy.context.scene.objects if o.type == 'MESH'][0]
me = o.data
def ss(e0, e1, x):
    t = max(0.0, min(1.0, (x - e0) / (e1 - e0))); return t * t * (3 - 2 * t)
P = {
  # arm: x 경계(이보다 바깥이 팔), z 범위, 어깨 축, 회전(도): abd = 옆으로 들기(+ 위로), pitch = 앞으로(-) 들기
  'baekho':  dict(armX=(0.235, 0.275), armZ=(0.10, 0.44), sh=(0.25, -0.02, 0.40), abdR=128, abdL=118, pitchR=-28, pitchL=-38,
                  legSide=-1, legZ=(0.13, 0.05), hip=(0.10, -0.04, 0.15), legPitch=-62, lean=9, tailLift=0),
  'hyeonmu': dict(armX=(0.15, 0.185), armZ=(0.18, 0.42), sh=(0.16, -0.02, 0.38), abdR=135, abdL=125, pitchR=-30, pitchL=-40,
                  legSide=1, legZ=(0.12, 0.05), hip=(0.07, -0.03, 0.13), legPitch=-58, lean=7, tailLift=0),
}[who]
R = lambda ax, deg: Matrix.Rotation(math.radians(deg), 4, ax)
vs = me.vertices
for v in vs:
    c = v.co.copy(); n = c.copy()
    side = 1 if c.x >= 0 else -1          # +x = 캐릭터 왼쪽
    ax_ = abs(c.x)
    # 1) 팔: 바깥쪽 정점만, 어깨에서 가까울수록 덜 돌림(이음매 부드럽게)
    w = ss(*P['armX'], ax_) * ss(P['armZ'][0] - 0.04, P['armZ'][0] + 0.02, c.z) * (1 - ss(P['armZ'][1] - 0.03, P['armZ'][1] + 0.03, c.z))
    if w > 0:
        piv = Vector((side * P['sh'][0], P['sh'][1], P['sh'][2]))
        abd = (P['abdL'] if side > 0 else P['abdR']) * side      # y 축 회전: +x 쪽 팔은 + 로 위
        pit = (P['pitchL'] if side > 0 else P['pitchR'])
        M = R('X', pit * w) @ R('Y', -abd * w)
        n = piv + (M @ (c - piv).to_4d()).to_3d()
    # 2) 한쪽 다리 들기(무릎 앞으로)
    if P['legSide'] * c.x > 0.01 and c.z < P['legZ'][0] + 0.03:
        wl = (1 - ss(P['legZ'][0] - 0.06, P['legZ'][0] + 0.02, c.z)) * ss(0.01, 0.06, P['legSide'] * c.x)
        piv = Vector((P['legSide'] * P['hip'][0], P['hip'][1], P['hip'][2]))
        n = piv + (R('X', P['legPitch'] * wl) @ (n - piv).to_4d()).to_3d()
    v.co = n
# 3) 몸 전체 앞으로 기울임(발 기준)
lean = R('X', P['lean'])
for v in vs: v.co = (lean @ v.co.to_4d()).to_3d()
# 바닥을 z=0 에, 키 1.0 은 유지하지 않음(원래 배율 그대로)
mz = min(v.co.z for v in vs)
for v in vs: v.co.z -= mz
try:
    bpy.context.view_layer.objects.active = o; o.select_set(True)
    bpy.ops.mesh.customdata_custom_splitnormals_clear()
except Exception as e: print('normals', e)
for p in me.polygons: p.use_smooth = True
me.update()
bpy.ops.export_scene.gltf(filepath=out, export_format='GLB', use_selection=False)
print('OK', out)
