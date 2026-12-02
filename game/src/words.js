// The word bank: every case the Vowel Thief can steal. A case is a consonant
// skeleton (every vowel replaced by _) plus a clue that hints at the set of
// words hiding in it. Each skeleton hides two to five real English words that
// share exactly its consonants in exactly its places; the rarer the word, the
// bigger its loot. All clues and rarity calls are the game's own.
//
// Rarity is a judgement call, not a corpus claim: common is a word most
// players know, uncommon one many know, rare one few reach for, legendary
// one almost nobody thinks of first (SOT, WEND, BRAD).
export const CASES = [
  {
    skeleton: 'B_T',
    clue: 'A flying mammal, a wager, or a tiny piece.',
    answers: [
      { word: 'BAT', rarity: 'common' },
      { word: 'BET', rarity: 'uncommon' },
      { word: 'BIT', rarity: 'common' },
    ],
  },
  {
    skeleton: 'C_T',
    clue: 'A pet, a camp bed, or a wound.',
    answers: [
      { word: 'CAT', rarity: 'common' },
      { word: 'COT', rarity: 'uncommon' },
      { word: 'CUT', rarity: 'common' },
    ],
  },
  {
    skeleton: 'D_G',
    clue: 'A pet, a shovel\u2019s job, or what the shovel did.',
    answers: [
      { word: 'DOG', rarity: 'common' },
      { word: 'DIG', rarity: 'uncommon' },
      { word: 'DUG', rarity: 'rare' },
    ],
  },
  {
    skeleton: 'F_N',
    clue: 'A breeze-maker, a fish\u2019s paddle, or a good time.',
    answers: [
      { word: 'FAN', rarity: 'common' },
      { word: 'FIN', rarity: 'uncommon' },
      { word: 'FUN', rarity: 'common' },
    ],
  },
  {
    skeleton: 'H_T',
    clue: 'Headwear, a strike, spicy, or a small shelter.',
    answers: [
      { word: 'HAT', rarity: 'common' },
      { word: 'HIT', rarity: 'common' },
      { word: 'HOT', rarity: 'common' },
      { word: 'HUT', rarity: 'uncommon' },
    ],
  },
  {
    skeleton: 'L_G',
    clue: 'A limb, to fall behind, or a piece of wood.',
    answers: [
      { word: 'LEG', rarity: 'common' },
      { word: 'LAG', rarity: 'uncommon' },
      { word: 'LOG', rarity: 'common' },
    ],
  },
  {
    skeleton: 'P_N',
    clue: 'A cooking pan, a writing tool, a sharp point, or a joke.',
    answers: [
      { word: 'PAN', rarity: 'common' },
      { word: 'PEN', rarity: 'common' },
      { word: 'PIN', rarity: 'common' },
      { word: 'PUN', rarity: 'uncommon' },
    ],
  },
  {
    skeleton: 'R_D',
    clue: 'Cool (slang), a colour, to be free of, or a fishing pole.',
    answers: [
      { word: 'RAD', rarity: 'uncommon' },
      { word: 'RED', rarity: 'common' },
      { word: 'RID', rarity: 'uncommon' },
      { word: 'ROD', rarity: 'uncommon' },
    ],
  },
  {
    skeleton: 'S_T',
    clue: 'Sat down, placed, took a seat \u2014 or a drunkard.',
    answers: [
      { word: 'SAT', rarity: 'common' },
      { word: 'SET', rarity: 'common' },
      { word: 'SIT', rarity: 'common' },
      { word: 'SOT', rarity: 'legendary' },
    ],
  },
  {
    skeleton: 'STR_NG',
    clue: 'Powerful, a cord, or hung up (past tense).',
    answers: [
      { word: 'STRONG', rarity: 'common' },
      { word: 'STRING', rarity: 'uncommon' },
      { word: 'STRUNG', rarity: 'rare' },
    ],
  },
  {
    skeleton: 'B_LL',
    clue: 'A sphere for play, a ring, a charge \u2014 or a male cow.',
    answers: [
      { word: 'BALL', rarity: 'common' },
      { word: 'BELL', rarity: 'common' },
      { word: 'BILL', rarity: 'uncommon' },
      { word: 'BULL', rarity: 'uncommon' },
    ],
  },
  {
    skeleton: 'GR_ND',
    clue: 'Splendid, or to crush into powder.',
    answers: [
      { word: 'GRAND', rarity: 'common' },
      { word: 'GRIND', rarity: 'uncommon' },
    ],
  },
  {
    skeleton: 'FL_T',
    clue: 'Level, a group of ships, or to dart away.',
    answers: [
      { word: 'FLAT', rarity: 'common' },
      { word: 'FLEET', rarity: 'uncommon' },
      { word: 'FLIT', rarity: 'rare' },
    ],
  },
  {
    skeleton: 'TR_CK',
    clue: 'A path, a clever deceit, or a lorry.',
    answers: [
      { word: 'TRACK', rarity: 'common' },
      { word: 'TRICK', rarity: 'common' },
      { word: 'TRUCK', rarity: 'common' },
    ],
  },
  {
    skeleton: 'BL_ND',
    clue: 'Tasteless, unable to see, fair-haired, or to mix.',
    answers: [
      { word: 'BLAND', rarity: 'uncommon' },
      { word: 'BLIND', rarity: 'common' },
      { word: 'BLOND', rarity: 'uncommon' },
      { word: 'BLEND', rarity: 'common' },
    ],
  },
  {
    skeleton: 'CH_S_',
    clue: 'To pursue, picked (past tense), or the board game.',
    answers: [
      { word: 'CHASE', rarity: 'common' },
      { word: 'CHOSE', rarity: 'uncommon' },
      { word: 'CHESS', rarity: 'common' },
    ],
  },
  {
    skeleton: 'CR_N_',
    clue: 'A tall bird and lifting machine, or a wizened old woman.',
    answers: [
      { word: 'CRANE', rarity: 'uncommon' },
      { word: 'CRONE', rarity: 'rare' },
    ],
  },
  {
    skeleton: 'M_ST',
    clue: 'A ship\u2019s pole, fog, the greatest amount, or a must-do.',
    answers: [
      { word: 'MAST', rarity: 'uncommon' },
      { word: 'MIST', rarity: 'common' },
      { word: 'MOST', rarity: 'common' },
      { word: 'MUST', rarity: 'common' },
    ],
  },
  {
    skeleton: 'L_ST',
    clue: 'Final, in case, a catalogue, misplaced, or strong desire.',
    answers: [
      { word: 'LAST', rarity: 'common' },
      { word: 'LEST', rarity: 'rare' },
      { word: 'LIST', rarity: 'common' },
      { word: 'LOST', rarity: 'common' },
      { word: 'LUST', rarity: 'uncommon' },
    ],
  },
  {
    skeleton: 'W_ND',
    clue: 'A magician\u2019s stick, to go (old word), or moving air.',
    answers: [
      { word: 'WAND', rarity: 'uncommon' },
      { word: 'WEND', rarity: 'legendary' },
      { word: 'WIND', rarity: 'common' },
    ],
  },
  {
    skeleton: 'SN_K_',
    clue: 'A legless reptile, to creep quietly, or a game fish.',
    answers: [
      { word: 'SNAKE', rarity: 'common' },
      { word: 'SNEAK', rarity: 'uncommon' },
      { word: 'SNOOK', rarity: 'rare' },
    ],
  },
  {
    skeleton: 'BR_D',
    clue: 'A small nail, food, to raise animals, wide, or chicks.',
    answers: [
      { word: 'BRAD', rarity: 'legendary' },
      { word: 'BREAD', rarity: 'common' },
      { word: 'BREED', rarity: 'uncommon' },
      { word: 'BROAD', rarity: 'common' },
      { word: 'BROOD', rarity: 'uncommon' },
    ],
  },
  {
    skeleton: 'CL_P',
    clue: 'Applaud, to fasten, or a horse\u2019s step.',
    answers: [
      { word: 'CLAP', rarity: 'common' },
      { word: 'CLIP', rarity: 'common' },
      { word: 'CLOP', rarity: 'uncommon' },
    ],
  },
  {
    skeleton: 'SP_N',
    clue: 'A stretch, to rotate, or rotated (past tense).',
    answers: [
      { word: 'SPAN', rarity: 'uncommon' },
      { word: 'SPIN', rarity: 'common' },
      { word: 'SPUN', rarity: 'rare' },
    ],
  },
  {
    skeleton: 'DR_NK',
    clue: 'Had a beverage, a beverage, or tipsy.',
    answers: [
      { word: 'DRANK', rarity: 'uncommon' },
      { word: 'DRINK', rarity: 'common' },
      { word: 'DRUNK', rarity: 'common' },
    ],
  },
];

/** A tiny deterministic shuffle (mulberry32): the same seed always deals the same round. */
export function shuffledCases(seed) {
  const order = CASES.map((_, index) => index);
  let state = seed >>> 0;
  const next = () => {
    state = (state + 0x6d2b79f5) >>> 0;
    let value = state;
    value = Math.imul(value ^ (value >>> 15), value | 1);
    value ^= value + Math.imul(value ^ (value >>> 7), value | 61);
    return ((value ^ (value >>> 14)) >>> 0) / 4294967296;
  };
  for (let index = order.length - 1; index > 0; index -= 1) {
    const pick = Math.floor(next() * (index + 1));
    [order[index], order[pick]] = [order[pick], order[index]];
  }
  return order;
}

/** True when `guess` fits the skeleton: same length, same consonants in place. */
export function fitsSkeleton(guess, skeleton) {
  if (guess.length !== skeleton.length) return false;
  for (let index = 0; index < skeleton.length; index += 1) {
    if (skeleton[index] !== '_' && skeleton[index] !== guess[index]) return false;
  }
  return true;
}
