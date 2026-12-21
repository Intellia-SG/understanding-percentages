// src/config/worlds.config.js
export const WORLDS = [
  { id: 0, name: 'Candy Land',     emoji: '🍬', accent: '#ff7043',
    description: 'Convert candy-share fractions into percentages',
    boss: { name: 'Sugar Boss',    emoji: '🍭', reward: 'Candy Converter Badge 🍬' } },
  { id: 1, name: 'Jungle Trek',    emoji: '🌴', accent: '#4caf50',
    description: 'Turn jungle-survey fractions into percent facts',
    boss: { name: 'Vine Boss',     emoji: '🐍', reward: 'Jungle Converter Badge 🌴' } },
  { id: 2, name: 'Ocean Deep',     emoji: '🌊', accent: '#0ea5e9',
    description: 'Convert fish-count fractions to percentages',
    boss: { name: 'Tide Boss',     emoji: '🐙', reward: 'Ocean Converter Badge 🌊' } },
  { id: 3, name: 'Sky Islands',    emoji: '☁️', accent: '#ffd54f',
    description: 'Turn cloud-hopper fractions into percent scores',
    boss: { name: 'Storm Boss',    emoji: '⛈️', reward: 'Sky Converter Badge ☁️' } },
  { id: 4, name: 'Volcano Peak',   emoji: '🌋', accent: '#ef5350',
    description: 'Convert lava-rock fractions in hot percent challenges',
    boss: { name: 'Magma Boss',    emoji: '🔥', reward: 'Volcano Converter Badge 🌋' } },
  { id: 5, name: 'Space Station',  emoji: '🚀', accent: '#9c27b0',
    description: 'Turn star-map fractions into percent readings',
    boss: { name: 'Comet Boss',    emoji: '☄️', reward: 'Space Converter Badge 🚀' } },
  { id: 6, name: 'Dragon Cave',    emoji: '🐉', accent: '#ff5722',
    description: 'Convert gem-hoard fractions into percentages',
    boss: { name: 'Ember Boss',    emoji: '🐲', reward: 'Dragon Converter Badge 🐉' } },
  { id: 7, name: 'Crystal Tower',  emoji: '💎', accent: '#3f51b5',
    description: 'Turn crystal-stack fractions into exact percentages',
    boss: { name: 'Prism Boss',    emoji: '🔮', reward: 'Crystal Converter Badge 💎' } },
  { id: 8, name: 'Rainbow Bridge', emoji: '🌈', accent: '#e91e63',
    description: 'Convert colour-count fractions across the bridge',
    boss: { name: 'Rainbow Boss',  emoji: '🦄', reward: 'Rainbow Converter Badge 🌈' } },
  { id: 9, name: 'Number Palace',  emoji: '🏰', accent: '#00bcd4',
    description: 'Master every fraction↔percent conversion fact',
    boss: { name: 'Number Boss',   emoji: '👑', reward: 'Palace Converter Badge 🏰' } },
];

// ── Play modes (within each world) ──
export const PLAY_MODES = [
  {
    id: 'guided',
    name: 'Guided Practice',
    icon: '🧭',
    desc: '5 questions with hints, no time pressure',
    questionCount: 5,
    hints: true,
    timed: false,
    lives: false,
  },
  {
    id: 'independent',
    name: 'Independent Practice',
    icon: '✍️',
    desc: '10 questions, no hints, full XP',
    questionCount: 10,
    hints: false,
    timed: false,
    lives: false,
  },
  {
    id: 'timed',
    name: 'Timed Challenge',
    icon: '⏱️',
    desc: '8 questions in 60 seconds, bonus XP',
    questionCount: 8,
    hints: false,
    timed: true,
    timeLimit: 60,
    lives: false,
  },
  {
    id: 'boss',
    name: 'Boss Battle',
    icon: '👑',
    desc: '5 questions, 3 lives — defeat the boss!',
    questionCount: 5,
    hints: false,
    timed: false,
    lives: true,
  },
];

// ── Badges ──
export const BADGES = [
  { id: 'first_conversion',      name: 'First Conversion',      icon: '🏅', desc: 'First correct answer' },
  { id: 'hot_streak',            name: 'Hot Streak',            icon: '🔥', desc: '5 consecutive correct' },
  { id: 'conversion_star',       name: 'Conversion Star',       icon: '🥈', desc: 'Completed Simulate' },
  { id: 'conversion_master',     name: 'Conversion Master',     icon: '🥇', desc: '80%+ correct overall' },
  { id: 'perfect_converter',     name: 'Perfect Converter',     icon: '💎', desc: 'A perfect world score' },
  { id: 'boss_slayer',           name: 'Boss Slayer',           icon: '👑', desc: 'Defeated a boss battle' },
  { id: 'full_journey',          name: 'Full Journey',          icon: '🌟', desc: 'Completed every phase' },
];

// ── XP economy ──
export const XP_REWARDS = {
  CORRECT: 10,
  STREAK_BONUS: 15, // on 5+ streak (replaces base)
  STATION_COMPLETE: 20,
  WORLD_COMPLETE: 50,
  BOSS_WIN: 100,
};
