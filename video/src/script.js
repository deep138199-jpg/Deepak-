// Demo script (Hinglish). Words in *stars* get the accent style.
// Times are in seconds. Once real voice exists, these come from Whisper word timestamps.
import timeline from './timeline.json';

export const FPS = 30;
export const DURATION_FRAMES = Math.ceil(timeline.duration * FPS);
export const DURATION_S = DURATION_FRAMES / FPS;

const TEXTS = [
  'Ek reel edit karne me',
  '*3 ghante?*',
  'Ab bas *10 minute.*',
  'Pehla step:',
  'raw footage *folder* me daalo.',
  'Bas film karo,',
  'aur *drop* karo.',
  'Doosra:',
  'apna *taste* batao.',
  'Paanch reels jo',
  'tumhe *pasand* hain.',
  'Inspired, *copy nahi.*',
  'Teesra:',
  'Claude *edit* karega,',
  'dead air kaatega,',
  '*captions* lagayega,',
  'music *set* karega.',
  'Poora setup chahiye?',
  'Comment me *EDIT* likho.',
  'Aur *follow* karo!',
];

export const CHUNKS = TEXTS.map((text, i) => [timeline.chunks[i].start, text, timeline.chunks[i].dur]);

// Sections: [start, end, label]
const LABELS = ['intro', '01 · footage', '02 · taste', '03 · edit', 'link chahiye?'];
export const SECTIONS = timeline.sections.map(([a, b], i) => [a, b, LABELS[i]]);

// Absolute time of a point inside a spoken chunk (frac 0 = first word, 1 = end).
export const cue = (i, frac = 0) => timeline.chunks[i].start + frac * timeline.chunks[i].dur;

// Turn chunks into words; each word starts in proportion to its position in the spoken chunk.
export const parseChunks = () =>
  CHUNKS.map(([start, text, dur], i) => {
    const next = i + 1 < CHUNKS.length ? CHUNKS[i + 1][0] : DURATION_S;
    const words = [];
    let emph = false;
    for (const raw of text.split(' ')) {
      if (raw.startsWith('*')) emph = true;
      words.push({ text: raw.replace(/\*/g, ''), emph });
      if (raw.endsWith('*')) emph = false;
    }
    const total = words.reduce((n, w) => n + w.text.length + 1, 0);
    let acc = 0;
    for (const w of words) {
      w.t = start + (dur * acc) / total;
      acc += w.text.length + 1;
    }
    return { start, end: next, words };
  });
