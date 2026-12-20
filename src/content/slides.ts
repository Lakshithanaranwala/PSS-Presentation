// src/content/slides.ts
// Single source of truth for all slide copy and data.
// Components never hard-code text — they import from here.
// Search "TODO" to find every placeholder that needs real content.

// ─── Shared brand data ───────────────────────────────────────────────────────

export const brand = {
  name: 'Power Source Sports',
  tagline: 'One Platform. Every Sport. Endless Possibilities.',
} as const

// ─── Sub-types ───────────────────────────────────────────────────────────────

export interface MarketStat {
  value: number
  prefix?: string
  suffix?: string
  /** Decimal places shown by CountUp */
  decimals: number
  /** Add thousands comma-separators (e.g. 1,615) */
  separator?: boolean
  text: string
}

export interface NumbersRow {
  label: string
  /** Percentage label shown in a chip next to the row label, or null for the highlighted row */
  share: string | null
  highlighted: boolean
  cols: {
    california: string
    tenStates: string
    us: string
  }
}

export interface TeamMember {
  name: string
  role: string
  bio: string
  /** Absolute path to photo, or null to show the initials avatar */
  photo: string | null // TODO: replace null with real photo paths
  initials: string
}

export interface Milestone {
  date: string
  description: string
}

// ─── Per-slide interfaces ─────────────────────────────────────────────────────

export interface Slide01 {
  id: 1
  title: 'Title'
  headline: string
  /** Exact substring of headline to render with the green→lime gradient */
  headlineHighlight: string
  sub: string
  badge: string
}

export interface Slide02 {
  id: 2
  title: 'The Problem'
  eyebrow: string
  headline: string
  sub: string
  chips: string[]
  stat: string
  statCaption: string
}

export interface Slide03 {
  id: 3
  title: 'What We Do'
  eyebrow: string
  headline: string
  body: string
  cards: { sport: string; description: string }[]
  roles: string[]
}

export interface Slide04 {
  id: 4
  title: 'Where We Are Today'
  eyebrow: string
  headline: string
  webDemo: {
    label: string
    src: string   // TODO: add real video file
    poster: string // TODO: add real poster image
  }
  mobileDemo: {
    label: string
    src: string   // TODO: add real video file
    poster: string // TODO: add real poster image
  }
  launchDate: string
  launchText: string
}

export interface Slide05 {
  id: 5
  title: 'The Market'
  eyebrow: string
  headline: string
  stats: MarketStat[]
  sources: string
}

export interface Slide06 {
  id: 6
  title: 'The Numbers'
  eyebrow: string
  headline: string
  /** The three value columns (excludes the row-label "Market Share" column) */
  columns: [string, string, string]
  rows: NumbersRow[]
  notes: string[]
  footnote: string
}

export interface Slide07 {
  id: 7
  title: 'The Team'
  eyebrow: string
  headline: string
  members: TeamMember[]
  quoteLabel: string
  quoteText: string // TODO: replace with real 30-second story
}

export interface Slide08 {
  id: 8
  title: 'The Ask'
  eyebrow: string
  headline: string
  headlineHighlight: string
  sub: string
  milestones: Milestone[]
  raiseTitle: string
  raiseAmount: string    // TODO: replace with real raise amount
  raiseUseOfFunds: string // TODO: replace with real use-of-funds breakdown
  tagline: string
}

export interface Slide09 {
  id: 9
  title: 'Closing'
  headline: string
  headlineHighlight: string
  bookMeetingLabel: string
  bookMeetingHref: string // TODO: replace with real booking link or mailto
  watchDemoLabel: string
  /** 0-indexed deck index to jump to — Slide04 "Where We Are Today" is index 3 */
  watchDemoSlide: 3
  contact: string // TODO: replace with real email · website
}

export type AnySlide =
  | Slide01
  | Slide02
  | Slide03
  | Slide04
  | Slide05
  | Slide06
  | Slide07
  | Slide08
  | Slide09

// ─── Slide data ───────────────────────────────────────────────────────────────

export const slides: AnySlide[] = [
  // ── 01 · Title ─────────────────────────────────────────────────────────────
  {
    id: 1,
    title: 'Title',
    headline: 'The Power Behind Your Program',
    headlineHighlight: 'Power',
    sub: 'One Platform. Every Sport. Endless Possibilities.',
    badge: 'Launching January 15 · Web · iOS · Android',
  },

  // ── 02 · The Problem ───────────────────────────────────────────────────────
  {
    id: 2,
    title: 'The Problem',
    eyebrow: 'The Problem',
    headline: 'Too many apps. Too little unity.',
    sub: 'Administrative overload.',
    chips: [
      'Schedules',
      'Payments',
      'Fundraising',
      'Video',
      'Team chat',
      'Events',
      'Recruiting',
      'Roster Management',
      'Team Store',
      'Task Management',
      'More…',
    ],
    stat: '$4,948–$10,948',
    statCaption: 'a year in tools for one 10-team program',
  },

  // ── 03 · What We Do ────────────────────────────────────────────────────────
  {
    id: 3,
    title: 'What We Do',
    eyebrow: 'What We Do',
    headline: 'One Organization. One Account. Unlimited Connectivity.',
    body: 'Manage your entire athletic organization through one powerful, centralized platform.',
    cards: [
      { sport: 'Football', description: 'Rosters, schedules, game-day chat' },
      { sport: 'Band',     description: 'Drill and play books, music, travel' },
      { sport: 'Cheer',    description: 'Routines, squads, camps' },
    ],
    roles: ['Administrators', 'Coaches', 'Athletes', 'Parents', 'Recruiters'],
  },

  // ── 04 · Where We Are Today ────────────────────────────────────────────────
  {
    id: 4,
    title: 'Where We Are Today',
    eyebrow: 'Where We Are Today',
    headline: 'Built, and working on web and mobile.',
    webDemo: {
      label: 'Web demo · 25 sec',
      src: '/videos/web-demo.mp4',    // TODO: add real video file to /public/videos/
      poster: '/videos/web-poster.jpg', // TODO: add real poster image
    },
    mobileDemo: {
      label: 'Mobile demo',
      src: '/videos/mobile-demo.mp4',    // TODO: add real video file to /public/videos/
      poster: '/videos/mobile-poster.jpg', // TODO: add real poster image
    },
    launchDate: 'January 15',
    launchText: 'First release, web and mobile (iOS + Android)',
  },

  // ── 05 · The Market ────────────────────────────────────────────────────────
  {
    id: 5,
    title: 'The Market',
    eyebrow: 'The Market',
    headline: 'A $11.3 billion market. We counted the schools.',
    stats: [
      {
        value: 11.3,
        prefix: '$',
        suffix: 'B',
        decimals: 1,
        text: 'Sports management software in 2026, growing to $19.2B by 2031, about 11% a year',
      },
      {
        value: 9,
        suffix: '%',
        decimals: 0,
        text: 'a year: youth sports software, our core slice',
      },
      {
        value: 1615,
        decimals: 0,
        separator: true,
        text: 'high schools in California; about 20,000 in the US, with 8.27 million athlete entries',
      },
    ],
    sources: 'Mordor Intelligence; NFHS 2024-25; CIF; California Department of Education',
  },

  // ── 06 · The Numbers ───────────────────────────────────────────────────────
  {
    id: 6,
    title: 'The Numbers',
    eyebrow: 'The Numbers',
    headline: 'Yearly revenue, by share of organizations paying.',
    columns: ['California', '10 States', 'United States'],
    rows: [
      {
        label: 'Minimum',
        share: '2.5%',
        highlighted: false,
        cols: { california: '$817,431', tenStates: '$4.5M', us: '$10.3M' },
      },
      {
        label: 'Average',
        share: '5%',
        highlighted: false,
        cols: { california: '$2.0M', tenStates: '$10.2M', us: '$21.0M' },
      },
      {
        label: 'Target, 20%',
        share: null,
        highlighted: true,
        cols: { california: '$17.7M', tenStates: '$81.4M', us: '$164.8M' },
      },
    ],
    notes: [
      '4.6M users in CA · 21.1M in 10 states · $499 per user-account',
      'Subscriptions core: ~$309K in CA at 2.5%',
      'Anchor schools first: ~$3,000/yr each',
    ],
    footnote:
      'Not included: NCAA colleges, other club sports, tournaments — all upside. ' +
      'Target: 20% of organizations within five years.',
  },

  // ── 07 · The Team ──────────────────────────────────────────────────────────
  {
    id: 7,
    title: 'The Team',
    eyebrow: 'The Team',
    headline: 'The Visionaries Behind Power Source Sports',
    members: [
      {
        name: 'David Eddings',
        role: 'President & CEO',
        bio: 'USC alumnus. Parent, coach, athlete and visionary.',
        photo: null, // TODO: replace with real photo path, e.g. '/team/david-eddings.jpg'
        initials: 'DE',
      },
      {
        name: 'Coach Dave Eastham',
        role: 'Vice President',
        bio: 'Coach, Division I athlete and administrator focused on athlete performance.',
        photo: null, // TODO: replace with real photo path, e.g. '/team/dave-eastham.jpg'
        initials: 'CE',
      },
      {
        name: 'DawsonDan LLC',
        role: 'CTO, technology partner',
        bio: 'Built the platform and runs technology, led by Shan & Dan.',
        photo: null, // TODO: replace with real photo path, e.g. '/team/dawsondan.jpg'
        initials: 'DD',
      },
    ],
    quoteLabel: 'Why we care',
    quoteText:
      '[One real 30-second story of the problem, in our own words]', // TODO: add real founder quote
  },

  // ── 08 · The Ask ───────────────────────────────────────────────────────────
  {
    id: 8,
    title: 'The Ask',
    eyebrow: 'The Ask',
    headline: 'Invest in the power behind it.',
    headlineHighlight: 'power',
    sub: 'To further development and operations.',
    milestones: [
      { date: 'January 15',        description: 'Web and mobile release' },
      { date: 'Target: January 15', description: 'First 10 design partners' },
      { date: 'March 1',           description: '40–320 paying customers' },
    ],
    raiseTitle: 'The raise',
    raiseAmount: '[Amount]',       // TODO: add raise amount
    raiseUseOfFunds: '[Use of funds]', // TODO: add use-of-funds breakdown
    tagline: 'One account for the whole athletic department.',
  },

  // ── 09 · Closing ───────────────────────────────────────────────────────────
  {
    id: 9,
    title: 'Closing',
    headline: 'The future of sports is connected.',
    headlineHighlight: 'connected.',
    bookMeetingLabel: 'Book a meeting',
    bookMeetingHref: 'mailto:hello@powersourcesports.com', // TODO: replace with real booking link
    watchDemoLabel: 'Watch the demo',
    watchDemoSlide: 3, // 0-indexed → Slide04 "Where We Are Today"
    contact: 'contact@powersourcesports.com · powersourcesports.com', // TODO: replace with real contact details
  },
]

// ─── Named convenience exports ────────────────────────────────────────────────
// Slide components import these directly for concise access.

export const slide01 = slides[0] as Slide01
export const slide02 = slides[1] as Slide02
export const slide03 = slides[2] as Slide03
export const slide04 = slides[3] as Slide04
export const slide05 = slides[4] as Slide05
export const slide06 = slides[5] as Slide06
export const slide07 = slides[6] as Slide07
export const slide08 = slides[7] as Slide08
export const slide09 = slides[8] as Slide09

export const SLIDE_COUNT = slides.length // 9
