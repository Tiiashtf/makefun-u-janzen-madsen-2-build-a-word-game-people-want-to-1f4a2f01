// Keyboard and mouse input: letters type the guess, Enter submits it,
// Backspace deletes, H hints, N moves on, P pauses, M mutes, R restarts from
// the results screen. Buttons and on-screen keys call the same actions, so
// mouse-only play works too.
import { backspace, nextCase, submitGuess, typeLetter, useHint } from './state.js';

export const ACTION = {
  LETTER: 'letter',
  ENTER: 'enter',
  BACKSPACE: 'backspace',
  HINT: 'hint',
  NEXT: 'next',
  PAUSE: 'pause',
  MUTE: 'mute',
  RESTART: 'restart',
  START: 'start',
};

/**
 * Wire the game's controls. `handlers` is what each action does in main.js
 * (start/pause/restart live there; the word actions live in state.js).
 * Returns a function that dispatches one action, used by the on-screen keys.
 */
export function createInput(handlers, sound) {
  function dispatch(action, value) {
    const game = handlers.game();
    switch (action) {
      case ACTION.LETTER:
        typeLetter(game, value);
        sound.key();
        break;
      case ACTION.BACKSPACE:
        backspace(game);
        break;
      case ACTION.ENTER: {
        const result = submitGuess(game);
        if (result.ok) sound.good(result.answer.rarity);
        else if (result.reason) sound.bad();
        break;
      }
      case ACTION.HINT: {
        const result = useHint(game);
        if (result.ok) sound.hint();
        break;
      }
      case ACTION.NEXT: {
        const result = nextCase(game);
        if (result.ok && result.finished) sound.finish();
        break;
      }
      case ACTION.PAUSE:
        handlers.togglePause();
        break;
      case ACTION.MUTE:
        handlers.toggleMute();
        break;
      case ACTION.RESTART:
        handlers.restart();
        break;
      case ACTION.START:
        handlers.start();
        break;
      default:
        break;
    }
    handlers.render();
  }

  window.addEventListener('keydown', (event) => {
    if (event.metaKey || event.ctrlKey || event.altKey) return;
    const game = handlers.game();
    const key = event.key;
    if (key === 'Enter') {
      event.preventDefault();
      dispatch(game.screen === 'title' ? ACTION.START : game.screen === 'end' ? ACTION.RESTART : ACTION.ENTER);
      return;
    }
    if (key === 'Backspace') {
      event.preventDefault();
      dispatch(ACTION.BACKSPACE);
      return;
    }
    if (key === 'Escape' || key.toLowerCase() === 'p') {
      dispatch(ACTION.PAUSE);
      return;
    }
    if (key.toLowerCase() === 'h') {
      dispatch(ACTION.HINT);
      return;
    }
    if (key.toLowerCase() === 'n') {
      dispatch(ACTION.NEXT);
      return;
    }
    if (key.toLowerCase() === 'm') {
      dispatch(ACTION.MUTE);
      return;
    }
    if (key.toLowerCase() === 'r' && game.screen === 'end') {
      dispatch(ACTION.RESTART);
      return;
    }
    if (/^[a-zA-Z]$/.test(key)) {
      dispatch(ACTION.LETTER, key.toUpperCase());
    }
  });

  return { dispatch };
}
