// 5 free tools = video editor: a Hindi short with Roman Hinglish text, made with explainroo.
import { backdrop, beats, fact, hookFrame, payoff, punch } from './format.js';

export default {
  hook(s) {
    s.camera(punch(s, '#b', { zoom: 1.15 }));
    hookFrame(s, "*5 free tools* = editor", { icon: "wand-sparkles", kicker: "AI video editing" });
    fact(s, "*5* tools", { at: '#b' });
  },
  s1(s) {
    s.camera(punch(s, '#e', { zoom: 1.15 }));
    backdrop(s);
    s.short.step(1, 2, { word: 'Step' });
    beats(s, [
      { at: '#a', icon: "shapes", label: "Remotion: graphics", color: "blue" },
      { at: '#b', icon: "scissors", label: "FFmpeg: cutting", color: "orange" },
      { at: '#c', icon: "captions", label: "Whisper: captions", color: "green" },
      { at: '#d', icon: "download", label: "yt-dlp: references", color: "purple" },
      { at: '#e', icon: "camera", label: "Playwright: screenshots", color: "yellow" },
    ]);
  },
  s2(s) {
    s.camera(punch(s, '#c', { zoom: 1.15 }));
    backdrop(s);
    s.short.step(2, 2, { word: 'Step' });
    beats(s, [
      { at: '#a', icon: "bot", label: "Claude jodta hai", color: "yellow" },
      { at: '#b', icon: "terminal", label: "Ek prompt", color: "blue" },
      { at: '#c', icon: "film", label: "Ye reel bhi", color: "green" },
    ]);
  },
  cta(s) {
    s.camera(punch(s, '#b', { zoom: 1.12 }));
    payoff(s, "Comment: TOOLS", [
      { text: "TOOLS likho", at: '#a' },
      { text: "Follow", at: '#b' },
    ], { icon: "message-circle" });
  },
};
