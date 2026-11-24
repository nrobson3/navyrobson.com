"""Figures for the project pages: copied from each project's own folder into public/work/<id>/.

Each entry names a source file, the published name and the largest width to keep. Images are
written as WebP; PDFs are copied as they are. Re-run after a source figure changes.

    python art/make_work_art.py            # every project
    python art/make_work_art.py fsae       # one project
"""
import shutil
import sys
from pathlib import Path

from PIL import Image

ROOT = Path(__file__).resolve().parent.parent
RAW = ROOT / "art" / "raw"
CLAUDE = Path.home() / "OneDrive/Documents/Ai/Claude"
FSAE = CLAUDE / "deliverables/portfolio-projects/01-front-suspension"
V1 = CLAUDE / "deliverables/portfolio-site/site/assets/img"
# a figure cut down before it is resized: (left, top, right, bottom) in source pixels.
# The full-lock view is framed on the whole chassis; the clearance it shows is at the front.
CROPS = {("fsae", "full-lock.webp"): (40, 150, 1560, 780)}

# (project id, source, published name, max width)
FIGURES = [
    ("fsae", RAW / "fsae_assembly_render.png", "assembly.webp", 1600),
    ("fsae", RAW / "fsae_upright_render.png", "upright.webp", 1600),
    ("fsae", RAW / "fsae_lc4.png", "lc4.webp", 1600),
    ("fsae", RAW / "fsae_full_lock_render.png", "full-lock.webp", 1600),
    ("fsae", FSAE / "drawings/FS1-UPR-001.png", "FS1-UPR-001.webp", 2400),
    ("fsae", FSAE / "drawings/FS1-UPR-001.pdf", "FS1-UPR-001.pdf", 0),
] + [
    # the other four pages reuse the media already prepared for them (renders on light grey,
    # drawings, the motion studies), shown as prints laid on the page
    (pid, V1 / pid_v1 / f, out, 1600)
    for pid, pid_v1, files in (
        ("gimbal", "gimbal", [("pan-range.jpg", "pan-range.webp"), ("gear-stage.jpg", "gear-stage.webp"),
                              ("exploded.jpg", "exploded.webp"), ("printed-parts.jpg", "printed-parts.webp"),
                              ("drawing-ga.jpg", "drawing-ga.webp"), ("video-poster.jpg", "video-poster.webp"),
                              ("motion-study.mp4", "motion-study.mp4")]),
        ("snapfit", "snapfit", [("undercut-a-vs-b.jpg", "undercut-a-vs-b.webp"), ("snap-calc.jpg", "snap-calc.webp"),
                                ("parting-line.jpg", "parting-line.webp"), ("draft-analysis.jpg", "draft-analysis.webp"),
                                ("drawing.jpg", "drawing.webp")]),
        ("gearbox", "gearbox", [("stage-stack.jpg", "stage-stack.webp"), ("exploded.jpg", "exploded.webp"),
                                ("drawing-assembly.jpg", "drawing-assembly.webp")]),
        ("brake", "service-brake", [("motion-study.gif", "motion-study.gif"), ("actuator.jpg", "actuator.webp"),
                                    ("drawing-link.jpg", "drawing-link.webp")]),
    )
    for f, out in files
]


def main(only: list[str]) -> None:
    for pid, src, name, max_w in FIGURES:
        if only and pid not in only:
            continue
        if not src.exists():
            print(f"missing {src}")
            continue
        dst = ROOT / "public" / "work" / pid / name
        dst.parent.mkdir(parents=True, exist_ok=True)
        if src.suffix.lower() in (".pdf", ".mp4", ".gif"):
            shutil.copyfile(src, dst)
            print(f"{pid}/{name}: {dst.stat().st_size // 1024} KB (copied)")
            continue
        im = Image.open(src)
        im = im.convert("RGBA" if im.mode in ("RGBA", "LA", "P") else "RGB")
        if (pid, name) in CROPS:
            im = im.crop(CROPS[(pid, name)])
        if max_w and im.width > max_w:
            im = im.resize((max_w, round(im.height * max_w / im.width)), Image.LANCZOS)
        im.save(dst, quality=86, method=6)
        print(f"{pid}/{name}: {im.width}x{im.height}, {dst.stat().st_size // 1024} KB")


if __name__ == "__main__":
    main(sys.argv[1:])
