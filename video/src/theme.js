import { loadFont as loadInter } from '@remotion/google-fonts/Inter';
import { loadFont as loadSerif } from '@remotion/google-fonts/InstrumentSerif';
import { loadFont as loadMono } from '@remotion/google-fonts/JetBrainsMono';

const inter = loadInter('normal', { weights: ['500', '600', '800'], subsets: ['latin'] });
const serif = loadSerif('italic', { weights: ['400'], subsets: ['latin'] });
const mono = loadMono('normal', { weights: ['500'], subsets: ['latin'] });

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
  sans: inter.fontFamily,
  serif: serif.fontFamily,
  mono: mono.fontFamily,
};
