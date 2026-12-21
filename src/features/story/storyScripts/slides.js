// src/features/story/storyScripts/slides.js
// 3 Story Sections (A, B, C) aligned 1-to-1 with Simulation Stations A, B, C.

import storyA from '../../../assets/story/story_a.jpg';
import storyB from '../../../assets/story/story_b.jpg';
import storyC from '../../../assets/story/story_c.jpg';

export const STORY_SLIDES = [
  {
    section: 'A',
    panel: 1,
    title: 'The Canned Food Drive Goal',
    text: "Zara and Kabir's Grade 5 class set a goal to pack 20 boxes of canned food for the neighborhood food bank. By Friday morning, 15 boxes are packed on the shelf! Zara writes the fraction 15/20, and Ollie the Owl shows how to turn it into a percent: scale the whole from 20 up to 100 (× 5), or divide 15 ÷ 20 × 100 = 75%!",
    highlight: '15 out of 20 = 15/20 = 75/100 = 75%',
    character: 'Zara',
    characterEmoji: '🧑‍🍳',
    image: storyA,
    imageAlt: 'Zara, Kabir, and Ollie beside 15 packed Food Bank boxes and 5 empty spaces making 20 total boxes',
    imageBg: '#2d1b6b',
    imageEmoji: '🥫',
    bubble: '15 boxes packed out of 20 total — multiplying top and bottom by 5 gives 75/100, or 75%!',
  },
  {
    section: 'B',
    panel: 2,
    title: 'The Bake Sale & Lemonade Trick',
    text: 'At the School Fair booth, Zara counts 20 cupcakes on a tray (strawberry, chocolate, and vanilla) while Kabir fills a 1,000 mL lemonade pitcher up to 750 mL. To convert any real-world part into a percent, Ollie teaches one trusty rule: count or measure the Part out of the Whole, then do Numerator ÷ Denominator × 100!',
    highlight: 'Part ÷ Whole × 100 = Percent% (750 mL ÷ 1,000 mL = 3/4 = 75%)',
    character: 'Ollie the Owl',
    characterEmoji: '🦉',
    image: storyB,
    imageAlt: 'Zara, Kabir, and Ollie at the School Fair bake sale booth with cupcakes and a 750 mL out of 1000 mL lemonade pitcher',
    imageBg: '#1a0f4e',
    imageEmoji: '🧁',
    bubble: 'Whether counting cupcakes or measuring lemonade, Part ÷ Whole × 100 finds the exact percent!',
  },
  {
    section: 'C',
    panel: 3,
    title: 'The School Fair Goal Poster',
    text: 'The Principal wants all Grade 5 clubs on one 0% to 100% Hallway Progress Poster! The Food Drive reached 75% (15/20), Science Club finished 18/25 projects (72%), and Art Club reported 60%. Kabir shows the reverse trick too: any percent can go backwards into a fraction over 100 and simplify — 60% = 60/100 = 3/5!',
    highlight: '60% = 60/100 = 3/5! Percentages put every club on one fair 0–100% scale.',
    character: 'Kabir',
    characterEmoji: '🧑',
    image: storyC,
    imageAlt: 'Zara, Kabir, and Ollie beside the School Fair Progress poster showing 75%, 60% = 3/5, and 72%',
    imageBg: '#0d0a2e',
    imageEmoji: '📊',
    bubble: 'We can convert both ways: fractions to percents AND percents back to simplified fractions!',
  },
];
