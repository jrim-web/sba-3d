import bpy, sys
a = sys.argv[sys.argv.index('--')+1:]
bpy.ops.wm.read_factory_settings(use_empty=True)
bpy.ops.import_scene.gltf(filepath=a[0])
o = [o for o in bpy.context.scene.objects if o.type=='MESH'][0]
bpy.context.view_layer.objects.active=o; o.select_set(True)
bpy.ops.object.mode_set(mode='EDIT'); bpy.ops.mesh.select_all(action='SELECT'); bpy.ops.mesh.remove_doubles(threshold=0.0005); bpy.ops.mesh.separate(type='LOOSE'); bpy.ops.object.mode_set(mode='OBJECT')
for p in bpy.context.scene.objects:
    if p.type!='MESH': continue
    xs=[v.co.x for v in p.data.vertices]; ys=[v.co.y for v in p.data.vertices]; zs=[v.co.z for v in p.data.vertices]
    print('ISL', len(xs), [round(min(xs),2),round(max(xs),2)],[round(min(ys),2),round(max(ys),2)],[round(min(zs),2),round(max(zs),2)])
