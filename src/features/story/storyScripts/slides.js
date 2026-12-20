// src/features/story/storyScripts/slides.js
//
// Strictly 3 aligned sections (A, B, C) for Grade 5 Understanding Percentages.
// Section A -> Station A (Fair Booth Item Picker: Percent = Out of 100)
// Section B -> Station B (Fair Scoreboard Lab: Fraction <-> Decimal <-> Percent)
// Section C -> Station C (Fair Flash Sale Cash Register: Percent of a Number & Discounts)

import storyAImg from '../../../assets/story/section_a.jpg';
import storyBImg from '../../../assets/story/3.png';
import storyCImg from '../../../assets/story/section_c.jpg';

export const STORY_SLIDES = [
  {
    section: 'A',
    panel: 1,
    stationLink: 'Station A: Fair Booth Item Picker',
    title: 'The 100-Sticker Fair Board',
    text: 'Priya and Dev run the Sticker Booth at the Grade 5 School Fair! They arranged 100 star stickers on a 10 × 10 display board. By lunchtime, 42 out of 100 stickers are sold. Instead of saying "42 out of 100" every time, Priya uses percent (%) — meaning "per hundred". That is 42% sold, with 58% still left (42% + 58% = 100%)!',
    highlight: 'Percent (%) means how many out of 100 — 42 out of 100 = 42%!',
    factChips: ['42 / 100 = 42%', '58 / 100 = 58% left', '42% + 58% = 100%'],
    character: 'Priya',
    characterEmoji: '👧',
    image: storyAImg,
    imageEmoji: '🎪',
    imageBg: '#2d1b6b',
    bubble: 'Percent means out of 100! Even a tray of 20 cupcakes can be scaled up to 100%!',
  },
  {
    section: 'B',
    panel: 2,
    stationLink: 'Station B: Fair Scoreboard Lab',
    title: 'Fractions, Decimals & Percents',
    text: 'At the Fair Scoreboard, different stalls keep score in different ways: the Book Stall sold 3/4 of its books, the Lemonade Stand sold 0.5 of its pitchers, and the Sticker Booth sold 42%! Dev shows the secret: 42%, 42/100, and 0.42 are the exact same amount written three ways. Moving the decimal point two places links decimals and percents!',
    highlight: '42% = 42/100 = 0.42 — three ways to write the exact same amount!',
    factChips: ['1/2 = 0.5 = 50%', '3/4 = 0.75 = 75%', '1/4 = 0.25 = 25%'],
    character: 'Dev',
    characterEmoji: '👦',
    image: storyBImg,
    imageEmoji: '🔍',
    imageBg: '#1a0f4e',
    bubble: 'Convert fractions and decimals to % so we can compare every fair stall fairly!',
  },
  {
    section: 'C',
    panel: 3,
    stationLink: 'Station C: Fair Cash Register',
    title: 'Percent of a Number & Discounts',
    text: 'At 3:00 PM, Priya and Dev host a Fair Flash Sale! A $20 Star Water Bottle is 25% OFF, a $40 Science Kit is 20% OFF, and a $50 Star Backpack is 40% OFF. To find 25% of $20, think of 25% as 1/4 ($20 ÷ 4 = $5 saved), so the sale price is $20 - $5 = $15! Or find 10% first by dividing by 10, then build up to 20% or 40%!',
    highlight: 'Find the percent amount first (%/100 × whole), then subtract for the sale price!',
    factChips: ['25% of $20 = $5 off', 'Sale: $20 - $5 = $15', '10% of $40 = $4'],
    character: 'Percy the Parrot',
    characterEmoji: '🦜',
    image: storyCImg,
    imageEmoji: '🏷️',
    imageBg: '#160b36',
    bubble: 'Find the discount saved first, then subtract from the price tag at the register!',
  },
];
