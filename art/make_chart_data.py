"""Chart data for the project pages, read from each project's own result files.

The FSAE kinematic sweeps (data/sweep_*.csv in the suspension project) are copied here
rounded, so the site's charts plot exactly what the write-up reports.

    python art/make_chart_data.py
"""
import csv
import json
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
FSAE = Path.home() / "OneDrive/Documents/Ai/Claude/deliverables/portfolio-projects/01-front-suspension"
OUT = ROOT / "src" / "work" / "charts" / "fsae.json"


def read(name: str) -> tuple[str, list[dict[str, float]]]:
    lines = (FSAE / "data" / name).read_text(encoding="utf-8").splitlines()
    version = lines[0].lstrip("# ").strip() if lines[0].startswith("#") else ""
    rows = [r for r in csv.DictReader(l for l in lines if l and not l.startswith("#"))]
    return version, [{k: float(v) for k, v in r.items()} for r in rows]


def main() -> None:
    version, heave = read("sweep_heave.csv")
    z = [round(r["z_mm"], 2) for r in heave]
    out = {
        "source": f"01-front-suspension/data/sweep_heave.csv ({version})",
        "z": z,
        "camber": [round(r["camber_deg"], 4) for r in heave],
        "toe": [round(r["toe_in_change_deg"], 4) for r in heave],
        "rc": [round(r["rc_height_mm"], 2) for r in heave],
    }
    OUT.parent.mkdir(parents=True, exist_ok=True)
    OUT.write_text(json.dumps(out, separators=(",", ":")) + "\n", encoding="utf-8")
    i0 = z.index(0.0)
    print(f"{OUT.relative_to(ROOT)}: {len(z)} points, static camber {out['camber'][i0]}, rc {out['rc'][i0]} mm")


if __name__ == "__main__":
    main()
