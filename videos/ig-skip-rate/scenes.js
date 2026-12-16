// Instagram skip rate: a Hindi short with Roman Hinglish text, made with explainroo.
import { backdrop, beats, fact, hookFrame, payoff, punch } from './format.js';

export default {
  hook(s) {
    s.camera(punch(s, '#b', { zoom: 1.15 }));
    hookFrame(s, "*Skip rate* dekha?", { icon: "gauge", kicker: "Instagram Insights" });
    fact(s, "*Skip rate*", { at: '#b' });
  },
  s1(s) {
    s.camera(punch(s, '#c', { zoom: 1.15 }));
    backdrop(s);
    s.short.step(1, 2, { word: 'Step' });
    beats(s, [
      { at: '#a', icon: "timer", label: "3 second", color: "yellow" },
      { at: '#b', icon: "skip-forward", label: "Skip", color: "red" },
      { at: '#c', icon: "search", label: "Insights me", color: "blue" },
    ]);
  },
  s2(s) {
    s.camera(punch(s, '#c', { zoom: 1.15 }));
    backdrop(s);
    s.short.step(2, 2, { word: 'Step' });
    beats(s, [
      { at: '#a', icon: "mic", label: "Pehla shabd: 0 sec", color: "green" },
      { at: '#b', icon: "hash", label: "Sawaal ya number", color: "yellow" },
      { at: '#c', icon: "scissors", label: "Logo intro hatao", color: "orange" },
    ]);
  },
  cta(s) {
    s.camera(punch(s, '#b', { zoom: 1.12 }));
    payoff(s, "Comment karo", [
      { text: "Apna skip rate", at: '#a' },
      { text: "Follow", at: '#b' },
    ], { icon: "message-circle" });
  },
};
