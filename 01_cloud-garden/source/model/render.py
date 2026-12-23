# blender -b -P render.py -- in.glb out.png [yaw_deg_list]
import bpy, sys, math, mathutils
a = sys.argv[sys.argv.index('--')+1:]
src, out = a[0], a[1]
yaws = [float(x) for x in (a[2].split(',') if len(a) > 2 else ['0','90','180','270'])]
bpy.ops.wm.read_factory_settings(use_empty=True)
bpy.ops.import_scene.gltf(filepath=src)
objs = [o for o in bpy.context.scene.objects if o.type == 'MESH']
mn = mathutils.Vector((1e9,)*3); mx = -mn
for o in objs:
    for c in o.bound_box:
        w = o.matrix_world @ mathutils.Vector(c); mn = mathutils.Vector(map(min, mn, w)); mx = mathutils.Vector(map(max, mx, w))
ctr = (mn+mx)/2; size = max(mx-mn)
print('BOX', tuple(round(v,3) for v in mn), tuple(round(v,3) for v in mx))
sc = bpy.context.scene
sc.render.engine = 'BLENDER_EEVEE' if 'BLENDER_EEVEE' in [e.identifier for e in bpy.types.RenderSettings.bl_rna.properties['engine'].enum_items] else 'BLENDER_EEVEE_NEXT'
sc.render.resolution_x = 480; sc.render.resolution_y = 480; sc.render.film_transparent = False
w = bpy.data.worlds.new('w'); sc.world = w; w.use_nodes = True; w.node_tree.nodes['Background'].inputs[1].default_value = 1.0
w.node_tree.nodes['Background'].inputs[0].default_value = (0.8,0.82,0.85,1)
sun = bpy.data.objects.new('sun', bpy.data.lights.new('sun','SUN')); sc.collection.objects.link(sun); sun.rotation_euler=(0.7,0.2,0.5); sun.data.energy=3
cam = bpy.data.objects.new('cam', bpy.data.cameras.new('cam')); sc.collection.objects.link(cam); sc.camera = cam
cam.data.type='ORTHO'; cam.data.ortho_scale = size*1.15
import os
paths=[]
for i,y in enumerate(yaws):
    r = math.radians(y); d = size*3
    cam.location = (ctr.x + d*math.sin(r), ctr.y - d*math.cos(r), ctr.z)
    cam.rotation_euler = (math.pi/2, 0, r)
    p = out.replace('.png', f'_{int(y)}.png'); sc.render.filepath = p; bpy.ops.render.render(write_still=True); paths.append(p)
