// Demo script (Hinglish). Words in *stars* get the accent style.
// Times are in seconds. Once real voice exists, these come from Whisper word timestamps.
export const FPS = 30;
export const DURATION_S = 26;

export const CHUNKS = [
  [0.0, 'Ek reel edit karne me'],
  [1.2, '*3 ghante?*'],
  [2.4, 'Ab bas *10 minute.*'],
  [3.6, 'Pehla step:'],
  [4.4, 'raw footage *folder* me daalo.'],
  [6.4, 'Bas film karo,'],
  [7.6, 'aur *drop* karo.'],
  [9.0, 'Doosra:'],
  [9.8, 'apna *taste* batao.'],
  [11.2, 'Paanch reels jo'],
  [12.4, 'tumhe *pasand* hain.'],
  [13.8, 'Inspired, *copy nahi.*'],
  [15.2, 'Teesra:'],
  [15.9, 'Claude *edit* karega,'],
  [17.3, 'dead air kaatega,'],
  [18.5, '*captions* lagayega,'],
  [19.6, 'music *set* karega.'],
  [21.0, 'Poora setup chahiye?'],
  [22.3, 'Comment me *EDIT* likho.'],
  [24.0, 'Aur *follow* karo!'],
];

// Sections: [start, end, label]
export const SECTIONS = [
  [0, 3.6, 'intro'],
  [3.6, 9.0, '01 · footage'],
  [9.0, 15.2, '02 · taste'],
  [15.2, 21.0, '03 · edit'],
  [21.0, 26.0, 'link chahiye?'],
];

// Turn chunks into words with start times (≈ 2.6 words/sec, like the references).
export const parseChunks = () =>
  CHUNKS.map(([start, text], i) => {
    const next = i + 1 < CHUNKS.length ? CHUNKS[i + 1][0] : DURATION_S - 0.5;
    const words = [];
    let emph = false;
    for (const raw of text.split(' ')) {
      const startsE = raw.startsWith('*');
      if (startsE) emph = true;
      const clean = raw.replace(/\*/g, '');
      words.push({ text: clean, emph });
      if (raw.endsWith('*')) emph = false;
    }
    const span = Math.min((next - start) * 0.8, words.length * 0.38);
    words.forEach((w, j) => (w.t = start + (span * j) / words.length));
    return { start, end: next, words };
  });
