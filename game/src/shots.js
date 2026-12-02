// The screenshot scenes behind ?shot=start|play|reveal|end. Each one plays the
// real rules forward from a fresh game, steered by a small autopilot that
// submits real guesses through the same functions a player uses, so every
// frame is what a short game really looks like and the same seed always gives
// the same frame.
import { CASES } from './words.js';
import { currentCase, nextCase, startRound, submitGuess, typeLetter } from './state.js';

/** Type a whole word through the game's own input path, then submit it. */
function playWord(game, word) {
  game.guess = '';
  for (const letter of word) typeLetter(game, letter);
  return submitGuess(game);
}

/** The case's answers, commonest first (the bank lists them that way). */
function answersOf(game) {
  return currentCase(game).answers;
}

/**
 * Stage the named scene on `game` (start, play, reveal or end; any other name
 * is start) and return the screen to draw over it.
 */
export function stageShot(name, game) {
  if (name !== 'play' && name !== 'reveal' && name !== 'end') {
    return game.screen;
  }
  const now = 1000;
  startRound(game, now);
  if (name === 'play') {
    // Steal the commonest word of case one, then half-type the next word, so
    // the frame shows loot, feedback and a guess in progress at once.
    const answers = answersOf(game);
    playWord(game, answers[0].word);
    const next = answers[1] ? answers[1].word : answers[0].word;
    for (const letter of next.slice(0, 3)) typeLetter(game, letter);
    return game.screen;
  }
  if (name === 'reveal') {
    // Steal two words of case one, so the frame shows the loot chips, the
    // rarity colours and the "more words hiding" feedback.
    const answers = answersOf(game);
    playWord(game, answers[0].word);
    if (answers[1]) playWord(game, answers[1].word);
    return game.screen;
  }
  // The end scene: a hurried player steals one or two words per case and
  // moves on, then the vault closes on the results table.
  for (let index = 0; index < 6; index += 1) {
    const answers = answersOf(game);
    playWord(game, answers[0].word);
    if (answers[1] && index % 2 === 0) playWord(game, answers[1].word);
    nextCase(game);
  }
  return game.screen;
}

/** The case list, for the play-test harness: which words hide where. */
export function caseList() {
  return CASES.map((item) => item.skeleton);
}
