// Instagram ab TV pe: a Hindi short with Roman Hinglish text, made with explainroo.
import { backdrop, beats, fact, hookFrame, payoff, punch } from './format.js';

export default {
  hook(s) {
    s.camera(punch(s, '#b', { zoom: 1.15 }));
    hookFrame(s, "Instagram ab *TV* pe", { icon: "tv", kicker: "India launch" });
    fact(s, "*India*", { at: '#b' });
  },
  s1(s) {
    s.camera(punch(s, '#d', { zoom: 1.15 }));
    backdrop(s);
    s.short.step(1, 4, { word: 'Step' });
    beats(s, [
      { at: '#a', icon: "megaphone", label: "Mumbai launch", color: "blue" },
      { at: '#b', icon: "tv", label: "Fire TV · Google TV", color: "orange" },
      { at: '#c', icon: "tv", label: "Apple TV", color: "purple" },
      { at: '#d', icon: "circle-check", label: "Supported device", color: "green" },
    ]);
  },
  s2(s) {
    s.camera(punch(s, '#d', { zoom: 1.15 }));
    backdrop(s);
    s.short.step(2, 4, { word: 'Step' });
    beats(s, [
      { at: '#a', icon: "monitor-play", label: "Reels · Stories", color: "yellow" },
      { at: '#b', icon: "rectangle-horizontal", label: "Horizontal = full screen", color: "blue" },
      { at: '#c', icon: "users", label: "5 accounts", color: "green" },
      { at: '#d', icon: "heart", label: "Friends tab", color: "red" },
    ]);
  },
  s3(s) {
    s.camera(punch(s, '#c', { zoom: 1.15 }));
    backdrop(s);
    s.short.step(3, 4, { word: 'Step' });
    beats(s, [
      { at: '#a', icon: "cast", label: "Phone se cast", color: "yellow" },
      { at: '#b', icon: "wifi", label: "Same Wi-Fi", color: "blue" },
      { at: '#c', icon: "mouse-pointer-click", label: "Cast dabao", color: "green" },
    ]);
  },
  s4(s) {
    s.camera(punch(s, '#c', { zoom: 1.15 }));
    backdrop(s);
    s.short.step(4, 4, { word: 'Step' });
    beats(s, [
      { at: '#a', icon: "lightbulb", label: "Creators ke liye", color: "yellow" },
      { at: '#b', icon: "sofa", label: "Family ke saath TV", color: "orange" },
      { at: '#c', icon: "video", label: "Horizontal bhi banao", color: "green" },
    ]);
  },
  cta(s) {
    s.camera(punch(s, '#c', { zoom: 1.12 }));
    payoff(s, "Comment: TV", [
      { text: "TV pe dekhoge?", at: '#a' },
      { text: "TV likho", at: '#b' },
      { text: "Follow", at: '#c' },
    ], { icon: "message-circle" });
  },
};
