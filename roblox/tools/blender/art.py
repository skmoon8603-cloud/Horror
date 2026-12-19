import sys
src = open('/home/claude/blender/kor.py').read()
src = src[:src.index("# ---------- 렌더")]
exec(compile(src, 'kor.py', 'exec'))
which = sys.argv[-2]; samples = int(sys.argv[-1])
from mathutils import Vector
sc.render.engine='CYCLES'; sc.cycles.device='CPU'; sc.cycles.samples=samples; sc.cycles.use_denoising=True
sc.view_settings.look = 'None'
w = bpy.data.worlds.new("w"); sc.world=w; w.use_nodes=True
w.node_tree.nodes["Background"].inputs[0].default_value=(0.004,0.005,0.004,1)
def emat(name,col,e):
    m=bpy.data.materials.new(name); m.use_nodes=True; n=m.node_tree.nodes
    n.remove(n["Principled BSDF"]); em=n.new("ShaderNodeEmission"); em.inputs[0].default_value=(*col,1); em.inputs[1].default_value=e
    m.node_tree.links.new(em.outputs[0], n["Material Output"].inputs[0]); return m
def box(loc, size, material):
    bpy.ops.mesh.primitive_cube_add(location=loc); o=bpy.context.object; o.scale=size; o.data.materials.append(material); return o
def light(loc, e, color=(1,1,1), size=1.5, target=(0,0,2.0)):
    bpy.ops.object.light_add(type='AREA', location=loc); L=bpy.context.object
    L.data.energy=e; L.data.size=size; L.data.color=color
    L.rotation_euler=(Vector(target)-Vector(loc)).to_track_quat('-Z','Y').to_euler()
def cam(loc, target, lens, res, name):
    bpy.ops.object.camera_add(location=loc); c=bpy.context.object; c.data.lens=lens
    c.rotation_euler=(Vector(target)-Vector(loc)).to_track_quat('-Z','Y').to_euler()
    sc.camera=c; sc.render.resolution_x, sc.render.resolution_y = res
    sc.render.filepath=f"/home/claude/blender/{name}.png"; bpy.ops.render.render(write_still=True)

wall = mat("wall",(0.07,0.075,0.07),0.9); floor=mat("flo",(0.16,0.15,0.12),0.6)
if which in ("thumb1","thumb2","icon2"):
    # 복도
    box((0,6,-0.05),(2.2,16,0.05),floor)
    box((-2.2,6,1.7),(0.1,16,1.7),wall); box((2.2,6,1.7),(0.1,16,1.7),wall)
    box((0,6,3.45),(2.2,16,0.05),wall)
    box((0,15,1.7),(2.2,0.1,1.7),wall)
    # 천장 형광등(멀리, 초록빛)
    fl = emat("fl",(0.7,1.0,0.75),6)
    for y in (3.0,7.0,11.0): box((0,y,3.38),(0.25,0.6,0.02),fl)
if which in ("thumb1","icon2"):
    light((0.6,-4.5,0.15), 28, (0.85,1.0,0.9), 1.0, (0,0,2.0))   # 아래에서 비추는 약한 빛
    light((-0.9,2.0,2.6), 140, (1.0,0.08,0.05), 1.0, (0,0,2.0))  # 뒤쪽 붉은 역광(윤곽)
    light((1.0,3.0,2.6), 40, (0.6,1.0,0.7), 1.0, (0,0,2.0))
    if which=="thumb1":
        cam((0.0,-5.2,0.35),(0,0,2.05),28,(1280,720),"thumb1")
    else:
        cam((0.0,-3.6,1.1),(0,0,2.1),34,(1024,1024),"icon2")
elif which=="thumb2":
    light((0.0,-1.3,1.55), 45, (0.9,1.0,0.9), 0.4, (0,0,2.4))     # 턱 아래에서
    light((-1.4,1.2,2.7), 500, (1.0,0.06,0.04), 0.8, (0,0,2.4))   # 붉은 역광
    cam((0.0,-1.55,2.1),(0,0,2.5),42,(1280,720),"thumb2")
elif which=="icon":
    light((0.0,-1.3,1.55), 40, (0.9,1.0,0.9), 0.4, (0,0,2.4))
    light((-1.4,1.0,2.7), 450, (1.0,0.06,0.04), 0.8, (0,0,2.4))
    cam((0.0,-1.20,2.15),(0,0,2.50),50,(512,512),"icon")
print("ART DONE", which)
