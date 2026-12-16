import { continueRender, delayRender, staticFile } from 'remotion';

// Fonts are bundled in public/fonts so renders never depend on the network.
const FONTS = [
  ['Inter', 'Inter-var.woff2', { weight: '100 900', style: 'normal' }],
  ['Instrument Serif', 'InstrumentSerif-Italic.woff2', { weight: '400', style: 'italic' }],
  ['JetBrains Mono', 'JetBrainsMono-500.woff2', { weight: '500', style: 'normal' }],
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

// Brand: Social Partner Digital (logo in public/brand/).
export const BRAND = {
  handle: '@socialpartnerdigital',
  name: 'SOCIAL PARTNER',
  mark: 'brand/mark.png',
  logo: 'brand/logo.png',
  dark: '#00010A', // logo background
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
};
