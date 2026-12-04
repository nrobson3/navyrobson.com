// All site copy lives here, so wording changes never touch layout code.

export const links = {
  upwork: 'https://www.upwork.com/freelancers/navyrobson',
  github: 'https://github.com/nrobson3',
  linkedin: 'https://www.linkedin.com/in/navy-robson',
}

export const about =
  "I'm a first-year engineering student at Western University and a freelance mechanical designer. " +
  "I design mechanisms, moulded parts and production drawings in Fusion 360, and I check each one with measured numbers before it's built. " +
  "I'm working toward co-op roles in mechanical design."

/** Each project's page lives at /work/<slug>/. */
export const slugs: Record<string, string> = {
  fsae: 'fsae-front-suspension',
  gimbal: 'fpv-camera-gimbal',
  snapfit: 'snap-fit-sensor-housing',
  gearbox: 'helical-planetary-gearbox',
  brake: 'driverless-service-brake',
}
export const workPath = (id: string) => `/work/${slugs[id]}/`

export const hero = {
  plate: 'fsae',
  alt: 'The left front corner of an FSAE-class suspension: hub, brake disc and caliper, the upright, wishbones, and the pushrod up to the rocker and coilover',
  caption: 'FSAE-class front suspension',
  fact: 'Upright FEA: 170 MPa peak, safety factor 2.30 on yield.',
}

export const chapters = [
  { id: 'about', nav: 'About', title: 'Navy Robson' },
  { id: 'projects', nav: 'Projects', title: 'Projects' },
  { id: 'skills', nav: 'Skills', title: 'Skills and qualifications' },
  { id: 'experience', nav: 'Experience', title: 'Experience' },
  { id: 'beyond', nav: 'Beyond', title: 'Beyond the work' },
  { id: 'next', nav: 'Next', title: "What's next" },
] as const

// ---------- Chapter 3: Skills and qualifications ----------
// Every row says where it can be checked: a project page or a public link.
export type Proof = { label: string; href: string }
export type SkillRow = { name: string; detail: string; proof: Proof[] }
export type SkillGroup = { title: string; rows: SkillRow[] }

const at = (id: string, label: string): Proof => ({ label, href: workPath(id) })

export const skillsIntro = 'What I use and how well, with each line pointing to where you can check it.'

export const skills: SkillGroup[] = [
  {
    title: 'CAD and drawings',
    rows: [
      {
        name: 'Autodesk Fusion 360',
        detail: 'My main tool, used daily: parametric parts, assemblies with joints and motion links, rendering and drawings. The tools behind these models are public on GitHub.',
        proof: [at('fsae', 'Suspension'), at('gimbal', 'Gimbal'), at('snapfit', 'Housing'), { label: 'GitHub', href: links.github }],
      },
      {
        name: 'Onshape',
        detail: 'Coursework at Western, including a multi-part assembly with mates.',
        proof: [],
      },
      {
        name: 'Drawings and GD&T',
        detail: 'ISO and ANSI sheets with sections, datums and geometric tolerances, generated from the model.',
        proof: [at('fsae', 'Suspension'), at('snapfit', 'Housing'), at('gimbal', 'Gimbal')],
      },
    ],
  },
  {
    title: 'Design and analysis',
    rows: [
      {
        name: 'Mechanism design',
        detail: 'Gear trains, linkages, rack and pinion, and lost-motion overrides, checked across their full range.',
        proof: [at('fsae', 'Suspension'), at('gimbal', 'Gimbal'), at('gearbox', 'Gearbox'), at('brake', 'Brake')],
      },
      {
        name: 'Design for injection moulding',
        detail: 'Draft, wall thickness, undercuts, parting lines and snap-fit strain against the material datasheet.',
        proof: [at('snapfit', 'Housing')],
      },
      {
        name: 'Design for 3D printing',
        detail: 'Print orientation, printable gear teeth, and clearances that survive FDM tolerance.',
        proof: [at('gimbal', 'Gimbal'), at('gearbox', 'Gearbox')],
      },
      {
        name: 'Analysis',
        detail: "FEA with mesh refinement, fatigue by Miner's rule, safety factors, clearance sweeps and tolerance stack-ups.",
        proof: [at('fsae', 'Suspension'), at('gimbal', 'Gimbal')],
      },
      {
        name: 'Reverse engineering',
        detail: 'Parametric models from photos, sketches and old drawings, with the uncertain dimensions flagged.',
        proof: [{ label: 'Upwork portfolio', href: links.upwork }],
      },
    ],
  },
  {
    title: 'Programming',
    rows: [
      {
        name: 'Java',
        detail: 'Introductory, from Programming Fundamentals at Western.',
        proof: [],
      },
    ],
  },
  {
    title: 'Qualifications',
    rows: [
      {
        name: 'Western University',
        detail: 'Bachelor of Engineering Science, common first year, 2026 to 2031 including a co-op year.',
        proof: [],
      },
    ],
  },
]

// ---------- Chapter 6: What's next ----------
export const next = {
  intro: 'Mechanical engineering, aimed at vehicles, motorsport and defence.',
  body: [
    "After Western's common first year I'm going into mechanical engineering. I want to work where engineering is held to the tightest numbers: at Tesla, in a Formula 1 team and in Canadian defence.",
    "The steps toward that start now: co-op and internship roles in mechanical design, and the Western Formula Racing team.",
  ],
  closing: 'Hiring for co-op or a design role?',
  buyer: {
    term: 'For product people and shops',
    line: 'I do CAD and design for manufacture: models in Fusion 360, moulded parts checked for draft and undercuts, and drawings a shop can quote from.',
    contact: 'Message me on LinkedIn',
    or: 'or email',
    email: 'navy.robson@gmail.com',
  },
}

// ---------- Chapter 4: Experience ----------
// Aggregate numbers only: no individual client job is named or described here.
export const experience = {
  intro: 'Paid design work since September 2026, found, scoped, priced and delivered on my own.',
  role: 'Freelance Mechanical Designer',
  org: 'Upwork, self-employed',
  dates: 'since September 2026',
  summary:
    'I take small, well-defined jobs: mechanisms, moulded parts, sketch or photo to CAD, and drawing sets. Every delivery comes as the native Fusion 360 file, STEP, STL where it is printed, and PDF drawings, with a note listing each assumption I made.',
  stats: [
    { term: 'Jobs', value: '20+' },
    { term: 'Job Success', value: '100%' },
    { term: 'Rating', value: '5.0 on all 11 reviews' },
    { term: 'Repeat clients', value: '3' },
  ],
  // Verbatim from the public Upwork reviews: whole sentences, cut at a sentence end where a
  // review is long or Upwork truncates it. Ordered best first: what tells a buyer or a
  // recruiter most leads, the narrowest job closes. The ISO drawing review is under NDA and
  // the recording-project one is not design work.
  testimonials: [
    {
      quote:
        'This was a fairly complex project that required more than just CAD modeling. It required an understanding of machining, cutting geometry, and how the tool would interact with the material during operation.',
      source: 'Client review, Upwork, 5.0',
      link: { label: 'Upwork profile and reviews', href: links.upwork },
    },
    {
      quote:
        'His design skill shows in his first-pass design options which were not just functionally working, but featured wholesome product design including safety, ease of use, ease of manufacturing.',
      source: 'Client review, Upwork, 5.0',
      link: { label: 'Upwork profile and reviews', href: links.upwork },
    },
    {
      quote:
        'The guy went above and beyond, I just asked for a simple cad model and he gave me a full motion analysis...',
      source: 'Client review of the camera gimbal, Upwork, 5.0',
      link: { label: 'See the gimbal', href: workPath('gimbal') },
    },
    {
      quote:
        'Navy took our unusual project and went above and beyond to deliver excellent results...',
      source: 'Client review, Upwork, 5.0',
      link: { label: 'Upwork profile and reviews', href: links.upwork },
    },
    {
      quote:
        "Hired Navy again for another set of patent drawings for our product patent. He did such a great job the first time I didn't hesitate to rehire.",
      source: 'Repeat client review, patent drawings, Upwork, 5.0',
      link: { label: 'Upwork profile and reviews', href: links.upwork },
    },
    {
      quote:
        'Navy has been a pleasure to hire! His clear and detailed explanations on what he will do and what you can expect for your preferred outcome are exceptional.',
      source: 'Client review, patent drawings, Upwork, 5.0',
      link: { label: 'Upwork profile and reviews', href: links.upwork },
    },
    {
      quote:
        'Navy did an excellent job on removing shading from our patent drawings that was considered not acceptable to the Patent office.',
      source: 'Client review, patent drawings, Upwork, 5.0',
      link: { label: 'Upwork profile and reviews', href: links.upwork },
    },
  ],
}

// ---------- Chapter 5: Beyond the work ----------
export type BeyondEntry = {
  id: string
  name: string
  role: string
  text: string
  facts: Spec[]
  link?: { label: string; href: string }
}

export const beyondIntro = 'A racing team, a business I started at 17, and the code behind the models.'

export const beyond: BeyondEntry[] = [
  {
    id: 'wfr',
    name: 'Western Formula Racing',
    role: 'Team Member (Drivetrain), since October 2026',
    text:
      "Western's Formula SAE team. I joined in October 2026; my recruit project is a test stand for mounting and aligning drivetrain sprockets.",
    facts: [
      { term: 'Recruit project', value: 'Sprocket-mount test stand, drivetrain' },
      { term: 'Design review', value: 'December 2026' },
    ],
  },
  {
    id: 'blackline',
    name: 'Blackline Growth',
    role: 'Founder, Meta Ads agency, from age 17',
    text:
      'A performance-marketing agency for jewellery brands. I ran the accounts, the testing and the reporting, and decided by the numbers rather than by taste.',
    facts: [
      { term: 'Client revenue', value: '$95k+ at 4.16x average return on ad spend' },
      { term: 'Best account', value: '$2.5k to $20.5k in revenue, 8.37x' },
      { term: 'Best campaign', value: '11.55x' },
    ],
  },
  {
    id: 'code',
    name: 'Open-source CAD tools',
    role: 'github.com/nrobson3, MIT licensed',
    text:
      'The tools behind these models are public: scripts that build and check Fusion 360 parts, and moulding checks that run on any STL.',
    facts: [
      { term: 'fusion360-parametric-parts', value: 'Gear and housing generators, each with its own verification' },
      { term: 'injection-moulding-analyzer', value: 'Draft, undercuts, wall thickness and parting lines from an STL; 29 tests' },
      { term: 'cad-drawing-generator', value: 'ISO drawing sheets generated from a model, sections cut from meshes; 34 tests' },
    ],
    link: { label: 'GitHub', href: links.github },
  },
]

export const projectsIntro =
  'Five builds, led by a full front suspension. Each is shown first as its drawing and then as the finished model, with the numbers I checked it against. Open any of them for the full study.'

export type Spec = { term: string; value: string }
/** A dimension callout on a plate: tip in % of the plate (x across, y down), leader runs to the given side. */
export type Callout = { x: number; y: number; side: 'left' | 'right'; label: string }

/** Tips were picked on the 1080x1440 renders; each label restates a spec from that project's table. */
export const callouts: Record<string, Callout[]> = {
  gearbox: [
    { x: 38, y: 32, side: 'left', label: 'Mesh gap 0.1636 mm' },
    { x: 66, y: 62, side: 'right', label: 'Ring 54T, helix 15°' },
  ],
  gimbal: [
    { x: 60, y: 30, side: 'right', label: 'Tilt ±79.3°' },
    { x: 44, y: 69, side: 'left', label: 'Pan ±140.6°' },
  ],
  snapfit: [
    { x: 35, y: 48, side: 'left', label: 'Snap strain 0.74%' },
    { x: 21, y: 64, side: 'left', label: 'Wall 2.0 mm, draft 1.5°' },
  ],
  brake: [
    { x: 62, y: 38, side: 'right', label: 'Slotted pull-link' },
    { x: 42, y: 50, side: 'left', label: 'AK80-9 motor' },
  ],
  fsae: [
    { x: 44, y: 31, side: 'right', label: '279 poses, 0 collisions' },
    { x: 66, y: 60, side: 'right', label: 'Upright FoS 2.30' },
  ],
}
/** The hero plate's left edge fades into the copy, so its callouts all run right. */
export const heroCallouts: Callout[] = [
  { x: 44, y: 31, side: 'right', label: '279 poses, 0 collisions' },
  { x: 66, y: 60, side: 'right', label: 'Upright FoS 2.30' },
]
export type Project = {
  id: string
  name: string
  summary: string
  /** who it was for and when; the first row of every label */
  made: string
  specs: Spec[]
  alt: string
  /** up to two: the code on GitHub and the piece on the Upwork profile, where each exists */
  links?: { label: string; href: string }[]
}

/** the piece as listed in the profile's portfolio */
const onUpwork = (id: string) => ({ label: 'On my Upwork profile', href: `${links.upwork}?p=${id}` })

// Each project is one calibre plate: linework that lights into the render.
// Art is generated by art/make_web_art.py into public/plates/<id>/.
// Every label uses the same schema, so the five read as one collection.
export const projects: Project[] = [
  {
    id: 'fsae',
    name: 'FSAE-class front suspension',
    summary:
      'A pushrod double-wishbone front suspension for a 10-inch FSAE-class car, taken from requirements to a GD&T drawing. Every number traces back to the file that produced it.',
    made: 'Independent design, October to November 2026',
    specs: [
      { term: 'Upright FEA', value: '170 MPa peak, FoS 2.30 on yield' },
      { term: "Fatigue, Miner's rule", value: 'Factor 3.24 over 3,000 km' },
      { term: 'Pose sweep', value: '279 poses, 0 collisions' },
      { term: 'Requirements', value: '64 pass, 4 deviations, 1 action' },
    ],
    alt: 'FSAE-class front corner: the upright, wishbones, pushrod and brake disc inside the wheel',
    links: [
      { label: 'Code and full write-up on GitHub', href: 'https://github.com/nrobson3/fsae-front-suspension' },
      onUpwork('2125243881633497088'),
    ],
  },
  {
    id: 'gimbal',
    name: '2-axis FPV camera gimbal',
    summary:
      'Pan and tilt for a DJI O4 Lite camera on two 1.5 g linear servos. A late range change was solved with a 1.5:1 gear stage instead of an unprintable pinion.',
    made: 'Client project, September 2026',
    specs: [
      { term: 'Pan / tilt', value: '±140.6° / ±79.3°' },
      { term: 'Servo stroke', value: '9 mm' },
      { term: 'Clash check', value: '15 poses, 0 clashes' },
      { term: 'Delivered', value: '3 days, rated 5.0' },
    ],
    alt: 'Two-axis FPV camera gimbal: charcoal base housing, grey tilt frame and the camera on top',
    links: [onUpwork('2105692152015560704')],
  },
  {
    id: 'snapfit',
    name: 'Snap-fit sensor housing',
    summary:
      'A two-part ABS housing redesigned so the snap fit moulds in a straight-pull tool. The pass-through core replaces two cam slides.',
    made: 'Original design, October 2026',
    specs: [
      { term: 'Wall / draft', value: '2.0 mm / 1.5°' },
      { term: 'Snap strain', value: '0.74% of 1.09% allowed' },
      { term: 'Mould slides', value: '0, down from 2' },
      { term: 'Faces under 0.5°', value: '0' },
    ],
    alt: 'Sensor housing with its cover lifted, showing the snap arm, PCB and battery cells inside the white body',
    links: [
      { label: 'Draft and undercut checks on GitHub', href: 'https://github.com/nrobson3/injection-moulding-analyzer' },
      onUpwork('2110563291403829248'),
    ],
  },
  {
    id: 'gearbox',
    name: '16:1 helical planetary gearbox',
    summary:
      'A two-stage planetary for a NEMA 17, rebuilt from the gear math up. The 15-tooth sun undercut, so it went to 18 teeth.',
    made: 'Original design, July 2026',
    specs: [
      { term: 'Ratio', value: '16.000:1, measured' },
      { term: 'Teeth', value: '18 / 18 / 54' },
      { term: 'Helix / pressure angle', value: '15° / 20°' },
      { term: 'Mesh gap', value: '0.1636 mm on all three planets' },
    ],
    alt: 'Exploded 16:1 helical planetary gearbox: motor flange, sun gear, two planet carriers, ring gear and output cap',
    links: [
      { label: 'Gear generator on GitHub', href: 'https://github.com/nrobson3/fusion360-parametric-parts' },
      onUpwork('2082124352456065024'),
    ],
  },
  {
    id: 'brake',
    name: 'Driverless service brake',
    summary:
      'A motor-driven brake actuator for a driverless Formula SAE car. A slotted link lets the driver always press harder than the motor.',
    made: 'Independent design study, October 2026',
    specs: [
      { term: 'Actuator', value: 'CubeMars AK80-9 motor' },
      { term: 'Driver override', value: 'Slotted lost-motion link' },
      { term: 'Rule check', value: 'FSAE Rules and Driverless Supplement' },
      { term: 'Package', value: 'Report, drawings, STEP models, CAN messages' },
    ],
    alt: 'Brake pedal with a gold motor bracket, crank and slotted pull-link on a reference pedal box',
    links: [{ label: 'Design code on GitHub', href: 'https://github.com/nrobson3/driverless-service-brake' }],
  },
]
