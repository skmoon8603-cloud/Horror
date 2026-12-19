import bpy, bmesh, math, sys
from mathutils import Vector, Quaternion

bpy.ops.wm.read_factory_settings(use_empty=True)
sc = bpy.context.scene

def mat(name, col, rough=0.7, noise=0.0):
    m = bpy.data.materials.new(name); m.use_nodes = True
    n = m.node_tree.nodes; l = m.node_tree.links
    b = n["Principled BSDF"]
    b.inputs["Base Color"].default_value = (*col, 1)
    b.inputs["Roughness"].default_value = rough
    if noise > 0:
        t = n.new("ShaderNodeTexNoise"); t.inputs["Scale"].default_value = 60
        bm = n.new("ShaderNodeBump"); bm.inputs["Strength"].default_value = noise
        l.new(t.outputs["Fac"], bm.inputs["Height"]); l.new(bm.outputs["Normal"], b.inputs["Normal"])
    return m

M = {
 "skin":  mat("skin",  (0.80,0.79,0.74), 0.55, 0.25),
 "mask":  mat("mask",  (0.70,0.69,0.64), 0.45, 0.15),
 "gray":  mat("gray",  (0.18,0.18,0.17), 0.9),
 "black": mat("black", (0.01,0.01,0.012), 0.8),
 "hair":  mat("hair",  (0.015,0.015,0.02), 0.5),
 "white": mat("white", (0.92,0.92,0.88), 0.85, 0.1),
 "navy":  mat("navy",  (0.03,0.06,0.20), 0.8, 0.1),
 "red":   mat("red",   (0.55,0.04,0.05), 0.75, 0.1),
 "shoe":  mat("shoe",  (0.22,0.10,0.05), 0.6),
 "nail":  mat("nail",  (0.55,0.55,0.50), 0.3),
}
parts = {}   # group -> [objects]
def reg(g, o, m):
    o.data.materials.append(M[m]); parts.setdefault((g, m), []).append(o); return o

def sph(g, m, loc, sc3, seg=32):
    bpy.ops.mesh.primitive_uv_sphere_add(segments=seg, ring_count=seg//2, radius=1, location=loc)
    o = bpy.context.object; o.scale = sc3; bpy.ops.object.shade_smooth(); return reg(g, o, m)

def cone(g, m, p1, p2, r1, r2, v=20):
    p1, p2 = Vector(p1), Vector(p2); d = p2 - p1
    bpy.ops.mesh.primitive_cone_add(vertices=v, radius1=r1, radius2=r2, depth=d.length, location=(p1+p2)/2)
    o = bpy.context.object
    o.rotation_mode = 'QUATERNION'; o.rotation_quaternion = Vector((0,0,1)).rotation_difference(d.normalized())
    bpy.ops.object.shade_smooth(); return reg(g, o, m)

def ell_cyl(g, m, loc, rx, ry, h, v=28):
    bpy.ops.mesh.primitive_cylinder_add(vertices=v, radius=1, depth=h, location=loc)
    o = bpy.context.object; o.scale = (rx, ry, 1); bpy.ops.object.shade_smooth(); return reg(g, o, m)

# ---------- 몸 (사진 3) ----------
H = Vector((0, 0, 2.42))                 # 머리 중심
SH = 1.95                                # 어깨 높이
# 허리/치마/조끼
ell_cyl("Torso", "white", (0,0,1.72), 0.150, 0.100, 0.52)          # 블라우스 몸통
ell_cyl("Torso", "navy",  (0,0,1.66), 0.162, 0.110, 0.40)          # 조끼
ell_cyl("Torso", "white", (0,-0.005,1.99), 0.07, 0.07, 0.10, 16)   # 칼라
cone("Torso", "skin", (0,0,1.97), (0,0,2.20), 0.040, 0.032, 16)    # 목
# 주름치마 (주름 번갈아 들어감)
bm = bmesh.new(); N = 36
top = [bm.verts.new((0.16*math.cos(2*math.pi*i/N), 0.12*math.sin(2*math.pi*i/N), 1.46)) for i in range(N)]
bot = []
for i in range(N):
    r = 0.40 if i % 2 == 0 else 0.34
    a = 2*math.pi*i/N
    bot.append(bm.verts.new((r*math.cos(a), r*0.9*math.sin(a), 0.98)))
for i in range(N):
    bm.faces.new((top[i], top[(i+1)%N], bot[(i+1)%N], bot[i]))
me = bpy.data.meshes.new("skirt"); bm.to_mesh(me); bm.free()
o = bpy.data.objects.new("skirt", me); sc.collection.objects.link(o)
bpy.context.view_layer.objects.active = o; o.select_set(True); bpy.ops.object.shade_smooth()
reg("Torso", o, "red")

# 다리 (가늘고 길게, 무릎 약간 꺾임)
for s, n in ((1,"L"),(-1,"R")):
    x = 0.09*s
    cone("UpLeg"+n, "skin", (x,0,1.02), (x*1.2,-0.05,0.58), 0.050, 0.036)
    sph("UpLeg"+n, "skin", (x*1.2,-0.05,0.58), (0.038,0.038,0.038))
    cone("LoLeg"+n, "skin", (x*1.2,-0.05,0.58), (x*1.1,0.0,0.10), 0.036, 0.028)
    sph("LoLeg"+n, "shoe", (x*1.1,-0.07,0.055), (0.06,0.11,0.045))

# 팔 (긴 소매 블라우스, 손이 무릎 아래까지)
def arm(s, n, point=False):
    sx = 0.19*s
    sp = Vector((sx,0,1.90)); el = Vector((sx*1.45,-0.05,1.28)); wr = Vector((sx*1.6,-0.18 if point else -0.04, 0.62 if not point else 0.95))
    sph("UpArm"+n, "white", sp, (0.06,0.06,0.06))
    cone("UpArm"+n, "white", sp, el, 0.050, 0.040)
    sph("ForeArm"+n, "white", el, (0.042,0.042,0.042))
    cone("ForeArm"+n, "white", el, wr, 0.040, 0.034)
    cone("ForeArm"+n, "white", wr-Vector((0,0,0)) + (wr-el).normalized()*-0.05, wr+(wr-el).normalized()*0.04, 0.040, 0.040)  # 소매 끝 커프
    d = (wr-el).normalized()
    palm = wr + d*0.09
    sph("ForeArm"+n, "skin", palm, (0.040,0.020,0.085))
    # 손가락 4개 + 엄지, 끝이 뾰족한 손톱
    side = Vector((1,0,0))
    for k,(off,ln) in enumerate(((-0.030,0.20),(-0.010,0.26),(0.010,0.22),(0.030,0.17))):
        base = palm + d*0.07 + side*off
        tip  = base + d*ln*(1.7 if (point and k==1) else 1.0) + Vector((0,-0.015,0))
        cone("ForeArm"+n, "skin", base, tip, 0.012, 0.004, 8)
        cone("ForeArm"+n, "nail", tip - d*0.02, tip + d*(0.10 if not (point and k==1) else 0.22), 0.007, 0.0005, 6)
    cone("ForeArm"+n, "skin", palm+side*0.03*s, palm+side*0.10*s+d*0.07, 0.014, 0.005, 8)
arm(1,"L"); arm(-1,"R", point=True)

# ---------- 머리 (사진 1·2) : 길고 앙상한 하얀 가면 얼굴 ----------
g="Head"
sph(g,"hair", H+Vector((0,0.02,0.00)), (0.255,0.25,0.305))                    # 단발 머리통
sph(g,"hair", H+Vector((-0.225,0.0,-0.16)), (0.075,0.16,0.30))              # 옆머리 (턱 아래까지)
sph(g,"hair", H+Vector((0.225,0.0,-0.16)), (0.075,0.16,0.30))
sph(g,"hair", H+Vector((0,0.11,-0.20)), (0.23,0.12,0.28))                   # 뒷머리
sph(g,"hair", H+Vector((0,-0.175,0.190)), (0.230,0.085,0.115))                # 앞머리
# 얼굴판: 길쭉하고 턱이 뾰족
sph(g,"mask", H+Vector((0,-0.150,-0.05)), (0.170,0.115,0.275), 56)
sph(g,"mask", H+Vector((0,-0.140,-0.20)), (0.115,0.100,0.160), 40)         # 뾰족한 턱
# 움푹 팬 볼(그림자) + 광대뼈
for s_ in (-1,1):
    sph(g,"gray", H+Vector((0.115*s_,-0.232,-0.115)), (0.048,0.010,0.095), 24)
    sph(g,"mask", H+Vector((0.140*s_,-0.205,-0.045)), (0.040,0.030,0.040), 20)
# 눈: 고글처럼 가로로 넓은 검은 띠 + 큰 검은 구멍 + 작은 흰 테/눈동자
sph(g,"black", H+Vector((0,-0.226,0.050)), (0.180,0.028,0.070), 48)
for s_ in (-1,1):
    ex = 0.080*s_
    sph(g,"black", H+Vector((ex,-0.243,0.045)), (0.074,0.020,0.074), 32)
    sph(g,"white", H+Vector((ex,-0.259,0.030)), (0.030,0.006,0.030), 24)     # 작은 흰 테
    sph(g,"black", H+Vector((ex,-0.264,0.030)), (0.022,0.006,0.022), 24)
    sph(g,"white", H+Vector((ex-0.006*s_,-0.268,0.038)), (0.006,0.003,0.006), 10)
# 눈썹뼈: 두껍게 튀어나온 아치 + 이마 주름
for s_ in (-1,1):
    cone(g,"mask", H+Vector((0.01*s_,-0.236,0.130)), H+Vector((0.17*s_,-0.205,0.095)), 0.020, 0.016, 10)
    cone(g,"gray", H+Vector((0.01*s_,-0.243,0.108)), H+Vector((0.17*s_,-0.212,0.078)), 0.008, 0.007, 8)
for dz in (0.175,0.205):
    sph(g,"gray", H+Vector((0,-0.222,dz)), (0.07,0.006,0.005), 12)
cone(g,"gray", H+Vector((0,-0.236,0.100)), H+Vector((0,-0.226,0.185)), 0.006, 0.004, 8)   # 이마 세로 주름
# 코: 작고 뾰족
cone(g,"mask", H+Vector((0,-0.248,-0.015)), H+Vector((0,-0.300,-0.070)), 0.024, 0.005, 12)
# 크게 벌린 검은 입 (턱 가까이까지)
sph(g,"gray", H+Vector((0,-0.238,-0.180)), (0.098,0.022,0.185), 40)
sph(g,"black", H+Vector((0,-0.256,-0.180)), (0.080,0.020,0.168), 40)
# 빨간 리본
bx = Vector((-0.15,-0.04,0.30)) + H
sph(g,"red", bx, (0.028,0.028,0.028))
cone(g,"red", bx, bx+Vector((-0.12,0.0,0.07)), 0.002, 0.065, 16)
cone(g,"red", bx, bx+Vector((0.10,0.0,0.09)), 0.002, 0.060, 16)

# ---------- 그룹별로 합치고 관절 위치에 원점 설정 ----------
pivots = {"Head":(0,0,2.20),"Torso":(0,0,1.45),
 "UpLegL":(0.09,0,1.02),"UpLegR":(-0.09,0,1.02),
 "LoLegL":(0.108,-0.05,0.58),"LoLegR":(-0.108,-0.05,0.58),
 "UpArmL":(0.19,0,1.90),"UpArmR":(-0.19,0,1.90),
 "ForeArmL":(0.2755,-0.05,1.28),"ForeArmR":(-0.2755,-0.05,1.28)}
final = {}
for (g, mk), objs in parts.items():
    bpy.ops.object.select_all(action='DESELECT')
    for o in objs: o.select_set(True)
    bpy.context.view_layer.objects.active = objs[0]
    bpy.ops.object.join()
    j = bpy.context.object; j.name = f"{g}__{mk}"
    sc.cursor.location = pivots[g]
    bpy.ops.object.origin_set(type='ORIGIN_CURSOR')
    final[j.name] = j
bpy.ops.object.select_all(action='SELECT')
bpy.ops.export_scene.fbx(filepath="/home/claude/blender/kor.fbx", object_types={'MESH'}, axis_forward='Z', axis_up='Y',
    apply_unit_scale=True, global_scale=1.0, mesh_smooth_type='FACE', add_leaf_bones=False, path_mode='STRIP')
bpy.ops.export_scene.gltf(filepath="/home/claude/blender/kor.glb", export_format='GLB', export_apply=True)
for _n, _o in final.items():
    if _n.startswith("Head__"): _o.rotation_euler = (0.22,0,0)
bpy.context.view_layer.update()

# ---------- 렌더 ----------
sc.render.engine = 'CYCLES'; sc.cycles.device='CPU'; sc.cycles.samples = int(sys.argv[-1]) if sys.argv[-1].isdigit() else 24
sc.cycles.use_denoising = True
w = bpy.data.worlds.new("w"); sc.world = w; w.use_nodes=True
w.node_tree.nodes["Background"].inputs[0].default_value=(0.015,0.017,0.015,1)
bpy.ops.mesh.primitive_plane_add(size=20, location=(0,0,0)); fl = bpy.context.object
fl.data.materials.append(mat("floor",(0.35,0.33,0.28),0.9))
def light(loc, e, kind='AREA', size=2):
    bpy.ops.object.light_add(type=kind, location=loc); L = bpy.context.object
    L.data.energy = e
    if kind=='AREA': L.data.size = size
    L.rotation_euler = (Vector((0,0,2.0))-Vector(loc)).to_track_quat('-Z','Y').to_euler()
light((0.6,-3.0,3.8), 90, size=1.0)
light((-3.0,-1.0,1.6), 12, size=2)
def shot(name, loc, target, lens, res):
    bpy.ops.object.camera_add(location=loc); c = bpy.context.object; c.data.lens = lens
    c.rotation_euler = (Vector(target)-Vector(loc)).to_track_quat('-Z','Y').to_euler()
    sc.camera = c; sc.render.resolution_x, sc.render.resolution_y = res
    sc.render.filepath = f"/home/claude/blender/{name}.png"; bpy.ops.render.render(write_still=True)
shot("kor_front", (0,-7.0,1.4), (0,0,1.3), 50, (480,760))
shot("kor_face",  (0,-1.35,2.45), (0,0,2.40), 50, (560,640))
shot("kor_side",  (-5.0,-4.2,1.5), (0,0,1.3), 50, (480,760))
print("DONE", {k:len(v.data.vertices) for k,v in final.items()})
