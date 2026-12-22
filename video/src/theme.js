import { continueRender, delayRender, staticFile } from 'remotion';

// Fonts are bundled in public/fonts so renders never depend on the network.
const FONTS = [
  ['Inter', 'Inter-var.woff2', { weight: '100 900', style: 'normal' }],
  ['Instrument Serif', 'InstrumentSerif-Italic.woff2', { weight: '400', style: 'italic' }],
  ['JetBrains Mono', 'JetBrainsMono-500.woff2', { weight: '500', style: 'normal' }],
  ['Hind', 'Hind-500-deva.woff2', { weight: '500', style: 'normal', unicodeRange: 'U+0900-097F, U+1CD0-1CF9, U+200C-200D, U+20A8, U+20B9, U+25CC, U+A830-A839, U+A8E0-A8FF' }],
  ['Hind', 'Hind-700-deva.woff2', { weight: '700', style: 'normal', unicodeRange: 'U+0900-097F, U+1CD0-1CF9, U+200C-200D, U+20A8, U+20B9, U+25CC, U+A830-A839, U+A8E0-A8FF' }],
  ['Hind', 'Hind-500-latin.woff2', { weight: '500', style: 'normal', unicodeRange: 'U+0000-00FF, U+2000-206F, U+2122, U+2191, U+2193' }],
  ['Hind', 'Hind-700-latin.woff2', { weight: '700', style: 'normal', unicodeRange: 'U+0000-00FF, U+2000-206F, U+2122, U+2191, U+2193' }],
  ['Anek', 'Anek-deva.woff2', { weight: '100 800', style: 'normal', unicodeRange: 'U+0900-097F, U+1CD0-1CF9, U+200C-200D, U+20A8, U+20B9, U+25CC, U+A830-A839, U+A8E0-A8FF' }],
  ['Anek', 'Anek-latin.woff2', { weight: '100 800', style: 'normal', unicodeRange: 'U+0000-00FF, U+0131, U+0152-0153, U+2000-206F, U+2122, U+2191, U+2193, U+2212' }],
];
if (typeof window !== 'undefined' && 'FontFace' in window) {
  const handle = delayRender('Loading fonts');
  Promise.all(
    FONTS.map(([family, file, desc]) =>
      new FontFace(family, `url(${staticFile(`fonts/${file}`)}) format('woff2')`, desc).load().then((f) => document.fonts.add(f))
    )
  )
    .then(() => continueRender(handle))
    .catch((e) => {
      console.error(e);
      continueRender(handle);
    });
}

// Brand placeholders: swap these once the real brand is decided.
export const BRAND = {
  handle: '@deepak',
  name: 'DEEPAK',
};

export const C = {
  bg: '#F6F5F1',
  ink: '#111114',
  muted: '#8A8A93',
  card: '#FFFFFF',
  line: '#E6E4DE',
  accent: '#2F5BFF', // electric blue: own accent, not the references' red/yellow
  accentSoft: '#DCE4FF',
  ok: '#16A34A',
};

export const F = {
  sans: "'Inter', sans-serif",
  serif: "'Instrument Serif', serif",
  mono: "'JetBrains Mono', monospace",
  anek: "'Anek', 'Inter', sans-serif",
  hind: "'Hind', 'Inter', sans-serif",
};
