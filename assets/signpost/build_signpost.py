"""Build a vintage hand-painted wooden signpost and render three transparent PNGs.

Usage:
    blender -b -P build_signpost.py            # final 860x1520
    blender -b -P build_signpost.py -- --draft # quick look 430x760

All three states share the exact same geometry, camera and framing; only
materials are swapped.  Run from any directory.
"""

import bpy
import bmesh
import math
import os
import random
import sys

from mathutils import Vector

TAU = math.pi * 2.0
DRAFT = "--draft" in sys.argv

try:
    OUT_DIR = os.path.dirname(os.path.abspath(__file__))
except NameError:  # pragma: no cover
    OUT_DIR = os.getcwd()
os.makedirs(OUT_DIR, exist_ok=True)

RES_X = 480 if DRAFT else 960
RES_Y = 540 if DRAFT else 1080
SAMPLES = 24 if DRAFT else 128


def log(*args):
    print("[signpost]", *args, flush=True)


# --------------------------------------------------------------------------
# colour helpers
# --------------------------------------------------------------------------
def _s2l(c):
    c = c / 255.0
    return c / 12.92 if c <= 0.04045 else ((c + 0.055) / 1.055) ** 2.4


def col(hexstr, a=1.0):
    h = hexstr.lstrip("#")
    r, g, b = (int(h[i:i + 2], 16) for i in (0, 2, 4))
    return (_s2l(r), _s2l(g), _s2l(b), a)


# --------------------------------------------------------------------------
# scene reset + render settings
# --------------------------------------------------------------------------
bpy.ops.wm.read_factory_settings(use_empty=True)
scene = bpy.context.scene

scene.render.engine = "CYCLES"
scene.cycles.device = "CPU"
scene.cycles.samples = SAMPLES
scene.cycles.use_adaptive_sampling = True
scene.cycles.adaptive_threshold = 0.02
try:
    scene.cycles.use_denoising = True
    scene.cycles.denoiser = "OPENIMAGEDENOISE"
except Exception:
    pass

scene.render.film_transparent = True
scene.render.resolution_x = RES_X
scene.render.resolution_y = RES_Y
scene.render.resolution_percentage = 100
scene.render.image_settings.file_format = "PNG"
scene.render.image_settings.color_mode = "RGBA"
scene.render.image_settings.color_depth = "8"
scene.render.use_persistent_data = True

scene.view_settings.view_transform = "Standard"
scene.view_settings.look = "None"
scene.view_settings.exposure = 0.0

# soft warm world fill
world = bpy.data.worlds.new("World")
scene.world = world
world.use_nodes = True
bg = world.node_tree.nodes["Background"]
bg.inputs["Color"].default_value = col("#EFECE5")
bg.inputs["Strength"].default_value = 0.32


# --------------------------------------------------------------------------
# node helpers
# --------------------------------------------------------------------------
def new_mat(name):
    mat = bpy.data.materials.new(name)
    mat.use_nodes = True
    return mat, mat.node_tree, mat.node_tree.nodes["Principled BSDF"]


def set_in(node, name, value):
    if name in node.inputs:
        node.inputs[name].default_value = value


def node(nt, type_, loc=(0, 0)):
    n = nt.nodes.new(type_)
    n.location = loc
    return n


def link(nt, a, b):
    nt.links.new(a, b)


def mix_color(nt, fac, a, b):
    n = node(nt, "ShaderNodeMix")
    n.data_type = "RGBA"
    if isinstance(fac, (int, float)):
        n.inputs[0].default_value = fac
    else:
        link(nt, fac, n.inputs[0])
    for idx, val in ((6, a), (7, b)):
        if isinstance(val, tuple):
            n.inputs[idx].default_value = val
        else:
            link(nt, val, n.inputs[idx])
    return n.outputs[2]


def ramp(nt, stops, loc=(0, 0)):
    n = node(nt, "ShaderNodeValToRGB", loc)
    cr = n.color_ramp
    cr.interpolation = "EASE"
    while len(cr.elements) > 1:
        cr.elements.remove(cr.elements[-1])
    p, c = stops[0]
    cr.elements[0].position = p
    cr.elements[0].color = c
    for p, c in stops[1:]:
        e = cr.elements.new(p)
        e.color = c
    return n


def math_node(nt, op, a=None, b=None):
    n = node(nt, "ShaderNodeMath")
    n.operation = op
    if a is not None:
        if isinstance(a, (int, float)):
            n.inputs[0].default_value = a
        else:
            link(nt, a, n.inputs[0])
    if b is not None:
        if isinstance(b, (int, float)):
            n.inputs[1].default_value = b
        else:
            link(nt, b, n.inputs[1])
    return n


# --------------------------------------------------------------------------
# materials
# --------------------------------------------------------------------------
def wood_material(name, base, light, dark, grain_dir, rough=0.85, knots=False):
    mat, nt, bsdf = new_mat(name)
    set_in(bsdf, "Roughness", rough)
    set_in(bsdf, "Specular IOR Level", 0.05)
    set_in(bsdf, "Metallic", 0.0)

    tc = node(nt, "ShaderNodeTexCoord")
    mp = node(nt, "ShaderNodeMapping")
    if grain_dir == "Z":          # horizontal grain on the sign boards
        mp.inputs["Scale"].default_value = (1.0, 1.0, 7.0)
    else:                          # vertical grain on the post
        mp.inputs["Scale"].default_value = (7.0, 1.0, 1.0)
    link(nt, tc.outputs["Object"], mp.inputs["Vector"])
    # (grain is a stretched noise; mapping anisotropy sets the direction)

    grain_tex = node(nt, "ShaderNodeTexNoise")
    grain_tex.inputs["Scale"].default_value = 2.2
    grain_tex.inputs["Detail"].default_value = 8.0
    grain_tex.inputs["Roughness"].default_value = 0.55
    grain_tex.inputs["Distortion"].default_value = 0.35
    link(nt, mp.outputs["Vector"], grain_tex.inputs["Vector"])

    fine = node(nt, "ShaderNodeTexNoise")
    fine.inputs["Scale"].default_value = 26.0
    fine.inputs["Detail"].default_value = 2.0
    link(nt, tc.outputs["Object"], fine.inputs["Vector"])

    fine_w = math_node(nt, "MULTIPLY", fine.outputs["Fac"], 0.16)
    grain = math_node(nt, "ADD", grain_tex.outputs["Fac"], fine_w.outputs[0])

    cr = ramp(nt, [
        (0.00, dark),
        (0.38, base),
        (0.70, light),
        (1.00, base),
    ])
    link(nt, grain.outputs[0], cr.inputs["Fac"])
    color = cr.outputs["Color"]

    # broad watercolour blotches
    blotch = node(nt, "ShaderNodeTexNoise")
    blotch.inputs["Scale"].default_value = 2.2
    blotch.inputs["Detail"].default_value = 2.0
    blotch.inputs["Roughness"].default_value = 0.5
    link(nt, tc.outputs["Object"], blotch.inputs["Vector"])
    blotch_f = math_node(nt, "MULTIPLY", blotch.outputs["Fac"], 0.20)
    color = mix_color(nt, blotch_f.outputs[0], color, dark)

    if knots:
        vor = node(nt, "ShaderNodeTexVoronoi")
        vor.inputs["Scale"].default_value = 3.5
        link(nt, tc.outputs["Object"], vor.inputs["Vector"])
        kr = ramp(nt, [(0.00, col("#FFFFFF")), (0.09, col("#000000"))])
        link(nt, vor.outputs["Distance"], kr.inputs["Fac"])
        kf = math_node(nt, "MULTIPLY", kr.outputs["Color"], 0.45)
        color = mix_color(nt, kf.outputs[0], color, col("#5B4A38"))

    # worn / sun-bleached edges
    geo = node(nt, "ShaderNodeNewGeometry")
    er = ramp(nt, [(0.50, col("#000000")), (0.61, col("#FFFFFF"))])
    link(nt, geo.outputs["Pointiness"], er.inputs["Fac"])
    ef = math_node(nt, "MULTIPLY", er.outputs["Color"], 0.30)
    color = mix_color(nt, ef.outputs[0], color, light)

    link(nt, color, bsdf.inputs["Base Color"])

    bump = node(nt, "ShaderNodeBump")
    bump.inputs["Strength"].default_value = 0.22
    bump.inputs["Distance"].default_value = 0.0025
    link(nt, grain.outputs[0], bump.inputs["Height"])
    link(nt, bump.outputs["Normal"], bsdf.inputs["Normal"])
    return mat


def paint_material(name, base, dark, wear, rough=0.8, border=None):
    mat, nt, bsdf = new_mat(name)
    set_in(bsdf, "Roughness", rough)
    set_in(bsdf, "Specular IOR Level", 0.04)
    set_in(bsdf, "Metallic", 0.0)

    tc = node(nt, "ShaderNodeTexCoord")

    # large soft watercolour variation
    n = node(nt, "ShaderNodeTexNoise")
    n.inputs["Scale"].default_value = 2.6
    n.inputs["Detail"].default_value = 3.0
    n.inputs["Roughness"].default_value = 0.55
    link(nt, tc.outputs["Object"], n.inputs["Vector"])
    nf = math_node(nt, "MULTIPLY", n.outputs["Fac"], 0.26)
    color = mix_color(nt, nf.outputs[0], base, dark)

    # painted border (normalised object space)
    if border is not None:
        border_col, x_half, z_half = border
        sep = node(nt, "ShaderNodeSeparateXYZ")
        link(nt, tc.outputs["Object"], sep.inputs["Vector"])
        ax = math_node(nt, "ABSOLUTE", sep.outputs["X"])
        az = math_node(nt, "ABSOLUTE", sep.outputs["Z"])
        dx = math_node(nt, "DIVIDE", ax.outputs[0], x_half)
        dz = math_node(nt, "DIVIDE", az.outputs[0], z_half)
        mx = math_node(nt, "MAXIMUM", dx.outputs[0], dz.outputs[0])
        wob = node(nt, "ShaderNodeTexNoise")
        wob.inputs["Scale"].default_value = 9.0
        wob.inputs["Detail"].default_value = 2.0
        link(nt, tc.outputs["Object"], wob.inputs["Vector"])
        wob_s = math_node(nt, "SUBTRACT", wob.outputs["Fac"], 0.5)
        wob_w = math_node(nt, "MULTIPLY", wob_s.outputs[0], 0.05)
        mxw = math_node(nt, "ADD", mx.outputs[0], wob_w.outputs[0])
        mr = node(nt, "ShaderNodeMapRange")
        mr.interpolation_type = "SMOOTHSTEP"
        mr.inputs["From Min"].default_value = 0.800
        mr.inputs["From Max"].default_value = 0.930
        mr.inputs["To Min"].default_value = 0.0
        mr.inputs["To Max"].default_value = 1.0
        link(nt, mxw.outputs[0], mr.inputs["Value"])
        color = mix_color(nt, mr.outputs["Result"], color, border_col)

    # patchy paint wear along convex edges
    geo = node(nt, "ShaderNodeNewGeometry")
    er = ramp(nt, [(0.47, col("#000000")), (0.60, col("#FFFFFF"))])
    link(nt, geo.outputs["Pointiness"], er.inputs["Fac"])
    wn = node(nt, "ShaderNodeTexNoise")
    wn.inputs["Scale"].default_value = 9.0
    wn.inputs["Detail"].default_value = 2.0
    link(nt, tc.outputs["Object"], wn.inputs["Vector"])
    wr = ramp(nt, [(0.30, col("#000000")), (0.66, col("#FFFFFF"))])
    link(nt, wn.outputs["Fac"], wr.inputs["Fac"])
    wear_f = math_node(nt, "MULTIPLY", er.outputs["Color"], wr.outputs["Color"])
    wear_f = math_node(nt, "MULTIPLY", wear_f.outputs[0], 0.80)
    color = mix_color(nt, wear_f.outputs[0], color, wear)

    link(nt, color, bsdf.inputs["Base Color"])

    bn = node(nt, "ShaderNodeTexNoise")
    bn.inputs["Scale"].default_value = 28.0
    bn.inputs["Detail"].default_value = 2.0
    link(nt, tc.outputs["Object"], bn.inputs["Vector"])
    bump = node(nt, "ShaderNodeBump")
    bump.inputs["Strength"].default_value = 0.12
    bump.inputs["Distance"].default_value = 0.0015
    link(nt, bn.outputs["Fac"], bump.inputs["Height"])
    link(nt, bump.outputs["Normal"], bsdf.inputs["Normal"])
    return mat


def invisible_material():
    mat = bpy.data.materials.new("Invisible")
    mat.use_nodes = True
    nt = mat.node_tree
    nt.nodes.clear()
    out = node(nt, "ShaderNodeOutputMaterial")
    tr = node(nt, "ShaderNodeBsdfTransparent")
    link(nt, tr.outputs[0], out.inputs["Surface"])
    return mat


def shadow_material():
    mat = bpy.data.materials.new("Soft_Shadow")
    mat.use_nodes = True
    nt = mat.node_tree
    nt.nodes.clear()
    out = node(nt, "ShaderNodeOutputMaterial")

    tc = node(nt, "ShaderNodeTexCoord")
    mul = node(nt, "ShaderNodeVectorMath")
    mul.operation = "MULTIPLY"
    mul.inputs[1].default_value = (1.0 / 0.17, 0.0, 1.0 / 0.055)
    link(nt, tc.outputs["Object"], mul.inputs[0])
    length = node(nt, "ShaderNodeVectorMath")
    length.operation = "LENGTH"
    link(nt, mul.outputs[0], length.inputs[0])

    mr = node(nt, "ShaderNodeMapRange")
    mr.interpolation_type = "SMOOTHSTEP"
    mr.inputs["From Min"].default_value = 0.0
    mr.inputs["From Max"].default_value = 1.25
    mr.inputs["To Min"].default_value = 0.40
    mr.inputs["To Max"].default_value = 0.0
    link(nt, length.outputs["Value"], mr.inputs["Value"])

    tr = node(nt, "ShaderNodeBsdfTransparent")
    em = node(nt, "ShaderNodeEmission")
    em.inputs["Color"].default_value = col("#40352B")
    em.inputs["Strength"].default_value = 1.0
    mix = node(nt, "ShaderNodeMixShader")
    link(nt, mr.outputs["Result"], mix.inputs[0])
    link(nt, tr.outputs[0], mix.inputs[1])
    link(nt, em.outputs[0], mix.inputs[2])
    link(nt, mix.outputs[0], out.inputs["Surface"])
    return mat


# --------------------------------------------------------------------------
# geometry helpers
# --------------------------------------------------------------------------
def link_obj(ob):
    scene.collection.objects.link(ob)


def smooth(ob):
    for p in ob.data.polygons:
        p.use_smooth = True


def add_bevel(ob, width, segments=3):
    md = ob.modifiers.new("Bevel", "BEVEL")
    md.width = width
    md.segments = segments
    md.limit_method = "ANGLE"
    md.angle_limit = math.radians(30)
    md.use_clamp_overlap = True
    smooth(ob)


def prism(name, pts, y0, y1):
    n = len(pts)
    verts = [(x, y0, z) for (x, z) in pts] + [(x, y1, z) for (x, z) in pts]
    faces = [list(range(n)), list(range(n, 2 * n))]
    for i in range(n):
        j = (i + 1) % n
        faces.append([i, n + i, n + j, j])
    me = bpy.data.meshes.new(name)
    me.from_pydata(verts, [], faces)
    me.update()
    ob = bpy.data.objects.new(name, me)
    link_obj(ob)
    bm = bmesh.new()
    bm.from_mesh(me)
    bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
    bm.to_mesh(me)
    bm.free()
    return ob


def arc_pts(cx, cz, r, a0, a1, n):
    return [
        (cx + r * math.cos(a0 + (a1 - a0) * i / n),
         cz + r * math.sin(a0 + (a1 - a0) * i / n))
        for i in range(1, n + 1)
    ]


def rounded_rect(hw, hh, r, seg=7):
    pts = [(-hw + r, -hh), (hw - r, -hh)]
    pts += arc_pts(hw - r, -hh + r, r, -math.pi / 2, 0, seg)
    pts.append((hw, hh - r))
    pts += arc_pts(hw - r, hh - r, r, 0, math.pi / 2, seg)
    pts.append((-hw + r, hh))
    pts += arc_pts(-hw + r, hh - r, r, math.pi / 2, math.pi, seg)
    pts.append((-hw, -hh + r))
    pts += arc_pts(-hw + r, -hh + r, r, math.pi, 1.5 * math.pi, seg)
    pts = pts[:-1]  # last point duplicates the first
    return pts


def star_pts(outer, inner, points=5):
    pts = []
    for i in range(points * 2):
        ang = math.pi / 2 + i * math.pi / points
        r = outer if i % 2 == 0 else inner
        pts.append((r * math.cos(ang), r * math.sin(ang)))
    return pts


# --------------------------------------------------------------------------
# build the signpost
# --------------------------------------------------------------------------
POST_H = 1.33
post = None
me = bpy.data.meshes.new("Post")
bm = bmesh.new()
rings, segs = 16, 24
rows = []
for i in range(rings + 1):
    t = i / rings
    z = t * POST_H
    base = 0.0295 * (1.0 - t) + 0.0225 * t
    base *= 1.0 - 0.16 * max(0.0, 1.0 - t * 2.2) ** 2
    row = []
    for j in range(segs):
        ang = TAU * j / segs
        wob = 0.0016 * math.sin(ang * 3 + t * 7.0) + 0.0009 * math.sin(ang * 5 - t * 11.0)
        r = base + wob
        row.append(bm.verts.new((r * math.cos(ang), r * math.sin(ang), z)))
    rows.append(row)
for i in range(rings):
    for j in range(segs):
        j2 = (j + 1) % segs
        bm.faces.new([rows[i][j], rows[i][j2], rows[i + 1][j2], rows[i + 1][j]])
bm.faces.new(list(reversed(rows[0])))
bm.faces.new(rows[-1])
bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
bm.to_mesh(me)
bm.free()
post = bpy.data.objects.new("Post", me)
link_obj(post)
smooth(post)

tex = bpy.data.textures.new("PostGrain", "CLOUDS")
tex.noise_scale = 0.12
tex.noise_depth = 2
disp = post.modifiers.new("Displace", "DISPLACE")
disp.texture = tex
disp.strength = 0.0035
disp.mid_level = 0.5
disp.texture_coords = "OBJECT"
add_bevel(post, 0.0015, 2)

rnd = random.Random(20261207)
corner_r = 0.018
arrow_outline = []
for cx, cz, a0 in ((-0.55 + corner_r, 0.15 - corner_r, 90.0),
                   (-0.55 + corner_r, -0.15 + corner_r, 180.0)):
    for k in range(6):
        a = math.radians(a0 + k * 18.0)
        arrow_outline.append((cx + corner_r * math.cos(a), cz + corner_r * math.sin(a)))
arrow_outline += [(0.34, -0.15), (0.57, 0.0), (0.34, 0.15)]
tip_i = len(arrow_outline) - 2
arrow_pts = []
for i, (x, z) in enumerate(arrow_outline):
    jx = 0.0015 if i == tip_i else 0.003
    jz = 0.003
    arrow_pts.append((x + rnd.uniform(-jx, jx), z + rnd.uniform(-jz, jz)))

arrow = prism("ArrowSign", arrow_pts, -0.010, 0.010)
arrow.location = (0.0, -0.040, 1.17)
add_bevel(arrow, 0.0045, 3)

rect = prism("RectSign", rounded_rect(0.42, 0.115, 0.032), -0.010, 0.010)
rect.location = (0.0, -0.040, 0.845)
add_bevel(rect, 0.0040, 3)


def add_warp(ob, strength=0.0020, scale=0.05):
    tex = bpy.data.textures.new(ob.name + "Warp", "CLOUDS")
    tex.noise_scale = scale
    tex.noise_depth = 1
    mod = ob.modifiers.new("Warp", "DISPLACE")
    mod.texture = tex
    mod.strength = strength
    mod.mid_level = 0.5
    mod.texture_coords = "OBJECT"


add_warp(arrow, 0.0022)
add_warp(rect, 0.0020)

star_o = prism("StarOutline", star_pts(0.062, 0.0270), -0.005, 0.005)
star_o.location = (0.30, -0.057, 0.845)
add_bevel(star_o, 0.0030, 2)

star_g = prism("StarGold", star_pts(0.052, 0.0225), -0.006, 0.006)
star_g.location = (0.30, -0.066, 0.845)
add_bevel(star_g, 0.0025, 2)

# soft contact shadow, a camera-facing painted blob just behind the post
me = bpy.data.meshes.new("SoftShadow")
bm = bmesh.new()
vs = [bm.verts.new(v) for v in [(-0.21, 0.0, -0.055), (0.21, 0.0, -0.055),
                                (0.21, 0.0, 0.055), (-0.21, 0.0, 0.055)]]
bm.faces.new(vs)
bm.to_mesh(me)
bm.free()
shadow = bpy.data.objects.new("SoftShadow", me)
link_obj(shadow)
shadow.location = (0.0, 0.030, 0.008)


# --------------------------------------------------------------------------
# materials
# --------------------------------------------------------------------------
wood_sign = wood_material("Wood_Gray_Sign", col("#AC9B83"), col("#BEAD95"), col("#75634D"), "Z", 0.90, knots=True)
wood_post = wood_material("Wood_Gray_Post", col("#A4937B"), col("#B5A48C"), col("#6D5B45"), "X", 0.90)

# in-progress raw wood: warmer / more saturated than the weathered grey
raw_sign = wood_material("Wood_Raw_Sign", col("#C39B64"), col("#D7B47E"), col("#7F5D33"), "Z", 0.90, knots=True)
raw_post = wood_material("Wood_Raw_Post", col("#B78F5A"), col("#CBA871"), col("#73522C"), "X", 0.90)
red = paint_material("Paint_Red", col("#B5402C"), col("#8E2F21"), col("#4A3222"), 0.90)
gold = paint_material("Paint_Gold", col("#E5B442"), col("#CE9E37"), col("#7A4E26"), 0.86,
                      border=(col("#B23C26"), 0.42, 0.115))
star_gold = paint_material("Star_Gold", col("#D9A63C"), col("#C08E2E"), col("#7A4E26"), 0.85)
star_border = paint_material("Star_Border", col("#A8452A"), col("#8A3722"), col("#7A2E1E"), 0.90)
invisible = invisible_material()
shadow_mat = shadow_material()

for ob, mat in ((shadow, shadow_mat),):
    ob.data.materials.append(mat)


def assign(ob, mat):
    ob.data.materials.clear()
    ob.data.materials.append(mat)


# --------------------------------------------------------------------------
# camera + lights
# --------------------------------------------------------------------------
cam_data = bpy.data.cameras.new("Camera")
cam_data.type = "ORTHO"
cam_data.ortho_scale = 1.50
cam_data.sensor_fit = "VERTICAL"
cam = bpy.data.objects.new("Camera", cam_data)
link_obj(cam)
cam.location = (0.0, -6.0, 0.75)
cam.rotation_euler = (math.radians(90.0), 0.0, 0.0)
scene.camera = cam


def add_area(name, loc, target, size, power, color=(1.0, 1.0, 1.0)):
    data = bpy.data.lights.new(name, "AREA")
    data.shape = "DISK"
    data.size = size
    data.energy = power
    data.color = color
    ob = bpy.data.objects.new(name, data)
    link_obj(ob)
    ob.location = loc
    direction = Vector(target) - Vector(loc)
    ob.rotation_euler = direction.to_track_quat("-Z", "Y").to_euler()
    return ob


add_area("Key", (-1.1, -3.2, 2.6), (0.0, 0.0, 0.95), 3.6, 135.0, (1.0, 0.985, 0.96))
add_area("Fill", (2.6, -2.2, 1.3), (0.0, 0.0, 0.85), 2.6, 35.0, (0.94, 0.96, 1.0))
add_area("Rim", (0.5, 2.8, 2.0), (0.0, 0.0, 1.05), 2.2, 25.0, (1.0, 0.985, 0.95))


# --------------------------------------------------------------------------
# render both versions
# --------------------------------------------------------------------------
def render(path):
    log("rendering", path)
    scene.render.filepath = path
    bpy.ops.render.render(write_still=True)


prefix = "draft_" if DRAFT else ""

# A: locked / not reached - weathered grey wood
assign(post, wood_post)
assign(arrow, wood_sign)
assign(rect, wood_sign)
assign(star_o, invisible)
assign(star_g, invisible)
render(os.path.join(OUT_DIR, f"{prefix}signpost_todo.png"))

# B: in progress - raw warm wood
assign(post, raw_post)
assign(arrow, raw_sign)
assign(rect, raw_sign)
assign(star_o, invisible)
assign(star_g, invisible)
render(os.path.join(OUT_DIR, f"{prefix}signpost_progress.png"))

# C: completed - red post + arrow, gold plate, gold star
assign(post, red)
assign(arrow, red)
assign(rect, gold)
assign(star_o, star_border)
assign(star_g, star_gold)
render(os.path.join(OUT_DIR, f"{prefix}signpost_done.png"))

bpy.ops.wm.save_as_mainfile(filepath=os.path.join(OUT_DIR, "signpost.blend"))
log("done")
