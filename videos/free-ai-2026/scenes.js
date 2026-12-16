// Free AI offers ka sach: a Hindi short with Roman Hinglish text, made with explainroo.
import { backdrop, beats, fact, hookFrame, payoff, punch } from './format.js';

export default {
  hook(s) {
    s.camera(punch(s, '#b', { zoom: 1.15 }));
    hookFrame(s, "Free AI ka *sach*", { icon: "sparkles", kicker: "India · Dec 2026" });
    fact(s, "*Sach*", { at: '#b' });
  },
  s1(s) {
    s.camera(punch(s, '#c', { zoom: 1.15 }));
    backdrop(s);
    s.short.step(1, 3, { word: 'Step' });
    beats(s, [
      { at: '#a', icon: "bot", label: "ChatGPT Go: free saal", color: "blue" },
      { at: '#b', icon: "circle-x", label: "Naye users: khatam", color: "red" },
      { at: '#c', icon: "circle-x", label: "Perplexity (Airtel): khatam", color: "red" },
    ]);
  },
  s2(s) {
    s.camera(punch(s, '#c', { zoom: 1.15 }));
    backdrop(s);
    s.short.step(2, 3, { word: 'Step' });
    beats(s, [
      { at: '#a', icon: "graduation-cap", label: "Students (18+)", color: "blue" },
      { at: '#b', icon: "gift", label: "Google AI Plus: 1 saal free", color: "green" },
      { at: '#c', icon: "calendar", label: "31 Dec 2026 tak", color: "yellow" },
    ]);
  },
  s3(s) {
    s.camera(punch(s, '#c', { zoom: 1.15 }));
    backdrop(s);
    s.short.step(3, 3, { word: 'Step' });
    beats(s, [
      { at: '#a', icon: "triangle-alert", label: "Dhyan do", color: "orange" },
      { at: '#b', icon: "indian-rupee", label: "Baad me ₹399/mahina", color: "red" },
      { at: '#c', icon: "refresh-cw", label: "Auto-renew check karo", color: "yellow" },
    ]);
  },
  cta(s) {
    s.camera(punch(s, '#b', { zoom: 1.12 }));
    payoff(s, "Save karo", [
      { text: "Save", at: '#a' },
      { text: "Follow", at: '#b' },
    ], { icon: "bookmark" });
  },
};
