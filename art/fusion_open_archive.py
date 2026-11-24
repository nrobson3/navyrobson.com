"""Fusion job: open a Fusion archive (.f3d) as a new, unsaved document tagged for the site's shots.

ARGS: {"path": "<.f3d>", "tag": "<tag>"}. Run through the suspension project's fusion_client:
    python <fsae>/scripts/fusion/fusion_client.py art/fusion_open_archive.py '{"path": ..., "tag": ...}'

Fusion is shared with other sessions, so the document is found later by its design attribute
('site', 'doc') = tag, never by name or by being active. Re-running reuses an open one.
Returns the root components' names and how many bodies each holds.
"""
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
    return None, None


def main(args):
    app = adsk.core.Application.get()
    doc, des = find(app, args["tag"])
    reused = doc is not None
    if not reused:
        im = app.importManager
        doc = im.importToNewDocument(im.createFusionArchiveImportOptions(args["path"]))
        des = adsk.fusion.Design.cast(doc.products.itemByProductType("DesignProductType"))
        des.attributes.add("site", "doc", args["tag"])
    doc.activate()
    adsk.doEvents()
    root = des.rootComponent
    comps = []
    for i in range(root.occurrences.count):
        occ = root.occurrences.item(i)
        comps.append({"name": occ.component.name, "bodies": occ.component.bRepBodies.count,
                      "children": occ.childOccurrences.count, "visible": occ.isLightBulbOn})
    return {"doc": doc.name, "reused": reused, "occurrences": comps}
