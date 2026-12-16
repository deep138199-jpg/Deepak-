// Shorts me photos: a Hindi short with Roman Hinglish text, made with explainroo.
import { backdrop, beats, fact, hookFrame, payoff, punch } from './format.js';

export default {
  hook(s) {
    s.camera(punch(s, '#a', { zoom: 1.15 }));
    hookFrame(s, "Shorts me ab *photos*", { icon: "images", kicker: "YouTube Shorts" });
    fact(s, "*Photos*", { at: 1.6 });
  },
  s1(s) {
    s.camera(punch(s, '#b', { zoom: 1.15 }));
    backdrop(s);
    s.short.step(1, 3, { word: 'Step' });
    beats(s, [
      { at: '#a', icon: "gallery-horizontal", label: "Image posts · Carousels", color: "blue" },
      { at: '#b', icon: "smartphone", label: "Shorts feed me", color: "green" },
    ]);
  },
  s2(s) {
    s.camera(punch(s, '#c', { zoom: 1.15 }));
    backdrop(s);
    s.short.step(2, 3, { word: 'Step' });
    beats(s, [
      { at: '#a', icon: "list-checks", label: "Tips ki list", color: "yellow" },
      { at: '#b', icon: "columns-2", label: "Before / After", color: "blue" },
      { at: '#c', icon: "chart-pie", label: "Infographic", color: "purple" },
    ]);
  },
  s3(s) {
    s.camera(punch(s, '#b', { zoom: 1.15 }));
    backdrop(s);
    s.short.step(3, 3, { word: 'Step' });
    beats(s, [
      { at: '#a', icon: "clock", label: "Time nahi?", color: "orange" },
      { at: '#b', icon: "send", label: "Phir bhi post", color: "green" },
    ]);
  },
  cta(s) {
    s.camera(punch(s, '#b', { zoom: 1.12 }));
    payoff(s, "Comment: PHOTO", [
      { text: "PHOTO likho", at: '#a' },
      { text: "Follow", at: '#b' },
    ], { icon: "message-circle" });
  },
};
