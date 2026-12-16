// YouTube Shorts series: a Hindi short with Roman Hinglish text, made with explainroo.
import { backdrop, beats, fact, hookFrame, payoff, punch } from './format.js';

export default {
  hook(s) {
    s.camera(punch(s, '#a', { zoom: 1.15 }));
    hookFrame(s, "Shorts me *Season 1*", { icon: "layers", kicker: "YouTube Shorts" });
    fact(s, "*Series*", { at: 1.6 });
  },
  s1(s) {
    s.camera(punch(s, '#b', { zoom: 1.15 }));
    backdrop(s);
    s.short.step(1, 3, { word: 'Step' });
    beats(s, [
      { at: '#a', icon: "layers", label: "Season · Episode", color: "blue" },
      { at: '#b', icon: "skip-forward", label: "Agla khud chalega", color: "green" },
    ]);
  },
  s2(s) {
    s.camera(punch(s, '#b', { zoom: 1.15 }));
    backdrop(s);
    s.short.step(2, 3, { word: 'Step' });
    beats(s, [
      { at: '#a', icon: "tv", label: "Binge watching", color: "purple" },
      { at: '#b', icon: "image", label: "Apna thumbnail", color: "yellow" },
    ]);
  },
  s3(s) {
    s.camera(punch(s, '#c', { zoom: 1.15 }));
    backdrop(s);
    s.short.step(3, 3, { word: 'Step' });
    beats(s, [
      { at: '#a', icon: "lightbulb", label: "Idea", color: "yellow" },
      { at: '#b', icon: "calendar-days", label: "30 din, 30 AI tools", color: "green" },
      { at: '#c', icon: "refresh-cw", label: "Rollout chal raha hai", color: "blue" },
    ]);
  },
  cta(s) {
    s.camera(punch(s, '#b', { zoom: 1.12 }));
    payoff(s, "Comment: SERIES", [
      { text: "SERIES likho", at: '#a' },
      { text: "Follow", at: '#b' },
    ], { icon: "message-circle" });
  },
};
