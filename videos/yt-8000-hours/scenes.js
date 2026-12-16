// YouTube monetization double: a Hindi short with Roman Hinglish text, made with explainroo.
import { backdrop, beats, fact, hookFrame, payoff, punch } from './format.js';

export default {
  hook(s) {
    s.camera(punch(s, '#c', { zoom: 1.15 }));
    hookFrame(s, "Monetization *double*", { icon: "tv", kicker: "YouTube" });
    fact(s, "1 Feb 2027", { at: '#b', out: '#c' });
    fact(s, "*8,000* ghante", { at: '#c' });
  },
  s1(s) {
    s.camera(punch(s, '#d', { zoom: 1.15 }));
    backdrop(s);
    s.short.step(1, 2, { word: 'Step' });
    beats(s, [
      { at: '#a', icon: "users", label: "Subscribers: 1,000", color: "green" },
      { at: '#b', icon: "clock", label: "Watch hours: 8,000", color: "yellow" },
      { at: '#c', icon: "eye", label: "Ya 2 Cr Shorts views", color: "blue" },
      { at: '#d', icon: "calendar-days", label: "90 din me", color: "orange" },
    ]);
  },
  s2(s) {
    s.camera(punch(s, '#c', { zoom: 1.15 }));
    backdrop(s);
    s.short.step(2, 2, { word: 'Step' });
    beats(s, [
      { at: '#a', icon: "badge-check", label: "Purane partners", color: "green" },
      { at: '#b', icon: "shield-check", label: "Status safe", color: "green" },
      { at: '#c', icon: "user-plus", label: "Naye channels pe lagega", color: "red" },
    ]);
  },
  cta(s) {
    s.camera(punch(s, '#c', { zoom: 1.12 }));
    payoff(s, "Comment: HOURS", [
      { text: "Channel check karo", at: '#a' },
      { text: "HOURS likho", at: '#b' },
      { text: "Follow", at: '#c' },
    ], { icon: "message-circle" });
  },
};
