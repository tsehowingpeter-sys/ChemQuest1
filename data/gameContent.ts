
import { ShopItem, Mission } from '../types';

export const SHOP_ITEMS: ShopItem[] = [
  // --- Skin Colors ---
  { id: 'skin_default', name: 'Default Skin', type: 'skin', cost: 0, color: '#fca5a5' }, // light red/pinkish
  { id: 'skin_pale', name: 'Pale', type: 'skin', cost: 50, color: '#fecaca' },
  { id: 'skin_tan', name: 'Tan', type: 'skin', cost: 50, color: '#d6d3d1' },
  { id: 'skin_dark', name: 'Dark', type: 'skin', cost: 50, color: '#78716c' },
  { id: 'skin_green', name: 'Alien', type: 'skin', cost: 500, color: '#86efac' },

  // --- Hats ---
  { id: 'hat_none', name: 'No Hat', type: 'hat', cost: 0 },
  { id: 'hat_cap', name: 'Blue Cap', type: 'hat', cost: 100 },
  { id: 'hat_beanie', name: 'Red Beanie', type: 'hat', cost: 150 },
  { id: 'hat_grad', name: 'Grad Cap', type: 'hat', cost: 300 },
  { id: 'hat_crown', name: 'Gold Crown', type: 'hat', cost: 1000 },
  { id: 'hat_cactus', name: 'Cactus', type: 'hat', cost: 500 },

  // --- Faces ---
  { id: 'face_smile', name: 'Smile', type: 'face', cost: 0 },
  { id: 'face_cool', name: 'Cool Shades', type: 'face', cost: 200 },
  { id: 'face_nerd', name: 'Smart Glasses', type: 'face', cost: 150 },
  { id: 'face_mask', name: 'Mask', type: 'face', cost: 100 },
  { id: 'face_monocle', name: 'Monocle', type: 'face', cost: 400 },

  // --- Shirts ---
  { id: 'shirt_default', name: 'White Tee', type: 'shirt', cost: 0, color: '#ffffff' },
  { id: 'shirt_lab', name: 'Lab Coat', type: 'shirt', cost: 200, color: '#e0f2fe' }, // light blue-ish white
  { id: 'shirt_suit', name: 'Suit', type: 'shirt', cost: 500, color: '#1e293b' },
  { id: 'shirt_hoodie', name: 'Orange Hoodie', type: 'shirt', cost: 250, color: '#fb923c' },
  { id: 'shirt_chem', name: 'Chem Tee', type: 'shirt', cost: 300, color: '#34d399' },

  // --- Accessories ---
  { id: 'acc_none', name: 'None', type: 'accessory', cost: 0 },
  { id: 'acc_flask', name: 'Erlenmeyer', type: 'accessory', cost: 150 },
  { id: 'acc_atom', name: 'Atom Model', type: 'accessory', cost: 300 },
  { id: 'acc_medal', name: 'Gold Medal', type: 'accessory', cost: 500 },
];

export const MISSIONS: Mission[] = [
  // Daily
  {
    id: 'daily_login',
    title: 'Daily Check-in',
    description: 'Log in to the app today.',
    type: 'daily',
    reward: 50,
    condition: (p) => p.dailyProgress.login,
    target: 1
  },
  {
    id: 'daily_10_qs',
    title: 'Warm Up',
    description: 'Answer 10 questions today.',
    type: 'daily',
    reward: 100,
    condition: (p) => p.dailyProgress.questionsAnswered >= 10,
    target: 10
  },
  {
    id: 'daily_streak_5',
    title: 'On Fire',
    description: 'Get a streak of 5 correct answers today.',
    type: 'daily',
    reward: 150,
    condition: (p) => p.dailyProgress.correctStreak >= 5,
    target: 5
  },

  // Achievements
  {
    id: 'ach_rich',
    title: 'Budget Chemist',
    description: 'Save up 1000 Atoms.',
    type: 'achievement',
    reward: 200,
    condition: (p) => p.currency >= 1000,
    target: 1000
  },
  {
    id: 'ach_score_500',
    title: 'High Scorer',
    description: 'Reach a Total Score of 500.',
    type: 'achievement',
    reward: 300,
    condition: (p) => p.totalScore >= 500,
    target: 500
  }
];
