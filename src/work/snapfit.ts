import type { WorkPage } from './types'

// From the project's DFM write-up (DFM_WRITEUP.md) and its measured checks.
const img = '/work/snapfit'

export const snapfit: WorkPage = {
  description:
    'A two-part ABS sensor housing redesigned so its snap fit moulds in a straight-pull tool: a pass-through core replaces two cam slides, at 0.74 % snap strain against 1.09 % allowed and with no face under 0.5° of draft.',
  howMade:
    'I set this brief myself, to show moulding work end to end: from the part to the tooling decisions.',
  sections: [
    {
      id: 'brief',
      title: 'The brief',
      blocks: [
        {
          type: 'p',
          text: 'A two-part housing for a wall-mounted room sensor. The design question was whether the snap fit could be moulded in a straight-pull tool, so the cam slides it would normally need could be designed out.',
        },
        {
          type: 'list',
          items: [
            'A temperature and humidity sensor on 2 × AAA cells, screwed to a wall.',
            'Two moulded parts: a body on the wall and a cover that snaps into it.',
            'The cover comes off for battery changes with a blade in the seam, and no screws show.',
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
            'A uniform 2.0 mm wall so no face sinks, with every rib and boss junction within 10 % of it.',
            '1.5° of draft on textured faces and at least 0.5° everywhere else.',
            'A snap that survives repeated service openings, not just one assembly.',
            'Cosmetic faces free of slide witness lines and gate marks.',
          ],
        },
        {
          type: 'figure',
          src: `${img}/undercut-a-vs-b.webp`,
          w: 1600,
          h: 1000,
          tone: 'sheet',
          alt: 'Rev A with a side window and cam slides, next to Rev B with a pass-through core',
          caption: 'Every snap catch is an undercut. Rev A needs two cam slides; Rev B forms the catch from the back.',
        },
      ],
    },
    {
      id: 'analysis',
      title: 'Designing out the slides',
      blocks: [
        {
          type: 'list',
          items: [
            'A snap catch faces the closed end of its own part, so it is always an undercut. Rev A solved it with a window and two cam slides, budgeted at an extra US$3–6k of tooling.',
            'Rev B uses a pass-through core: the pocket continues as a channel through a slot in the hidden back face, so straight-pull steel forms the catch.',
            'The snap arm: length 12.1 mm, thickness 1.2 mm, deflection 0.6 mm, giving 0.74 % strain. The allowable is 70 % of the 2.6 % yield strain, × 0.6 for repeated use: 1.09 %.',
            'About 14 N to close and about 500 N to pull off. An over-deflection stop at 1.05 % keeps the service blade from over-straining the arm.',
          ],
        },
        {
          type: 'figure',
          src: `${img}/snap-calc.webp`,
          w: 1600,
          h: 1000,
          tone: 'sheet',
          alt: 'Section through the snap arm with the strain calculation',
          caption: 'The snap arm in section, with its strain worked against the material’s allowable.',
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
            'Inner and outer walls drafted by the same angle, so the wall stays a true 2.0 mm from floor to rim. Drafting only the outside makes the wall taper.',
            'A notch in the cover plate’s edge lets A-side steel reach the barb’s catch face. The same notch is the service slot.',
            'The front rim uses a chamfer, not a round: on a drafted wall a round straddles the parting line and back-drafts the core.',
            'A centre sprue gate in a 0.5 mm well on the hidden face, with the weld lines checked to fall away from the snap arms.',
          ],
        },
        {
          type: 'figure',
          src: `${img}/parting-line.webp`,
          w: 1600,
          h: 1200,
          tone: 'sheet',
          alt: 'The housing with every face coloured by the mould side that forms it, and the parting line traced',
          caption: 'Every face coloured by the steel that forms it.',
        },
        {
          type: 'figure',
          src: `${img}/draft-analysis.webp`,
          w: 1600,
          h: 1200,
          tone: 'sheet',
          alt: 'Per-face draft map of the body',
          caption: 'Draft, face by face: none under 0.5°.',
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
            'Every face checked against the direction its own steel pulls: 0 faces under 0.5° on either part.',
            'That check caught two of my own mistakes: snap-arm sides at 0° (a draft cut built the wrong way round), and the rim round that back-drafted the core.',
            'A section check on every slot near a fillet: a large outer radius had broken a pass-through slot out into a knife edge.',
            'The parting line traced as every edge shared by an A-side and a B-side face: 22 edges on the body, 64 on the cover.',
          ],
        },
        {
          type: 'figure',
          src: `${img}/drawing.webp`,
          w: 1600,
          h: 1131,
          tone: 'sheet',
          alt: 'A3 first-angle drawing of the cover with datums and geometric tolerances',
          caption: 'The cover’s A3 first-angle drawing, with datums and GD&T.',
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
            'A parametric Fusion 360 model (29 user parameters, 42 named timeline features), a STEP for each part, and STLs.',
            'The A3 drawing with datums and geometric tolerances.',
            'A DFM write-up: material, wall, draft, parting line, gate, and the Rev A against Rev B tooling trade-off.',
          ],
        },
      ],
    },
  ],
  files: [
    { label: 'Draft and undercut checks on GitHub', href: 'https://github.com/nrobson3/injection-moulding-analyzer', note: 'GitHub' },
    { label: 'The housing on my Upwork profile', href: 'https://www.upwork.com/freelancers/navyrobson?p=2110563291403829248', note: 'Upwork' },
  ],
}
