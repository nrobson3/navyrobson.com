import type { WorkPage } from './types'

// Condensed from the project's generated write-up (WRITEUP.md, hardpoints v1.7, step E).
// Every number here is quoted from it; change the write-up first, then this page.
const img = '/work/fsae'

export const fsae: WorkPage = {
  description:
    'A pushrod double-wishbone front suspension for a 10-inch FSAE-class car, from requirements to a GD&T drawing: kinematics, loads, upright FEA and fatigue, a 279-pose clearance sweep and a costed BOM.',
  howMade:
    'Built from public data only: no team data, hardpoints or CAD. I set the brief and the four main design choices and reviewed each checkpoint. The analysis code, the Fusion 360 build scripts and the detailed technical decisions were produced with an AI coding assistant (Claude); every decision is recorded with its reason.',
  sections: [
    {
      id: 'brief',
      title: 'The brief',
      blocks: [
        {
          type: 'p',
          text: 'A front suspension for an FSAE-class car, taken from requirements to drawings, where every number traces back to the file that produced it. The scope is everything past the chassis, at both front corners:',
        },
        {
          type: 'list',
          items: [
            'wishbones on spherical rod ends;',
            'a pushrod, a rocker and an inboard coilover (Öhlins TTX25);',
            'an anti-roll bar;',
            'the steering linkage to a Kaz rack;',
            'the upright, hub, bearings and brake (a Wilwood PS-1 caliper on a floating disc);',
            'the tabs and brackets that join it all to an assumed chassis.',
          ],
        },
        {
          type: 'p',
          text: 'The car is my own reference vehicle inside published FSAE ranges: 1550 mm wheelbase, 1220 mm front track, 290 kg with a 68 kg driver, 47 % on the front axle, 10-inch wheels and no aero. The main targets came from public practice:',
        },
        {
          type: 'table',
          head: ['Target', 'Value'],
          rows: [
            ['Camber recovery in roll', '60–80 %'],
            ['Bump steer', 'under 0.1° of toe change'],
            ['Roll gradient', 'about 1.0°/g (0.9–1.1)'],
            ['Front share of the lateral load transfer, which sets the handling balance', '52 %'],
            ['Front ride frequency', '2.8 Hz ± 5 %'],
          ],
          caption:
            'The ride frequency was lowered from 3.2 Hz by a recorded requirement change, because the roll and ride targets conflicted.',
        },
        {
          type: 'figure',
          src: `${img}/assembly.webp`,
          w: 1600,
          h: 1000,
          alt: 'Both front corners on a tube frame: wishbones, pushrods, rockers, two coilovers, the anti-roll bar and the steering rack',
          caption:
            'The CAD is generated from one hardpoint file and posed by the kinematic solver. The tube frame is context, not designed.',
        },
      ],
    },
    {
      id: 'architecture',
      title: 'Architecture, and why',
      blocks: [
        {
          type: 'list',
          items: [
            '**Pushrod to a rocker and an inboard coilover.** It takes the spring and damper off the wheel, lets the motion ratio be designed (0.908–0.935 over ±25 mm, rising 2.02 %), and gives the anti-roll bar a clean connection.',
            '**10-inch wheels.** Lighter, but they make the upright, bearings and brake hard to package. That packaging is most of the work.',
            '**The upright is code.** One script builds the solid for both the Fusion assembly and the FEA, so the part analysed is the part drawn.',
            '**Real parts throughout:** an Öhlins TTX25 damper, Aurora rod ends and spherical bearings, SKF 32008 X tapered-roller hub bearings, and a Wilwood PS-1 caliper taken from its published drawing.',
            '**An anti-roll bar set by the bar.** Three solid 4340 bars (10.2, 12.4 and 13.9 mm) swap to adjust it. An earlier design adjusted it with rotating blades, which could not work: turning a blade would twist the bolted drop link past its rod end’s rating, and a blade soft enough to set the rate would be overstressed in warp.',
          ],
        },
      ],
    },
    {
      id: 'kinematics',
      title: 'Kinematics',
      blocks: [
        {
          type: 'table',
          head: ['', 'Result', 'Target'],
          rows: [
            ['Static camber / caster / kingpin inclination', '−1.25° / 5° / 7°', '−1.0 to −1.5° / 3–6° / 4–8°'],
            ['Scrub radius / mechanical trail', '16.5 / 15 mm', '0–20 / 10–20 mm'],
            ['Camber recovery in roll, outside wheel', '61.9–62.6 %', '60–80 %'],
            ['Bump steer over ±25 mm', '0.0001°, effectively zero', 'under 0.1°'],
            ['Ackermann, 5° to the stop', '43.8–45 %', '40–60 %'],
            ['Roll-centre height / its movement in roll', '39.1 / 1.39 mm', '20–50 / under ±15 mm'],
            ['Roll-centre movement in heave, ±25 mm', '**35.2 mm**', 'under ±15 mm: **deviation DV-1**'],
            ['Ride frequency / roll gradient', '2.91 Hz / 0.995°/g', '2.8 Hz ± 5 % / about 1.0°/g'],
          ],
        },
        {
          type: 'chart',
          chart: 'fsae-camber',
          caption: 'Camber gain over the wheel travel, from the kinematic sweep. At ride height it sits at −1.25°, inside the static target.',
        },
        {
          type: 'chart',
          chart: 'fsae-bump-steer',
          caption: 'Bump steer: the toe change stays within 0.0002° over ±30 mm, so the line sits on zero inside the ±0.1° band.',
        },
        {
          type: 'p',
          text: '**The one kinematic miss is roll-centre movement in heave:** 35.2 mm over ±25 mm, against a target of under ±15 mm. It stays a failed requirement, recorded as deviation DV-1, not a redefined one.',
        },
        {
          type: 'chart',
          chart: 'fsae-roll-centre',
          caption:
            'The roll centre’s height above the ground over the wheel travel. It leaves the ±15 mm band beyond about 10 mm of travel each way: deviation DV-1.',
        },
        {
          type: 'list',
          items: [
            'No layout I tried reaches the target. Across the trade study the best migration stays between 26 and 29 mm at any camber recovery from 39 to 81 %, even with the upper pickups 270 mm out. This design sits at 35 mm because its upper pickups are held to the assumed chassis’s width and to the rim’s clearance at full lock.',
            'Relative to the body it moves 10.2 mm, and that change in the CG-to-roll-centre arm is what drives the load transfer.',
            'As a sensitivity, if only the front roll centre moved, the front’s share of the load transfer would range from 49.9 % to 54.1 % over ±25 mm. A tilt-table test at two ride heights is planned to measure it.',
          ],
        },
      ],
    },
    {
      id: 'loads',
      title: 'Loads',
      blocks: [
        {
          type: 'p',
          text: 'The load cases cover a 3 g bump, 1.6 g cornering on the outside and inside wheels, 1.5 g braking, 1.2 g braking with 1.2 g cornering (about 10 % beyond the friction ellipse), a pothole strike at 45°, a kerb strike, reverse braking, and the steering effort against a blocked wheel. No case combines a bump with cornering and no dynamic factor is applied; the margins cover that judgement, and pushrod strain gauges in the test plan will check it.',
        },
        {
          type: 'p',
          text: 'A 3D six-link solver gives every member force, and a separate 2D closed-form method on the 3 g bump agrees with it: pushrod compression 2741 N against 2739 N. Every link passes:',
        },
        {
          type: 'facts',
          rows: [
            { term: 'Tube yield', value: 'FoS 3.23' },
            { term: 'Column buckling, rod-end shanks included', value: 'FoS 2.32' },
            { term: 'Rod ends, on their ultimate rating', value: 'FoS 6.06' },
            { term: 'Ball joints, on their limit rating', value: 'FoS 4.76' },
          ],
        },
      ],
    },
    {
      id: 'upright',
      title: 'The upright',
      blocks: [
        {
          type: 'p',
          text: 'One machined 7075-T7351 part, 0.778 kg. It started as a layout part at over 600 MPa; the FEA shaped its next two versions and the fastener sweep the fourth.',
        },
        {
          type: 'figure',
          src: `${img}/upright.webp`,
          w: 1600,
          h: 1207,
          alt: 'The upright from outboard and from inboard: a bearing housing with clevis ears for the wishbones and a plate for the caliper',
          caption: 'Outboard (left) and inboard (right), rendered from the same STEP the FEA meshes and the drawing is made from.',
        },
        {
          type: 'list',
          items: [
            '**Method.** Open-source FEA (gmsh and scikit-fem) on quadratic tetrahedra, 961,794 degrees of freedom on the base mesh, loaded the way the part is: pin-bearing pressure in every clevis and bolt hole, tilted tapered-roller pressure on the cup seats, and the thrust on the central rib.',
            '**Fail-safes.** Every solve stops unless the applied loads balance, and every face a load case can load has its area checked against the build record.',
            '**Validation.** The method matches beam theory on a slender pin-loaded bar to within 0.04 %, recovers a hole’s stress concentration to about 0.5 %, and a thick ring under bore pressure to within 0.03 %.',
            '**Mesh refinement.** The governing peak changed 2.0 % between the two finest meshes (166, 167 and 170 MPa). It is still creeping up, so the peak carries that uncertainty; the FoS of 2.30, against a target of 1.5 on yield, allows for it.',
          ],
        },
        {
          type: 'figure',
          src: `${img}/lc4.webp`,
          w: 1600,
          h: 1206,
          alt: 'Von Mises stress contour on the upright for load case 4, outboard and inboard: highest at the roots of the upper arm and the caliper plate',
          scale: {
            // turbo, sampled as art/make_fsae_offline.py colours the part
            stops: ['#4559cb', '#3aa3fc', '#19e2bb', '#6dfe62', '#c3f134', '#f9bc39', '#f66c19', '#ca2a04', '#7a0403'],
            min: 0,
            max: 170,
            unit: 'MPa',
            ticks: [0, 50, 100, 170],
            note: 'Von Mises stress. Grey: kept out of the peak and checked separately.',
          },
          caption:
            'LC4 governs: 1.2 g braking with 1.2 g cornering on the outside wheel. Body peak 170 MPa, FoS 2.30 on the design yield. The grey zones (pin contact, held points, and two sharp corners the CAD kernel could not fillet) are kept out of the peak and checked separately.',
        },
        {
          type: 'p',
          text: 'What the FEA changed: the bearing housing’s wall; one plate for the caliper mount instead of two lugs, because the caliper’s offset twisted separate lugs; the fillets; and a boss where an ear grazed the housing, given away by a stress that kept growing as the mesh got finer.',
        },
        {
          type: 'p',
          text: '**Fatigue.** 7075 has no endurance limit, so the check is Miner’s rule over an assumed 3,000 km duty spectrum: the factor on every stress is 3.24. The stricter screen, unlimited life at the peak cornering load, gives only 1.12. That is recorded as deviation DV-3 and managed by a proof test and an inspection interval.',
        },
        {
          type: 'p',
          text: 'Two more deviations are recorded rather than hidden. The part weighs 0.778 kg against a 0.6 kg target set before the bearings had to grow (DV-4); the corner still meets its unsprung budget, 10.2 kg against 11 kg. And the upright has no slender section for a direct hand check of the FEA (DV-2), so a strain-gauged proof test will check the part itself.',
        },
        {
          type: 'figure',
          src: `${img}/FS1-UPR-001.webp`,
          w: 2400,
          h: 1695,
          tone: 'sheet',
          href: `${img}/FS1-UPR-001.pdf`,
          alt: 'Drawing FS1-UPR-001: the upright in four views with datums, geometric tolerances and a hole table',
          caption:
            'Drawing FS1-UPR-001, generated from the same solid: datums on the bearing axis, the rib and the lower ball-joint hole, and a hole table for the compound-angle holes. Select it to open the PDF.',
        },
      ],
    },
    {
      id: 'fit',
      title: 'Fit, clearance and every bolt',
      blocks: [
        {
          type: 'list',
          items: [
            '**Pose sweep.** The kinematic solver poses the CAD over 279 combinations of heave, roll, steer and warp, and every pair of parts is checked: 0 collisions. Parts that move against each other stay at least 5 mm apart (smallest 5.1 mm), and 3 mm inside the wheel (smallest 3.4 mm).',
            '**Rim clearance.** The tightest gap is the rim’s lip to the lower wishbone at full bump and full lock: 6.3 mm in the sweep and 6.4 mm from an independent analytic check, against a worst-case tolerance stack-up of 5.6 mm.',
            '**Fastener sweep.** Every washer, head, nut and thread insert goes through the same poses with its socket, its spanner and the path to pull the bolt out: 0 failures over 712 checks.',
          ],
        },
        {
          type: 'figure',
          src: `${img}/full-lock.webp`,
          w: 1520,
          h: 630,
          alt: 'Top view of the corner at full steering lock and full bump, the rim closest to the lower wishbone',
          caption: 'Full lock at full bump, from above: the pose where the rim comes closest to the lower wishbone.',
        },
        { type: 'p', text: 'What the sweeps found before anything was made:' },
        {
          type: 'list',
          items: [
            'a thread insert that could not fit its ear;',
            'a bolted clevis no key could reach;',
            'wishbone bolts no socket could reach beside their rail;',
            'a caliper bolt engaging its thread by only 5.6 mm, after the caliper mount grew during the FEA work.',
          ],
        },
        {
          type: 'p',
          text: 'Every joint is positively locked, every bolt length comes from a schedule that leaves two threads past its nut, and every rod end is in double shear or captured, as the 2026 FSAE rules require. The 8 warnings left are threads inside bought parts whose depths the makers don’t publish.',
        },
      ],
    },
    {
      id: 'setup',
      title: 'Setup and adjustment',
      blocks: [
        {
          type: 'table',
          head: ['Setting', 'Baseline', 'Adjusted by'],
          rows: [
            ['Camber', '−1.25°', 'The upper wishbone’s chassis rod ends: about 0.55° per turn of both, toe reset afterwards'],
            ['Toe', 'Set on the alignment rig', 'A turnbuckle tie rod: about 2.4° per turn, locked by jam nuts'],
            ['Ride height', 'As designed', 'The threaded spring perch: about 1.1 mm at the wheel per mm'],
            ['Spring', '150 lb/in (2.91 Hz)', 'A spring swap; this is the softest rate sold for the TTX25'],
            ['Anti-roll bar', 'Middle bar: 52.0 % front, 0.99°/g', 'Swap the bar: 48.9 % soft, 54.5 % stiff'],
            ['Bump steer', 'Effectively zero', 'Shims at the rack-end clevis, if the built car needs them'],
          ],
        },
      ],
    },
    {
      id: 'caught',
      title: 'What the checks caught',
      blocks: [
        { type: 'p', text: 'Most of the value is in what the checks found before anything was made:' },
        {
          type: 'list',
          items: [
            'hub bearings overloaded in cornering (static safety 0.69), fixed with a tapered-roller pair;',
            'a rim that hit the wishbones at full lock, fixed with a 6-inch-wide rim and a re-optimised layout;',
            'a pushrod mount that steering would have twisted past its rod end’s rating;',
            'a disc on a solid steel hat that would have passed its heat into the bearings, now floating on titanium bobbins;',
            'nylon-insert lock nuts where the rules’ 80 °C limit would not hold;',
            'an anti-roll bar that failed its fatigue check once the reliability factor was applied, now 4340 at 180 ksi with larger splined ends (FoS 1.58).',
          ],
        },
        {
          type: 'p',
          text: 'The checks also caught their own defects, each fixed before its result was used: FEA loads that did not balance, a hand-calculation model that read 50 % low, and an anti-roll bar 26 mm longer in the analysis than in the CAD.',
        },
      ],
    },
    {
      id: 'status',
      title: 'Status and what’s left',
      blocks: [
        {
          type: 'facts',
          rows: [
            { term: 'Requirements passing', value: '64' },
            { term: 'Accepted deviations', value: '4 (DV-1 to DV-4)' },
            { term: 'Actions', value: '1: a light helper spring to source' },
            { term: 'Unsprung mass', value: '10.2 kg, budget 11 kg' },
            { term: 'Costed BOM', value: 'About US$3,570 per corner' },
          ],
        },
        {
          type: 'p',
          text: 'The design is checked by analysis; the car has not been built. A DFMEA covers 23 failure modes (the highest risk priority number is 540 before the planned actions and 150 after), and an 8-test plan would verify it: alignment and bump steer, pushrod strain gauges, steering free play, a strain-rosette proof test of the upright, temperatures over an endurance-length run, the anti-roll bar’s rate and the load-transfer balance, a torque audit and an inspection schedule.',
        },
        {
          type: 'p',
          text: 'Still open: the helper spring (the main spring goes slack over the last 2.33 mm of droop), the wheel studs, the brake line pressure in the combined case (about 98 bar) against Wilwood’s rating, and fretting under the bearing cones and at the bolted ear holes.',
        },
        {
          type: 'note',
          text: 'The twelve hand-calculation packets are scripted answer keys, independent of the solver. I’m working them on paper; until that is done, none is claimed as checked by hand.',
        },
      ],
    },
    {
      id: 'next',
      title: 'What I’d do next',
      blocks: [
        {
          type: 'list',
          items: [
            'Build and test, starting with the pushrod strain gauges and the upright proof test.',
            'A quarter-car model to choose the damping, and the steering effort against lateral g.',
            'Design the chassis, and with it revisit the roll-centre target.',
          ],
        },
      ],
    },
  ],
  files: [
    { label: 'Code, data and the full write-up', href: 'https://github.com/nrobson3/fsae-front-suspension', note: 'GitHub' },
    { label: 'Upright drawing FS1-UPR-001', href: `${img}/FS1-UPR-001.pdf`, note: 'PDF' },
    {
      label: 'The suspension on my Upwork profile',
      href: 'https://www.upwork.com/freelancers/navyrobson?p=2125243881633497088',
      note: 'Upwork',
    },
  ],
}
