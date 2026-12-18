# Power Source Sports — Animated Investor Pitch (web slideshow)

## What this is
A full-screen, 9-slide investor pitch deck that runs in the browser. Not a scrolling website.
One slide is visible at a time. ↓ goes to the next slide, ↑ to the previous, with smooth
directional transitions, and each slide's content animates in after the transition.

## Stack
- Vite + React 18 + TypeScript (strict)
- Tailwind CSS for styling
- `motion` (Framer Motion, import from "motion/react") for all animation
- Fonts via @fontsource: Anton (display headlines), DM Sans (body)
- No chart libraries — charts are hand-built animated SVG
- Deployed on Vercel

## Design tokens
- Background #0A0D0B, with soft radial green glow (#36C659 at ~10%) and faint stadium-field line pattern
- Card #111614, border #1F2A24, radius 24px, slight backdrop blur
- Accent green #36C659; hero gradient #36C659 → #C9D944 (green → lime)
- Text #F8FAFC, secondary #AAB8C8, muted #7F90A3
- Headlines: Anton, uppercase, tight leading. Eyebrows: DM Sans, 14px, uppercase, 0.2em tracking, green
- Mood: Nike-campaign energy + Apple-keynote cleanliness. Big type, lots of space, ≤30 words of body per slide.

## Slides
1 Title · 2 The Problem · 3 What We Do · 4 Where We Are Today · 5 The Market ·
6 The Numbers · 7 The Team · 8 The Ask · 9 Closing

## Rules
- Design every slide on a fixed 1920×1080 stage that scales to fit the viewport (letterboxed), so layout never reflows.
- All slide text lives in `src/content/slides.ts` — components never hard-code copy.
- Never invent testimonials, customer names, school logos or numbers. Use clearly marked placeholders.
- Respect prefers-reduced-motion (swap motion for simple fades).
- Keep components small: one file per slide in `src/slides/`.
