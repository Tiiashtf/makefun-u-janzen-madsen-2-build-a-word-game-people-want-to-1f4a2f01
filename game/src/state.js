// The game's state and rules: one round of six cases against a 90-second
// clock. A case stays open until the player moves on, so the hunt is the
// game: bank the obvious word fast, or stay and dig for the rare one.
import {
  CASES_PER_ROUND,
  HINT_COST,
  HINTS_PER_CASE,
  RARITY_POINTS,
  ROUND_SECONDS,
  SKIP_COST,
  STREAK_BONUS,
  TITLES,
} from './config.js';
import { CASES, fitsSkeleton, shuffledCases } from './words.js';

export const SCREEN_TITLE = 'title';
export const SCREEN_PLAY = 'play';
export const SCREEN_PAUSED = 'paused';
export const SCREEN_END = 'end';

/** The newest message the game shows under the skeleton ('' clears it). */
export function createGame(seed) {
  const order = shuffledCases(seed).slice(0, CASES_PER_ROUND);
  return {
    seed,
    screen: SCREEN_TITLE,
    caseOrder: order,
    caseIndex: 0,
    // Per case: the words already stolen, the hints spent, the revealed vowels.
    found: order.map(() => []),
    hintsUsed: order.map(() => 0),
    revealed: order.map(() => new Set()),
    guess: '',
    message: '',
    messageKind: '',
    score: 0,
    streak: 0,
    bestStreak: 0,
    secondsLeft: ROUND_SECONDS,
    startedAt: 0,
    elapsed: 0,
    finished: false,
    // The rarest word found anywhere in the round, for the results screen.
    bestWord: null,
  };
}

export function currentCase(game) {
  return CASES[game.caseOrder[game.caseIndex]];
}

export function caseFound(game, index = game.caseIndex) {
  return game.found[index];
}

export function caseAnswers(game, index = game.caseIndex) {
  return currentCase(game).answers;
}

/** The skeleton as the player sees it, with hint-revealed vowels filled in. */
export function shownSkeleton(game, index = game.caseIndex) {
  const skeleton = CASES[game.caseOrder[index]].skeleton;
  const revealed = game.revealed[index];
  // A revealed slot shows the vowel of the most common still-hidden answer.
  const hidden = CASES[game.caseOrder[index]].answers.filter(
    (answer) => !game.found[index].some((entry) => entry.word === answer.word),
  );
  return skeleton
    .split('')
    .map((char, at) => {
      if (char !== '_' || !revealed.has(at)) return char;
      const donor = hidden[0];
      return donor ? donor.word[at] : char;
    })
    .join('');
}

function setMessage(game, text, kind) {
  game.message = text;
  game.messageKind = kind;
}

function award(game, answer) {
  const base = RARITY_POINTS[answer.rarity];
  const streakBonus = game.streak * STREAK_BONUS;
  game.score += base + streakBonus;
  game.streak += 1;
  game.bestStreak = Math.max(game.bestStreak, game.streak);
  const rank = ['common', 'uncommon', 'rare', 'legendary'].indexOf(answer.rarity);
  if (!game.bestWord || rank > ['common', 'uncommon', 'rare', 'legendary'].indexOf(game.bestWord.rarity)) {
    game.bestWord = answer;
  }
  return { base, streakBonus };
}

export function startRound(game, now) {
  game.screen = SCREEN_PLAY;
  game.startedAt = now;
  game.elapsed = 0;
  game.secondsLeft = ROUND_SECONDS;
  setMessage(game, 'Steal the vowels back \u2014 type a word, press Enter.', 'info');
}

/** One letter typed (keyboard or on-screen key). Consonants are fixed by the skeleton. */
export function typeLetter(game, letter) {
  if (game.screen !== SCREEN_PLAY) return;
  const skeleton = currentCase(game).skeleton;
  if (game.guess.length >= skeleton.length) return;
  game.guess += letter;
}

/** Delete the last typed letter. */
export function backspace(game) {
  if (game.screen !== SCREEN_PLAY) return;
  game.guess = game.guess.slice(0, -1);
}

/** Submit the typed guess: fit check, duplicate check, then the rarity loot. */
export function submitGuess(game) {
  if (game.screen !== SCREEN_PLAY) return { ok: false };
  const guess = game.guess.toUpperCase();
  const skeleton = currentCase(game).skeleton;
  if (guess.length === 0) return { ok: false };
  if (!fitsSkeleton(guess, skeleton)) {
    game.streak = 0;
    setMessage(game, `\u201c${guess}\u201d does not fit the skeleton ${skeleton} \u2014 the consonants are fixed.`, 'bad');
    game.guess = '';
    return { ok: false, reason: 'misfit' };
  }
  if (game.found[game.caseIndex].some((entry) => entry.word === guess)) {
    setMessage(game, `\u201c${guess}\u201d is already in your loot. Find another word in this skeleton!`, 'info');
    game.guess = '';
    return { ok: false, reason: 'duplicate' };
  }
  const answer = currentCase(game).answers.find((entry) => entry.word === guess);
  if (!answer) {
    game.streak = 0;
    setMessage(game, `\u201c${guess}\u201d fits the skeleton but is not a hidden word. Try another vowel!`, 'bad');
    game.guess = '';
    return { ok: false, reason: 'not-a-word' };
  }
  const { base, streakBonus } = award(game, answer);
  game.found[game.caseIndex].push(answer);
  game.guess = '';
  const left = currentCase(game).answers.length - game.found[game.caseIndex].length;
  const loot = `+${base}${streakBonus > 0 ? ` (+${streakBonus} streak)` : ''}`;
  setMessage(
    game,
    left === 0
      ? `\u201c${answer.word}\u201d \u2014 ${answer.rarity.toUpperCase()}! ${loot}. Case cleared \u2014 every word found!`
      : `\u201c${answer.word}\u201d \u2014 ${answer.rarity.toUpperCase()}! ${loot}. ${left} more word${left === 1 ? '' : 's'} hiding here.`,
    'good',
  );
  return { ok: true, answer, base, streakBonus };
}

/** Reveal one vowel of the skeleton, paid from the score. */
export function useHint(game) {
  if (game.screen !== SCREEN_PLAY) return { ok: false };
  const index = game.caseIndex;
  if (game.hintsUsed[index] >= HINTS_PER_CASE) {
    setMessage(game, 'No hints left for this case.', 'info');
    return { ok: false, reason: 'no-hints' };
  }
  const skeleton = currentCase(game).skeleton;
  const hiddenSlots = skeleton.split('').map((char, at) => (char === '_' && !game.revealed[index].has(at) ? at : -1)).filter((at) => at >= 0);
  if (hiddenSlots.length === 0) {
    setMessage(game, 'Every vowel is already showing.', 'info');
    return { ok: false, reason: 'no-slots' };
  }
  game.hintsUsed[index] += 1;
  game.revealed[index].add(hiddenSlots[0]);
  game.score = Math.max(0, game.score - HINT_COST);
  setMessage(game, `Hint: one vowel revealed (\u2212${HINT_COST} points).`, 'info');
  return { ok: true };
}

/** Move to the next case (or finish the round), revealing what was missed. */
export function nextCase(game) {
  if (game.screen !== SCREEN_PLAY) return { ok: false };
  game.score = Math.max(0, game.score - SKIP_COST);
  game.guess = '';
  if (game.caseIndex + 1 >= CASES_PER_ROUND) {
    finishRound(game);
    return { ok: true, finished: true };
  }
  game.caseIndex += 1;
  setMessage(game, 'New case \u2014 the vowels are gone again.', 'info');
  return { ok: true, finished: false };
}

export function finishRound(game) {
  game.screen = SCREEN_END;
  game.finished = true;
  game.secondsLeft = 0;
}

/** Advance the clock; the round ends when it hits zero. Returns true on a fresh finish. */
export function tick(game, now) {
  if (game.screen !== SCREEN_PLAY) return false;
  game.elapsed = (now - game.startedAt) / 1000;
  game.secondsLeft = Math.max(0, ROUND_SECONDS - game.elapsed);
  if (game.secondsLeft <= 0) {
    finishRound(game);
    return true;
  }
  return false;
}

export function thiefTitle(score) {
  for (const band of TITLES) {
    if (score >= band.min) return band.title;
  }
  return TITLES[TITLES.length - 1].title;
}

/** One row per case for the results table: what was found, what was missed. */
export function resultsRows(game) {
  return game.caseOrder.map((caseIndex, position) => {
    const item = CASES[caseIndex];
    const found = game.found[position];
    const foundPoints = found.reduce((sum, entry) => sum + RARITY_POINTS[entry.rarity], 0);
    return {
      skeleton: item.skeleton,
      clue: item.clue,
      found,
      missed: item.answers.filter((answer) => !found.some((entry) => entry.word === answer.word)),
      foundPoints,
    };
  });
}
