// Small synthesised sounds, WebAudio only, no files: a bright chime for a
// stolen word, a low buzz for a miss, a tick for the last ten seconds.
export function createSound() {
  let context = null;
  let muted = false;

  function ensure() {
    if (context) return context;
    try {
      const AudioContext = window.AudioContext || window.webkitAudioContext;
      if (!AudioContext) return null;
      context = new AudioContext();
    } catch {
      return null;
    }
    return context;
  }

  function tone(frequency, seconds, type, gainValue, when = 0) {
    const audio = ensure();
    if (!audio || muted) return;
    try {
      const oscillator = audio.createOscillator();
      const gain = audio.createGain();
      oscillator.type = type;
      oscillator.frequency.value = frequency;
      gain.gain.setValueAtTime(0.0001, audio.currentTime + when);
      gain.gain.exponentialRampToValueAtTime(gainValue, audio.currentTime + when + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.0001, audio.currentTime + when + seconds);
      oscillator.connect(gain).connect(audio.destination);
      oscillator.start(audio.currentTime + when);
      oscillator.stop(audio.currentTime + when + seconds + 0.05);
    } catch {
      // Sound is garnish: a failure here never stops the game.
    }
  }

  return {
    get muted() {
      return muted;
    },
    toggleMute() {
      muted = !muted;
      return muted;
    },
    key() {
      tone(660, 0.06, 'sine', 0.04);
    },
    good(rarity) {
      const base = rarity === 'legendary' ? 880 : rarity === 'rare' ? 784 : 659;
      tone(base, 0.12, 'triangle', 0.09);
      tone(base * 1.5, 0.18, 'triangle', 0.08, 0.09);
      if (rarity === 'legendary' || rarity === 'rare') tone(base * 2, 0.22, 'triangle', 0.06, 0.18);
    },
    bad() {
      tone(160, 0.18, 'sawtooth', 0.05);
    },
    hint() {
      tone(520, 0.1, 'sine', 0.05);
    },
    tick() {
      tone(980, 0.05, 'square', 0.03);
    },
    finish() {
      [523, 659, 784, 1047].forEach((frequency, index) => tone(frequency, 0.22, 'triangle', 0.08, index * 0.11));
    },
  };
}
