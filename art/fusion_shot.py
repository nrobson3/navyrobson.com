"""Fusion job: one shot of a tagged document, as a calibre plate (hidden-line linework + render)
or as a render only. The camera is framed on the visible parts the same way as fusion_plate.py.

ARGS:
  tag            design attribute ('site', 'doc') of the document (see fusion_open_archive.py)
  name, out_dir  outputs <out_dir>/<name>_line.png (2x size, transparent) and <name>_render.png
  show           component-name substrings to show (empty: all), applied before
  hide           component-name substrings to hide
  pose           {component name: 16 floats, row-major, cm} placed with no compute
  az, el, fov    camera: azimuth from +X toward +Y, elevation, IMAGE horizontal fov (deg)
  fill           share of the frame the visible parts fill
  w, h           image size; line, render (bools); quality (render, 25-100)
  ground         render a reflective ground (default true)
  looks          {component-name substring: Fusion appearance-library name} recolouring for the shot

Linework is captured before any render, because a render's scene environment washes later
viewport captures of the same design. The render is queued and the job returns at once; the
caller waits for the PNG to appear. Fusion is shared: the document is found by attribute.
"""
import json
import math
import os

import adsk.core
import adsk.fusion


def find(app, tag):
    for i in range(app.documents.count):
        d = app.documents.item(i)
        try:
            des = adsk.fusion.Design.cast(d.products.itemByProductType("DesignProductType"))
        except Exception:
            continue
        if des:
            at = des.attributes.itemByName("site", "doc")
            if at and at.value == tag:
                return d, des
    raise RuntimeError(f"no open document tagged {tag!r}")


def sub(a, b): return [a[i] - b[i] for i in range(3)]
def dot(a, b): return sum(a[i] * b[i] for i in range(3))
def cross(a, b): return [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]]


def unit(a):
    n = math.sqrt(dot(a, a))
    return [x / n for x in a]


def visible_corners(root):
    lo, hi = [1e9] * 3, [-1e9] * 3
    for occ in root.allOccurrences:
        if not occ.isVisible:
            continue
        for b in occ.bRepBodies:
            if not b.isVisible:
                continue
            bb = b.boundingBox
            for i, (a, c) in enumerate(((bb.minPoint.x, bb.maxPoint.x), (bb.minPoint.y, bb.maxPoint.y),
                                        (bb.minPoint.z, bb.maxPoint.z))):
                lo[i], hi[i] = min(lo[i], a), max(hi[i], c)
    corners = [(x, y, z) for x in (lo[0], hi[0]) for y in (lo[1], hi[1]) for z in (lo[2], hi[2])]
    return lo, hi, corners


def set_camera(vp, eye, target, up, angle, d):
    cam = vp.camera
    cam.isSmoothTransition = False
    cam.cameraType = adsk.core.CameraTypes.PerspectiveCameraType
    cam.isFitView = False
    cam.perspectiveAngle = angle            # angle FIRST, or Fusion re-fits the eye distance
    cam.target = adsk.core.Point3D.create(*target)
    cam.eye = adsk.core.Point3D.create(*eye)
    cam.upVector = adsk.core.Vector3D.create(*up)
    for _ in range(5):
        vp.camera = cam
        vp.refresh()
        adsk.doEvents()
        if abs(vp.camera.eye.distanceTo(vp.camera.target) - d) < 0.02:
            break
    got = vp.camera.eye.distanceTo(vp.camera.target)
    assert abs(got - d) < 0.05, f"camera distance {got:.3f}, wanted {d:.3f}"


def main(a):
    app = adsk.core.Application.get()
    doc, des = find(app, a["tag"])
    if app.activeDocument != doc:
        doc.activate()
    adsk.doEvents()
    root = des.rootComponent

    show, hide = a.get("show", []), a.get("hide", [])
    for i in range(root.occurrences.count):
        occ = root.occurrences.item(i)
        n = occ.component.name
        on = (not show or any(s in n for s in show)) and not any(s in n for s in hide)
        if occ.isLightBulbOn != on:
            occ.isLightBulbOn = on
    for i in range(root.occurrences.count):
        occ = root.occurrences.item(i)
        m = a.get("pose", {}).get(occ.component.name)
        mat = adsk.core.Matrix3D.create()
        if m:
            mat.setWithArray(m)
        occ.transform2 = mat                 # unposed parts go back to the static design pose
    lib = app.materialLibraries.itemByName("Fusion Appearance Library")
    for key, look in a.get("looks", {}).items():
        ap = des.appearances.itemByName(look) or des.appearances.addByCopy(lib.appearances.itemByName(look), look)
        for i in range(root.occurrences.count):
            occ = root.occurrences.item(i)
            if key in occ.component.name:
                for j in range(occ.component.bRepBodies.count):
                    occ.component.bRepBodies.item(j).appearance = ap
    adsk.doEvents()

    lo, hi, corners = visible_corners(root)
    c = [(p + q) / 2 for p, q in zip(lo, hi)]
    az, el = math.radians(a["az"]), math.radians(a["el"])
    to_eye = [math.cos(el) * math.cos(az), math.cos(el) * math.sin(az), math.sin(el)]
    up = [0, 0, 1]
    view = [-x for x in to_eye]
    right = unit(cross(view, up))
    upv = unit(cross(right, view))
    th = math.tan(math.radians(a["fov"]) / 2)
    tv = th * a["h"] / a["w"]
    d = 0.0
    for p in corners:
        rel = sub(p, c)
        off = dot(rel, view)
        d = max(d, abs(dot(rel, right)) / (a["fill"] * th) - off, abs(dot(rel, upv)) / (a["fill"] * tv) - off)
    eye = [c[i] + d * to_eye[i] for i in range(3)]
    vp = app.activeViewport
    os.makedirs(a["out_dir"], exist_ok=True)
    base = os.path.join(a["out_dir"], a["name"])
    info = {"bbox_cm": [lo, hi], "center": c, "d": d, "eye": eye, "vp": [vp.width, vp.height], "args": a}

    if a.get("line"):
        set_camera(vp, eye, c, up, 2 * math.atan(tv), d)
        style0 = vp.visualStyle
        vp.visualStyle = adsk.core.VisualStyles.WireframeWithVisibleEdgesOnlyVisualStyle
        vp.refresh()
        adsk.doEvents()
        opt = adsk.core.SaveImageFileOptions.create(base + "_line.png")
        opt.width, opt.height = a["w"] * 2, a["h"] * 2
        opt.isBackgroundTransparent = True
        opt.isAntiAliased = True
        ok = vp.saveAsImageFileWithOptions(opt)
        vp.visualStyle = style0
        if not ok or not os.path.exists(base + "_line.png"):
            raise RuntimeError("linework capture failed (Fusion window minimised or busy?)")

    if a.get("render", True):
        set_camera(vp, eye, c, up, 2 * math.atan(th * vp.height / vp.width), d)
        rm = des.renderManager
        ss = rm.sceneSettings
        envs = rm.renderEnvironments
        ss.backgroundEnvironment = [envs.item(i) for i in range(envs.count) if envs.item(i).name == "Sharp Highlights"][0]
        ss.backgroundSolidColor = adsk.core.Color.create(8, 8, 9, 255)
        ss.isGroundDisplayed = a.get("ground", True)
        ss.isGroundReflections = a.get("ground", True)
        if a.get("ground", True):           # Fusion refuses a roughness without reflections
            ss.groundRoughness = 0.15
        rr = rm.rendering
        rr.aspectRatio = adsk.fusion.RenderAspectRatios.CustomRenderAspectRatio
        rr.resolutionWidth, rr.resolutionHeight = a["w"], a["h"]
        rr.renderQuality = a.get("quality", 45)
        if os.path.exists(base + "_render.png"):
            os.remove(base + "_render.png")
        fut = rr.startLocalRender(base + "_render.png", vp.camera)
        info["render"] = [fut.imageWidth, fut.imageHeight]
    with open(base + "_info.json", "w") as f:
        json.dump(info, f, indent=1, default=str)
    return {"d_cm": round(d, 2), "vp": info["vp"], "render": info.get("render")}
