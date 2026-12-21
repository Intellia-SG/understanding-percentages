// src/core/questions/questionBank.js
// Procedural question generator — 100 questions, 10 types, 10 worlds
// Topic: Fractions ↔ Percentages (Grade 5)
import { BADGES } from '../../config/worlds.config.js';

function randInt(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function shuffleArray(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function pick(arr) { return arr[Math.floor(Math.random() * arr.length)]; }

function gcd(a, b) { return b === 0 ? a : gcd(b, a % b); }

// ── Core "round to nearest benchmark" helper — same convention as rounding ──
function roundToNearest(n, place) {
  return Math.round(n / place) * place;
}

// Turn a percent into its simplest-form fraction label, e.g. 50 -> "1/2".
function pctToFracLabel(pct) {
  const g = gcd(pct, 100) || 1;
  return `${pct / g}/${100 / g}`;
}

// ── Denominators that divide 100 evenly, so every percent comes out whole ──
const DENOM_TABLE = {
  1: [2, 4, 5, 10],
  2: [10, 20, 25, 50],
  3: [20, 25, 50, 100],
};
function pickDenom(diff) { return pick(DENOM_TABLE[diff] || DENOM_TABLE[1]); }

// ── Fraction↔percent generator: numerator/denominator + guaranteed-whole percent ──
// Harder difficulty sometimes shows an "unreduced" fraction (e.g. 9/12 instead
// of 3/4) so learners get practice simplifying before converting.
function genFP(diff) {
  const baseDen = pickDenom(diff);
  const baseNum = randInt(1, baseDen - 1);
  const percent = baseNum * (100 / baseDen); // always a whole number
  let numerator = baseNum;
  let denominator = baseDen;
  if (diff === 3 && Math.random() < 0.5) {
    const k = pick([2, 3, 4]);
    numerator = baseNum * k;
    denominator = baseDen * k;
  }
  return { numerator, denominator, percent };
}

// ── Distractor generators ──────────────────────────────────────────────────

// Generic small-offset distractors (for EXACT numeric answers).
function generateDistractors(correct, min, max) {
  const opts = new Set([correct]);
  const offsets = [1, 2, 3, -1, -2, -3, 5, -5];
  const shuffled = shuffleArray(offsets);
  for (const off of shuffled) {
    if (opts.size >= 4) break;
    const candidate = correct + off;
    if (candidate >= min && candidate <= max) opts.add(candidate);
  }
  while (opts.size < 4) opts.add(randInt(min, Math.max(max, correct + 6)));
  return shuffleArray([...opts]);
}

// Percent-answer distractors, always bounded to a sensible 0–100 range.
function generatePercentOptions(correct) {
  return generateDistractors(correct, 0, 100);
}

// Round-multiple distractors (for benchmark answers — every option must
// itself be a clean multiple of `place` so a child can't eliminate wrong
// answers just by spotting an "un-rounded" number).
function generateRoundOptions(correct, place, min = 0, max = 999999) {
  const opts = new Set([correct]);
  const multipliers = shuffleArray([1, -1, 2, -2, 3, -3]);
  for (const m of multipliers) {
    if (opts.size >= 4) break;
    const c = correct + m * place;
    if (c >= min && c <= max) opts.add(c);
  }
  while (opts.size < 4) {
    const c = Math.max(min, correct + (randInt(-4, 4)) * place);
    opts.add(c);
  }
  return shuffleArray([...opts]);
}

// Number-line choice distractors — correct value plus its two bracket
// neighbours plus one further multiple of `place`.
function generateRoundingChoices(rounded, place, lower, upper) {
  const opts = new Set([rounded, lower, upper]);
  const extras = [lower - place, upper + place, lower + place, upper - place];
  for (const c of extras) {
    if (opts.size >= 4) break;
    if (c >= 0) opts.add(c);
  }
  let guard = 0;
  while (opts.size < 4 && guard < 20) { opts.add(Math.max(0, upper + place * (opts.size + guard))); guard++; }
  return shuffleArray([...opts]).slice(0, 4);
}

// Bracket-string distractors for the "which pair of percents" match type.
function generateBracketOptions(lower, upper, place) {
  const correct = `${lower}-${upper}`;
  const opts = new Set([correct]);
  const deltas = shuffleArray([place, -place, 2 * place, -2 * place, 3 * place]);
  for (const d of deltas) {
    if (opts.size >= 4) break;
    const lo = lower + d, hi = upper + d;
    if (lo >= 0 && hi <= 100) opts.add(`${lo}-${hi}`);
  }
  let guard = 1;
  while (opts.size < 4) {
    const lo = Math.max(0, lower - place * guard);
    opts.add(`${lo}-${lo + place}`);
    guard++;
  }
  return shuffleArray([...opts]).slice(0, 4);
}

// Fraction-string distractors for "which fraction equals this percent?" —
// ensures no two options are mathematically equivalent (even two distractors).
function buildFractionOptions(numerator, denominator) {
  const correct = `${numerator}/${denominator}`;
  const opts = [correct];
  const normKey = (n, d) => {
    const g = gcd(n, d);
    return `${n / g}/${d / g}`;
  };
  const seenKeys = new Set([normKey(numerator, denominator)]);

  const tryAdd = (n, d) => {
    if (n <= 0 || d <= 0 || n >= d) return false;
    const key = normKey(n, d);
    if (seenKeys.has(key)) return false;
    seenKeys.add(key);
    opts.push(`${n}/${d}`);
    return true;
  };

  const tries = shuffleArray([
    [numerator + 1, denominator],
    [numerator - 1, denominator],
    [numerator, denominator + 1],
    [numerator, denominator - 1],
    [numerator + 1, denominator + 2],
  ]);
  for (const [n, d] of tries) {
    if (opts.length >= 4) break;
    tryAdd(n, d);
  }
  const commonDens = [2, 4, 5, 10, 20, 25, 50, 100];
  let guard = 0;
  while (opts.length < 4 && guard < 80) {
    const d = pick(commonDens);
    const n = randInt(1, d - 1);
    tryAdd(n, d);
    guard++;
  }
  return shuffleArray(opts).slice(0, 4);
}

// ── Word-problem flavour text ──────────────────────────────────────────────
const names = ['Zara', 'Kabir', 'Maya', 'Noah', 'Priya', 'Leo', 'Aisha', 'Sam', 'Ivy', 'Omar'];

const contexts = [
  { noun: 'quiz questions', emoji: '📝' },
  { noun: 'spelling words', emoji: '✏️' },
  { noun: 'trivia questions', emoji: '🧠' },
  { noun: 'math problems', emoji: '➗' },
  { noun: 'coding challenges', emoji: '💻' },
  { noun: 'science questions', emoji: '🔬' },
  { noun: 'riddles', emoji: '🧩' },
];

// ═══════════════════════════════════════════════════════════════════
// Q1: Fraction↔percent bond diagram — find the missing part or percent
// ═══════════════════════════════════════════════════════════════════
function genQ1(id, diff) {
  const p = genFP(diff);
  const missing = pick(['percent', 'numerator', 'denominator']);
  const correct = p[missing];
  const bound = missing === 'percent' ? 100 : Math.max(20, correct * 3);
  return {
    id, type: 'fraction_percent_bond', world: 0, difficulty: diff,
    numerator: p.numerator, denominator: p.denominator, percent: p.percent,
    missingSlot: missing,
    questionText: `${p.numerator}/${p.denominator} converts to a percent. Find the missing number in the diagram!`,
    visual: 'diagram',
    hint1: `Numerator ÷ Denominator × 100 = Percent.`,
    hint2: missing === 'percent'
      ? `${p.numerator} ÷ ${p.denominator} × 100 = ?`
      : `Use the percent (${p.percent}%) and the other number to work backwards.`,
    explanation: `${p.numerator}/${p.denominator} = ${p.percent}%, because ${p.numerator} ÷ ${p.denominator} × 100 = ${p.percent}.`,
    options: missing === 'percent' ? generatePercentOptions(correct) : generateDistractors(correct, 1, Math.ceil(bound)),
    correctAnswer: correct,
  };
}

// ═══════════════════════════════════════════════════════════════════
// Q2: Convert sentence — fill in the blank (fraction = percent%)
// ═══════════════════════════════════════════════════════════════════
function genQ2(id, diff) {
  const p = genFP(diff);
  const missing = pick(['percent', 'numerator', 'denominator']);
  const correct = p[missing];
  let questionText;
  if (missing === 'percent') questionText = `${p.numerator}/${p.denominator} = ___%`;
  else if (missing === 'numerator') questionText = `___/${p.denominator} = ${p.percent}%`;
  else questionText = `${p.numerator}/___ = ${p.percent}%`;
  const bound = missing === 'percent' ? 100 : Math.max(20, correct * 3);
  return {
    id, type: 'convert_sentence_blank', world: 0, difficulty: diff,
    numerator: p.numerator, denominator: p.denominator, percent: p.percent,
    missingSlot: missing,
    questionText,
    visual: 'sentence',
    hint1: `Numerator ÷ Denominator × 100 = Percent.`,
    hint2: `Think about what number completes the equation.`,
    explanation: `${p.numerator}/${p.denominator} = ${p.percent}%.`,
    options: missing === 'percent' ? generatePercentOptions(correct) : generateDistractors(correct, 1, Math.ceil(bound)),
    correctAnswer: correct,
  };
}

// ═══════════════════════════════════════════════════════════════════
// Q3: Round to the nearest benchmark percent — number line
// ═══════════════════════════════════════════════════════════════════
function genQ3(id, diff) {
  const step = diff === 1 ? 25 : diff === 2 ? 10 : 5;
  let n = randInt(1, 99);
  while (n % step === 0) n = randInt(1, 99);
  const lower = Math.floor(n / step) * step;
  const upper = lower + step;
  const rounded = roundToNearest(n, step);
  return {
    id, type: 'benchmark_number_line', world: 0, difficulty: diff,
    lineValue: n, lineLower: lower, lineUpper: upper, place: step,
    missingSlot: 'none',
    questionText: `Round ${n}% to the nearest benchmark of ${step}%.`,
    visual: 'numberline',
    hint1: `${n}% is between ${lower}% and ${upper}%.`,
    hint2: `Which is ${n}% closer to — ${lower}% or ${upper}%?`,
    explanation: `${n}% is closer to ${rounded}% (the same as ${pctToFracLabel(rounded)}), so it rounds to ${rounded}%.`,
    options: generateRoundingChoices(rounded, step, lower, upper),
    correctAnswer: rounded,
  };
}

// ═══════════════════════════════════════════════════════════════════
// Q4: Word problem — convert a fraction of a group into a percent
// ═══════════════════════════════════════════════════════════════════
function genQ4(id, diff) {
  const p = genFP(diff);
  const name = pick(names);
  const c = pick(contexts);
  const questionText = `${name} got ${p.numerator} out of ${p.denominator} ${c.noun} correct. What percent did ${name} get correct?`;
  return {
    id, type: 'word_problem_percent', world: 0, difficulty: diff,
    numerator: p.numerator, denominator: p.denominator, percent: p.percent,
    missingSlot: 'percent', itemEmoji: c.emoji, characterName: name, objectName: c.noun,
    questionText,
    visual: 'none',
    hint1: `Numerator ÷ Denominator × 100 = Percent.`,
    hint2: `${p.numerator} ÷ ${p.denominator} × 100 = ?`,
    explanation: `${p.numerator}/${p.denominator} = ${p.percent}%. So ${name} got ${p.percent}% correct.`,
    options: generatePercentOptions(p.percent),
    correctAnswer: p.percent,
  };
}

// ═══════════════════════════════════════════════════════════════════
// Q5: Benchmark estimate, then convert exactly
// ═══════════════════════════════════════════════════════════════════
function genQ5(id, diff) {
  const p = genFP(diff);
  const benchmarks = [0, 25, 50, 75, 100];
  let nearest = benchmarks[0];
  let bestDiff = Infinity;
  for (const b of benchmarks) {
    const d = Math.abs(b - p.percent);
    if (d < bestDiff) { bestDiff = d; nearest = b; }
  }
  return {
    id, type: 'convert_then_check', world: 0, difficulty: diff,
    numerator: p.numerator, denominator: p.denominator, percent: p.percent, nearestBenchmark: nearest,
    missingSlot: 'percent',
    questionText: `First estimate: ${p.numerator}/${p.denominator} is close to ${nearest}%. Now find the exact percent: ${p.numerator}/${p.denominator} = ___%`,
    visual: 'sentence',
    hint1: `Your estimate was about ${nearest}% — the exact answer should be close to that.`,
    hint2: `${p.numerator} ÷ ${p.denominator} × 100 = ?`,
    explanation: `${p.numerator}/${p.denominator} = ${p.percent}%. That's close to your estimate of ${nearest}% — a good check!`,
    options: generatePercentOptions(p.percent),
    correctAnswer: p.percent,
  };
}

// ═══════════════════════════════════════════════════════════════════
// Q6: True / False — is the fraction↔percent match correct?
// ═══════════════════════════════════════════════════════════════════
function genQ6(id, diff) {
  const p = genFP(diff);
  const isTrue = Math.random() > 0.5;
  let shown = p.percent;
  if (!isTrue) {
    const offsets = shuffleArray([5, -5, 10, -10, 15, -15]);
    for (const off of offsets) {
      const cand = p.percent + off;
      if (cand >= 0 && cand <= 100 && cand !== p.percent) { shown = cand; break; }
    }
  }
  return {
    id, type: 'true_false_equivalent', world: 0, difficulty: diff,
    numerator: p.numerator, denominator: p.denominator, percent: p.percent, shownPercent: shown,
    missingSlot: 'none',
    questionText: `True or False: ${p.numerator}/${p.denominator} = ${shown}%`,
    visual: 'sentence',
    hint1: `Numerator ÷ Denominator × 100 = Percent.`,
    hint2: `${p.numerator} ÷ ${p.denominator} × 100 = ${p.percent}.`,
    explanation: `${p.numerator}/${p.denominator} = ${p.percent}%, so the statement is ${isTrue ? 'True ✓' : `False ✗ (it should be ${p.percent}%)`}.`,
    options: ['True', 'False'],
    correctAnswer: isTrue ? 'True' : 'False',
  };
}

// ═══════════════════════════════════════════════════════════════════
// Q7: Bracket match — which pair of percents does it fall between?
// ═══════════════════════════════════════════════════════════════════
function genQ7(id, diff) {
  const step = diff === 1 ? 25 : diff === 2 ? 10 : 5;
  let n = randInt(1, 99);
  while (n % step === 0) n = randInt(1, 99);
  const lower = Math.floor(n / step) * step;
  const upper = lower + step;
  return {
    id, type: 'bracket_match', world: 0, difficulty: diff,
    lineValue: n, lineLower: lower, lineUpper: upper, place: step,
    missingSlot: 'none',
    questionText: `Which pair of percents does ${n}% fall between?`,
    visual: 'numberline_options',
    hint1: `${n}% is close to which multiples of ${step}%?`,
    hint2: `Try the two multiples of ${step}% nearest to ${n}%.`,
    explanation: `${n}% sits between ${lower}% and ${upper}%, so that's the correct pair.`,
    options: generateBracketOptions(lower, upper, step),
    correctAnswer: `${lower}-${upper}`,
  };
}

// ═══════════════════════════════════════════════════════════════════
// Q8: Percent → fraction (reverse conversion)
// ═══════════════════════════════════════════════════════════════════
function genQ8(id, diff) {
  const p = genFP(diff);
  const g = gcd(p.numerator, p.denominator);
  const simpNum = p.numerator / g;
  const simpDen = p.denominator / g;
  const options = buildFractionOptions(simpNum, simpDen);
  return {
    id, type: 'percent_to_fraction', world: 0, difficulty: diff,
    percent: p.percent, numerator: simpNum, denominator: simpDen,
    missingSlot: 'none',
    questionText: `Which fraction is equivalent to ${p.percent}%?`,
    visual: 'sentence',
    hint1: `${p.percent}% means ${p.percent} out of 100.`,
    hint2: `Simplify ${p.percent}/100 to lowest terms.`,
    explanation: `${p.percent}% = ${p.percent}/100 = ${simpNum}/${simpDen} in simplest form.`,
    options,
    correctAnswer: `${simpNum}/${simpDen}`,
  };
}

// ═══════════════════════════════════════════════════════════════════
// Q9: Percent of a quantity (extension — larger numbers)
// ═══════════════════════════════════════════════════════════════════
function pickQuantityFor(percent, range) {
  const g = gcd(100, percent);
  const step = 100 / g; // quantity must be a multiple of this for a whole answer
  const minK = Math.max(1, Math.ceil(range[0] / step));
  const maxK = Math.max(minK, Math.floor(range[1] / step));
  const k = randInt(minK, maxK);
  return step * k;
}

function genQ9(id, diff) {
  const percentTable = {
    1: [10, 20, 25, 50, 75],
    2: [5, 15, 35, 40, 60, 65, 85],
    3: [4, 8, 12, 24, 36, 44, 68, 84],
  };
  const rangeTable = { 1: [20, 200], 2: [50, 500], 3: [100, 900] };
  const percent = pick(percentTable[diff] || percentTable[1]);
  const qty = pickQuantityFor(percent, rangeTable[diff] || rangeTable[1]);
  const answer = Math.round((percent * qty) / 100);
  const bound = answer < 200 ? 300 : answer < 2000 ? answer * 2 : answer * 1.4;
  return {
    id, type: 'percent_of_quantity', world: 0, difficulty: diff,
    percent, quantity: qty,
    missingSlot: 'answer',
    questionText: `Find ${percent}% of ${qty}.`,
    visual: 'sentence',
    hint1: `${percent}% means ${percent} out of every 100.`,
    hint2: `${percent}% of ${qty} = (${percent} ÷ 100) × ${qty}.`,
    explanation: `${percent}% of ${qty} = ${answer}.`,
    options: generateDistractors(answer, 0, Math.ceil(bound)),
    correctAnswer: answer,
  };
}

// ═══════════════════════════════════════════════════════════════════
// Q10: Find the missing numerator or denominator
// ═══════════════════════════════════════════════════════════════════
function genQ10(id, diff) {
  const p = genFP(diff);
  const knownIsNumerator = Math.random() > 0.5;
  const correct = knownIsNumerator ? p.denominator : p.numerator;
  const bound = Math.max(20, correct * 3);
  const questionText = knownIsNumerator
    ? `${p.numerator}/___ = ${p.percent}%. What is the missing denominator?`
    : `___/${p.denominator} = ${p.percent}%. What is the missing numerator?`;
  return {
    id, type: 'find_missing_numerator_denominator', world: 0, difficulty: diff,
    numerator: p.numerator, denominator: p.denominator, percent: p.percent,
    missingSlot: knownIsNumerator ? 'denominator' : 'numerator',
    questionText,
    visual: 'sentence',
    hint1: `Numerator ÷ Denominator × 100 = Percent.`,
    hint2: knownIsNumerator
      ? `Try ${p.numerator} × 100 ÷ ${p.percent}.`
      : `Try ${p.percent} × ${p.denominator} ÷ 100.`,
    explanation: `${p.numerator}/${p.denominator} = ${p.percent}%, so the missing number is ${correct}.`,
    options: generateDistractors(correct, 1, Math.ceil(bound)),
    correctAnswer: correct,
  };
}

const DISTRIBUTION = [
  ['fraction_percent_bond',              genQ1,  [5, 3, 2]],
  ['convert_sentence_blank',             genQ2,  [4, 4, 2]],
  ['benchmark_number_line',              genQ3,  [5, 3, 2]],
  ['word_problem_percent',               genQ4,  [3, 4, 3]],
  ['convert_then_check',                 genQ5,  [4, 3, 3]],
  ['true_false_equivalent',              genQ6,  [5, 3, 2]],
  ['bracket_match',                      genQ7,  [4, 4, 2]],
  ['percent_to_fraction',                genQ8,  [3, 4, 3]],
  ['percent_of_quantity',                genQ9,  [3, 4, 3]],
  ['find_missing_numerator_denominator', genQ10, [3, 4, 3]],
];

export function generateSessionQuestions() {
  let all = [];
  let counter = 1;
  for (const [type, genFn, [e, m, h]] of DISTRIBUTION) {
    for (let i = 0; i < e; i++) all.push(genFn(`${type}_${counter++}`, 1));
    for (let i = 0; i < m; i++) all.push(genFn(`${type}_${counter++}`, 2));
    for (let i = 0; i < h; i++) all.push(genFn(`${type}_${counter++}`, 3));
  }
  all = shuffleArray(all);
  all.forEach((q, idx) => { q.world = Math.floor(idx / 10); });
  return all;
}

export const BADGE_TESTS = {
  first_conversion:  (s) => s.totalScore > 0,
  hot_streak:        (s) => s.maxStreak >= 5,
  conversion_star:   (s) => s.simulateDone,
  conversion_master: (s) => s.totalQuestions > 0 && s.totalScore / s.totalQuestions >= 0.8,
  perfect_converter: (s) => s.worldResults.some(w => w && w.correct === w.total),
  boss_slayer:       (s) => s.bossWon,
  full_journey:      (s) => s.reflectDone,
};

export function checkBadges(sessionState) {
  return BADGES.filter(b => (BADGE_TESTS[b.id] ? BADGE_TESTS[b.id](sessionState) : false));
}

export function scoreAnswer({ isCorrect, isFirstTry, streak }) {
  if (!isCorrect) return { xp: 0, newStreak: 0 };
  let xp = isFirstTry ? 10 : 5;
  const newStreak = streak + 1;
  if (newStreak >= 5 && newStreak % 5 === 0) xp += 5;
  return { xp, newStreak };
}

export function calcStars(correctCount, totalCount = 10) {
  const pct = totalCount > 0 ? correctCount / totalCount : 0;
  if (pct >= 0.9) return 3;
  if (pct >= 0.7) return 2;
  if (pct >= 0.5) return 1;
  return 0;
}

export function isWorldUnlocked() {
  return true; // direct phase/world switching is allowed throughout
}
