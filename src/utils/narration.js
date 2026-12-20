// src/utils/narration.js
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

export function introNarration() {
  return [cheer("Let's explore understanding percentages!")];
}

export function wonderHookNarration(wonder) {
  if (!wonder) return [];
  return [
    cheer(`Hmm, I wonder! ${wonder.question}`),
    think(wonder.subtext),
  ];
}

// 3 aligned Sections (A, B, C)
export const storyNarrations = {
  percentages: [
    say("Section A: The 100-Sticker Fair Booth. Priya and Dev set up 100 star stickers on a 10 by 10 board. By lunchtime, 42 stickers are sold and 58 are left. Percent means out of 100 — so 42 percent are sold and 58 percent remain!"),
    say("Section B: Percent, Fractions, and Decimals. Every fair booth reports its progress differently, but 42 percent, 42 over 100, and 0.42 are all the exact same amount!"),
    celebrate("Section C: Happy Hour Fair Discounts and Sales. Split any price or total into friendly chunks like 10 percent, 25 percent, or 50 percent to solve real-world discounts!"),
  ],
};

// 3 aligned Stations (A, B, C)
const SIMULATION_NARRATIONS = [
  [say("Station A: 100-Sticker Board! Pack each real-world fair order out of 100 items.")],
  [say("Station B: Fair Booth Meter! Match fractions, decimals, and benchmark percents across the school fair booths.")],
  [say("Station C: Fair Discount Shop! Select the matching item on the shelf and ring up the answer on the cash register.")],
];

export function simulationStationNarration(stationIndex) {
  return SIMULATION_NARRATIONS[stationIndex] ?? [];
}

export const CORRECT_NARRATIONS = [
  cheer("Excellent! You've got it!"),
  cheer("Brilliant! Keep going!"),
  cheer("That's exactly right! Well done!"),
];

export const WRONG_NARRATIONS = [
  think("Not quite, but good try! Remember, percent means out of 100."),
  think("Almost! Check your percent-of-number calculation, then try again."),
];

export function bossBattleNarration() {
  return [emphasize("The Boss Battle begins! Answer the questions correctly to defeat the boss and claim your Percent Pro trophy!")];
}

export function bossWinNarration() {
  return [celebrate("You defeated the boss! The Golden Percent Trophy is yours!")];
}
