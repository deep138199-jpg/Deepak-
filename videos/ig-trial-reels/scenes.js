// Instagram Trial Reels: a 34-second Hindi short with Roman Hinglish text. The picture changes at
// least every two seconds, and each beat lands on a spoken word.
import { backdrop, beats, fact, hookFrame, payoff, punch } from './format.js';

export default {
  hook(s) {
    s.camera(punch(s, '#use', { zoom: 1.15 }));
    hookFrame(s, '*Trial* Reels', { icon: 'clapperboard', kicker: 'Instagram' });
    fact(s, '*Dar*?', { at: '#dar' });
    s.short.flash('#use', { color: '#ffd43b', alpha: 0.3 });
  },

  why(s) {
    s.camera([...punch(s, 2.6, { zoom: 1.12 }), ...punch(s, '#nahi', { zoom: 1.15 })]);
    backdrop(s);
    s.short.step(1, 3, { word: 'Step' });
    beats(s, [
      { at: '#nonf', icon: 'film', label: 'Trial reel', color: 'yellow' },
      { at: 1.04, icon: 'users', label: 'Non-followers', color: 'green' },
      { at: '#foll', icon: 'user-check', label: 'Aapke followers', color: 'blue' },
      { at: '#nahi', icon: 'eye-off', label: 'Nahi dikhti', color: 'red' },
    ]);
  },

  how(s) {
    s.camera(punch(s, '#toggle', { zoom: 1.15 }));
    backdrop(s);
    s.short.step(2, 3, { word: 'Step' });
    beats(s, [
      { at: '#share', icon: 'send', label: 'Share se pehle', color: 'blue' },
      { at: '#toggle', icon: 'toggle-right', label: 'Trial: ON', color: 'yellow' },
    ]);
  },

  turn(s) {
    s.camera([...punch(s, '#all'), ...punch(s, '#safe')]);
    s.short.interrupt('#turn', { flash: false });
    backdrop(s, { glow: '#ffd43b', pattern: 'rays' });
    s.short.step(3, 3, { word: 'Step' });
    beats(s, [
      { at: '#turn', icon: 'sparkles', label: 'Asli fayda', color: 'yellow' },
      { at: '#good', icon: 'trending-up', label: 'Achhi chali', color: 'green' },
      { at: '#all', icon: 'share-2', label: 'Sabko share', color: 'green' },
      { at: '#bad', icon: 'trending-down', label: 'Nahi chali', color: 'orange' },
      { at: '#safe', icon: 'shield-check', label: 'Koi nuksaan nahi', color: 'blue' },
    ]);
  },

  tip(s) {
    s.camera([...punch(s, 2.04, { zoom: 1.12 }), ...punch(s, '#follow', { zoom: 1.12 })]);
    payoff(s, 'Befikr test karo', [
      { text: 'Hook', at: '#test' },
      { text: 'Idea', at: 1.28 },
      { text: 'Follow', at: '#follow' },
    ], { icon: 'flask-conical' });
  },
};
