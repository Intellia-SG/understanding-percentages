// src/utils/badgeEngine.js
export const BADGES = [
  { id: 'first_percent', name: 'Percent Spark', icon: '✨', desc: 'Answer your first percentage question correctly' },
  { id: 'streak_3', name: 'Pattern Spotter', icon: '🔥', desc: 'Achieve a streak of 3 correct answers' },
  { id: 'streak_5', name: 'Hot Streak', icon: '⚡', desc: 'Achieve a streak of 5 correct answers' },
  { id: 'sim_all', name: 'Fair Lab Star', icon: '🧪', desc: 'Complete all 3 simulation stations (A, B, C)' },
  { id: 'world_3star', name: 'Triple Star Pro', icon: '⭐', desc: 'Earn a full 3 stars in any world' },
  { id: 'boss_won', name: 'Boss Slayer', icon: '👑', desc: 'Defeat a Boss Battle in any world' },
  { id: 'answered_20', name: 'Percent Explorer', icon: '🎯', desc: 'Answer 20 questions across the worlds' },
  { id: 'journey_complete', name: 'Percent Champion', icon: '🎖️', desc: 'Complete the entire PercentQuest mission' },
];

export function checkBadges(state = {}) {
  const unlocked = [];
  const currentBadges = state.badges || [];
  const {
    totalCorrect = 0,
    totalAnswered = 0,
    streak = 0,
    bestStreak = 0,
    simCompleted = [],
    worldResults = [],
    bossesDefeated = 0,
    journeyComplete = false,
  } = state;

  const effectiveStreak = Math.max(streak, bestStreak);

  if (totalCorrect >= 1 && !currentBadges.includes('first_percent')) unlocked.push(BADGES.find((b) => b.id === 'first_percent'));
  if (effectiveStreak >= 3 && !currentBadges.includes('streak_3')) unlocked.push(BADGES.find((b) => b.id === 'streak_3'));
  if (effectiveStreak >= 5 && !currentBadges.includes('streak_5')) unlocked.push(BADGES.find((b) => b.id === 'streak_5'));
  if (simCompleted.length >= 3 && simCompleted.slice(0, 3).every(Boolean) && !currentBadges.includes('sim_all')) {
    unlocked.push(BADGES.find((b) => b.id === 'sim_all'));
  }
  if (worldResults.some((r) => (r || 0) >= 3) && !currentBadges.includes('world_3star')) {
    unlocked.push(BADGES.find((b) => b.id === 'world_3star'));
  }
  if (bossesDefeated >= 1 && !currentBadges.includes('boss_won')) unlocked.push(BADGES.find((b) => b.id === 'boss_won'));
  if (totalAnswered >= 20 && !currentBadges.includes('answered_20')) unlocked.push(BADGES.find((b) => b.id === 'answered_20'));
  if (journeyComplete && !currentBadges.includes('journey_complete')) unlocked.push(BADGES.find((b) => b.id === 'journey_complete'));

  return unlocked.filter(Boolean);
}
