import type { CatanRuleStep, CatanStrategyTip, FaqItem } from '../types';

export const CATAN_STEPS: CatanRuleStep[] = [
  {
    step: 'Step 1',
    title: 'Set Up the Island',
    description:
      'Arrange the hex tiles, number tokens, harbors, and pieces. Each player places two settlements and two roads, gaining starting resources from the second settlement.',
    bullets: [
      'Place the island and number tokens',
      'Put the robber on the desert',
      'Each player chooses a color and places starting pieces',
    ],
  },
  {
    step: 'Step 2',
    title: 'Roll, Collect, and Trade',
    description:
      'On your turn, roll both dice. Every matching number produces resources for adjacent settlements or cities unless blocked by the robber. Then trade with players, the bank, or a harbor.',
    bullets: [
      'Settlements collect 1 resource',
      'Cities collect 2 resources',
      'Trade to complete your building plans',
    ],
  },
  {
    step: 'Step 3',
    title: 'Build & Development Cards',
    description: 'Spend resource cards to expand your network or upgrade settlements:',
    bullets: [
      'Road: Brick + Lumber',
      'Settlement: Brick + Lumber + Wool + Grain',
      'City: 3 Ore + 2 Grain',
      'Development Card: Ore + Wool + Grain',
    ],
  },
  {
    step: 'Step 4',
    title: 'Handle the Robber & Win',
    description:
      'When a 7 is rolled, players with more than 7 cards discard half. Move the robber to block a hex and steal 1 random card. First to 10 points on their turn wins!',
    bullets: [
      'Settlement = 1 pt · City = 2 pts',
      'Longest Road = 2 pts · Largest Army = 2 pts',
      'Hidden Victory Point development cards',
    ],
  },
];

export const CATAN_STRATEGY_TIPS: CatanStrategyTip[] = [
  {
    title: 'Choose Strong Starting Positions',
    description:
      'Look for settlements touching productive numbers (6, 8, 5, 9) and diverse resource types.',
  },
  {
    title: 'Keep Your Options Open',
    description:
      "Don't rely on a single resource. A balanced mix helps you adapt when the dice shift.",
  },
  {
    title: 'Trade With a Clear Goal',
    description:
      'Offer trades that complete a road, settlement, or city—without handing an opponent the win.',
  },
];

export const CATAN_FAQS: FaqItem[] = [
  {
    question: 'How do you win?',
    answer:
      'Be the first player to reach 10 victory points from settlements, cities, Longest Road, Largest Army, and development cards.',
  },
  {
    question: 'How many players can play?',
    answer:
      'Standard Catan is designed for 3 or 4 players; expansions support 5–6 players.',
  },
  {
    question: 'What happens when a 7 is rolled?',
    answer:
      'Anyone holding more than 7 resource cards discards half, then the roller moves the robber and steals 1 random card.',
  },
  {
    question: "What's the best beginner strategy?",
    answer:
      'Pick balanced starting numbers, trade purposefully, and practice at a friendly Tabletop Socials game night!',
  },
];
