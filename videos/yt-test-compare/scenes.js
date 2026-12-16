// YouTube Test and Compare: a Hindi short with Roman Hinglish text, made with explainroo.
import { backdrop, beats, fact, hookFrame, payoff, punch } from './format.js';

export default {
  hook(s) {
    s.camera(punch(s, '#b', { zoom: 1.15 }));
    hookFrame(s, "*3 thumbnails*, 1 video", { icon: "images", kicker: "YouTube Studio" });
    fact(s, "*A/B* test", { at: '#b' });
  },
  s1(s) {
    s.camera(punch(s, '#d', { zoom: 1.15 }));
    backdrop(s);
    s.short.step(1, 4, { word: 'Step' });
    beats(s, [
      { at: '#a', icon: "flask-conical", label: "Test & Compare", color: "blue" },
      { at: '#b', icon: "images", label: "3 thumbnails", color: "yellow" },
      { at: '#c', icon: "type", label: "Ya 3 titles", color: "purple" },
      { at: '#d', icon: "users", label: "Alag alag viewers", color: "green" },
    ]);
  },
  s2(s) {
    s.camera(punch(s, '#d', { zoom: 1.15 }));
    backdrop(s);
    s.short.step(2, 4, { word: 'Step' });
    beats(s, [
      { at: '#a', icon: "trophy", label: "Winner = watch time", color: "yellow" },
      { at: '#b', icon: "mouse-pointer-click", label: "Sirf clicks nahi", color: "red" },
      { at: '#c', icon: "users", label: "Winner sabko", color: "green" },
      { at: '#d', icon: "calendar", label: "2 hafte ke andar", color: "blue" },
    ]);
  },
  s3(s) {
    s.camera(punch(s, '#c', { zoom: 1.15 }));
    backdrop(s);
    s.short.step(3, 4, { word: 'Step' });
    beats(s, [
      { at: '#a', icon: "smartphone", label: "Shorts: nahi", color: "red" },
      { at: '#b', icon: "lock", label: "Kids · Private: nahi", color: "red" },
      { at: '#c', icon: "octagon-x", label: "Beech me badla = stop", color: "orange" },
    ]);
  },
  s4(s) {
    s.camera(punch(s, '#d', { zoom: 1.15 }));
    backdrop(s);
    s.short.step(4, 4, { word: 'Step' });
    beats(s, [
      { at: '#a', icon: "settings", label: "Studio · Details", color: "blue" },
      { at: '#b', icon: "mouse-pointer-click", label: "Test & Compare", color: "yellow" },
      { at: '#c', icon: "upload", label: "Upload karo", color: "green" },
      { at: '#d', icon: "toggle-right", label: "Advanced features", color: "purple" },
    ]);
  },
  cta(s) {
    s.camera(punch(s, '#c', { zoom: 1.12 }));
    payoff(s, "Comment: TEST", [
      { text: "Kis video pe?", at: '#a' },
      { text: "TEST likho", at: '#b' },
      { text: "Follow", at: '#c' },
    ], { icon: "message-circle" });
  },
};
