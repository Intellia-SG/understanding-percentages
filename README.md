# Fractions ↔ Percentages — Grade 5

Interactive Grade 5 Math module teaching students to **convert fractions to
percentages and back**, using the formula `numerator ÷ denominator × 100 =
percent`.

Built with the exact same architecture, styling, and 5-phase learning flow
as the reference "Addition & Subtraction Using Estimation" (Grade 4) module:
**Wonder → Story → Simulate → Play → Reflect**.

## Quick start

```bash
npm install
npm run dev       # local dev server
npm run build     # production build → dist/
```

## What's inside

- **Wonder** — 5 curiosity-hook questions about fractions and percentages.
- **Story** — "Zara & Kabir's Canned Food Drive", a 4-slide story introducing
  the numerator ÷ denominator × 100 = percent trick, narrated by Ollie the owl.
- **Simulate** — 3 hands-on stations:
  1. **Fraction → Percent** — tap cards to convert two fractions to percents, then add them.
  2. **Fraction Bond** — find the missing number in a fraction↔percent bond diagram.
  3. **Percent Sentence** — fill in the blank of a fraction/percent equation with the number pad.
- **Play** — 100 procedurally-generated questions (10 types × 10 difficulty
  tiers) spread across 10 themed worlds, each with 4 modes (Guided,
  Independent, Timed, Boss Battle). Every generated percent is guaranteed to
  come out as a clean whole number (verified — 3,000+ generated questions
  tested with zero errors).
- **Reflect** — recap quiz, key takeaways, and a confidence check-in.

## The 10 question types

| # | Type | What it tests |
|---|------|----------------|
| 1 | `fraction_percent_bond` | Bond diagram — find the missing numerator, denominator, or percent |
| 2 | `convert_sentence_blank` | Fill-in-the-blank conversion equation |
| 3 | `benchmark_number_line` | Round a percent to the nearest benchmark (25%, 10%, or 5%) |
| 4 | `word_problem_percent` | Real-world "X out of Y" → percent word problems |
| 5 | `convert_then_check` | Estimate with a benchmark, then find the exact percent |
| 6 | `true_false_equivalent` | True/False — does this fraction equal this percent? |
| 7 | `bracket_match` | Which pair of percents does a value fall between? |
| 8 | `percent_to_fraction` | Reverse conversion — percent → simplest-form fraction |
| 9 | `percent_of_quantity` | Extension — find X% of a (larger) quantity |
| 10 | `find_missing_numerator_denominator` | Solve for the missing numerator or denominator |

## Story artwork

Slide images live in `src/assets/story/1.png` … `4.png` and are currently
**placeholders** — replace them with your own generated artwork at the
same file names.

**Recommended size: 1600 × 420 px, landscape** (this is the exact spec the
reference module documents and uses). The container displays images with
`object-fit: cover`, so anything close to this ~3.8:1 landscape ratio will
crop cleanly; keep the main subject centered.

Suggested scenes (see `src/assets/story/README.md` for details):
1. Zara & Kabir looking at their class's canned-food-drive collection boxes
2. Ollie the owl showing the "divide, then × 100" percent trick
3. The Numerator ÷ Denominator × 100 = Percent secret revealed
4. Zara & Kabir celebrating in front of a completed 75%-filled hallway poster

If an image file is missing, the app gracefully shows an "Image coming
soon" placeholder instead of crashing.

## Audio narration

No pre-generated audio is bundled with this module (`src/utils/audioMap.js`
is empty). Narration calls simply no-op silently until you generate audio.

To generate narration audio:
1. Add `VITE_ELEVENLABS_API_KEY=...` to a `.env.local` file.
2. Run `npm run generate-audio`.
3. Run `npm run clean-audio` any time to remove orphaned audio files.

## Large-text / accessibility notes

Font sizes and tap targets are intentionally larger in the **Simulate**
and **Play** (games) phases for readability and easier navigation on
touch devices. The Story, Wonder, Reflect, and Intro screens keep the
reference module's original type scale — untouched. This is implemented
via a single `.game-scale` marker class (see the "LARGE-FONT /
EASY-NAVIGATION OVERRIDES" section at the bottom of `src/styles/globals.css`)
— adjust the sizes there if you want to tune it further. No CSS changes
were needed for this topic swap: the new fraction/percent diagrams reuse
the exact same CSS classes as the reference module's diagrams.

## Architecture

Same structure as the reference module:

```
src/
  config/          — characters, worlds/badges/modes, audio settings
  core/
    questions/      — procedural question bank + session/scoring helpers
  components/       — shared UI (buttons, diagrams, HUD, number pad, ...)
  features/
    wonder/  story/  simulate/  play/  reflect/
  styles/          — design tokens + global CSS (theme-able)
```
