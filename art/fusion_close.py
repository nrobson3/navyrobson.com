"""Fusion job: close the site's own unsaved shot documents (design attribute ('site', 'doc') = tag),
discarding them. Fusion is shared with other sessions' client work: nothing without the tag is touched.

    python <fsae>/scripts/fusion/fusion_client.py art/fusion_close.py '{"tag": "fsae-site"}'
"""
import adsk.core
import adsk.fusion


def main(args):
    app = adsk.core.Application.get()
    closed = []
    for i in range(app.documents.count - 1, -1, -1):
        d = app.documents.item(i)
        try:
            des = adsk.fusion.Design.cast(d.products.itemByProductType("DesignProductType"))
        except Exception:
            continue
        if not des:
            continue
        at = des.attributes.itemByName("site", "doc")
        if at and at.value == args["tag"] and not d.isSaved:
            closed.append(d.name)
            d.close(False)
    return {"closed": closed, "left": app.documents.count}
