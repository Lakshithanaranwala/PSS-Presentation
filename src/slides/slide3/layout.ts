// ── Slide 03 Layout — 1920×1080 stage coordinates ──────────────────────────
// Single source of truth. All x/y/w/h values in px.

// ── Header ──────────────────────────────────────────────────────────────────
export const HEADER = {
  eyebrowX: 120, eyebrowY: 130,
  headlineX: 120, headlineY: 162,
  headlineFontSize: 82,
} as const

// ── Four-step column x-positions (left edge of each column) ─────────────────
export const COL_X = [120, 448, 935, 1502] as const

// Step header top (outlined number sits here)
export const STEP_Y = 430
export const STEP_LABEL_Y = STEP_Y + 68  // label below number

// ── 01 Org card ─────────────────────────────────────────────────────────────
export const ORG = {
  left: 120, top: 654, w: 268, h: 132,
  // right edge: 388  |  center y: 720
} as const

// ── 02 PSS account circle ───────────────────────────────────────────────────
export const CIRCLE = {
  cx: 648, cy: 720, r: 114,
  // left edge: 534  |  right edge: 762
} as const

// ── 02 Orbiting feature chips (top-left corner of each pill) ────────────────
// pill approx 120×34 px
export const FEATURE_CHIPS = [
  { label: 'Schedules',   icon: 'Calendar',      x: 358, y: 548 },
  { label: 'Payments',    icon: 'CreditCard',     x: 487, y: 524 },
  { label: 'Team chat',   icon: 'MessageSquare',  x: 614, y: 548 },
  { label: 'Fundraising', icon: 'DollarSign',     x: 358, y: 862 },
  { label: 'Video',       icon: 'Video',          x: 487, y: 884 },
  { label: 'Events',      icon: 'Star',           x: 614, y: 862 },
] as const

// ── 03 Sport cards ──────────────────────────────────────────────────────────
export const SP = {
  left: 936, w: 462, h: 82, gap: 14,
} as const

export const SPORTS = [
  { label: 'Football', desc: 'Rosters · Schedules · Game-day chat', icon: 'Activity' },
  { label: 'Band',     desc: 'Drill & play books · Music · Travel',  icon: 'Music2'   },
  { label: 'Cheer',    desc: 'Routines · Squads · Camps',            icon: 'Star'     },
] as const

// top-y of each sport card (3 cards + more)
export const SP_TOPS = [
  562,
  562 + 82 + 14,  // 658
  562 + (82 + 14) * 2,  // 754
] as const
export const MORE_TOP  = 562 + (82 + 14) * 3  // 850
export const MORE_H    = 52
export const SP_RIGHT  = SP.left + SP.w        // 1398

// center-y of each sport card
export const SP_CY = SP_TOPS.map(t => t + SP.h / 2) as unknown as [number, number, number]
// = [603, 699, 795]

// ── Junction / fan-in point between sport cards and role rows ────────────────
export const JUNCTION = { x: 1455, y: 699 } as const  // aligns with Band center

// ── 04 Role rows ─────────────────────────────────────────────────────────────
export const RL = {
  left: 1504, w: 200, h: 55, gap: 12,
} as const

export const ROLES = [
  { label: 'Administrators', icon: 'Shield'    },
  { label: 'Coaches',        icon: 'Clipboard' },
  { label: 'Athletes',       icon: 'User'      },
  { label: 'Parents',        icon: 'Users'     },
  { label: 'Recruiters',     icon: 'Search'     },
] as const

// 5 rows × 55px + 4 × 12px gap = 323px total → center on 720
const RL_START = Math.round(720 - (5 * RL.h + 4 * RL.gap) / 2)  // 558
export const RL_TOPS = ROLES.map((_, i) => RL_START + i * (RL.h + RL.gap))
// ≈ [558, 625, 692, 759, 826]
export const RL_CY   = RL_TOPS.map(t => t + RL.h / 2)

// ── Bracket + caption (right of role rows) ───────────────────────────────────
export const BRACKET_X   = 1720
export const CAPTION_X   = 1733
export const CAPTION_Y   = 720   // vertically centered

// ── SVG connector paths (d attribute strings) ─────────────────────────────────
// 1. Org card right center → circle left
export const PATH_ORG_TO_CIRCLE = `M 388,720 L 534,720`

// 2. Circle right → three sport cards
export const PATHS_CIRCLE_TO_SPORTS = [
  `M 762,720 C 865,720 865,603 936,603`,   // → Football
  `M 762,720 C 865,720 865,699 936,699`,   // → Band
  `M 762,720 C 865,720 865,795 936,795`,   // → Cheer
] as const

// 3. Sport card right edges → junction
export const PATHS_SPORTS_TO_JUNCTION = [
  `M 1398,603 C 1430,603 1430,699 1455,699`,  // Football → junction
  `M 1398,699 L 1455,699`,                     // Band → junction (straight)
  `M 1398,795 C 1430,795 1430,699 1455,699`,  // Cheer → junction
] as const

// 4. Junction → role rows
export const PATHS_JUNCTION_TO_ROLES = [
  `M 1455,699 C 1480,699 1480,585 1504,585`,
  `M 1455,699 C 1480,699 1480,652 1504,652`,
  `M 1455,699 C 1480,699 1480,719 1504,719`,
  `M 1455,699 C 1480,699 1480,786 1504,786`,
  `M 1455,699 C 1480,699 1480,853 1504,853`,
] as const
