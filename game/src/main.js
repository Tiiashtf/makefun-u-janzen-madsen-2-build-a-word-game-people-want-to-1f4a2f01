// Boot and the one loop: the clock advances every animation frame, the
// renderer paints what the state holds. The game moves between four screens:
// title, play, paused and end.
//
// ?seed=N fixes which six cases the round deals. ?shot=start|play|reveal|end
// (with &seed=N) stages that scene instead of running the loop, paints it
// twice and sets window.__shotReady for a screenshot.
import { ROUND_SECONDS } from './config.js';
import { createGame, finishRound, SCREEN_END, SCREEN_PAUSED, SCREEN_PLAY, SCREEN_TITLE, startRound, tick } from './state.js';
import { createInput } from './input.js';
import { createRenderer, readBest, saveBest } from './render.js';
import { createSound } from './sound.js';
import { stageShot } from './shots.js';

const params = new URLSearchParams(window.location.search);
const shot = params.get('shot');
const seedParam = Number.parseInt(params.get('seed') ?? '', 10);
const seed = Number.isInteger(seedParam) ? seedParam : Math.floor(Math.random() * 4294967296);

const app = document.getElementById('app');
const sound = createSound();
let game = createGame(seed);
let best = readBest();
let muted = false;
let lastTickSecond = -1;

const renderer = createRenderer(app, dispatchAction);
const input = createInput(
  {
    game: () => game,
    render: () => renderer.render(game, best, muted),
    start: () => {
      if (game.screen !== SCREEN_TITLE) return;
      startRound(game, performance.now());
    },
    togglePause: () => {
      if (game.screen === SCREEN_PLAY) game.screen = SCREEN_PAUSED;
      else if (game.screen === SCREEN_PAUSED) game.screen = SCREEN_PLAY;
    },
    toggleMute: () => {
      muted = sound.toggleMute();
    },
    restart: () => {
      if (game.screen !== SCREEN_END) return;
      game = createGame(Math.floor(Math.random() * 4294967296));
      startRound(game, performance.now());
    },
  },
  sound,
);

function dispatchAction(action, value) {
  input.dispatch(action, value);
}

function saveBestIfBeaten() {
  if (game.score > best) {
    best = game.score;
    saveBest(best);
  }
}

function frame(now) {
  if (game.screen === SCREEN_PLAY) {
    const finished = tick(game, now);
    const second = Math.ceil(game.secondsLeft);
    if (second !== lastTickSecond) {
      lastTickSecond = second;
      if (second <= 10 && second > 0) sound.tick();
      renderer.render(game, best, muted);
    }
    if (finished) {
      sound.finish();
      saveBestIfBeaten();
      renderer.render(game, best, muted);
    }
  }
  requestAnimationFrame(frame);
}

function runShot(name) {
  stageShot(name, game);
  if (game.screen === SCREEN_END) saveBestIfBeaten();
  let painted = 0;
  function paint() {
    renderer.render(game, best, muted);
    painted += 1;
    if (painted < 2) requestAnimationFrame(paint);
    else window.__shotReady = true;
  }
  requestAnimationFrame(paint);
}

// A small handle for play-testing: the state, the screens and the seed.
window.__vowelHeist = { game: () => game, SCREEN_TITLE, SCREEN_PLAY, SCREEN_PAUSED, SCREEN_END, ROUND_SECONDS };

if (shot) {
  runShot(shot);
} else {
  renderer.render(game, best, muted);
  requestAnimationFrame(frame);
}
