// Viral script ka 1 prompt: a Hindi short with Roman Hinglish text, made with explainroo.
import { backdrop, beats, fact, hookFrame, payoff, punch } from './format.js';

export default {
  hook(s) {
    s.camera(punch(s, '#b', { zoom: 1.15 }));
    hookFrame(s, "Script ka *1 prompt*", { icon: "file-text", kicker: "AI script" });
    fact(s, "*1 prompt*", { at: '#b' });
  },
  s1(s) {
    s.camera(punch(s, '#d', { zoom: 1.15 }));
    backdrop(s);
    s.short.step(1, 2, { word: 'Step' });
    beats(s, [
      { at: '#a', icon: "lightbulb", label: "Topic", color: "yellow" },
      { at: '#b', icon: "zap", label: "Hook: 0 sec", color: "orange" },
      { at: '#c', icon: "list-ordered", label: "3 steps", color: "blue" },
      { at: '#d', icon: "megaphone", label: "CTA", color: "green" },
    ]);
  },
  s2(s) {
    s.camera(punch(s, '#b', { zoom: 1.15 }));
    backdrop(s);
    s.short.step(2, 2, { word: 'Step' });
    beats(s, [
      { at: '#a', icon: "align-left", label: "Chhote sentences", color: "blue" },
      { at: '#b', icon: "volume-2", label: "Zor se padho", color: "yellow" },
    ]);
  },
  cta(s) {
    s.camera(punch(s, '#b', { zoom: 1.12 }));
    payoff(s, "Comment: PROMPT", [
      { text: "PROMPT likho", at: '#a' },
      { text: "Follow", at: '#b' },
    ], { icon: "message-circle" });
  },
};
