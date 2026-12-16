// Instagram microdrama: comments se kahani: a Hindi short with Roman Hinglish text, made with explainroo.
import { backdrop, beats, fact, hookFrame, payoff, punch } from './format.js';

export default {
  hook(s) {
    s.camera(punch(s, '#b', { zoom: 1.15 }));
    hookFrame(s, "Comments se *kahani*", { icon: "message-square-text", kicker: "Instagram microdrama" });
    fact(s, "*Comments*", { at: '#b' });
  },
  s1(s) {
    s.camera(punch(s, '#e', { zoom: 1.15 }));
    backdrop(s);
    s.short.step(1, 4, { word: 'Step' });
    beats(s, [
      { at: '#a', icon: "film", label: "Museum of Ordinary Things", color: "yellow" },
      { at: '#b', icon: "clapperboard", label: "8 episodes", color: "blue" },
      { at: '#c', icon: "calendar", label: "10 Dec se", color: "green" },
      { at: '#d', icon: "user", label: "Ritwick Chakraborty", color: "purple" },
      { at: '#e', icon: "user", label: "Chhavi Joshi", color: "orange" },
    ]);
  },
  s2(s) {
    s.camera(punch(s, '#d', { zoom: 1.15 }));
    backdrop(s);
    s.short.step(2, 4, { word: 'Step' });
    beats(s, [
      { at: '#a', icon: "sparkles", label: "Twist", color: "yellow" },
      { at: '#b', icon: "users", label: "Collab post", color: "blue" },
      { at: '#c', icon: "message-circle", label: "Comments", color: "green" },
      { at: '#d', icon: "route", label: "Kahani ki direction", color: "orange" },
    ]);
  },
  s3(s) {
    s.camera(punch(s, '#d', { zoom: 1.15 }));
    backdrop(s);
    s.short.step(3, 4, { word: 'Step' });
    beats(s, [
      { at: '#a', icon: "triangle-alert", label: "Dhyan do", color: "orange" },
      { at: '#b', icon: "compass", label: "Disha dete hain", color: "blue" },
      { at: '#c', icon: "ban", label: "Har scene ka vote nahi", color: "red" },
      { at: '#d', icon: "film", label: "India me 2nd microdrama", color: "purple" },
    ]);
  },
  s4(s) {
    s.camera(punch(s, '#d', { zoom: 1.15 }));
    backdrop(s);
    s.short.step(4, 4, { word: 'Step' });
    beats(s, [
      { at: '#a', icon: "lightbulb", label: "Creators ke liye", color: "yellow" },
      { at: '#b', icon: "messages-square", label: "Audience se poochho", color: "blue" },
      { at: '#c', icon: "list-ordered", label: "Agla part: comments se", color: "green" },
      { at: '#d', icon: "trending-up", label: "Engagement formula", color: "orange" },
    ]);
  },
  cta(s) {
    s.camera(punch(s, '#c', { zoom: 1.12 }));
    payoff(s, "Comment karo", [
      { text: "Aapka twist?", at: '#a' },
      { text: "Follow", at: '#c' },
    ], { icon: "message-circle" });
  },
};
