import bpy, sys, bmesh
a = sys.argv[sys.argv.index('--')+1:]
bpy.ops.wm.read_factory_settings(use_empty=True)
bpy.ops.import_scene.gltf(filepath=a[0])
o = [o for o in bpy.context.scene.objects if o.type=='MESH'][0]
vs = [o.matrix_world @ v.co for v in o.data.vertices]
print('NV', len(vs), 'mats', [m.name for m in o.data.materials])
for zi in range(0, 20):
    z0 = zi*0.05; sl = [v for v in vs if z0 <= v.z < z0+0.05]
    if not sl: continue
    xs = sorted(v.x for v in sl); ys = sorted(v.y for v in sl)
    # gaps in x: find clusters
    cl=[]; s=xs[0]; p=xs[0]
    for x in xs[1:]:
        if x-p>0.02: cl.append((round(s,2),round(p,2))); s=x
        p=x
    cl.append((round(s,2),round(p,2)))
    print(f'z{z0:.2f} n{len(sl)} x{cl} y[{ys[0]:.2f},{ys[-1]:.2f}]')
