// Instagram content protection: a Hindi short with Roman Hinglish text, made with explainroo.
import { backdrop, beats, fact, hookFrame, payoff, punch } from './format.js';

export default {
  hook(s) {
    s.camera(punch(s, '#b', { zoom: 1.15 }));
    hookFrame(s, "Reel *chori* hui?", { icon: "shield-alert", kicker: "Instagram" });
    fact(s, "*Pakdega*", { at: '#b' });
  },
  s1(s) {
    s.camera(punch(s, '#c', { zoom: 1.15 }));
    backdrop(s);
    s.short.step(1, 2, { word: 'Step' });
    beats(s, [
      { at: '#a', icon: "shield", label: "Content protection", color: "blue" },
      { at: '#b', icon: "search", label: "Repost dhoondta hai", color: "yellow" },
      { at: '#c', icon: "bell", label: "Alert", color: "orange" },
    ]);
  },
  s2(s) {
    s.camera(punch(s, '#c', { zoom: 1.15 }));
    backdrop(s);
    s.short.step(2, 2, { word: 'Step' });
    beats(s, [
      { at: '#a', icon: "ban", label: "Block", color: "red" },
      { at: '#b', icon: "link", label: "\"Original by\" link", color: "green" },
      { at: '#c', icon: "clock", label: "Dheere rollout", color: "blue" },
    ]);
  },
  cta(s) {
    s.camera(punch(s, '#c', { zoom: 1.12 }));
    payoff(s, "Share karo", [
      { text: "Creator dost ko", at: '#a' },
      { text: "Follow", at: '#c' },
    ], { icon: "share-2" });
  },
};
