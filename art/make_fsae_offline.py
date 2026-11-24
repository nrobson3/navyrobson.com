"""FSAE figures drawn offline, on the site's black ground, from the suspension project's own data.

  art/raw/fsae_lc4.png              the LC4 von Mises contour, outboard and inboard views, from the
                                    project's cached level-1 re-solve (the same solve its write-up plots)
  art/raw/fsae_upright_render.png   the upright from the same two views, in machined aluminium

The renderer is the project's own z-buffer (scripts/render.py); only colours and ground change.
Refuses a cached solve whose peak differs from data/fea_lc4_plot.json.

    python art/make_fsae_offline.py
"""
import json
import sys
from pathlib import Path

import numpy as np
from PIL import Image

ROOT = Path(__file__).resolve().parent.parent
RAW = ROOT / "art" / "raw"
FSAE = Path.home() / "OneDrive/Documents/Ai/Claude/deliverables/portfolio-projects/01-front-suspension"
sys.path.insert(0, str(FSAE / "scripts"))
sys.path.insert(0, str(FSAE / "scripts" / "drawings"))
from render import render  # noqa: E402

GROUND = (9 / 255, 9 / 255, 11 / 255)
ALU = (0.70, 0.72, 0.76)
EXCLUDED = (0.36, 0.37, 0.40)
# the plot's own two views (scripts/fea/plot_lc4.py VIEWS)
VIEWS = ((1.0, 1.6, 0.9), (-1.0, -1.6, 0.7))
CMAP_LO = 0.10  # turbo's darkest blues vanish on black, so the scale starts a little in


def views(V):
    c = (V.min(0) + V.max(0)) / 2
    span = float(np.linalg.norm(V.max(0) - V.min(0)))
    return [(c + np.asarray(d) / np.linalg.norm(d) * 3 * span, c) for d in VIEWS]


def crop(img, pad=24):
    ink = np.abs(img - np.asarray(GROUND)).max(axis=2) > 0.02
    rows, cols = np.where(ink.any(axis=1))[0], np.where(ink.any(axis=0))[0]
    r0, r1 = max(rows[0] - pad, 0), min(rows[-1] + pad, img.shape[0] - 1)
    c0, c1 = max(cols[0] - pad, 0), min(cols[-1] + pad, img.shape[1] - 1)
    return img[r0:r1 + 1, c0:c1 + 1]


def side_by_side(images, width=1600, gap=40):
    """Two crops on one ground-coloured sheet, scaled to a shared height and centred."""
    h = max(i.shape[0] for i in images)
    scaled = [np.asarray(Image.fromarray((i * 255).round().astype(np.uint8)).resize(
        (round(i.shape[1] * h / i.shape[0]), h), Image.LANCZOS)) for i in images]
    total = sum(s.shape[1] for s in scaled) + gap
    k = width / total
    scaled = [np.asarray(Image.fromarray(s).resize((round(s.shape[1] * k), round(h * k)), Image.LANCZOS)) for s in scaled]
    H = scaled[0].shape[0]
    out = np.zeros((H, width, 3), np.uint8)
    out[:] = np.round(np.asarray(GROUND) * 255).astype(np.uint8)
    x = 0
    for s in scaled:
        out[:, x:x + s.shape[1]] = s
        x += s.shape[1] + round(gap * k)
    return Image.fromarray(out)


def lc4():
    import matplotlib
    plot = json.loads((FSAE / "data" / "fea_lc4_plot.json").read_text())
    caches = sorted((FSAE / ".tmp" / "fea").glob("lc4_plot_*.npz"), key=lambda p: p.stat().st_mtime)
    z = np.load(caches[-1], allow_pickle=False)
    meta = json.loads(str(z["meta"]))
    if abs(meta["peak"] / plot["peak_MPa"] - 1) > 1e-6:
        raise RuntimeError(f"cached solve peak {meta['peak']} differs from data/fea_lc4_plot.json {plot['peak_MPa']}")
    V, F, val = z["V"], z["F"], z["val"]
    vmax = 10 * np.ceil(meta["peak"] / 10)
    cmap = matplotlib.colormaps["turbo"]
    rgb = cmap(CMAP_LO + (1 - CMAP_LO) * np.clip(val / vmax, 0, 1))[:, :3]
    rgb[val < 0] = EXCLUDED
    imgs = [crop(render(V, F, rgb, eye, tgt, width=1100, height=1100, ssaa=2, bg=GROUND, spec=0.08)) for eye, tgt in views(V)]
    side_by_side(imgs).save(RAW / "fsae_lc4.png")
    stops = [matplotlib.colors.to_hex(cmap(CMAP_LO + (1 - CMAP_LO) * t)) for t in np.linspace(0, 1, 9)]
    print(f"lc4: peak {meta['peak']:.1f} MPa, scale 0-{vmax:g} MPa, stops {stops}")


def upright():
    import views as VW
    m = VW.mesh_solid(FSAE / "cad" / "upright" / "upright_L.step", size=1.0, curvature=24)
    V, F = np.asarray(m.vertices), np.asarray(m.faces)
    imgs = [crop(render(V, F, ALU, eye, tgt, width=1100, height=1100, ssaa=2, bg=GROUND)) for eye, tgt in views(V)]
    side_by_side(imgs).save(RAW / "fsae_upright_render.png")
    print(f"upright: {len(F)} triangles")


if __name__ == "__main__":
    RAW.mkdir(parents=True, exist_ok=True)
    lc4()
    upright()
