import type { WorkPage } from './types'

// From the delivered Rev B package and the portfolio write-up. The client cleared renders, the
// motion video, the write-up and the drawing sheets for portfolio use; files stay with the client.
const img = '/work/gimbal'

export const gimbal: WorkPage = {
  description:
    'A two-axis pan-tilt gimbal for a DJI O4 Lite FPV camera on two 1.5 g linear servos, designed for a client in Fusion 360: ±140.6° pan through a 1.5:1 gear stage, ±79.3° tilt, clash-free across 15 poses.',
  howMade:
    'Shown with the client’s permission. The Fusion 360 and print files stay with the client.',
  sections: [
    {
      id: 'brief',
      title: 'The brief',
      blocks: [
        {
          type: 'p',
          text: 'A client building a small FPV aircraft asked for a CAD model of a pan-tilt gimbal for a DJI O4 Lite camera. I delivered it as a verified, print-ready mechanism with a motion study and a build guide, in 3 days.',
        },
        {
          type: 'list',
          items: [
            'Two axes, each driven by a 1.5 g linear servo with a 9 mm stroke. The client chose rack and pinion on both, so the range is set by the gear ratio.',
            'Designed for FDM printing, in a long, narrow, stacked layout with the camera on top.',
            'Required: the Fusion 360 files and an accurate model that fits every component.',
          ],
        },
      ],
    },
    {
      id: 'requirements',
      title: 'Requirements',
      blocks: [
        {
          type: 'list',
          items: [
            'Pan of at least ±90° at the start, raised to ±140° mid-project; tilt ±70–80°.',
            'Mounts on 4 × M2 screws, and stays light enough for a small aircraft.',
            'The camera’s coax cable has to survive the full swing without being pinched.',
            'No dimension drawing existed for the servo, so the design had to tolerate the real part being slightly different.',
          ],
        },
        {
          type: 'figure',
          src: `${img}/pan-range.webp`,
          w: 1600,
          h: 1200,
          tone: 'sheet',
          alt: 'Top view of the gimbal showing its ±140 degree pan sweep',
          caption: 'The pan sweep from above: ±140.6°.',
        },
      ],
    },
    {
      id: 'gears',
      title: 'Getting ±140° from 9 mm',
      blocks: [
        {
          type: 'list',
          items: [
            'Rotation from a rack is stroke × 360 / (π · m · z). At module 0.5, a single pinion giving ±140° would need about 7 teeth: too small to print or to mesh reliably.',
            'So the rack drives an 11-tooth idler whose 18-tooth gear turns a 12-tooth output: a 1.5:1 stage that gives ±140.64°.',
            'Load was never the constraint; the tilt servo has about 75 times the torque it needs. The real limits were FDM tooth accuracy, backlash and cable routing.',
            'Every mesh got 0.1 mm of extra centre distance to allow for FDM tolerance.',
          ],
        },
        {
          type: 'figure',
          src: `${img}/gear-stage.webp`,
          w: 1600,
          h: 1200,
          tone: 'sheet',
          alt: 'Close-up of the rack, idler and output gear of the pan stage',
          caption: 'The pan stage: rack, 11T idler, then 18T to the 12T output.',
        },
      ],
    },
    {
      id: 'development',
      title: 'Design development',
      blocks: [
        {
          type: 'list',
          items: [
            'Floating forks on the servo sliders absorb the tab’s position error (−0.75 / +0.3 mm) without editing the model.',
            'The servo’s size is a parameter, so the client can drop in the real dimensions later.',
            'A 2.1 mm gap under the turning frame and zip-tie points on the frame and base keep the coax clear through the whole swing.',
            'Only one part needs supports; every other part prints flat. A test coupon checks the gear mesh before the full print.',
          ],
        },
        {
          type: 'figure',
          src: `${img}/exploded.webp`,
          w: 1280,
          h: 1600,
          tone: 'sheet',
          narrow: true,
          alt: 'Exploded view of the gimbal parts',
          caption: 'The parts, exploded along the build order.',
        },
        {
          type: 'figure',
          src: `${img}/printed-parts.webp`,
          w: 1600,
          h: 1490,
          tone: 'sheet',
          alt: 'The nine printed parts laid out flat in print orientation',
          caption: 'The nine printed parts, in print orientation.',
        },
      ],
    },
    {
      id: 'validation',
      title: 'Validation',
      blocks: [
        {
          type: 'list',
          items: [
            'Real joints and motion links: dragging a servo slider drives the racks, gears, frame and camera together.',
            '15 pan and tilt poses checked clash-free, every end stop included, with the gear clearance measured at 0.042–0.044 mm at every pose.',
            'Every assembly step simulated as a movement. That caught two faults a motion sweep can’t see: a guide rail 0.05 mm from the servo body, and an idler gear trapped so it could not be assembled. Both were fixed before delivery.',
            'The stock 100 mm coax turned out too short for the full swing, and the client heard that before the model was finished.',
          ],
        },
        {
          type: 'video',
          src: `${img}/motion-study.mp4`,
          poster: `${img}/video-poster.webp`,
          w: 1280,
          h: 960,
          label: 'Motion study of the gimbal panning and tilting through its full range',
          caption: 'The motion study, driven through the joints rather than keyframed.',
        },
      ],
    },
    {
      id: 'delivered',
      title: 'What was delivered',
      blocks: [
        {
          type: 'list',
          items: [
            'A parametric Fusion 360 file with joints, an assembly STEP, 9 print-oriented STLs and a test coupon.',
            'An 8-page PDF build guide (assembly order, screw lengths, print settings) and the motion video.',
            'A 3-sheet drawing set, drawn afterwards from the model.',
          ],
        },
        {
          type: 'figure',
          src: `${img}/drawing-ga.webp`,
          w: 1600,
          h: 1131,
          tone: 'sheet',
          alt: 'General assembly drawing with a section through the pan axis, balloons and a parts list',
          caption: 'General assembly: a section through the pan axis, balloons and the parts list.',
        },
        {
          type: 'note',
          text: '“The guy went above and beyond, I just asked for a simple cad model and he gave me a full motion analysis...” The client’s review on Upwork, 5.0.',
        },
      ],
    },
  ],
  files: [{ label: 'The gimbal on my Upwork profile', href: 'https://www.upwork.com/freelancers/navyrobson?p=2105692152015560704', note: 'Upwork' }],
}
