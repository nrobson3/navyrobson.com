"""Share images (1200 x 630, the size LinkedIn and Slack preview) for every page: public/og/<id>.jpg.

Each is cut from an existing render of the project, centred on the subject. The homepage
shares the lead project's image (hero.plate in src/content.ts).

    python art/make_og.py
"""
from pathlib import Path

from PIL import Image

ROOT = Path(__file__).resolve().parent.parent
RAW = ROOT / "art" / "raw"
V1 = Path.home() / "OneDrive/Documents/Ai/Claude/deliverables/portfolio-site/site/assets/img"
OUT = ROOT / "public" / "og"
W, H = 1200, 630

# (id, source, vertical centre of the subject as a share of the source height)
SOURCES = [
    ("fsae", RAW / "fsae_assembly_render.png", 0.46),
    ("gimbal", V1 / "gimbal" / "cover.jpg", 0.5),
    ("snapfit", V1 / "snapfit" / "cover.jpg", 0.5),
    ("gearbox", V1 / "gearbox" / "cover.jpg", 0.5),
    ("brake", V1 / "service-brake" / "cover.jpg", 0.5),
]


def main() -> None:
    OUT.mkdir(parents=True, exist_ok=True)
    for pid, src, cy in SOURCES:
        im = Image.open(src).convert("RGB")
        k = max(W / im.width, H / im.height)
        im = im.resize((round(im.width * k), round(im.height * k)), Image.LANCZOS)
        x0 = (im.width - W) // 2
        y0 = min(max(round(im.height * cy - H / 2), 0), im.height - H)
        im.crop((x0, y0, x0 + W, y0 + H)).save(OUT / f"{pid}.jpg", quality=85, optimize=True, progressive=True)
        print(f"og/{pid}.jpg: {(OUT / f'{pid}.jpg').stat().st_size // 1024} KB")


if __name__ == "__main__":
    main()
