"""Fusion shots of the FSAE suspension for the site, from the project's own CAD archive.

    python art/shoot_fsae.py            # every shot
    python art/shoot_fsae.py plate      # one shot

Needs Fusion running. Opens cad/FSAE_front_suspension_v1.7_stepE.f3d as an unsaved document
tagged ('site', 'doc') = fsae-site (re-used if already open), then runs art/fusion_shot.py once
per shot through the suspension project's fusion_client, and waits for each render. Poses come
from the project's kinematic solver, so a posed view is exactly what its sweep checked.
Then: python art/make_web_art.py fsae; python art/make_work_art.py fsae.
"""
import sys
import time
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
RAW = ROOT / "art" / "raw"
FSAE = Path.home() / "OneDrive/Documents/Ai/Claude/deliverables/portfolio-projects/01-front-suspension"
sys.path.insert(0, str(FSAE / "scripts"))
sys.path.insert(0, str(FSAE / "scripts" / "fusion"))
from fusion_client import run_job  # noqa: E402

TAG = "fsae-site"
CORNER = ["L Hub", "L Brake disc", "L Caliper", "L Upright", "L Upper wishbone", "L Lower wishbone", "L Tie rod",
          "L Pushrod", "L Rocker", "L Damper", "L ARB lever", "L Drop link"]
SHOTS = {
    # the calibre plate: the left corner without its wheel, from outboard and above, so the
    # wishbones run up the frame to the rocker and coilover; shot large, cut to the outline
    "plate": dict(name="fsae", show=CORNER, az=60, el=44, fov=20, fill=0.88, w=1440, h=1920, line=True, quality=50),
    # both corners on the context frame, as the write-up's first CAD figure
    "assembly": dict(name="fsae_assembly", hide=["Skeleton", "Driver"], az=46, el=20, fov=20, fill=0.92,
                     w=1600, h=1000, quality=50),
    # from above at full bump and full lock: the pose where the rim comes closest to the lower wishbone
    "full_lock": dict(name="fsae_full_lock", hide=["Skeleton", "Driver", "Tyre"], az=180, el=88, fov=20, fill=0.94,
                      w=1600, h=1000, quality=50, ground=False, pose=(25.0, 25.0, 25.3)),
}


def main(only):
    run_job(str(ROOT / "art" / "fusion_open_archive.py"),
            {"path": str(FSAE / "cad" / "FSAE_front_suspension_v1.7_stepE.f3d"), "tag": TAG}, timeout=600)
    for key, shot in SHOTS.items():
        if only and key not in only:
            continue
        args = dict(shot, tag=TAG, out_dir=str(RAW))
        if "pose" in args:
            from capture import pose_payload  # the project's own solver -> component matrices (cm)
            args["pose"] = pose_payload(*args["pose"])
        out = RAW / f"{args['name']}_render.png"
        out.unlink(missing_ok=True)
        print(key, run_job(str(ROOT / "art" / "fusion_shot.py"), args, timeout=360), flush=True)
        t0 = time.time()
        while not (out.exists() and out.stat().st_size > 0):     # the render finishes after the job returns
            if time.time() - t0 > 900:
                raise TimeoutError(f"no render after 900 s: {out}")
            time.sleep(5)
        time.sleep(3)
        print(f"  render after {time.time() - t0:.0f} s", flush=True)


if __name__ == "__main__":
    main(sys.argv[1:])
