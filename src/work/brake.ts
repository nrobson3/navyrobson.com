import type { WorkPage } from './types'

// Kept qualitative on purpose: the study's computed figures stay out until they can be
// explained line by line (the resume holds to the same rule).
const img = '/work/brake'

export const brake: WorkPage = {
  description:
    'A motor-driven service-brake actuator for a driverless Formula SAE car, with a slotted link so the driver can always brake harder than the motor: mechanism, packaging and a rule-by-rule check against the FSAE Driverless rules.',
  howMade: 'Built on a reference pedal box: no team CAD or data was used.',
  sections: [
    {
      id: 'brief',
      title: 'The brief',
      blocks: [
        {
          type: 'p',
          text: 'On a driverless Formula SAE car the computer has to be able to press the brake pedal, and a human driver must always be able to press harder.',
        },
        {
          type: 'list',
          items: [
            'Apply the service brake in autonomous mode through the existing pedal and master cylinders.',
            'Never prevent manual braking, and decouple when the driverless system is off.',
            'A failure has to lead to a safe stop, and a loss of power has to release the brake.',
          ],
        },
      ],
    },
    {
      id: 'mechanism',
      title: 'How it works',
      blocks: [
        {
          type: 'p',
          text: 'A motor turns a short crank. The crank pin rides in a slot at one end of a pull-link, and the link pulls the pedal. That slot is the override: the driver can always push the pedal further than the motor pulls it, because the pin just slides along the slot.',
        },
        {
          type: 'figure',
          src: `${img}/motion-study.gif`,
          w: 820,
          h: 630,
          tone: 'sheet',
          alt: 'Animation of the crank pulling the pedal through the slotted link, then the pedal moving on past it',
          caption: 'Motion study: the slot lets the driver push the pedal further than the motor can pull it.',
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
            'Several concepts compared. This one won because the override is built into the geometry, not into software.',
            'A trade study on the crank’s stop angle cut the load the link and the motor’s bearing carry when the motor stalls.',
            'A rigid crank, its pin pressed into both crank plates; the bearing carrier floats and is aligned to the crank at assembly, which removes an over-constraint.',
            'Hardened steel stop collars, and hex-head screws under a keyed lock ring for positive locking, because the rules ban countersunk critical fasteners.',
            'The park gap is set at assembly with the rod-end thread, so the pedal’s tolerance doesn’t stack into the mechanism.',
          ],
        },
        {
          type: 'figure',
          src: `${img}/actuator.webp`,
          w: 1600,
          h: 978,
          tone: 'sheet',
          alt: 'The motor, crank plates and bearing carrier of the actuator',
          caption: 'The actuator: motor, crank plates and the floating bearing carrier.',
        },
      ],
    },
    {
      id: 'checks',
      title: 'Checks',
      blocks: [
        {
          type: 'list',
          items: [
            'A clash sweep through the whole motion found the slot end poking into the driver’s foot envelope and a jam nut hitting the crank plates. Both were fixed.',
            'Every requirement is cited to the FSAE Rules 2026 and the Driverless Supplement V4.0.',
            'Two full review passes; every must-fix item was closed and listed in the report.',
            'Still open, as holds: the motor’s flange bolt pattern and the CAN IDs, which need team data.',
          ],
        },
        {
          type: 'figure',
          src: `${img}/drawing-link.webp`,
          w: 1600,
          h: 1131,
          tone: 'sheet',
          alt: 'Detail drawing of the slotted pull-link',
          caption: 'One of the four drawing sheets: the slotted pull-link.',
        },
      ],
    },
    {
      id: 'package',
      title: 'The package',
      blocks: [
        {
          type: 'list',
          items: [
            'A design report cited rule by rule.',
            'Four drawing sheets and a STEP assembly.',
            'A CAN message definition and a motion study.',
          ],
        },
      ],
    },
  ],
  files: [{ label: 'Design code on GitHub', href: 'https://github.com/nrobson3/driverless-service-brake', note: 'GitHub' }],
}
