// src/utils/narration.js
// Narration segments for EVERY phase of the module (Intro, Wonder, Story A/B/C,
// Simulate A/B/C, Play worlds/feedback/boss, and Reflect).

export const say       = (text) => ({ text, style: 'statement' });
export const ask       = (text) => ({ text, style: 'question' });
export const cheer     = (text) => ({ text, style: 'encouragement' });
export const emphasize = (text) => ({ text, style: 'emphasis' });
export const think     = (text) => ({ text, style: 'thinking' });
export const celebrate = (text) => ({ text, style: 'celebration' });
export const instruct  = (text) => ({ text, style: 'instruction' });

export {
  VOICE_SETTINGS,
  VOICE_ID,
  VOICE_MODEL,
} from '../config/audio.config.js';

// ─── INTRO ────────────────────────────────────────────────────────────────
export function introNarration() {
  return [cheer("Let's explore fractions and percentages together!")];
}

// ─── WONDER ──────────────────────────────────────────────────────────────
export function wonderHookNarration(wonder) {
  if (!wonder) return [];
  return [
    cheer(`Hmm, I wonder! ${wonder.question}`),
    think(wonder.subtext),
  ];
}

// ─── STORY — 3 Sections (A, B, C) using pre-generated Alice MP3s ──────────
export const storyNarrations = {
  conversion: [
    [
      say("Zara and Kabir's class set a goal to fill 20 boxes with canned food for the food bank. So far they've filled 15 boxes. Before checking the exact number, Zara wonders... what percent of the goal have they reached?"),
      say("Ollie the owl swooped in with a trick: divide the part by the whole, then multiply by 100! 15 boxes out of 20 means 15 divided by 20 equals 0.75. Multiply by 100 and you get 75."),
    ],
    [
      say("Numerator divided by denominator, times 100, gives you the percent! It works for any fraction — and you can go backwards too, from a percent to a fraction. Numerator, divided by denominator, times 100, equals percent!"),
    ],
    [
      celebrate("Zara and Kabir filled in the hallway poster: 75% of the way to their goal! Fractions and percentages — here we come! Your turn now!"),
    ],
  ],
};

// ─── SIMULATE — 3 Stations (A, B, C) ──────────────────────────────────────
const SIMULATION_NARRATIONS = [
  [say("Welcome to Station A, Food and Bake Selector! Select the exact boxes, cupcakes, and juice bottles from the scenes and convert each fraction into a percent.")],
  [say("Welcome to Station B, Measure and Garden Lab! Pour lemonade, plant sunflower plots in the school garden, and charge the classroom tablet while watching the 100-grid update.")],
  [say("Welcome to Station C, Fair Poster Audit! Convert every club's fraction to a percent, simplify 40 percent back to a fraction, and verify the hallway poster.")],
];

export function simulationStationNarration(stationIndex) {
  return SIMULATION_NARRATIONS[stationIndex] ?? [];
}

// ─── PLAY ─────────────────────────────────────────────────────────────────
export function playMapNarration() {
  return [cheer("Choose any of the 10 Play Worlds to convert fractions and percentages!")];
}

export const CORRECT_NARRATIONS = [
  cheer("Excellent! You've got it!"),
  cheer("Brilliant! Keep going!"),
  cheer("That's exactly right! Well done!"),
];

export const WRONG_NARRATIONS = [
  think("Not quite, but good try! Remember: numerator divided by denominator, times 100."),
  think("Almost! Check your numerator and denominator carefully."),
];

export function worldCompleteNarration() {
  return [celebrate("World complete! Great job mastering fractions and percentages!")];
}

export function bossBattleNarration() {
  return [emphasize("The Boss Battle begins! Answer the questions correctly to defeat the boss and claim your Conversion Master trophy!")];
}

export function bossWinNarration() {
  return [celebrate("You defeated the boss! The Golden Conversion Trophy is yours!")];
}

// ─── REFLECT ──────────────────────────────────────────────────────────────
export function reflectIntroNarration() {
  return [say("Welcome to the Reflect Check-Up! Answer five quick questions to review fractions and percentages.")];
}

export function reflectResultsNarration() {
  return [celebrate("Reflect complete! Review your key Grade 5 takeaways below.")];
}
