# IGNITE — Fitness &amp; Exercise Guide

A multi-page, static HTML/CSS/JS fitness platform: warm-up → mobility →
bodyweight → gym → core → cardio → cool-down → stretching → yoga → recovery
→ nutrition. No build step, no framework — open `index.html` directly, or
serve the `fitness/` folder with any static file server.

## Design system

All color, type, spacing, radius and motion values live in
[`css/variables.css`](css/variables.css) as CSS custom properties — change a
value there and it updates everywhere. Nothing else should ever hard-code a
color or font. The visual language is a bright, illustrated, "friendly
wellness app" look (Baloo 2 + Nunito, hot-pink→orange gradient, rounded
cards, emoji icon badges) — [`index.html`](index.html) is the reference
implementation for it.

Cards, badges, buttons and other UI carry a **data-accent** variant system
(`data-accent="pink|orange|green|violet|cyan|amber"`) that recolors a card's
numbered badge, icon circle and arrow nub in one go — see `.topic-card` and
`[data-accent]` in [`css/components.css`](css/components.css). This is what
makes recoloring a whole card a one-attribute change instead of new CSS.

## Component architecture

Header, footer and the exercise browser are **Custom Elements** — the
closest thing to a React component vanilla HTML/JS offers, with no build
step. They render into light DOM (no shadow root), so the existing
component CSS applies to them unchanged.

- [`js/components/ignite-header.js`](js/components/ignite-header.js) —
  `<ignite-header></ignite-header>`. Drop it right after `<body>` on any
  page — no attributes needed. It works out its own relative link depth and
  which nav item is "active" from `location.pathname`. The search dialog loads local exercise data on demand. Change the nav once
  here and every page picks it up.
- [`js/components/ignite-footer.js`](js/components/ignite-footer.js) —
  `<ignite-footer></ignite-footer>`, placed right before `</body>`. Renders
  the footer and the back-to-top button.
- [`js/components/exercise-explorer.js`](js/components/exercise-explorer.js)
  — `<ignite-exercise-explorer category="warmup"></ignite-exercise-explorer>`.
  The list-on-the-left / detail-on-the-right exercise browser used on 8 of
  the 9 category pages. See below.
- [`js/components/muscle-library.js`](js/components/muscle-library.js) —
  `<ignite-muscle-library source="GYM_MUSCLE_DATA">` (the default; the
  attribute can be omitted on `exercises/gym.html`). Organized target-first
  instead of as a flat exercise list (Back → Lats → ranked exercises).
  `exercises/running.html` reuses the same component with
  `source="RUNNING_DATA"`. See "The muscle library" below.

`js/main.js` only holds what's left over that isn't owned by a component:
scroll-reveal (`[data-reveal]`), the generic accordion toggle (nutrition
meal plans), and TOC scroll-spy (long-form nutrition pages).

## Folder structure

```
fitness/
├── index.html                 Home page
├── css/
│   ├── variables.css           Design tokens
│   ├── base.css                 Reset + base element styles
│   ├── components.css           Buttons, cards, nav, footer, badges,
│   │                             exercise explorer, accent system, etc.
│   ├── layout.css                Page-level layout + responsive rules
│   └── animations.css            Keyframes + scroll-reveal utilities
├── js/
│   ├── components/
│   │   ├── ignite-header.js       <ignite-header>
│   │   ├── ignite-footer.js       <ignite-footer>
│   │   ├── exercise-explorer.js   <ignite-exercise-explorer category="...">
│   │   └── muscle-library.js      <ignite-muscle-library> (gym and running)
│   ├── movement-guides.js         Shared gym and running form cues
│   ├── running-data.js            Running categories and exercises
│   ├── exercise-data.js           The exercise database (see below)
│   ├── gym-muscle-data.js         Gym's muscle → exercise → rating data
│   └── main.js                    Scroll-reveal, accordions, TOC scroll-spy
├── exercises/
│   ├── index.html                Category hub
│   ├── gym.html                  Banner + <ignite-muscle-library> (muscle-first)
│   └── warmup.html, mobility.html, home-workout.html, core.html, cardio.html,
│       cooldown.html, stretching.html, yoga.html
│       — each just a banner + <ignite-exercise-explorer category="...">
├── nutrition/
│   ├── index.html                 Nutrition hub (macros, calories, food basics)
│   └── muscle-gain.html, fat-loss.html, maintenance.html, meal-plans.html,
│       pre-post-workout.html, supplements.html
├── recovery/
│   └── index.html                  Sleep, rest days, active recovery, hydration
└── assets/
    ├── art/                        WebP illustrations and generation notes
    ├── demos/                      WebP exercise demonstration images
    ├── fonts/                      Variable fonts with OFL licenses
    ├── models/                     Exercise demonstration PNGs (see its README)
    ├── images/                     Hero illustration, character reference, etc.
    └── icons/                      Reserved (site uses inline SVG + emoji)
```

## Exercise browser

The eight standard category pages use `<ignite-exercise-explorer>`.
Each exercise can be opened directly, for example
[Core training → Plank](exercises/core.html#plank). The filter searches
exercise names, muscle groups and equipment. Difficulty controls are
available when a category has more than one difficulty level.

Add an object in [exercise-data.js](js/exercise-data.js) with a unique
slug, name, difficulty, equipment, muscles, duration, description,
ordered steps, and form cues. Follow the Plank example. The optional
`images` array contains paths relative to the site root. If omitted,
[exercise-media.js](js/components/exercise-media.js) draws front and back
views highlighting the areas in `muscles`. Check the region mappings in
that component when adding a new muscle name.

## The muscle library (Gym & Weighted, and Running)

`exercises/gym.html` and `exercises/running.html` don't use
`<ignite-exercise-explorer>` — both are organized **target-first** instead
of as a flat exercise list, via `<ignite-muscle-library>`. The component
reads `window.GYM_MUSCLE_DATA` by default; pass `source="RUNNING_DATA"` (or
any other global) to point it at a different data array instead — that's
the only difference between the two pages' markup. It's a drill-down, not a
long scrolling page:

1. **Big category tabs** across the top (Warm-Up, Back, Biceps/Arms, Chest,
   Triceps, Legs, Shoulders, Core, Full Body, Cool-Down) — only one
   category's panel is visible below at a time (defaults to the first).
2. Inside that panel, the **left sidebar is an accordion of muscles**
   (Lats, Upper Traps, ...) — opening one reveals its exercise alternatives,
   styled exactly like the plain exercise list on every other category page.
3. Clicking an exercise updates the **right-hand detail panel** — image
   gallery, rating badge, equipment, and a short note — the same
   list-left/detail-right shape as `<ignite-exercise-explorer>`, just one
   level deeper (category → muscle → exercise instead of category →
   exercise).

`Full Body` has no muscle level — it's a flat exercise list directly under
that tab, since it has no single target muscle.

The rating (🟢 Best / 🟡 Average / 🟠 Okay / 🔴 Poor) is how effectively
*that exercise* trains *that specific muscle* — not how popular or generally
effective the exercise is. The same exercise legitimately gets different
ratings under different muscles (e.g. Romanian Deadlift is 🟢 Best for both
Hamstrings and Glutes; Upright Row is 🟡 Okay for Lateral Delts but 🔴 Poor
for Lower Traps — it just doesn't train that one).

### Warm-Up and Cool-Down (grouped by "must before/after", not ranked)

`Warm-Up` (first tab) and `Cool-Down` (last tab) use the exact same
tab → accordion-group → exercise shape as every other category — they just
group by *when a movement is mandatory* instead of by anatomical muscle.
Each accordion group's `label` is a "Must Before/After …" heading (e.g.
`'Must Before Legs'`, `'Must After Shoulders'`, plus a general `'Must Before
Every Session'` / `'Must After Every Session'` group) — opening it reveals
the movements that are non-negotiable before or after training that
category. Because these movements aren't being ranked against each other,
their entries have no `rating`; the group label itself becomes the
✅ indicator badge shown in the detail panel. Each entry still carries a
`note` — a one-line reason it matters, shown in place of the usual
rating-based blurb.

A category can also carry a `note` (a short intro line rendered at the top
of its panel) — used by Warm-Up and Cool-Down to explain the section, but
available to any category.

### Running

`exercises/running.html` is the same component pointed at
[`js/running-data.js`](js/running-data.js) (`window.RUNNING_DATA`) instead —
four tabs: `Warm-Up`, `Runner's Knee`, `Runner's Legs` and `Post-Run
Stretches`, using the exact same shapes described above (`Warm-Up` and
`Post-Run Stretches` are "must before/after" checklists; `Runner's Knee`
and `Runner's Legs` are ranked muscle groups). Running is accessible from the shared navigation and homepage.
It sits outside the numbered sequence of training phases.

### Editing the muscle library

Gym categories and rankings live in
[`js/gym-muscle-data.js`](js/gym-muscle-data.js) as
`window.GYM_MUSCLE_DATA` — an array of categories (Running's
[`js/running-data.js`](js/running-data.js) follows the identical shape).
Most have a `muscles` array (each `{ label, exercises }`), including
`Warm-Up` and `Cool-Down` (where `label` is a "Must Before/After …"
grouping instead of a muscle name). Only `Full Body` has a flat
`exercises` array directly instead, since it has no single target muscle
and nothing to group by.

To add an exercise alternative:

```js
{ name: 'Cable Curl', equipment: 'Cable Machine', rating: 'average' }
```

into the relevant muscle's `exercises` array. `rating` is one of `'best'`,
`'average'`, `'okay'`, `'poor'`. An exercise row is anchor-linkable
(`exercises/gym.html#<id>`) — it gets an auto-generated id from its name,
unless you set an explicit `id` (for example, the existing `#squat` link).

Each distinct display name needs a corresponding entry in
[movement-guides.js](js/movement-guides.js) with a `cue` and `muscles`.
An optional image list can be shared here or assigned to a specific
entry in the library data. Search uses the same fragment generator as
the muscle library.

## Meal plans

The three sample menus in [meal-plans.html](nutrition/meal-plans.html)
use ready-to-eat portions based on the linked Health Canada food tables.
Update the daily sum if individual estimates change. Use the fragments
`#muscle-gain`, `#fat-loss` and `#maintenance` to link to a specific menu.
