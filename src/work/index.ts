import { brake } from './brake'
import { fsae } from './fsae'
import { gearbox } from './gearbox'
import { gimbal } from './gimbal'
import { snapfit } from './snapfit'
import type { WorkPage } from './types'

/** Project pages by project id; a project without one shows only on the homepage. */
export const pages: Record<string, WorkPage> = { fsae, gimbal, snapfit, gearbox, brake }
