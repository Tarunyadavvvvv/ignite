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
  instead of as a flat exercise list (Back → Lats → exercise options).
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
│   ├── gym-muscle-data.js         Gym exercise groups and priorities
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

## Gym and running libraries

The [gym](js/gym-muscle-data.js) and [running](js/running-data.js)
files supply the same [library component](js/components/muscle-library.js).
Each category has either a flat `exercises` list or `muscles` groups with a
`label`, an optional selection `tip` and an ordered list of exercises.
Use a category `note` for guidance that applies across groups.

- Order strength options by `pick` in the source file. Use `first` for a practical
  starting choice, `alternative` for another way to train and `support` for
  complementary work. Multiple movements can share the same role.
- Running drills use `level` and an exercise-specific `note`. Full-body lifts
  use `purpose`. Warm-ups, cool-downs and knee and hip options have no score.
- Every distinct display name needs a cue and muscle list in
  [movement-guides.js](js/movement-guides.js). The optional `images` field
  can be shared across appearances of a movement or supplied per entry.
- Search and the library share `igniteExerciseId`. When renaming a movement
  or changing its group, preserve the existing URL fragment as `id`.
  Use `aliases` to route old links to a consolidated exercise.

See the [exercise review](EXERCISE-REVIEW.md) for the rationale and supporting research.

## Meal plans

The three sample menus in [meal-plans.html](nutrition/meal-plans.html)
use ready-to-eat portions based on the linked Health Canada food tables.
Update the daily sum if individual estimates change. Use the fragments
`#muscle-gain`, `#fat-loss` and `#maintenance` to link to a specific menu.
