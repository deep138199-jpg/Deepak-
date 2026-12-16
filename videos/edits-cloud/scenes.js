// Edits app: 10 GB free cloud: a Hindi short with Roman Hinglish text, made with explainroo.
import { backdrop, beats, fact, hookFrame, payoff, punch } from './format.js';

export default {
  hook(s) {
    s.camera(punch(s, '#b', { zoom: 1.15 }));
    hookFrame(s, "*10 GB* free cloud", { icon: "cloud", kicker: "Edits app" });
    fact(s, "*Edits Cloud*", { at: '#b' });
  },
  s1(s) {
    s.camera(punch(s, '#d', { zoom: 1.15 }));
    backdrop(s);
    s.short.step(1, 4, { word: 'Step' });
    beats(s, [
      { at: '#a', icon: "clapperboard", label: "Edits app", color: "blue" },
      { at: '#b', icon: "cloud", label: "10 GB free", color: "yellow" },
      { at: '#c', icon: "refresh-cw", label: "Cloud sync", color: "green" },
      { at: '#d', icon: "smartphone", label: "iPhone · Android", color: "purple" },
    ]);
  },
  s2(s) {
    s.camera(punch(s, '#c', { zoom: 1.15 }));
    backdrop(s);
    s.short.step(2, 4, { word: 'Step' });
    beats(s, [
      { at: '#a', icon: "trash-2", label: "Phone badla? App delete?", color: "orange" },
      { at: '#b', icon: "shield-check", label: "Projects safe", color: "green" },
      { at: '#c', icon: "arrow-right-left", label: "Phone 1 → Phone 2", color: "blue" },
    ]);
  },
  s3(s) {
    s.camera(punch(s, '#d', { zoom: 1.15 }));
    backdrop(s);
    s.short.step(3, 4, { word: 'Step' });
    beats(s, [
      { at: '#a', icon: "triangle-alert", label: "Dhyan rakho", color: "orange" },
      { at: '#b', icon: "user-check", label: "Same account", color: "green" },
      { at: '#c', icon: "triangle-alert", label: "iPhone ↔ Android: check karo", color: "red" },
      { at: '#d', icon: "clock", label: "Dheere rollout", color: "blue" },
    ]);
  },
  s4(s) {
    s.camera(punch(s, '#e', { zoom: 1.15 }));
    backdrop(s);
    s.short.step(4, 4, { word: 'Step' });
    beats(s, [
      { at: '#a', icon: "hard-drive", label: "Zyada jagah?", color: "yellow" },
      { at: '#b', icon: "database", label: "Edits Plus: 200 GB", color: "purple" },
      { at: '#c', icon: "dollar-sign", label: "$4.99 / mahina", color: "orange" },
      { at: '#d', icon: "gift", label: "Editing: free", color: "green" },
      { at: '#e', icon: "monitor", label: "Desktop: jald", color: "blue" },
    ]);
  },
  cta(s) {
    s.camera(punch(s, '#c', { zoom: 1.12 }));
    payoff(s, "Comment karo", [
      { text: "Aapka app?", at: '#a' },
      { text: "Follow", at: '#c' },
    ], { icon: "message-circle" });
  },
};
