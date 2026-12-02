// The renderer: plain DOM, rebuilt from the game state on every change, so
// what the player sees is always exactly what the state holds. No canvas, no
// images: the letters, the feedback and the results table are the game.
import { BEST_KEY, CASES_PER_ROUND, HINT_COST, HINTS_PER_CASE, RARITY_POINTS, ROUND_SECONDS, SKIP_COST } from './config.js';
import { caseFound, currentCase, resultsRows, shownSkeleton, thiefTitle } from './state.js';

const RARITY_LABEL = { common: 'COMMON', uncommon: 'UNCOMMON', rare: 'RARE', legendary: 'LEGENDARY' };

function el(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined && text !== null) node.textContent = text;
  return node;
}

function button(label, action, value, title) {
  const node = el('button', 'btn', label);
  node.dataset.action = action;
  if (value !== undefined) node.dataset.value = value;
  if (title) node.title = title;
  return node;
}

export function createRenderer(root, dispatch) {
  const header = el('header', 'hud');
  const screen = el('main', 'screen');
  const status = el('p', 'sr-only');
  status.setAttribute('role', 'status');
  status.setAttribute('aria-live', 'polite');
  root.append(header, screen, status);

  let lastSecond = -1;

  function renderHud(game, best, muted) {
    header.replaceChildren();
    const brand = el('div', 'brand', '\u{1F575}\uFE0F VOWEL HEIST');
    const timer = el('div', 'timer');
    const bar = el('div', 'timer-bar');
    const fill = el('div', 'timer-fill');
    fill.style.width = `${(game.secondsLeft / ROUND_SECONDS) * 100}%`;
    if (game.secondsLeft <= 10 && game.screen === 'play') fill.classList.add('urgent');
    bar.append(fill);
    const clock = el('span', 'clock', `${Math.ceil(game.secondsLeft)}s`);
    timer.append(bar, clock);
    const score = el('div', 'score', `SCORE ${game.score}`);
    const streak = el('div', 'streak', game.streak > 1 ? `\u{1F525} STREAK x${game.streak}` : 'NO STREAK YET');
    const bestLine = el('div', 'best', `BEST ${Math.max(best, game.score)}`);
    const mute = button(muted ? '\u{1F507} MUTED' : '\u{1F50A} SOUND', 'mute');
    mute.classList.add('small');
    header.append(brand, timer, score, streak, bestLine, mute);
  }

  function renderTitle(game, best) {
    const wrap = el('section', 'title-screen');
    wrap.append(
      el('div', 'kicker', 'A WORD GAME ABOUT STEALING VOWELS BACK'),
      el('h1', 'game-title', 'VOWEL HEIST'),
      el('p', 'tagline', 'The Vowel Thief stole every A, E, I, O, U. Six cases. Ninety seconds. Steal them back.'),
    );
    const how = el('div', 'howto');
    how.append(el('h2', '', 'HOW TO PLAY'));
    const rules = el('ol', 'rules');
    [
      'Each case shows a skeleton: a word with its vowels stolen (STR_NG) plus a clue.',
      'Type the full word and press Enter. The consonants are fixed \u2014 only the vowels are missing.',
      'Every skeleton hides 2\u20135 real words. Bank the obvious one fast \u2014 or stay and hunt the rare one.',
      'Rarer words pay more: COMMON 10 \u00B7 UNCOMMON 25 \u00B7 RARE 60 \u00B7 LEGENDARY 150. Streaks add +5 each.',
      'Hint (H) reveals one vowel for \u221215. Next case (N) costs \u22125 and shows what you missed.',
      'Six cases, 90 seconds on the clock. When time runs out, the vault closes.',
    ].forEach((rule) => rules.append(el('li', '', rule)));
    how.append(rules);
    const twist = el('p', 'twist', 'THE TWIST: you are not guessing one word \u2014 you are hunting every word hiding in one skeleton, and the word almost nobody thinks of pays fifteen times the obvious one.');
    how.append(twist);
    const controls = el('div', 'controls');
    controls.append(el('h2', '', 'CONTROLS'));
    controls.append(el('p', 'control-strip', 'Type A\u2013Z / click keys to spell  \u00B7  Enter to submit  \u00B7  Backspace to delete  \u00B7  H hint (\u221215)  \u00B7  N next case (\u22125)  \u00B7  P pause  \u00B7  M mute'));
    wrap.append(how, controls);
    const start = button('START THE HEIST  \u25B6', 'start');
    start.classList.add('big');
    wrap.append(start);
    if (best > 0) wrap.append(el('p', 'best-line', `Best score so far: ${best}`));
    return wrap;
  }

  function tileRow(text, kind) {
    const row = el('div', 'tiles');
    text.split('').forEach((char) => {
      const tile = el('span', `tile ${char === '_' ? 'blank' : 'letter'}`, char === '_' ? '?' : char);
      if (kind) tile.classList.add(kind);
      row.append(tile);
    });
    return row;
  }

  function renderPlay(game) {
    const item = currentCase(game);
    const wrap = el('section', 'play-screen');
    const head = el('div', 'case-head');
    head.append(
      el('span', 'case-no', `CASE ${game.caseIndex + 1} / ${CASES_PER_ROUND}`),
      el('span', 'case-left', `${item.answers.length - caseFound(game).length} word${item.answers.length - caseFound(game).length === 1 ? '' : 's'} still hiding`),
    );
    wrap.append(head);
    wrap.append(el('p', 'clue-label', 'CLUE'));
    wrap.append(el('p', 'clue', item.clue));
    wrap.append(tileRow(shownSkeleton(game), 'skeleton'));
    const guessRow = el('div', 'guess-row');
    const guessText = game.guess.padEnd(item.skeleton.length, ' ');
    guessText.split('').forEach((char, index) => {
      const tile = el('span', `tile guess-tile ${char === ' ' ? 'empty' : ''}`, char === ' ' ? '\u00A0' : char);
      if (item.skeleton[index] !== '_') tile.classList.add('fixed');
      guessRow.append(tile);
    });
    wrap.append(el('p', 'guess-label', 'YOUR WORD \u2014 type it, then Enter'));
    wrap.append(guessRow);
    const message = el('p', `message ${game.messageKind || 'info'}`, game.message || '\u00A0');
    wrap.append(message);
    const loot = el('div', 'loot');
    const found = caseFound(game);
    if (found.length === 0) {
      loot.append(el('span', 'loot-empty', 'No words stolen yet in this case.'));
    } else {
      found.forEach((entry) => {
        const chip = el('span', `chip rarity-${entry.rarity}`, `${entry.word} \u00B7 ${RARITY_LABEL[entry.rarity]} +${RARITY_POINTS[entry.rarity]}`);
        loot.append(chip);
      });
    }
    wrap.append(loot);
    const actions = el('div', 'actions');
    const hintsLeft = HINTS_PER_CASE - game.hintsUsed[game.caseIndex];
    const hint = button(`HINT (H) \u2212${HINT_COST} \u00B7 ${hintsLeft} left`, 'hint');
    hint.disabled = hintsLeft === 0;
    const next = button(`NEXT CASE (N) \u2212${SKIP_COST}`, 'next');
    const pause = button('PAUSE (P)', 'pause');
    actions.append(hint, next, pause);
    wrap.append(actions);
    const keys = el('div', 'keyboard');
    'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('').forEach((letter) => {
      keys.append(button(letter, 'letter', letter));
    });
    keys.append(button('\u232B', 'backspace', undefined, 'Backspace'));
    const enter = button('ENTER \u23CE', 'enter');
    enter.classList.add('wide');
    keys.append(enter);
    wrap.append(keys);
    return wrap;
  }

  function renderPaused() {
    const wrap = el('section', 'paused-screen');
    wrap.append(el('h1', '', 'PAUSED'), el('p', '', 'The vault waits. Press P or click below to keep stealing.'));
    const resume = button('RESUME  \u25B6', 'pause');
    resume.classList.add('big');
    wrap.append(resume);
    return wrap;
  }

  function renderEnd(game, best) {
    const wrap = el('section', 'end-screen');
    wrap.append(el('div', 'kicker', 'CASE CLOSED \u2014 THE VAULT IS SHUT'));
    wrap.append(el('h1', '', thiefTitle(game.score)));
    wrap.append(el('p', 'final-score', `FINAL SCORE  ${game.score}`));
    const stats = el('div', 'stats');
    const wordsFound = game.found.reduce((sum, list) => sum + list.length, 0);
    stats.append(
      el('div', 'stat', `${wordsFound} words stolen`),
      el('div', 'stat', `Best streak x${game.bestStreak}`),
      el('div', 'stat', game.bestWord ? `Best word: ${game.bestWord.word} (${RARITY_LABEL[game.bestWord.rarity]})` : 'No word stolen'),
      el('div', 'stat', `Best score: ${Math.max(best, game.score)}`),
    );
    wrap.append(stats);
    const table = el('table', 'results');
    const head = el('tr', '');
    ['Case', 'You stole', 'You missed'].forEach((label) => head.append(el('th', '', label)));
    table.append(head);
    resultsRows(game).forEach((row) => {
      const line = el('tr', '');
      line.append(el('td', 'result-skeleton', `${row.skeleton} \u2014 ${row.clue}`));
      const stole = el('td', '');
      if (row.found.length === 0) stole.append(el('span', 'muted', 'nothing'));
      row.found.forEach((entry) => stole.append(el('span', `chip rarity-${entry.rarity}`, `${entry.word} +${RARITY_POINTS[entry.rarity]}`)));
      const missed = el('td', '');
      if (row.missed.length === 0) missed.append(el('span', 'muted', 'nothing \u2014 cleared!'));
      row.missed.forEach((entry) => missed.append(el('span', `chip missed rarity-${entry.rarity}`, `${entry.word} \u00B7 ${RARITY_LABEL[entry.rarity]}`)));
      line.append(stole, missed);
      table.append(line);
    });
    wrap.append(table);
    const again = button('PLAY AGAIN (R)', 'restart');
    again.classList.add('big');
    wrap.append(again);
    return wrap;
  }

  function render(game, best, muted) {
    renderHud(game, best, muted);
    let node;
    if (game.screen === 'title') node = renderTitle(game, best);
    else if (game.screen === 'play') node = renderPlay(game);
    else if (game.screen === 'paused') node = renderPaused();
    else node = renderEnd(game, best);
    screen.replaceChildren(node);
    const second = Math.ceil(game.secondsLeft);
    if (second !== lastSecond) {
      lastSecond = second;
      status.textContent = `Score ${game.score}. ${second} seconds left. ${game.message}`;
    }
  }

  root.addEventListener('click', (event) => {
    const target = event.target.closest('button');
    if (!target || target.disabled) return;
    dispatch(target.dataset.action, target.dataset.value);
  });

  return { render };
}

/** Read the saved best score (this browser only). */
export function readBest() {
  try {
    return Number.parseInt(window.localStorage.getItem(BEST_KEY) ?? '0', 10) || 0;
  } catch {
    return 0;
  }
}

export function saveBest(value) {
  try {
    window.localStorage.setItem(BEST_KEY, String(value));
  } catch {
    // Storage can be off: the best score then lasts this visit only.
  }
}
