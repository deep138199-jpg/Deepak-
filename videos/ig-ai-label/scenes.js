// Instagram AI label rule: a Hindi short with Roman Hinglish text, made with explainroo.
import { backdrop, beats, fact, hookFrame, payoff, punch } from './format.js';

export default {
  hook(s) {
    s.camera(punch(s, '#b', { zoom: 1.15 }));
    hookFrame(s, "AI *label* nahi?", { icon: "image", kicker: "Instagram" });
    fact(s, "Reach *gayi*", { at: '#b' });
  },
  s1(s) {
    s.camera(punch(s, '#c', { zoom: 1.15 }));
    backdrop(s);
    s.short.step(1, 3, { word: 'Step' });
    beats(s, [
      { at: '#a', icon: "calendar", label: "2 Dec 2026 se", color: "blue" },
      { at: '#b', icon: "image", label: "Photo · Video · Audio", color: "purple" },
      { at: '#c', icon: "tag", label: "AI label zaroori", color: "yellow" },
    ]);
  },
  s2(s) {
    s.camera(punch(s, '#c', { zoom: 1.15 }));
    backdrop(s);
    s.short.step(2, 3, { word: 'Step' });
    beats(s, [
      { at: '#a', icon: "trash-2", label: "Delete nahi hogi", color: "green" },
      { at: '#b', icon: "eye-off", label: "Non-followers: nahi", color: "red" },
      { at: '#c', icon: "user-x", label: "Poora profile", color: "red" },
    ]);
  },
  s3(s) {
    s.camera(punch(s, '#c', { zoom: 1.15 }));
    backdrop(s);
    s.short.step(3, 3, { word: 'Step' });
    beats(s, [
      { at: '#a', icon: "wrench", label: "Fix", color: "blue" },
      { at: '#b', icon: "toggle-right", label: "AI label: ON", color: "yellow" },
      { at: '#c', icon: "smile", label: "Cartoon: zaroorat nahi", color: "green" },
    ]);
  },
  cta(s) {
    s.camera(punch(s, '#c', { zoom: 1.12 }));
    payoff(s, "Share karo", [
      { text: "AI wale dost ko", at: '#a' },
      { text: "Follow", at: '#c' },
    ], { icon: "share-2" });
  },
};
