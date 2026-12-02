// Every tuning number and colour for Vowel Heist in one place. The game is a
// fixed 1280x720 logical stage; the stylesheet scales it to the window, so no
// rule below depends on the screen size.
export const STAGE = { width: 1280, height: 720 };

/** Seconds on the clock for one round of six cases. */
export const ROUND_SECONDS = 90;

/** How many cases (skeletons) one round holds. */
export const CASES_PER_ROUND = 6;

/** Points by rarity tier: the rarer the word you steal back, the bigger the loot. */
export const RARITY_POINTS = { common: 10, uncommon: 25, rare: 60, legendary: 150 };

/** Points for each step of an unbroken streak of correct words. */
export const STREAK_BONUS = 5;

/** What a hint costs, and how many hints one case allows. */
export const HINT_COST = 15;
export const HINTS_PER_CASE = 2;

/** What skipping to the next case costs. */
export const SKIP_COST = 5;

/** Score bands for the thief title on the results screen. */
export const TITLES = [
  { min: 450, title: 'Legend of the Vowel Vault' },
  { min: 250, title: 'Master Thief' },
  { min: 100, title: 'Sneaky Snatcher' },
  { min: 0, title: 'Petty Pilferer' },
];

export const PALETTE = {
  backdrop: '#171224',
  panel: '#221a33',
  panelEdge: '#3a2f55',
  ink: '#f4efe6',
  muted: '#b3a8c9',
  gold: '#f2c94c',
  common: '#7fd08a',
  uncommon: '#4fc3f7',
  rare: '#c58cff',
  legendary: '#ff9d5c',
  bad: '#e5534b',
  key: '#2c2340',
  keyEdge: '#4a3d68',
};

export const FONT = 'system-ui, -apple-system, "Segoe UI", sans-serif';

/** Where the best score is kept between visits (this browser only). */
export const BEST_KEY = 'vowel-heist.best';
