// scripts/generate_audio.js
//
// Pre-generates all known narration phrases as .mp3 files into
// public/assets/audio/ and writes src/utils/audioMap.js.
//
// Usage: npm run generate-audio
// Requires: VITE_ELEVENLABS_API_KEY in .env.local

import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

// ── Load .env.local ────────────────────────────────────────────────────────
function loadEnv() {
  const envPath = path.join(__dirname, '..', '.env.local');
  if (!fs.existsSync(envPath)) return;
  const lines = fs.readFileSync(envPath, 'utf-8').split('\n');
  for (const line of lines) {
    const [key, ...vals] = line.split('=');
    if (key && !process.env[key.trim()]) {
      process.env[key.trim()] = vals.join('=').trim();
    }
  }
}
loadEnv();

const API_KEY = process.env.VITE_ELEVENLABS_API_KEY;
if (!API_KEY) {
  console.error('❌  VITE_ELEVENLABS_API_KEY not set in .env.local');
  process.exit(1);
}

const VOICE_ID = 'Xb7hH8MSUJpSbSDYk0k2';
const VOICE_MODEL = 'eleven_multilingual_v2';
const AUDIO_DIR = path.join(__dirname, '..', 'public', 'assets', 'audio');
const MAP_PATH  = path.join(__dirname, '..', 'src', 'utils', 'audioMap.js');

const VOICE_SETTINGS = {
  statement:     { stability: 0.65, similarity_boost: 0.80, style: 0.30 },
  question:      { stability: 0.55, similarity_boost: 0.75, style: 0.50 },
  encouragement: { stability: 0.50, similarity_boost: 0.85, style: 0.60 },
  emphasis:      { stability: 0.75, similarity_boost: 0.90, style: 0.20 },
  thinking:      { stability: 0.70, similarity_boost: 0.78, style: 0.40 },
  celebration:   { stability: 0.45, similarity_boost: 0.85, style: 0.80 },
  instruction:   { stability: 0.65, similarity_boost: 0.80, style: 0.30 },
};

// ── Phrases to pre-generate ────────────────────────────────────────────────
// Every string here must exactly match the text passed to playNarration()
// in src/utils/narration.js, so audioMap.js lookups succeed at runtime.
// Generated from the segments actually fired by the app — keep this in
// sync whenever narration.js changes.
const phrases = [
  // WONDER — narrated text is built from each WONDER_QUESTIONS entry
  // (question + subtext), so it always matches the on-screen card exactly.
  { text: "Hmm, I wonder! If 3 out of 4 slices of pizza are gone, what percent of the pizza is left?", style: 'encouragement' },
  { text: "Every fraction has a matching percent!", style: 'thinking' },
  { text: "Hmm, I wonder! If a class collects 15 out of 20 cans for their goal, what percent have they collected?", style: 'encouragement' },
  { text: "Numerator ÷ denominator × 100 = percent!", style: 'thinking' },
  { text: "Hmm, I wonder! How can turning a fraction into a percent help us compare amounts?", style: 'encouragement' },
  { text: "Percentages put everything on the same 0–100 scale!", style: 'thinking' },
  { text: "Hmm, I wonder! If we know a percent, can we always find its matching fraction?", style: 'encouragement' },
  { text: "Yes — a percent is just a fraction out of 100!", style: 'thinking' },
  { text: "Hmm, I wonder! What happens when a fraction and a percent land on the same spot on a number line?", style: 'encouragement' },
  { text: "That means they're equivalent!", style: 'thinking' },
  // STORY — Zara & Kabir's Canned Food Drive
  { text: "Zara and Kabir's class set a goal to fill 20 boxes with canned food for the food bank. So far they've filled 15 boxes. Before checking the exact number, Zara wonders... what percent of the goal have they reached?", style: 'statement' },
  { text: "Ollie the owl swooped in with a trick: divide the part by the whole, then multiply by 100! 15 boxes out of 20 means 15 divided by 20 equals 0.75. Multiply by 100 and you get 75.", style: 'statement' },
  { text: "Numerator divided by denominator, times 100, gives you the percent! It works for any fraction — and you can go backwards too, from a percent to a fraction. Numerator, divided by denominator, times 100, equals percent!", style: 'statement' },
  { text: "Zara and Kabir filled in the hallway poster: 75% of the way to their goal! Fractions and percentages — here we come! Your turn now!", style: 'celebration' },
  // SIMULATE — 3 Stations (A, B, C)
  { text: "Welcome to Station A, Food and Bake Selector! Select the exact boxes, cupcakes, and juice bottles from the scenes and convert each fraction into a percent.", style: 'statement' },
  { text: "Welcome to Station B, Measure and Garden Lab! Pour lemonade, plant sunflower plots in the school garden, and charge the classroom tablet while watching the 100-grid update.", style: 'statement' },
  { text: "Welcome to Station C, Fair Poster Audit! Convert every club's fraction to a percent, simplify 40 percent back to a fraction, and verify the hallway poster.", style: 'statement' },
  // PLAY — Boss Battle
  { text: "The Boss Battle begins! Answer the questions correctly to defeat the boss and claim your Conversion Master trophy!", style: 'emphasis' },
  { text: "You defeated the boss! The Golden Conversion Trophy is yours!", style: 'celebration' },
  // INTRO
  { text: "Let's explore fractions and percentages together!", style: 'encouragement' },
  // PLAY & REFLECT & STATION FEEDBACK
  { text: "Choose any of the 10 Play Worlds to convert fractions and percentages!", style: 'encouragement' },
  { text: "Excellent! You've got it!", style: 'encouragement' },
  { text: "Brilliant! Keep going!", style: 'encouragement' },
  { text: "That's exactly right! Well done!", style: 'encouragement' },
  { text: "Not quite, but good try! Remember: numerator divided by denominator, times 100.", style: 'thinking' },
  { text: "Almost! Check your numerator and denominator carefully.", style: 'thinking' },
  { text: "World complete! Great job mastering fractions and percentages!", style: 'celebration' },
  { text: "Welcome to the Reflect Check-Up! Answer five quick questions to review fractions and percentages.", style: 'statement' },
  { text: "Reflect complete! Review your key Grade 5 takeaways below.", style: 'celebration' },
  // Station A prompts & feedback
  { text: "Tap spaces on the shelf to pack 15 boxes out of 20!", style: 'instruction' },
  { text: "Tap all 6 Strawberry cupcakes on the 20-cupcake tray!", style: 'instruction' },
  { text: "Tap all 7 Mango bottles in the 10-bottle cooler!", style: 'instruction' },
  { text: "Spot on! That fraction converts cleanly to a percentage!", style: 'encouragement' },
  { text: "Not quite! Check the fraction to percent bridge above.", style: 'thinking' },
  // Station B prompts & feedback
  { text: "Use the pour buttons to fill 750 milliliters out of 1,000, then match its percentage!", style: 'instruction' },
  { text: "Tap soil plots directly on the garden image to plant 16 sunflowers!", style: 'instruction' },
  { text: "Adjust the charger to 17 out of 20 energy bars, 85 percent, then answer the check!", style: 'instruction' },
  { text: "750 divided by 1,000 times 100 equals 75 percent!", style: 'encouragement' },
  { text: "16 twenty-fifths times 4 equals 64 hundredths, or 64 percent!", style: 'encouragement' },
  { text: "3 twentieths are empty, which equals 15 percent!", style: 'encouragement' },
  { text: "Not quite! Check the live measurement math box.", style: 'thinking' },
  // Station C prompts & feedback
  { text: "Great job! 40 percent simplifies to 2 fifths!", style: 'encouragement' },
  { text: "Good start! 4 tenths can still be divided by 2.", style: 'thinking' },
  { text: "Poster verified! Science Fair at 72 percent is ahead of Art Mural at 60 percent by 12 percent!", style: 'celebration' },
  { text: "Look at the bars on the poster: compare 72 percent and 60 percent.", style: 'thinking' },
];


// ── Helpers ───────────────────────────────────────────────────────────────
function slugify(text) {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9 ]/g, '')
    .trim()
    .replace(/\s+/g, '_')
    .slice(0, 55);
}

// ── CLI args ──────────────────────────────────────────────────────────────
// node scripts/generate_audio.js --index 4
// node scripts/generate_audio.js --text "Hello there!" --style celebration
// node scripts/generate_audio.js --list                (show all phrases + indices)
function parseArgs() {
  const args = process.argv.slice(2);
  const out = {};
  for (let i = 0; i < args.length; i++) {
    if (args[i] === '--index') out.index = parseInt(args[++i], 10);
    if (args[i] === '--text') out.text = args[++i];
    if (args[i] === '--style') out.style = args[++i];
    if (args[i] === '--list') out.list = true;
  }
  return out;
}

async function generateAudio(text, style) {
  const settings = VOICE_SETTINGS[style] ?? VOICE_SETTINGS.statement;
  const res = await fetch(
    `https://api.elevenlabs.io/v1/text-to-speech/${VOICE_ID}`,
    {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'xi-api-key': API_KEY },
      body: JSON.stringify({ text, model_id: VOICE_MODEL, voice_settings: settings }),
    }
  );
  if (!res.ok) throw new Error(`ElevenLabs error ${res.status}: ${await res.text()}`);
  const buf = await res.arrayBuffer();
  return Buffer.from(buf);
}

// ── Main ──────────────────────────────────────────────────────────────────
(async () => {
  fs.mkdirSync(AUDIO_DIR, { recursive: true });
  const { index, text: cliText, style: cliStyle, list } = parseArgs();

  if (list) {
    phrases.forEach((p, i) => console.log(`[${i}] (${p.style}) ${p.text.slice(0, 70)}…`));
    return;
  }

  if (cliText) {
    const style = cliStyle || 'statement';
    const filename = `audio_${slugify(cliText)}.mp3`;
    const filePath = path.join(AUDIO_DIR, filename);
    console.log(`🎙  Generating single statement (${style}): "${cliText.slice(0, 60)}…"`);
    const buf = await generateAudio(cliText, style);
    fs.writeFileSync(filePath, buf);
    console.log(`✅  Saved: public/assets/audio/${filename}`);
    return;
  }

  if (Number.isInteger(index)) {
    const phrase = phrases[index];
    if (!phrase) {
      console.error(`❌  No phrase at index ${index}. Run with --list to see valid indices.`);
      return;
    }
    const filename = `audio_${slugify(phrase.text)}_${index}.mp3`;
    const filePath = path.join(AUDIO_DIR, filename);
    console.log(`🎙  Generating [${index}] ${phrase.style}: "${phrase.text.slice(0, 60)}…"`);
    const buf = await generateAudio(phrase.text, phrase.style);
    fs.writeFileSync(filePath, buf);
    console.log(`✅  Saved: public/assets/audio/${filename}`);
    console.log(`ℹ️   This single run does NOT rewrite audioMap.js — run without flags to regenerate the full map.`);
    return;
  }

  // No flags: full batch generation
  const audioMapEntries = [];
  let generated = 0;

  for (let i = 0; i < phrases.length; i++) {
    const { text, style } = phrases[i];
    const filename = `audio_${slugify(text)}_${i}.mp3`;
    const filePath = path.join(AUDIO_DIR, filename);
    const assetPath = `assets/audio/${filename}`;

    audioMapEntries.push([text, assetPath]);

    if (fs.existsSync(filePath)) {
      console.log(`⏭  Skipping (exists): ${filename}`);
      continue;
    }

    try {
      process.stdout.write(`🎙  Generating [${i + 1}/${phrases.length}] ${style}: "${text.slice(0, 48)}…" `);
      const buf = await generateAudio(text, style);
      fs.writeFileSync(filePath, buf);
      console.log(`✓ ${filename}`);
      generated++;
      await new Promise((r) => setTimeout(r, 400));
    } catch (err) {
      console.error(`\n❌  Failed: ${err.message}`);
    }
  }

  const mapContent = `// src/utils/audioMap.js
// AUTO-GENERATED by scripts/generate_audio.js — do not edit by hand.
// Run \`npm run generate-audio\` to regenerate.

export const audioMap = {
${audioMapEntries.map(([text, p]) => `  ${JSON.stringify(text)}: ${JSON.stringify(p)},`).join('\n')}
};
`;
  fs.writeFileSync(MAP_PATH, mapContent);

  console.log(`\n✅  Done. Generated ${generated} new files. audioMap.js updated (${audioMapEntries.length} entries).`);
})();
