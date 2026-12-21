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
export const STEP_Y = 320
export const STEP_LABEL_Y = STEP_Y + 68  // label below number

// ── 01 Org card ─────────────────────────────────────────────────────────────
export const ORG = {
  left: 120, top: 544, w: 268, h: 132,
  // right edge: 388  |  center y: 610
} as const

// ── 02 PSS account circle ───────────────────────────────────────────────────
export const CIRCLE = {
  cx: 648, cy: 610, r: 114,
  // left edge: 534  |  right edge: 762
} as const

// ── 02 Orbiting feature chips (top-left corner of each pill) ────────────────
// pill approx 120×34 px
export const FEATURE_CHIPS = [
  { label: 'Schedules',   icon: 'Calendar',      x: 358, y: 438 },
  { label: 'Payments',    icon: 'CreditCard',     x: 487, y: 414 },
  { label: 'Team chat',   icon: 'MessageSquare',  x: 614, y: 438 },
  { label: 'Fundraising', icon: 'DollarSign',     x: 358, y: 752 },
  { label: 'Video',       icon: 'Video',          x: 487, y: 774 },
  { label: 'Events',      icon: 'Star',           x: 614, y: 752 },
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

// top-y of each sport card (3 cards + more) — shifted up 110px
export const SP_TOPS = [
  452,
  452 + 82 + 14,  // 548
  452 + (82 + 14) * 2,  // 644
] as const
export const MORE_TOP  = 452 + (82 + 14) * 3  // 740
export const MORE_H    = 52
export const SP_RIGHT  = SP.left + SP.w        // 1398

// center-y of each sport card
export const SP_CY = SP_TOPS.map(t => t + SP.h / 2) as unknown as [number, number, number]
// = [493, 589, 685]

// ── Junction / fan-in point between sport cards and role rows ────────────────
export const JUNCTION = { x: 1455, y: 589 } as const  // aligns with Band center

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

// 5 rows × 55px + 4 × 12px gap = 323px total → center on 610
const RL_START = Math.round(610 - (5 * RL.h + 4 * RL.gap) / 2)  // 448
export const RL_TOPS = ROLES.map((_, i) => RL_START + i * (RL.h + RL.gap))
// ≈ [448, 515, 582, 649, 716]
export const RL_CY   = RL_TOPS.map(t => t + RL.h / 2)

// ── Bracket + caption (right of role rows) ───────────────────────────────────
export const BRACKET_X   = 1720
export const CAPTION_X   = 1733
export const CAPTION_Y   = 610   // vertically centered

// ── SVG connector paths (d attribute strings) ─────────────────────────────────
// 1. Org card right center → circle left
export const PATH_ORG_TO_CIRCLE = `M 388,610 L 534,610`

// 2. Circle right → three sport cards
export const PATHS_CIRCLE_TO_SPORTS = [
  `M 762,610 C 865,610 865,493 936,493`,   // → Football
  `M 762,610 C 865,610 865,589 936,589`,   // → Band
  `M 762,610 C 865,610 865,685 936,685`,   // → Cheer
] as const

// 3. Sport card right edges → junction
export const PATHS_SPORTS_TO_JUNCTION = [
  `M 1398,493 C 1430,493 1430,589 1455,589`,  // Football → junction
  `M 1398,589 L 1455,589`,                     // Band → junction (straight)
  `M 1398,685 C 1430,685 1430,589 1455,589`,  // Cheer → junction
] as const

// 4. Junction → role rows
export const PATHS_JUNCTION_TO_ROLES = [
  `M 1455,589 C 1480,589 1480,475 1504,475`,
  `M 1455,589 C 1480,589 1480,542 1504,542`,
  `M 1455,589 C 1480,589 1480,609 1504,609`,
  `M 1455,589 C 1480,589 1480,676 1504,676`,
  `M 1455,589 C 1480,589 1480,743 1504,743`,
] as const
