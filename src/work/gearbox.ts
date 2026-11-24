import type { WorkPage } from './types'

// From the rebuild's measured results (Fusion measureManager), July 2026.
const img = '/work/gearbox'

export const gearbox: WorkPage = {
  description:
    'A 16:1 two-stage helical planetary gearbox for a NEMA 17 stepper, rebuilt from the gear maths up: 18/18/54 teeth, a coupled phasing condition for the shared helical ring, and every mesh gap measured.',
  howMade: 'A rebuild of my own earlier model, after an audit found it broken.',
  sections: [
    {
      id: 'brief',
      title: 'The brief',
      blocks: [
        {
          type: 'p',
          text: 'My first gearbox model looked right on screen, but it wasn’t. I rebuilt it from the gear maths up, then measured every mesh instead of trusting how it looked.',
        },
        {
          type: 'list',
          items: [
            'A compact 16:1 reduction for a NEMA 17 stepper: 42 mm frame, 31 mm bolt square, 5 mm shaft.',
            'Two planetary stages sharing one ring gear, with helical teeth for quieter running.',
          ],
        },
      ],
    },
    {
      id: 'wrong',
      title: 'What was wrong',
      blocks: [
        {
          type: 'list',
          items: [
            'Planets at −118° and +122° instead of ±120°, and one planet sitting on top of the sun: about 31 mm of solid overlap.',
            'A 15-tooth sun undercuts at a 20° pressure angle; the minimum is 17 teeth.',
            'No backlash, no parameters, and six identical planets built as three different components.',
          ],
        },
      ],
    },
    {
      id: 'analysis',
      title: 'The gear maths',
      blocks: [
        {
          type: 'list',
          items: [
            'The sun went to 18 teeth. The assembly condition still holds: (18 + 54) / 3 = 24, an integer, so three planets fit evenly.',
            'Transverse module 1.25, 0.2 mm of backlash, a 22.5 mm centre distance.',
            'Hands: sun right-hand, planets and ring left-hand. External meshes need opposite hands; internal meshes need the same hand.',
            'With one ring spanning both stages, the helix gives each stage a different tooth phase. Solving it needed the coupled condition 4Θ ≡ 3R + S (mod 120°). My first attempt missed it and left stage 2 half a tooth out.',
          ],
        },
        {
          type: 'figure',
          src: `${img}/stage-stack.webp`,
          w: 1080,
          h: 1440,
          narrow: true,
          alt: 'The two planetary stages stacked on the shared ring gear',
          caption: 'The two stages on their shared ring.',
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
            'Input sun to carrier 1, whose hub is the stage-2 sun, to carrier 2 and the output shaft.',
            'Cage carriers with press-fit dowel pins, so the planets can actually be assembled.',
            'A 6901 bearing on the output and a 6801 between the stages; the suns float so the planets share the load.',
            '20 parts plus fasteners. The motor bolts sit in counterbores, because a raised head would hit the spinning carrier.',
          ],
        },
        {
          type: 'figure',
          src: `${img}/exploded.webp`,
          w: 1600,
          h: 900,
          tone: 'sheet',
          alt: 'Exploded view of the full gearbox',
          caption: 'The 20 parts, exploded.',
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
            'Mesh gaps measured on every planet: stage 1 is 0.1636 mm sun-side and 0.1141 mm ring-side. All three planets read the same, which proves the 120° phasing is exact.',
            'A pairwise distance check across all 22 bodies found no unintended interference.',
            'It did find the output bearing clamped: the cap’s 14 mm shoulder overlapped the 15 mm rotating inner race. I opened it to 16 mm and measured again.',
            'With joints and motion links, turning the sun 90° turns the output 5.625°: 16.000:1, measured rather than stated.',
          ],
        },
        {
          type: 'figure',
          src: `${img}/drawing-assembly.webp`,
          w: 1600,
          h: 2262,
          tone: 'sheet',
          narrow: true,
          alt: 'Assembly drawing sheet with a section view and a bill of materials',
          caption: 'Sheet 1 of the 4-sheet drawing set: the assembly section and bill of materials.',
        },
      ],
    },
    {
      id: 'delivered',
      title: 'What it includes',
      blocks: [
        {
          type: 'list',
          items: [
            'A fully jointed Fusion 360 assembly with motion links and user parameters.',
            'A 4-sheet A3 ISO drawing set: the assembly with its BOM, the planet, the carrier and the ring.',
            'Renders, a section, an exploded view and a motion video.',
          ],
        },
      ],
    },
  ],
  files: [
    { label: 'Gear generator on GitHub', href: 'https://github.com/nrobson3/fusion360-parametric-parts', note: 'GitHub' },
    { label: 'The gearbox on my Upwork profile', href: 'https://www.upwork.com/freelancers/navyrobson?p=2082124352456065024', note: 'Upwork' },
  ],
}
