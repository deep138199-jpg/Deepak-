// India Year in Search 2026: a Hindi short with Roman Hinglish text, made with explainroo.
import { backdrop, beats, fact, hookFrame, payoff, punch } from './format.js';

export default {
  hook(s) {
    s.camera(punch(s, '#b', { zoom: 1.15 }));
    hookFrame(s, "Year in Search *2026*", { icon: "search", kicker: "Google India" });
    fact(s, "*#1 Gold*", { at: '#b' });
  },
  s1(s) {
    s.camera(punch(s, '#e', { zoom: 1.15 }));
    backdrop(s);
    s.short.step(1, 4, { word: 'Step' });
    beats(s, [
      { at: '#a', icon: "coins", label: "#1 Gold rate today", color: "yellow" },
      { at: '#b', icon: "trophy", label: "#2 IPL · #3 WPL", color: "blue" },
      { at: '#c', icon: "trophy", label: "#4 FIFA World Cup", color: "green" },
      { at: '#d', icon: "list", label: "Silver rate · T20 WC", color: "purple" },
      { at: '#e', icon: "laugh", label: "#8 Meme: 67", color: "orange" },
    ]);
  },
  s2(s) {
    s.camera(punch(s, '#d', { zoom: 1.15 }));
    backdrop(s);
    s.short.step(2, 4, { word: 'Step' });
    beats(s, [
      { at: '#a', icon: "bot", label: "Ab AI", color: "yellow" },
      { at: '#b', icon: "sparkles", label: "#9 Google Gemini", color: "blue" },
      { at: '#c', icon: "bot", label: "#10 Claude", color: "orange" },
      { at: '#d', icon: "award", label: "Top 10: sirf 2 AI tools", color: "green" },
    ]);
  },
  s3(s) {
    s.camera(punch(s, '#c', { zoom: 1.15 }));
    backdrop(s);
    s.short.step(3, 4, { word: 'Step' });
    beats(s, [
      { at: '#a', icon: "clapperboard", label: "Movie #1: Dhurandhar", color: "red" },
      { at: '#b', icon: "code", label: "Python tutorial", color: "blue" },
      { at: '#c', icon: "graduation-cap", label: "AI + coding", color: "green" },
    ]);
  },
  s4(s) {
    s.camera(punch(s, '#c', { zoom: 1.15 }));
    backdrop(s);
    s.short.step(4, 4, { word: 'Step' });
    beats(s, [
      { at: '#a', icon: "lightbulb", label: "Creators ke liye", color: "yellow" },
      { at: '#b', icon: "target", label: "Gold · Cricket · AI", color: "orange" },
      { at: '#c', icon: "search", label: "Log yahi dhoondh rahe", color: "green" },
    ]);
  },
  cta(s) {
    s.camera(punch(s, '#c', { zoom: 1.12 }));
    payoff(s, "Comment karo", [
      { text: "Aapka search?", at: '#a' },
      { text: "Follow", at: '#c' },
    ], { icon: "message-circle" });
  },
};
