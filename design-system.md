# Vedant Jadhav Portfolio — UI Design System & Prompt

A reference doc for the redesign of `vedantjadhav-ai.vercel.app`. Use this as the
prompt/spec if you regenerate, extend, or hand this design to someone else.

---

## 1. Brief

**Subject:** Personal portfolio for an AI/ML engineer & researcher (LLMs, Agentic
AI, State Space Models, Multimodal AI) based in Pune, India.
**Audience:** Recruiters, research collaborators, hackathon organizers.
**Page job:** Establish technical credibility fast (hero + stats), then let
projects, research, and experience do the convincing.

**What was wrong before:**
- Every section used one of two near-identical near-black backgrounds
  (`#060810` / `#0a0a0a`) with a cyan → indigo → purple accent system. This is
  a recognizable "AI-generated template" look (near-black + one bright
  accent), so the whole page read as flat and generic rather than
  intentional.
- The hero photo used `background-size: contain` inside a plain `bg-black`
  box. Because the source photo had a lot of empty transparent margin around
  the subject, `contain` rendered it small, surrounded by a slab of flat
  black — reading as a rendering bug rather than a design choice.
- Scroll reveals only faded/slid in (`opacity` + `y`), so the page felt static
  rather than alive while scrolling.

---

## 2. Color system — "Copper Circuit"

Deliberately moved off the generic cyan/indigo-on-black palette to a warm
**copper accent on a deep ink-pine base**, with a cool teal counterpoint. It
reads as crafted/engineering rather than generic sci-fi, and gives the page a
signature you could pick out of a lineup.

| Token | Hex | Use |
|---|---|---|
| `--bg` | `#0B1310` | Primary section background (Hero, Projects, Experience) |
| `--bg-alt` | `#0E1714` | Alternate section background for rhythm (About, Research, Skills, Achievements, Gallery, Contact) |
| `--surface` | `#16211D` | Card surfaces |
| `--surface-2` | `#1B2925` | Hover / raised surfaces |
| `--stroke` | `#24332D` | Borders, dividers |
| `--text` | `#F3F0E8` | Primary text (warm off-white, not pure white) |
| `--muted` | `#93A39A` | Secondary text |
| `--copper` (accent) | `#E8935A` | Primary signature accent — CTAs, active states, primary badges |
| `--copper-light` | `#F0AD7A` | Copper hover/lighter tint |
| `--teal` (accent-2) | `#63BFA3` | Secondary accent — alternates with copper for variety |
| `--teal-light` | `#8FD6BE` | Teal hover/lighter tint |
| `--sand` | `#D9B26B` | Tertiary accent, used sparingly on a subset of badges |

**Gradients**
- `accent-gradient`: `linear-gradient(90deg, #E8935A 0%, #63BFA3 100%)` — used
  for the loading bar, status dots, small accent rules.
- `accent-gradient-text`: `linear-gradient(90deg, #F0AD7A 0%, #D9B26B 50%, #63BFA3 100%)`
  — used for italic display-word treatments in headings ("meets **production**",
  "Featured **projects**", etc).

Sections alternate between `--bg` and `--bg-alt` for visual rhythm instead of
using one flat tone everywhere.

---

## 3. Typography

- **Body / UI face:** JetBrains Mono — kept from the original design; its
  monospace character fits an engineering-portfolio register and works well
  for eyebrows, tags, and stats.
- **Display accent:** `font-display` (Instrument Serif italic, set via Next
  font) reserved for the one accented word per heading — the moment of
  personality inside an otherwise monospace, technical page.
- Scale stays as in the original: `text-4xl md:text-6xl` section headings,
  `text-xs` uppercase tracked-out eyebrows.

---

## 4. The hero photo — cropping & fit

**Problem:** source photo (1206×909 PNG, real alpha cutout) had ~60% empty
transparent margin around the subject. Combined with `background-size: contain`,
this produced a small figure floating in a large flat-black rectangle.

**Fix applied:**
1. Cropped the PNG to the subject's actual alpha bounding box (with a small
   padding margin) — removes the dead transparent space so the figure fills
   its own frame.
2. Upscaled ~1.6× with Lanczos resampling, denoised, unsharp-masked, and ran
   a mild CLAHE contrast pass on luminance — for a visibly crisper, less soft
   result than the source export.
3. In `Hero.tsx`, swapped the background sizing from a fixed `contain` to
   `backgroundSize: 'auto 108%'` so the figure fills the full hero height with
   a slight intentional overflow instead of leaving a visible gap.
4. Added a bottom + left vignette (`bg-gradient-to-t` / `bg-gradient-to-r` from
   `--bg`) over the photo so its edges melt into the section background
   instead of ending in a hard rectangle — this is what actually kills the
   "black box" look, since any residual background now fades to the *same*
   color as the page rather than contrasting with it.
5. Added two soft copper/teal glow blobs behind the photo so the negative
   space around the figure reads as atmosphere, not emptiness.

If you swap in a new photo later: crop it to the subject first (remove excess
transparent canvas), keep the alpha channel, and keep step 3–4's vignette —
that's what prevents the "weird black box" regression regardless of the
source image's own crop.

---

## 5. Scroll motion — "pop-in"

Every scroll-triggered reveal (`framer-motion`, `whileInView`, `viewport={{ once: true }}`)
now follows one consistent recipe across all sections (About, Projects,
Experience, Research, Skills, Achievements, Gallery):

```tsx
initial={{ opacity: 0, y: 36–44, scale: 0.9–0.94 }}
whileInView={{ opacity: 1, y: 0, scale: 1 }}
viewport={{ once: true, margin: '-40px to -60px' }}
transition={{ type: 'spring', stiffness: 120–140, damping: 15–16, delay: index * 0.05–0.12 }}
```

The spring (instead of an eased tween) is what gives the slight overshoot/
settle "pop," and the small stagger delay (`index * 0.08` etc.) makes cards in
a grid arrive one after another rather than all at once — this is the effect
you described as "cards pop up as we scroll down to the end."

Two other additions:
- **Scroll-progress hairline** in `Navigation.tsx` — a 2px copper→teal bar
  across the very top of the viewport that fills as you scroll through the
  page, giving constant scroll feedback beyond just the section reveals.
- `prefers-reduced-motion` is still respected globally (unchanged from the
  original), so none of this motion is forced on users who've disabled it.

---

## 6. Reusable prompt

If you want to hand this whole spec to a design tool or another model in one
shot, this paragraph reproduces the brief:

> Redesign a dark-mode AI/ML engineer portfolio (Next.js + Tailwind +
> Framer Motion) currently using a generic near-black background with a
> cyan/indigo/purple accent system. Replace the palette with a warm
> "copper on ink-pine" system: background `#0B1310` (alt `#0E1714`), card
> surface `#16211D`, stroke `#24332D`, text `#F3F0E8`, muted `#93A39A`,
> primary accent copper `#E8935A` (light `#F0AD7A`), secondary accent teal
> `#63BFA3` (light `#8FD6BE`), tertiary sand `#D9B26B`. Keep JetBrains Mono
> as the body/UI face and reserve the existing display italic serif for one
> accented word per heading, styled with a copper→sand→teal gradient. Fix
> the hero photo so it fills its frame with no dead/black margin: crop the
> source image tightly to the subject's alpha bounding box, upscale and
> sharpen it, then size it to slightly overflow the hero height and vignette
> its edges into the section background color rather than leaving a hard
> rectangle. Standardize every scroll-triggered card/section reveal to a
> spring pop-in (`opacity`+`y`+`scale` from ~0.9 → 1, spring stiffness
> ~120–140, damping ~15–16, staggered ~0.08–0.12s per item) and add a thin
> copper→teal scroll-progress bar fixed to the top of the viewport.

---

## 7. Files touched

`globals.css`, `layout.tsx`, `Hero.tsx`, `Navigation.tsx`,
`InteractiveBackground.tsx`, `About.tsx`, `Projects.tsx`, `Experience.tsx`,
`Research.tsx`, `Skills.tsx`, `Achievements.tsx`, `Gallery.tsx`, `Contact.tsx`,
`LoadingScreen.tsx`, plus a re-cropped `vedant_photo.png`. `page.tsx` is
unchanged (only orchestrates section order/loading state).
