// Instagram Trial Reels: a 34-second Hindi short. The picture changes at
// least every two seconds, and each beat lands on a spoken word.
import { backdrop, beats, fact, hookFrame, payoff, punch } from './format.js';

export default {
  hook(s) {
    s.camera(punch(s, '#use', { zoom: 1.15 }));
    hookFrame(s, '*ट्रायल* रील्स', { icon: 'clapperboard', kicker: 'Instagram' });
    fact(s, '*डर*?', { at: '#dar' });
    s.short.flash('#use', { color: '#ffd43b', alpha: 0.3 });
  },

  why(s) {
    s.camera([...punch(s, 2.6, { zoom: 1.12 }), ...punch(s, '#nahi', { zoom: 1.15 })]);
    backdrop(s);
    s.short.step(1, 3);
    beats(s, [
      { at: '#nonf', icon: 'film', label: 'ट्रायल रील', color: 'yellow' },
      { at: 1.04, icon: 'users', label: 'नॉन फ़ॉलोअर्स', color: 'green' },
      { at: '#foll', icon: 'user-check', label: 'आपके फ़ॉलोअर्स', color: 'blue' },
      { at: '#nahi', icon: 'eye-off', label: 'नहीं दिखती', color: 'red' },
    ]);
  },

  how(s) {
    s.camera(punch(s, '#toggle', { zoom: 1.15 }));
    backdrop(s);
    s.short.step(2, 3);
    beats(s, [
      { at: '#share', icon: 'send', label: 'शेयर से पहले', color: 'blue' },
      { at: '#toggle', icon: 'toggle-right', label: 'ट्रायल: ऑन', color: 'yellow' },
    ]);
  },

  turn(s) {
    s.camera([...punch(s, '#all'), ...punch(s, '#safe')]);
    s.short.interrupt('#turn', { flash: false });
    backdrop(s, { glow: '#ffd43b', pattern: 'rays' });
    s.short.step(3, 3);
    beats(s, [
      { at: '#turn', icon: 'sparkles', label: 'असली फ़ायदा', color: 'yellow' },
      { at: '#good', icon: 'trending-up', label: 'अच्छी चली', color: 'green' },
      { at: '#all', icon: 'share-2', label: 'सबको शेयर', color: 'green' },
      { at: '#bad', icon: 'trending-down', label: 'नहीं चली', color: 'orange' },
      { at: '#safe', icon: 'shield-check', label: 'कोई नुकसान नहीं', color: 'blue' },
    ]);
  },

  tip(s) {
    s.camera([...punch(s, 2.04, { zoom: 1.12 }), ...punch(s, '#follow', { zoom: 1.12 })]);
    payoff(s, 'बेफ़िक्र टेस्ट करो', [
      { text: 'हुक', at: '#test' },
      { text: 'आइडिया', at: 1.28 },
      { text: 'फ़ॉलो', at: '#follow' },
    ], { icon: 'flask-conical' });
  },
};
