import React from 'react';
import { AbsoluteFill, Audio, Easing, Sequence, interpolate, staticFile, useCurrentFrame, useVideoConfig } from 'remotion';
import {
  AudioLines, BadgeCheck, Bell, BookOpen, Building2, CalendarDays, Camera, ChartLine, Check, Clapperboard, Clock, Copyright, Cpu, Disc3, Eye, FileCheck, FileText, FileWarning, Fingerprint, Globe, Handshake, Headphones, Heart,
  Image as ImageIcon, IndianRupee, Landmark, Link, MapPin, Megaphone, MessageCircle, Mic, MousePointerClick, Music, PenLine, Play, Quote, Route, Scissors, Search, ShieldAlert, ShieldCheck, Smartphone, Sparkles, Store, Target,
  Ban, Bot, Crop, Flame, History, House, Layers as LayersIcon, Lightbulb, Rocket, Scale, Video, VideoOff, VolumeX,
  CirclePause, CircleQuestionMark, FlaskConical, Hash, HeartCrack, Library, PersonStanding, Repeat, Send, TextCursorInput, Trophy, UserRound, Lock, Pin,
  Ticket, Timer, TrendingUp, Type, Undo2, Users, Wallet, X,
} from 'lucide-react';
import { F } from './theme';
import { parseCap, wordTimes } from './AdReel';

// Editorial course look: flat red / ink / paper scenes with a drawn-line icon set, scene-specific motion graphics,
// expo-out easing and diagonal wipes. No emoji. Only the logo, no offer.
const ICONS = {
  CirclePause, CircleQuestionMark, FlaskConical, Hash, HeartCrack, Library, PersonStanding, Repeat, Send, TextCursorInput, Trophy, UserRound,
  Ban, Bot, Crop, Flame, History, House, Layers: LayersIcon, Lightbulb, Rocket, Scale, Video, VideoOff, VolumeX,
  Copyright, FileText, FileWarning, Handshake, Landmark, Search, ShieldAlert, Store, X,
  Bell, ChartLine, Clapperboard, Clock, Cpu, Eye, Link, MapPin, MessageCircle, MousePointerClick, Quote, Route, Scissors, Timer, Type, Wallet,
  AudioLines, BadgeCheck, BookOpen, Building2, CalendarDays, Camera, Disc3, FileCheck, Fingerprint, Globe, Headphones, Heart, Image: ImageIcon,
  IndianRupee, Megaphone, Mic, Music, PenLine, Play, ShieldCheck, Smartphone, Sparkles, Target, Ticket, Undo2, Users,
};
const RED = '#E11D2A';
const INK = '#141416';
const PAPER = '#F3F1EC';
const TONES = {
  paper: { bg: PAPER, fg: INK, acc: RED, mut: '#77757A', line: 'rgba(20,20,22,0.13)' },
  red: { bg: RED, fg: '#FFFFFF', acc: INK, mut: 'rgba(255,255,255,0.8)', line: 'rgba(255,255,255,0.3)' },
  ink: { bg: INK, fg: '#FFFFFF', acc: '#FF4350', mut: 'rgba(255,255,255,0.62)', line: 'rgba(255,255,255,0.18)' },
};
const DEFAULT_TONE = { title: 'ink', network: 'ink', stage: 'ink', daw: 'ink', outro: 'red', badge: 'paper' };
const toneOf = (g) => TONES[g.bg ?? DEFAULT_TONE[g.kind] ?? 'paper'];

const clamp = { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' };
const EXPO = Easing.bezier(0.16, 1, 0.3, 1);
const IO = Easing.bezier(0.65, 0, 0.35, 1);
const useT = () => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  return f / fps;
};
const ease = (t, a, d = 0.7, e = EXPO) => interpolate(t, [a, a + d], [0, 1], { ...clamp, easing: e });
const rand = (i) => {
  const x = Math.sin(i * 91.7 + 13.1) * 43758.5453;
  return x - Math.floor(x);
};

const Icon = ({ name, C: Comp, size = 60, color, at = 0, w = 2 }) => {
  const t = useT();
  const I = Comp ?? ICONS[name];
  return (
    <span className="draw" style={{ display: 'inline-flex', '--o': 70 * (1 - ease(t, at, 0.9, IO)) }}>
      <I size={size} color={color} strokeWidth={w} />
    </span>
  );
};
const T = ({ children, size = 48, w = 700, color, style }) => (
  <div style={{ fontFamily: F.anek, fontWeight: w, fontSize: size, lineHeight: 1.2, color, ...style }}>{children}</div>
);
const Up = ({ at, d = 0.7, y = 60, children, style }) => {
  const p = ease(useT(), at, d);
  return <div style={{ opacity: Math.min(1, p * 1.6), transform: `translateY(${(1 - p) * y}px)`, ...style }}>{children}</div>;
};
// Headline: each row slides up out of a mask. *x* is the accent.
const Head = ({ text, at = 0.15, size = 130, tone, gap = 0.1, align = 'left' }) => {
  const t = useT();
  return (
    <div style={{ textAlign: align }}>
      {text.split('\n').map((row, i) => (
        <div key={i} style={{ overflow: 'hidden', padding: `${size * 0.32}px 0 ${size * 0.14}px`, marginTop: -size * (i ? 0.36 : 0.16) }}>
          <div style={{ transform: `translateY(${(1 - ease(t, at + i * gap, 0.9)) * 130}%)`, fontFamily: F.anek, fontWeight: 800, fontSize: size, lineHeight: 1.08, letterSpacing: -size * 0.012, color: tone.fg, whiteSpace: 'nowrap' }}>
            {row.split(/(\*[^*]+\*)/).filter(Boolean).map((s, k) => (s[0] === '*' ? <span key={k} style={{ color: tone.acc }}>{s.slice(1, -1)}</span> : <span key={k}>{s}</span>))}
          </div>
        </div>
      ))}
    </div>
  );
};

const Vinyl = ({ size, icon, t, label = RED }) => (
  <div style={{ position: 'relative', width: size, height: size, borderRadius: '50%', background: '#0A0A0B', boxShadow: '0 40px 120px rgba(0,0,0,0.55)' }}>
    <div style={{ position: 'absolute', inset: 0, borderRadius: '50%', background: 'repeating-radial-gradient(circle, #1d1d20 0 2px, #0b0b0c 2px 9px)' }} />
    <div style={{ position: 'absolute', inset: 0, borderRadius: '50%', background: 'conic-gradient(from 20deg, transparent 0 8%, rgba(255,255,255,0.17) 13%, transparent 19% 50%, transparent 58%, rgba(255,255,255,0.14) 63%, transparent 70%)' }} />
    <div style={{ position: 'absolute', inset: '31%', borderRadius: '50%', background: label, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      <div style={{ position: 'absolute', inset: '7%', transform: `rotate(${t * 60}deg)`, borderRadius: '50%', border: '2px solid rgba(255,255,255,0.35)', borderTopColor: 'transparent' }} />
      {icon}
    </div>
  </div>
);

// ── scenes ──────────────────────────────────────────────────────────
const Title = ({ g, tone, ad }) => {
  const t = useT();
  const p = ease(t, 0.1, 1.2);
  return (
    <>
      <div style={{ position: 'absolute', left: 390 + (1 - p) * 700, top: 690, transform: `rotate(${(1 - p) * 90}deg)` }}>
        <Vinyl size={820} t={t} icon={<Icon name={g.icon} size={150} color="#fff" at={0.6} w={1.7} />} />
      </div>
      <div style={{ position: 'absolute', left: 72, top: 250 }}>
        <Up at={0.1}>
          <div style={{ display: 'inline-block', background: RED, color: '#fff', fontFamily: F.anek, fontWeight: 700, fontSize: 40, padding: '10px 26px 6px' }}>{ad.season ? `Season ${ad.season}\u2002|\u2002` : ''}Lesson {ad.n}</div>
        </Up>
        <div style={{ marginTop: 22 }}><Head text={g.big} tone={tone} size={Math.min(162, 1830 / Math.max(...g.big.split('\n').map((x) => x.replace(/\*/g, '').length)))} at={0.25} /></div>
      </div>
      <div style={{ position: 'absolute', left: 72, top: 1010, display: 'flex', alignItems: 'center', gap: 9, height: 170 }}>
        {Array.from({ length: 13 }).map((_, i) => (
          <div key={i} style={{ width: 9, borderRadius: 9, background: i % 4 === 1 ? RED : '#fff', height: 22 + 130 * Math.abs(Math.sin(t * (2.6 + rand(i) * 3) + i * 1.3)) * ease(t, 0.5 + i * 0.03) }} />
        ))}
      </div>
    </>
  );
};

const Big = ({ g, tone }) => {
  const t = useT();
  const rows = g.text.split('\n');
  const len = Math.max(...rows.map((r) => r.replace(/\*/g, '').length));
  const size = Math.min(210, 1750 / len);
  return (
    <>
      {[0, 1, 2, 3].map((i) => (
        <div key={i} style={{ position: 'absolute', left: 540, top: 820, width: 500 + i * 360, height: 500 + i * 360, borderRadius: '50%', border: `2px solid ${tone.line}`, transform: `translate(-50%,-50%) scale(${ease(t, i * 0.08, 1.4) * (1 + 0.025 * Math.sin(t * 2 - i))})` }} />
      ))}
      <div style={{ position: 'absolute', left: 72, right: 72, top: 260, height: 1120, display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
        <Head text={g.text} tone={tone} size={size} at={0.2} gap={0.16} />
        <div style={{ height: 14, width: `${ease(t, 0.8, 1) * 46}%`, background: tone.acc, marginTop: 24 }} />
      </div>
    </>
  );
};

const Compare = ({ g, at }) => {
  const t = useT();
  const panel = (d, k) => {
    const s = at(k, 0) - (k ? 0.1 : 0) + (k ? 0 : 0.1);
    const p = ease(t, s, 0.9);
    const dark = k === 1;
    const bad = g.bad === 'a' && k === 0;
    const fade = bad ? ease(t, at(1, 0), 0.8) : 0;
    const L = [at(k, 0.3), at(k, 0.55), at(k, 0.8)];
    return (
      <div style={{ position: 'absolute', left: k ? 552 : 48, top: 300, width: 480, height: 1040, background: dark ? RED : '#fff', transform: `translateY(${(1 - p) * (k ? -1500 : 1500)}px)`, padding: '54px 40px', overflow: 'hidden', opacity: 1 - fade * 0.45 }}>
        <T size={70} w={800} color={dark ? '#fff' : INK} style={{ letterSpacing: -1, whiteSpace: 'nowrap', fontSize: d[0].length > 9 ? 66 : 76 }}>{d[0]}</T>
        <div style={{ height: 6, background: dark ? '#fff' : RED, width: `${ease(t, s + 0.4, 0.8) * 100}%`, margin: '16px 0 50px' }} />
        {d[1].map((r, i) => (
          <Up key={i} at={L[i]} style={{ display: 'flex', alignItems: 'center', gap: 22, minHeight: 170, borderBottom: i < 2 ? `2px solid ${dark ? 'rgba(255,255,255,0.3)' : 'rgba(20,20,22,0.12)'}` : 'none' }}>
            <div style={{ width: 62, height: 62, flex: 'none', borderRadius: '50%', background: dark ? '#fff' : bad ? INK : RED, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <Icon C={bad ? X : Check} size={38} color={dark ? RED : '#fff'} at={L[i] + 0.2} w={3.4} />
            </div>
            <T size={48} w={650} color={dark ? '#fff' : INK}>{r}</T>
          </Up>
        ))}
        <div style={{ position: 'absolute', left: 40, bottom: 44, display: 'flex', alignItems: 'flex-end', gap: 8, height: 130 }}>
          {Array.from({ length: 20 }).map((_, i) => (
            <div key={i} style={{ width: 12, height: bad ? 5 : (14 + 106 * Math.abs(Math.sin(i * 0.7 + t * 2.4 + k * 2) * Math.cos(i * 0.31))) * p, background: dark ? 'rgba(255,255,255,0.55)' : 'rgba(20,20,22,0.18)' }} />
          ))}
        </div>
      </div>
    );
  };
  return <>{panel(g.a, 0)}{panel(g.b, 1)}</>;
};

const Doc = ({ g, at, n }) => {
  const t = useT();
  const p = ease(t, 0.05, 1.1);
  const rowAt = (i) => (g.sign ? at(0, 0.25 + i * 0.2) : at(Math.min(i, n - 1), 0.12));
  const line = (w, i) => <div key={i} style={{ height: 13, width: `${w * ease(t, 0.3 + i * 0.06, 0.8)}%`, background: 'rgba(20,20,22,0.10)', marginTop: 17 }} />;
  const sg = at(1, 0.15);
  return (
    <div style={{ position: 'absolute', left: 110, top: 280, width: 860, height: 1080, perspective: 2200 }}>
      <div style={{ position: 'absolute', inset: 0, background: RED, transform: `translate(${p * 26}px, ${p * 26}px) rotate(${p * 2.5}deg)` }} />
      <div style={{ position: 'absolute', inset: 0, background: '#fff', transform: `rotateX(${(1 - p) * 50}deg) translateY(${(1 - p) * 700}px) rotate(${-1 + Math.sin(t * 0.8) * 0.4}deg)`, boxShadow: '0 40px 90px rgba(20,20,22,0.18)', padding: '60px 64px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <T size={78} w={800} color={INK}>{g.title}</T>
          <Icon C={FileCheck} size={86} color={RED} at={0.5} />
        </div>
        {[100, 92].map(line)}
        {g.rows.map((r, i) => {
          const a = rowAt(i);
          const h = ease(t, a, 0.6, IO);
          return (
            <div key={i} style={{ marginTop: 34 }}>
              <div style={{ position: 'relative', display: 'inline-block', padding: '12px 18px 4px', marginLeft: -18 }}>
                <div style={{ position: 'absolute', inset: 0, width: `${h * 100}%`, background: RED }} />
                <T size={58} w={700} color={h > 0.5 ? '#fff' : 'rgba(20,20,22,0.45)'} style={{ position: 'relative', whiteSpace: 'nowrap' }}>{r}</T>
              </div>
              {[96, 70].map((w, k) => line(w, k + 2 + i))}
            </div>
          );
        })}
        <div style={{ position: 'absolute', left: 64, right: 64, bottom: 56 }}>
          {g.sign ? (
            <svg width="420" height="130" viewBox="0 0 420 130" fill="none">
              <path d="M10 90 C40 10 70 10 62 70 C56 118 30 112 46 80 C66 46 96 60 98 84 C100 104 116 96 124 74 C132 54 146 62 146 82 C148 104 170 90 178 60 C190 14 214 10 204 60 C198 104 220 104 236 74 C250 50 268 60 264 84 C262 104 296 96 320 66 C340 44 370 50 408 40" stroke={RED} strokeWidth="6" strokeLinecap="round" pathLength="1" strokeDasharray="1" strokeDashoffset={1 - ease(t, sg, 1.6, IO)} />
            </svg>
          ) : null}
          <div style={{ height: 3, width: 420, background: INK }} />
          <T size={32} w={500} color="#77757A" style={{ marginTop: 10 }}>Signature</T>
        </div>
      </div>
    </div>
  );
};

const SearchG = ({ g, at }) => {
  const t = useT();
  const k = interpolate(t, [0.6, 2.2], [0, 1], clamp);
  const chars = Array.from(g.query);
  return (
    <div style={{ position: 'absolute', left: 72, right: 72, top: 330 }}>
      <Up at={0.1}>
        <div style={{ background: '#fff', border: `5px solid ${INK}`, height: 170, display: 'flex', alignItems: 'center', gap: 28, padding: '0 40px' }}>
          <Icon C={Search} size={76} color={RED} at={0.3} w={2.6} />
          <T size={66} w={700} color={INK}>{chars.slice(0, Math.round(k * chars.length)).join('')}<span style={{ opacity: t % 0.8 < 0.45 ? 1 : 0, color: RED }}>|</span></T>
        </div>
      </Up>
      <div style={{ marginTop: 60 }}>
        {g.places.map((pl, i) => {
          const a = at(1, 0.05 + i * 0.16);
          const on = ease(t, a, 0.5);
          return (
            <Up key={i} at={at(0, 0.45 + i * 0.12)} style={{ marginTop: 26 }}>
              <div style={{ position: 'relative', height: 190, background: '#fff', overflow: 'hidden', display: 'flex', alignItems: 'center', padding: '0 44px', justifyContent: 'space-between' }}>
                <div style={{ position: 'absolute', inset: 0, background: RED, transform: `scaleX(${on})`, transformOrigin: 'left' }} />
                <T size={68} w={750} color={on > 0.4 ? '#fff' : INK} style={{ position: 'relative' }}>{pl}</T>
                <div style={{ position: 'relative', display: 'flex', alignItems: 'center', gap: 20, opacity: on }}>
                  <T size={42} w={600} color="#fff">नाम खाली है</T>
                  <Icon C={Check} size={74} color="#fff" at={a + 0.15} w={3.2} />
                </div>
              </div>
            </Up>
          );
        })}
      </div>
    </div>
  );
};

const Steps = ({ g, tone, at, n }) => {
  const t = useT();
  const two = g.rows.length < 3;
  const h = two ? 430 : 290;
  return (
    <div style={{ position: 'absolute', left: 72, right: 72, top: 270 }}>
      <Head text={g.title} tone={tone} size={98} at={0.05} />
      <div style={{ marginTop: 34 }}>
        {g.rows.map(([ic, a, b], i) => {
          const s = at(i, 0);
          const next = i + 1 < g.rows.length ? at(i + 1, 0) : 1e9;
          const p = ease(t, s, 0.7);
          const on = p * (1 - ease(t, next, 0.5));
          return (
            <div key={i} style={{ position: 'relative', height: h, borderTop: `3px solid ${tone.line}`, display: 'flex', alignItems: 'center', gap: 40, padding: '0 34px' }}>
              <div style={{ position: 'absolute', inset: 0, background: RED, transform: `scaleY(${on})`, transformOrigin: t < next ? 'bottom' : 'top' }} />
              <div style={{ position: 'relative', opacity: p, transform: `translateX(${(1 - p) * -80}px) scale(${1 + on * 0.06})` }}>
                <Icon name={ic} size={two ? 190 : 128} color={on > 0.5 ? '#fff' : RED} at={s + 0.05} w={1.7} />
              </div>
              <div style={{ position: 'relative', opacity: p, transform: `translateX(${(1 - p) * 90}px)` }}>
                <T size={two ? 76 : 68} w={800} color={on > 0.5 ? '#fff' : INK}>{a}</T>
                <T size={two ? 48 : 43} w={500} color={on > 0.5 ? 'rgba(255,255,255,0.88)' : '#77757A'} style={{ marginTop: 2 }}>{b}</T>
              </div>
              <T size={40} w={700} color={on > 0.5 ? '#fff' : tone.mut} style={{ position: 'absolute', right: 30, top: 22 }}>{i + 1}</T>
            </div>
          );
        })}
      </div>
    </div>
  );
};

const Focus = ({ box, on }) => (
  <div style={{ position: 'absolute', left: box[0] - 10, top: box[1] - 10, width: box[2] + 20, height: box[3] + 20, border: `6px solid ${RED}`, opacity: on, transform: `scale(${1.08 - 0.08 * on})` }} />
);
const ChannelG = ({ at }) => {
  const t = useT();
  const L = [0, 1, 2, 3].map((i) => at(i, 0));
  const e = (i) => ease(t, L[i], 0.8, IO);
  const inn = ease(t, 0, 1);
  const type = (s, a, d) => Array.from(s).slice(0, Math.round(interpolate(t, [a, a + d], [0, 1], clamp) * Array.from(s).length)).join('');
  // camera: follow the part being talked about
  const camY = 0 + e(1) * 70 - e(2) * 150 - e(3) * 330;
  const zoom = 1.12 + 0.1 * Math.sin(Math.min(1, e(3)) * Math.PI);
  const on = (i) => ease(t, L[i] + 0.35, 0.4) * (1 - (i < 3 ? ease(t, L[i + 1], 0.3) : 0));
  const row = (label, i, k) => (
    <div key={k} style={{ marginTop: 22, opacity: ease(t, L[3] + 0.4 + i * 0.35, 0.6) }}>
      <T size={34} w={750} color={INK}>{label}</T>
      <div style={{ display: 'flex', gap: 14, marginTop: 8 }}>
        {[0, 1, 2].map((j) => (
          <div key={j} style={{ width: k === 1 ? 112 : 204, height: k === 1 ? 180 : 116, background: (i + j) % 3 === 0 ? RED : (i + j) % 3 === 1 ? INK : '#CFCBC3', display: 'flex', alignItems: 'center', justifyContent: 'center', transform: `scale(${ease(t, L[3] + 0.5 + i * 0.35 + j * 0.1, 0.6)})` }}>
            <Play size={38} color="#fff" fill="#fff" />
          </div>
        ))}
      </div>
    </div>
  );
  return (
    <div style={{ position: 'absolute', left: 0, right: 0, top: 230, height: 1200, overflow: 'hidden' }}>
      <div style={{ position: 'absolute', left: 190, top: 60, width: 700, height: 1420, transform: `translateY(${(1 - inn) * 1300 + camY}px) scale(${zoom})`, transformOrigin: '50% 12%', background: INK, borderRadius: 70, padding: 18, boxShadow: '0 50px 120px rgba(20,20,22,0.35)' }}>
        <div style={{ position: 'relative', width: '100%', height: '100%', background: '#fff', borderRadius: 54, overflow: 'hidden' }}>
          <div style={{ height: 250, background: '#DEDAD2', position: 'relative', overflow: 'hidden' }}>
            <div style={{ position: 'absolute', inset: 0, background: RED, transform: `scaleX(${ease(t, L[1] + 1.2, 0.9)})`, transformOrigin: 'left' }} />
            <div style={{ position: 'absolute', left: 250, top: 78, opacity: ease(t, L[1] + 1.7, 0.6) }}>
              <T size={52} w={800} color="#fff">नया गाना</T>
              <T size={40} w={600} color="#fff">15 जनवरी, शाम 6 बजे</T>
            </div>
          </div>
          <div style={{ position: 'absolute', left: 34, top: 170, width: 170, height: 170, borderRadius: '50%', background: '#C4BFB5', border: '8px solid #fff', overflow: 'hidden' }}>
            <svg viewBox="0 0 170 170" style={{ opacity: ease(t, L[1] + 0.3, 0.6), background: INK }}><circle cx="85" cy="66" r="32" fill="#fff" /><path d="M22 170 C22 118 52 106 85 106 C118 106 148 118 148 170 Z" fill="#fff" /></svg>
          </div>
          <div style={{ padding: '104px 34px 0' }}>
            <T size={60} w={800} color={INK} style={{ height: 72 }}>{type('आपका नाम', L[0] + 0.5, 1) || ' '}</T>
            <T size={36} w={500} color="#77757A" style={{ height: 46 }}>{type('@aapkanaam', L[0] + 1.5, 1)}</T>
            <div style={{ marginTop: 22, padding: '20px 24px 14px', background: PAPER, height: 178, boxSizing: 'border-box' }}>
              {['पंजाब से singer. दिल की बातें, देसी beats.', 'Booking: aap@email.com', 'Instagram: @aapkanaam'].map((s, i) => (
                <T key={i} size={31} w={i ? 650 : 500} color={i ? RED : INK} style={{ height: 46, whiteSpace: 'nowrap' }}>{type(s, L[2] + 0.3 + i * 1.1, 1)}</T>
              ))}
            </div>
            {row('Official videos', 0, 0)}
            {row('Shorts', 1, 1)}
            {row('Live', 2, 2)}
          </div>
          <Focus box={[34, 350, 420, 122]} on={on(0)} />
          <Focus box={[14, 14, 636, 330]} on={on(1)} />
          <Focus box={[34, 494, 596, 178]} on={on(2)} />
        </div>
      </div>
    </div>
  );
};

const Badge = ({ g, tone, at }) => {
  const t = useT();
  const b = at(1, 0);
  const p = ease(t, b, 0.7, Easing.out(Easing.back(2.2)));
  return (
    <div style={{ position: 'absolute', left: 72, right: 72, top: 270 }}>
      <Head text={'Official\n*Artist Channel*'} tone={tone} size={124} at={0.1} />
      <Up at={0.5} style={{ marginTop: 50, background: '#fff', padding: '44px 44px', display: 'flex', alignItems: 'center', gap: 36 }}>
        <div style={{ width: 170, height: 170, borderRadius: '50%', background: INK, overflow: 'hidden', flex: 'none' }}>
          <svg viewBox="0 0 170 170"><circle cx="85" cy="66" r="32" fill="#fff" /><path d="M22 170 C22 118 52 106 85 106 C118 106 148 118 148 170 Z" fill="#fff" /></svg>
        </div>
        <T size={76} w={800} color={INK}>आपका नाम</T>
        <div style={{ position: 'relative', width: 96, height: 96, borderRadius: '50%', background: RED, display: 'flex', alignItems: 'center', justifyContent: 'center', transform: `scale(${p})` }}>
          <div style={{ position: 'absolute', inset: -40 * ((t * 0.9) % 1), borderRadius: '50%', border: `4px solid ${RED}`, opacity: 1 - ((t * 0.9) % 1) }} />
          <Icon C={Music} size={54} color="#fff" at={b + 0.2} w={2.8} />
        </div>
      </Up>
      <div style={{ marginTop: 30 }}>
        {[0, 1, 2].map((i) => {
          const q = ease(t, at(1, 0.4) + i * 0.18, 0.8);
          return (
            <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 30, height: 128, borderBottom: `2px solid ${tone.line}`, opacity: q, transform: `translateX(${(1 - q) * (i % 2 ? -500 : 500)}px)` }}>
              <div style={{ width: 92, height: 92, background: [RED, INK, '#B9B4A9'][i], display: 'flex', alignItems: 'center', justifyContent: 'center' }}><Play size={38} color="#fff" fill="#fff" /></div>
              <T size={50} w={700} color={INK}>गाना {i + 1}</T>
              <div style={{ flex: 1, height: 8, background: tone.line }}><div style={{ height: 8, width: `${((t * 14 + i * 27) % 100) * q}%`, background: RED }} /></div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

const Daw = ({ g, at }) => {
  const t = useT();
  const m = ease(t, at(1, 0), 1.2, IO);
  const mix = ease(t, at(0, 0.4), 1.6, IO);
  const X0 = 270;
  const W = 740;
  const ph = (t * 105) % W;
  return (
    <div style={{ position: 'absolute', left: 0, right: 0, top: 290 }}>
      {g.tracks.map((name, i) => {
        const master = i === 3;
        const p = master ? m : ease(t, 0.1 + i * 0.12);
        const lvl = master ? 1 : [0.55 + 0.4 * mix, 1 - 0.35 * mix, 0.9 - 0.3 * mix][i];
        return (
          <div key={i} style={{ position: 'relative', height: 262, borderTop: '2px solid rgba(255,255,255,0.14)', background: master ? `rgba(225,29,42,${0.95 * m})` : 'transparent', opacity: p }}>
            <T size={50} w={750} color="#fff" style={{ position: 'absolute', left: 60, top: 62 }}>{name}</T>
            <div style={{ position: 'absolute', left: 60, top: 146, width: 150, height: 10, background: 'rgba(255,255,255,0.2)' }}>
              <div style={{ height: 10, width: `${lvl * 88}%`, background: master ? '#fff' : RED }} />
              <div style={{ position: 'absolute', left: `${lvl * 88 - 6}%`, top: -13, width: 14, height: 36, background: '#fff' }} />
            </div>
            <div style={{ position: 'absolute', left: X0, top: 0, bottom: 0, width: W, display: 'flex', alignItems: 'center', gap: 5 }}>
              {Array.from({ length: 53 }).map((_, k) => {
                const env = master ? 0.72 + 0.28 * rand(k) : i === 1 ? (k % 4 === 0 ? 1 : 0.25 + 0.2 * rand(k)) : i === 2 ? 0.45 + 0.4 * Math.sin(k * 0.45) ** 2 : 0.15 + 0.85 * rand(k + 7) * Math.abs(Math.sin(k * 0.21));
                const near = Math.max(0, 1 - Math.abs(k * 14 - ph) / 60);
                return <div key={k} style={{ width: 9, height: Math.max(6, 200 * env * lvl * (1 + near * 0.12)) * p, background: k * 14 < ph ? '#fff' : master ? 'rgba(255,255,255,0.5)' : 'rgba(255,255,255,0.32)' }} />;
              })}
            </div>
          </div>
        );
      })}
      <div style={{ position: 'absolute', left: X0 + ph, top: -24, width: 5, height: 1090, background: '#FF4350' }}>
        <div style={{ position: 'absolute', left: -13, top: -6, width: 31, height: 24, background: '#FF4350' }} />
      </div>
    </div>
  );
};

const Network = ({ g, at }) => {
  const t = useT();
  const C0 = [540, 800];
  const pts = g.nodes.map((_, i) => {
    const a = -Math.PI / 2 + (i * 2 * Math.PI) / g.nodes.length;
    return [540 + Math.cos(a) * 345, 800 + Math.sin(a) * 440];
  });
  const back = !g.icon && t > at(1, 0);
  const hub = ease(t, at(0, 0.25), 0.9);
  return (
    <>
      <svg width="1080" height="1920" style={{ position: 'absolute', inset: 0 }}>
        {pts.map(([x, y], i) => {
          const s = at(0, 0.5) + i * 0.13;
          const p = ease(t, s, 0.8, IO);
          return (
            <g key={i}>
              <line x1={C0[0]} y1={C0[1]} x2={C0[0] + (x - C0[0]) * p} y2={C0[1] + (y - C0[1]) * p} stroke={back ? '#FF4350' : 'rgba(255,255,255,0.4)'} strokeWidth="4" />
              {p >= 1 && [0, 0.5].map((o) => {
                let k = (t * 0.75 + o + i * 0.17) % 1;
                if (back) k = 1 - k;
                return <circle key={o} cx={C0[0] + (x - C0[0]) * k} cy={C0[1] + (y - C0[1]) * k} r={back ? 15 : 11} fill={back ? '#FF4350' : '#fff'} />;
              })}
            </g>
          );
        })}
      </svg>
      <div style={{ position: 'absolute', left: 540, top: 800, transform: `translate(-50%,-50%) scale(${0.55 + 0.45 * hub})` }}>
        <Vinyl size={380} t={t} icon={<Icon C={back ? IndianRupee : g.icon ? ICONS[g.icon] : Music} size={90} color="#fff" at={back ? at(1, 0) : 0.2} w={2.4} />} />
      </div>
      <div style={{ position: 'absolute', left: 540, top: 1008, transform: 'translate(-50%,0)', opacity: hub, background: RED, padding: '10px 26px 4px' }}><T size={42} w={750} color="#fff">{g.hub}</T></div>
      {pts.map(([x, y], i) => {
        const p = ease(t, at(0, 0.5) + i * 0.13 + 0.35, 0.7);
        return (
          <div key={i} style={{ position: 'absolute', left: x, top: y, transform: `translate(-50%,-50%) scale(${p})`, background: '#fff', padding: '26px 30px 16px', whiteSpace: 'nowrap' }}>
            <T size={42} w={750} color={INK}>{g.nodes[i]}</T>
          </div>
        );
      })}
    </>
  );
};

const Countdown = ({ g, tone, at }) => {
  const t = useT();
  const s = at(g.valueLine ?? 1, 0.25);
  const k = ease(t, s, 1.7, IO);
  const crowd = ease(t, at(0, 0.3), 1.8, IO);
  const from = g.show ? 0 : g.value === 7 ? 28 : 4000;
  const v = Math.round(from + (g.value - from) * k);
  const on = k > 0.5;
  const foot = g.value === 8000 ? ease(t, at(2, 0), 0.7) : 0;
  const frac = g.show ? crowd * (1 - 0.9 * k) : g.value === 7 ? v / 28 : v / 8000;
  const R = 400;
  return (
    <>
      <svg width="1080" height="1000" style={{ position: 'absolute', left: 0, top: 260 }}>
        <g transform="translate(540 470)">
          {Array.from({ length: 72 }).map((_, i) => {
            const a = (i / 72) * Math.PI * 2 - Math.PI / 2;
            const lit = i / 72 < frac * ease(t, 0.1, 1.2);
            const r1 = R - (i % 6 ? 26 : 48);
            return <line key={i} x1={Math.cos(a) * r1} y1={Math.sin(a) * r1} x2={Math.cos(a) * R} y2={Math.sin(a) * R} stroke={lit ? RED : 'rgba(20,20,22,0.16)'} strokeWidth="8" />;
          })}
        </g>
      </svg>
      <div style={{ position: 'absolute', left: 0, right: 0, top: 540, textAlign: 'center' }}>
        <T size={g.value === 7 ? 330 : 220} w={800} color={INK} style={{ lineHeight: 1, letterSpacing: -6, height: 290, display: 'flex', alignItems: 'center', justifyContent: 'center', fontVariantNumeric: 'tabular-nums' }}>{g.show ? (on ? g.show : Math.round(100 * crowd)) : v.toLocaleString('en-IN')}</T>
        <T size={68} w={700} color={RED}>{g.show && !on ? 'लोगों ने देखा' : g.unit}</T>
      </div>
      <div style={{ position: 'absolute', left: 60, right: 60, top: 1185, textAlign: 'center' }}>
        {foot > 0 ? (
          <div style={{ background: RED, padding: '28px 20px 18px', transform: `scaleX(${foot})` }}><T size={50} w={750} color="#fff">31 Jan 2027 तक नई terms accept करो</T></div>
        ) : (
          <T size={54} w={700} color={INK}>{on ? g.label : g.before ? g.before : g.value === 7 ? 'Distributor को गाना दो' : 'अभी का नियम, पूरे 1 साल में'}</T>
        )}
        <T size={34} w={500} color={tone.mut} style={{ marginTop: 18, opacity: ease(t, s + 0.6) }}>{g.source}</T>
      </div>
    </>
  );
};

const Timeline = ({ g, tone, at, n }) => {
  const t = useT();
  const idx = g.itemLines ?? g.rows.map((_, i) => i);
  const S = idx.map((l, i) => at(l, i && idx[i - 1] === l ? 0.5 : 0.02));
  const H = 264;
  const prog = S.reduce((a, s, i) => a + (i ? ease(t, s, 0.7, IO) : 0), 0);
  return (
    <div style={{ position: 'absolute', left: 72, right: 72, top: 300 }}>
      <div style={{ position: 'absolute', left: 44, top: 60, width: 8, height: H * (g.rows.length - 1), background: tone.line }} />
      <div style={{ position: 'absolute', left: 44, top: 60, width: 8, height: H * prog, background: RED }} />
      {g.rows.map(([a, b], i) => {
        const p = ease(t, S[i] + (i ? 0.3 : 0), 0.7);
        const on = p * (i + 1 < S.length ? 1 - ease(t, S[i + 1], 0.5) : 1);
        return (
          <div key={i} style={{ position: 'absolute', top: i * H, left: 0, right: 0 }}>
            <div style={{ position: 'absolute', left: 8, top: 24, width: 80, height: 80, borderRadius: '50%', background: p > 0.3 ? RED : PAPER, border: `8px solid ${p > 0.3 ? RED : '#C9C5BC'}`, boxSizing: 'border-box', transform: `scale(${1 + on * 0.2})`, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              {p > 0.3 && <Icon C={Check} size={46} color="#fff" at={S[i] + 0.4} w={4} />}
            </div>
            <div style={{ marginLeft: 140, height: 226, position: 'relative', overflow: 'hidden', background: '#fff', opacity: 0.35 + 0.65 * p, transform: `translateX(${(1 - p) * 60}px)` }}>
              <div style={{ position: 'absolute', inset: 0, background: INK, transform: `scaleX(${on})`, transformOrigin: 'left' }} />
              <div style={{ position: 'relative', padding: '38px 40px' }}>
                <T size={44} w={650} color={on > 0.5 ? '#FF6670' : RED}>{a}</T>
                <T size={64} w={800} color={on > 0.5 ? '#fff' : INK}>{b}</T>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
};

const ShortG = ({ g, tone, at }) => {
  const t = useT();
  const ic = [Mic, Headphones, BookOpen, Type];
  const s = at(0, 0.2);
  return (
    <>
      <div style={{ position: 'absolute', left: 72, top: 265 }}><Head text={'1 गाना, *10 Shorts*'} tone={tone} size={112} at={0.05} /></div>
      {Array.from({ length: 10 }).map((_, i) => {
        const p = ease(t, s + i * 0.09, 0.9);
        const c = i % 5;
        const r = Math.floor(i / 5);
        const x = 72 + c * 190;
        const y = 480 + r * 420;
        const k = (i * 3) % 4;
        const hl = t > at(1, 0) ? ease(t, at(1, 0.03 + [0, 0.13, 0.28, 0.6][k]), 0.5) : 0;
        const I = ic[k];
        const base = hl > 0.5 ? RED : i % 2 ? INK : '#fff';
        const fg = base === '#fff' ? INK : '#fff';
        return (
          <div key={i} style={{ position: 'absolute', left: 540 - 88 + (x - 452) * p, top: 700 + (y - 700) * p, width: 176, height: 390, background: base, transform: `rotate(${(1 - p) * (i - 5) * 5}deg) translateY(${Math.sin(t * 1.6 + i) * 6}px)`, boxShadow: '0 18px 40px rgba(20,20,22,0.16)', overflow: 'hidden', opacity: ease(t, 0.1, 0.4) }}>
            <div style={{ position: 'absolute', left: 0, right: 0, top: 84, display: 'flex', justifyContent: 'center' }}><Icon C={I} size={84} color={fg} at={s + i * 0.09 + 0.4} w={1.7} /></div>
            <T size={32} w={700} color={fg} style={{ position: 'absolute', left: 0, right: 0, top: 196, textAlign: 'center' }}>{g.tags[k]}</T>
            <div style={{ position: 'absolute', left: 18, right: 18, bottom: 36, display: 'flex', alignItems: 'flex-end', gap: 5, height: 60 }}>
              {Array.from({ length: 12 }).map((_, j) => <div key={j} style={{ flex: 1, height: 8 + 50 * Math.abs(Math.sin(t * 4 + j * 0.9 + i)), background: fg, opacity: 0.5 }} />)}
            </div>
            <div style={{ position: 'absolute', left: 0, bottom: 0, height: 9, width: `${(t * 22 + i * 13) % 100}%`, background: base === RED ? '#fff' : RED }} />
          </div>
        );
      })}
    </>
  );
};

const Ads = ({ at }) => {
  const t = useT();
  const a1 = at(1, 0);
  const a2 = at(2, 0);
  const Card = ({ i, title, icon, children }) => (
    <Up at={at(i, 0)} y={140} style={{ position: 'absolute', left: 72, right: 72, top: 280 + i * 372, height: 350, background: '#fff', overflow: 'hidden' }}>
      <div style={{ position: 'absolute', left: 0, top: 0, bottom: 0, width: 12, background: RED }} />
      <div style={{ position: 'absolute', left: 48, top: 30, display: 'flex', alignItems: 'center', gap: 20 }}><Icon C={icon} size={58} color={RED} at={at(i, 0) + 0.2} w={2.2} /><T size={52} w={800} color={INK}>{title}</T></div>
      {children}
    </Up>
  );
  const chip = (s, on, k) => (
    <div key={k} style={{ padding: '14px 28px 6px', background: on > 0.5 ? INK : PAPER, transform: `scale(${0.9 + 0.1 * on})` }}><T size={42} w={650} color={on > 0.5 ? '#fff' : '#9A968E'}>{s}</T></div>
  );
  const age = ease(t, a1 + 0.3, 1.2, IO);
  return (
    <>
      <Card i={0} title="जगह" icon={MapPin}>
        <div style={{ position: 'absolute', right: 130, top: 175, width: 0, height: 0 }}>
          {[0, 1, 2].map((k) => {
            const r = (t * 0.45 + k / 3) % 1;
            return <div key={k} style={{ position: 'absolute', width: r * 440, height: r * 440, left: -r * 220, top: -r * 220, borderRadius: '50%', border: `5px solid ${RED}`, opacity: 1 - r }} />;
          })}
          <div style={{ position: 'absolute', width: 34, height: 34, left: -17, top: -17, borderRadius: '50%', background: RED }} />
        </div>
        <div style={{ position: 'absolute', left: 48, top: 130, width: 600, display: 'flex', flexWrap: 'wrap', gap: 16 }}>
          {['पंजाब', 'Delhi', 'Haryana', 'Canada'].map((s, k) => chip(s, k === 3 ? 0 : ease(t, at(0, 0.3 + k * 0.17), 0.4), k))}
        </div>
      </Card>
      <Card i={1} title="Audience" icon={Users}>
        <div style={{ position: 'absolute', left: 48, right: 60, top: 150 }}>
          <div style={{ position: 'relative', height: 12, background: '#E3DFD7' }}>
            <div style={{ position: 'absolute', left: `${8 * age}%`, right: `${100 - (100 - 45 * age)}%`, top: 0, bottom: 0, background: RED }} />
            {[8 * age, 100 - 45 * age].map((l, k) => <div key={k} style={{ position: 'absolute', left: `calc(${l}% - 22px)`, top: -16, width: 44, height: 44, borderRadius: '50%', background: '#fff', border: `8px solid ${RED}`, boxSizing: 'border-box' }} />)}
          </div>
          <T size={38} w={600} color="#77757A" style={{ marginTop: 26 }}>उम्र 18-34</T>
          <div style={{ display: 'flex', gap: 16, marginTop: 8 }}>{['Punjabi', 'Hindi', 'मिलते singers'].map((s, k) => chip(s, ease(t, at(1, 0.3 + k * 0.2), 0.4), k))}</div>
        </div>
      </Card>
      <Card i={2} title="Budget test" icon={TrendingUp}>
        <div style={{ position: 'absolute', left: 48, right: 60, top: 118 }}>
          {[['Clip A', 34], ['Clip B', 88], ['Clip C', 22]].map(([s, v], k) => (
            <div key={k} style={{ display: 'flex', alignItems: 'center', gap: 24, height: 72 }}>
              <T size={40} w={700} color={INK} style={{ width: 120 }}>{s}</T>
              <div style={{ flex: 1, height: 40, background: PAPER }}><div style={{ height: 40, width: `${v * ease(t, a2 + 0.7, 2.4, IO)}%`, background: k === 1 ? RED : '#B9B4A9' }} /></div>
              <div style={{ width: 50 }}>{k === 1 && t > at(2, 0.7) && <Icon C={Check} size={50} color={RED} at={at(2, 0.7)} w={4} />}</div>
            </div>
          ))}
        </div>
      </Card>
    </>
  );
};

const Streams = ({ g, at }) => {
  const t = useT();
  const Y = [300, 540, 780];
  return (
    <>
      <svg width="1080" height="1920" style={{ position: 'absolute', inset: 0 }} fill="none">
        {Y.map((y, i) => {
          const s = at(i, 0.35);
          const bx = 1090 - i * 38;
          const ey = 1225 - i * 35;
          const d = `M 940 ${y + 104} C ${bx} ${y + 104}, ${bx} ${ey}, 640 ${ey}`;
          return (
            <g key={i}>
              <path d={d} stroke={RED} strokeWidth="9" pathLength="1" strokeDasharray="1" strokeDashoffset={1 - ease(t, s, 1, IO)} />
            </g>
          );
        })}
      </svg>
      {g.rows.map(([ic, s], i) => {
        const p = ease(t, at(i, 0), 0.8);
        const on = p * (i < 2 ? 1 - ease(t, at(i + 1, 0), 0.5) : 1);
        return (
          <div key={i} style={{ position: 'absolute', left: 72, top: Y[i], width: 868, height: 208, background: on > 0.5 ? INK : '#fff', transform: `translateX(${(1 - p) * -1100}px)`, display: 'flex', alignItems: 'center', gap: 40, padding: '0 44px', boxSizing: 'border-box' }}>
            <Icon name={ic} size={106} color={on > 0.5 ? '#FF4350' : RED} at={at(i, 0) + 0.3} w={1.8} />
            <T size={66} w={800} color={on > 0.5 ? '#fff' : INK}>{s}</T>
          </div>
        );
      })}
      <div style={{ position: 'absolute', left: 540, top: 1190, transform: `translate(-50%,-50%) scale(${1 + 0.13 * [0, 1, 2].reduce((a, i) => a + ease(t, at(i, 0.35) + 0.7, 0.6), 0)})`, width: 230, height: 230, borderRadius: '50%', background: RED, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <Icon name="IndianRupee" size={120} color="#fff" at={0.3} w={2.4} />
      </div>
    </>
  );
};

const Growth = ({ g, tone, at }) => {
  const t = useT();
  const a = at(0, 0.35);
  const b = at(1, 0.6);
  const k = interpolate(t, [a, b], [0, g.months], clamp);
  return (
    <>
      <div style={{ position: 'absolute', left: 72, top: 265 }}>
        <Head text="*Catalog* बनाओ" tone={tone} size={118} at={0.05} />
        <div style={{ display: 'flex', alignItems: 'baseline', gap: 20 }}><T size={150} w={800} color={RED} style={{ lineHeight: 1 }}>{Math.round(k)}</T><T size={62} w={700} color={INK}>गाने</T></div>
      </div>
      <div style={{ position: 'absolute', left: 72, right: 72, top: 700, height: 660, display: 'flex', alignItems: 'flex-end', gap: 12 }}>
        {Array.from({ length: g.months }).map((_, i) => {
          const p = ease(k, i, 1, (x) => x);
          return (
            <div key={i} style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 12 }}>
              <div style={{ transform: `scale(${p}) rotate(${t * 90}deg)`, width: 62, height: 62, borderRadius: '50%', background: `radial-gradient(circle, #fff 0 9%, ${RED} 10% 34%, ${INK} 35%)` }} />
              <div style={{ width: '100%', height: (50 + i * 40) * p, background: i === Math.ceil(k) - 1 ? RED : INK }} />
              <T size={32} w={600} color={tone.mut}>{i + 1}</T>
            </div>
          );
        })}
      </div>
    </>
  );
};

// ── season 2 scenes ─────────────────────────────────────────────────
const Funnel = ({ g, at }) => {
  const t = useT();
  const W = [936, 760, 584, 420]; // top and bottom widths of the three bands
  const S = [0, 1, 2].map((i) => at(i, 0));
  return (
    <>
      <svg width="1080" height="1920" style={{ position: 'absolute', inset: 0 }}>
        {g.rows.map((_, i) => {
          const p = ease(t, S[i], 0.8);
          const on = p * (i < 2 ? 1 - ease(t, S[i + 1], 0.5) : 1);
          const y = 290 + i * 348;
          const [a, b] = [W[i], W[i + 1]];
          return <polygon key={i} points={`${540 - a / 2},${y} ${540 + a / 2},${y} ${540 + b / 2},${y + 330} ${540 - b / 2},${y + 330}`} fill={on > 0.5 ? RED : i === 1 ? '#fff' : '#fff'} opacity={p} transform={`translate(0 ${(1 - p) * -160})`} />;
        })}
        {Array.from({ length: 26 }).map((_, i) => {
          const k = (t * 0.22 + i / 26) % 1;
          const y = 270 + k * 1090;
          const depth = Math.min(3, Math.max(0, (y - 290) / 348));
          const half = 468 - depth * 86;
          const side = i % 2 ? 1 : -1;
          const reach = [0, 1, 2].filter((j) => t > S[j] + 0.4).length * 348 + 290;
          const drop = i % 3 && depth > 1 ? Math.min(1, depth - 1) : 0; // most viewers fall away
          return <circle key={i} cx={540 + side * (half - 26 + drop * 140)} cy={y} r="9" fill={INK} opacity={y < reach ? 0.8 * (1 - drop) : 0} />;
        })}
      </svg>
      {g.rows.map(([ic, a, b], i) => {
        const p = ease(t, S[i] + 0.1, 0.7);
        const on = p * (i < 2 ? 1 - ease(t, S[i + 1], 0.5) : 1);
        return (
          <div key={i} style={{ position: 'absolute', left: 540 - W[i + 1] / 2, width: W[i + 1], top: 290 + i * 348, height: 330, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', opacity: p }}>
            <Icon name={ic} size={104} color={on > 0.5 ? '#fff' : RED} at={S[i] + 0.15} w={1.9} />
            <T size={68} w={800} color={on > 0.5 ? '#fff' : INK} style={{ marginTop: 14 }}>{a}</T>
            <T size={39} w={550} color={on > 0.5 ? '#fff' : '#77757A'} style={{ whiteSpace: 'nowrap' }}>{b}</T>
          </div>
        );
      })}
    </>
  );
};

const smooth = (pts) => pts.reduce((d, [x, y], i) => {
  if (!i) return `M ${x} ${y}`;
  const [px, py] = pts[i - 1];
  const m = (px + x) / 2;
  return `${d} C ${m} ${py}, ${m} ${y}, ${x} ${y}`;
}, '');
const Retention = ({ g, tone, at }) => {
  const t = useT();
  const X = (v) => 130 + v * 830;
  const Y = (v) => 1240 - v * 640;
  const mk = (a) => smooth(a.map(([x, y]) => [X(x), Y(y)]));
  const bad = mk([[0, 1], [0.1, 0.62], [0.22, 0.34], [0.45, 0.22], [1, 0.1]]);
  const good = mk([[0, 1], [0.12, 0.88], [0.35, 0.76], [0.65, 0.68], [1, 0.56]]);
  const read = mk([[0, 1], [0.14, 0.86], [0.27, 0.8], [0.37, 0.46], [0.6, 0.42], [0.72, 0.66], [0.84, 0.4], [1, 0.34]]);
  const p1 = ease(t, at(0, 0.12), 2.2, IO);
  const p2 = ease(t, at(1, 0.1), 2, IO);
  const line = (d, p, color, w = 13) => <path d={d} fill="none" stroke={color} strokeWidth={w} strokeLinecap="round" pathLength="1" strokeDasharray="1" strokeDashoffset={1 - p} opacity={p > 0.002 ? 1 : 0} />;
  const Tag = ({ x, y, s, a, color }) => {
    const p = ease(t, a, 0.5);
    return <div style={{ position: 'absolute', left: x, top: y, background: color, padding: '14px 26px 6px', opacity: p, transform: `translate(-50%, ${(1 - p) * 30}px)`, whiteSpace: 'nowrap' }}><T size={44} w={750} color="#fff">{s}</T></div>;
  };
  const Dot = ({ v, a, color }) => {
    const p = ease(t, a, 0.5);
    const r = (t * 0.9) % 1;
    return <g opacity={p}><circle cx={X(v[0])} cy={Y(v[1])} r={20 + r * 50} fill="none" stroke={color} strokeWidth="5" opacity={1 - r} /><circle cx={X(v[0])} cy={Y(v[1])} r="20" fill={color} /></g>;
  };
  return (
    <>
      <div style={{ position: 'absolute', left: 72, top: 265 }}><Head text={g.read ? 'Retention *graph*' : 'कितने लोग *रुके?*'} tone={tone} size={112} at={0.05} /></div>
      <div style={{ position: 'absolute', left: 72, right: 72, top: 520, height: 840, background: '#fff', transform: `translateY(${(1 - ease(t, 0.1, 0.9)) * 300}px)`, opacity: ease(t, 0.1, 0.4) }} />
      <svg width="1080" height="1920" style={{ position: 'absolute', inset: 0 }}>
        {[0, 0.25, 0.5, 0.75, 1].map((v, i) => <line key={v} x1={X(0)} x2={X(0) + 830 * ease(t, 0.3 + i * 0.07, 0.8)} y1={Y(v)} y2={Y(v)} stroke="rgba(20,20,22,0.12)" strokeWidth="3" />)}
        {g.read ? (
          <>
            <path d={`${read} L ${X(1)} ${Y(0)} L ${X(0)} ${Y(0)} Z`} fill={RED} opacity={0.1 * p1} />
            {line(read, p1, INK)}
            <Dot v={[0.37, 0.46]} a={at(0, 0.5)} color={RED} />
            <Dot v={[0.72, 0.66]} a={at(1, 0.15)} color={INK} />
          </>
        ) : (
          <>
            {line(bad, p1, p2 > 0 ? '#B9B4A9' : INK)}
            <path d={`${good} L ${X(1)} ${Y(0)} L ${X(0)} ${Y(0)} Z`} fill={RED} opacity={0.12 * p2} />
            {line(good, p2, RED, 16)}
          </>
        )}
      </svg>
      <T size={34} w={600} color="#77757A" style={{ position: 'absolute', left: 130, top: 1272 }}>गाने की शुरुआत</T>
      <T size={34} w={600} color="#77757A" style={{ position: 'absolute', right: 120, top: 1272 }}>आख़िर (उदाहरण)</T>
      {g.read ? (
        <>
          <Tag x={X(0.33)} y={Y(0.46) + 70} s="यहाँ बोर हुए" a={at(0, 0.6)} color={RED} />
          <Tag x={X(0.74)} y={Y(0.66) - 130} s="यही Short बनाओ" a={at(1, 0.6)} color={INK} />
        </>
      ) : (
        <>
          <Tag x={X(0.42)} y={Y(0.22) - 110} s={g.a} a={at(0, 0.5)} color={INK} />
          <Tag x={X(0.7)} y={Y(0.68) - 115} s={g.b} a={at(1, 0.45)} color={RED} />
        </>
      )}
    </>
  );
};

const Week = ({ g, tone, at }) => {
  const t = useT();
  const S = [0.28, 0.52, 0.8].map((f) => at(0, f)).concat([0, 0.22, 0.42, 0.7].map((f) => at(1, f)));
  return (
    <>
      <div style={{ position: 'absolute', left: 72, top: 265 }}><Head text="हफ़्ते का *calendar*" tone={tone} size={112} at={0.05} /></div>
      {g.days.map(([d, s, ic], i) => {
        const last = i === 6;
        const x = last ? 72 : 72 + (i % 3) * 316;
        const y = 500 + Math.floor(i / 3) * 300;
        const q = ease(t, 0.15 + i * 0.05, 0.7);
        const p = ease(t, S[i], 0.6);
        const on = p * (i < 6 ? 1 - 0.0 * ease(t, S[i + 1], 0.4) : 1);
        const col = i % 2 ? INK : RED;
        return (
          <div key={i} style={{ position: 'absolute', left: x, top: y, width: last ? 936 : 304, height: last ? 250 : 286, background: '#fff', overflow: 'hidden', opacity: q, transform: `translateY(${(1 - q) * 80}px)` }}>
            <div style={{ position: 'absolute', inset: 0, background: col, transform: `scaleY(${on})`, transformOrigin: 'bottom' }} />
            <T size={38} w={700} color={on > 0.5 ? '#fff' : '#9A968E'} style={{ position: 'absolute', left: 24, top: 20 }}>{d}</T>
            <div style={{ position: 'absolute', inset: 0, paddingTop: last ? 0 : 46, display: 'flex', flexDirection: last ? 'row' : 'column', gap: last ? 34 : 8, alignItems: 'center', justifyContent: 'center', opacity: p, transform: `scale(${0.8 + 0.2 * p})` }}>
              <Icon name={ic} size={last ? 110 : 96} color="#fff" at={S[i] + 0.1} w={1.8} />
              <T size={last ? 74 : 54} w={800} color="#fff">{s}</T>
            </div>
          </div>
        );
      })}
    </>
  );
};

const AdPlayer = ({ at }) => {
  const t = useT();
  const v = at(1, 0);
  const f = ease(t, at(2, 0), 0.9, IO);
  const sec = t < v ? Math.min(9, t * 1.15) : interpolate(t, [v, at(1, 0.42)], [9, 30], clamp);
  const counted = ease(t, at(1, 0.42), 0.5, Easing.out(Easing.back(2)));
  const skip = Math.max(0, 5 - Math.floor(sec));
  const bars = (n, h, col) => Array.from({ length: n }).map((_, i) => <div key={i} style={{ width: 16, height: h * (0.25 + 0.75 * Math.abs(Math.sin(t * 3 + i * 0.8))), background: col }} />);
  return (
    <>
      <div style={{ position: 'absolute', left: 72, right: 72, top: 280, transform: `translateX(${-f * 1100}px)` }}>
        <Head text={'Skippable *ad*'} tone={TONES.paper} size={118} at={0.05} />
        <div style={{ position: 'relative', marginTop: 40, height: 526, background: INK, overflow: 'hidden' }}>
          <div style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 12 }}>{bars(24, 260, 'rgba(255,255,255,0.22)')}</div>
          <div style={{ position: 'absolute', left: 36, top: 32 }}><T size={56} w={800} color="#fff">आपका गाना</T><T size={36} w={500} color="rgba(255,255,255,0.75)">Official Video</T></div>
          <div style={{ position: 'absolute', left: 36, bottom: 44, background: '#fff', padding: '8px 18px 2px' }}><T size={34} w={750} color={INK}>Ad</T></div>
          <div style={{ position: 'absolute', right: 0, bottom: 44, background: skip ? 'rgba(0,0,0,0.75)' : '#fff', padding: '22px 34px 14px', border: '2px solid rgba(255,255,255,0.5)' }}>
            <T size={42} w={700} color={skip ? '#fff' : INK}>{skip ? `Skip: ${skip}` : 'Skip ad ▸'}</T>
          </div>
          <div style={{ position: 'absolute', left: 0, bottom: 0, height: 14, width: `${(sec / 30) * 100}%`, background: RED }} />
        </div>
        <div style={{ position: 'relative', marginTop: 40, height: 200, background: '#fff', display: 'flex', alignItems: 'center', padding: '0 40px', justifyContent: 'space-between' }}>
          <div style={{ display: 'flex', alignItems: 'baseline', gap: 14 }}><T size={128} w={800} color={RED} style={{ lineHeight: 1, fontVariantNumeric: 'tabular-nums' }}>{Math.floor(sec)}</T><T size={50} w={650} color={INK}>सेकंड</T></div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 18, background: INK, padding: '20px 34px 14px', transform: `scale(${counted})` }}><Icon C={Check} size={54} color="#fff" at={at(1, 0.42)} w={3.6} /><T size={50} w={750} color="#fff">1 view</T></div>
        </div>
      </div>
      <div style={{ position: 'absolute', left: 72, right: 72, top: 280, transform: `translateX(${(1 - f) * 1100}px)` }}>
        <Head text={'In-feed *ad*'} tone={TONES.paper} size={118} at={at(2, 0)} />
        <div style={{ marginTop: 40, height: 104, background: '#fff', border: `4px solid ${INK}`, display: 'flex', alignItems: 'center', gap: 22, padding: '0 28px', boxSizing: 'border-box' }}><Icon C={Search} size={48} color={RED} at={0} w={2.6} /><T size={46} w={650} color={INK}>new punjabi song</T></div>
        {[0, 1, 2].map((i) => {
          const p = ease(t, at(2, 0.15) + i * 0.14, 0.7);
          const h = i === 0 ? ease(t, at(2, 0.55), 0.5) : 0;
          return (
            <div key={i} style={{ marginTop: 24, height: 236, background: h > 0.5 ? RED : '#fff', display: 'flex', alignItems: 'center', gap: 34, padding: '0 24px', opacity: p, transform: `translateY(${(1 - p) * 120}px) scale(${1 + 0.02 * h})` }}>
              <div style={{ width: 320, height: 186, flex: 'none', background: i ? '#CFCBC3' : INK, display: 'flex', alignItems: 'center', justifyContent: 'center' }}><Play size={70} color="#fff" fill="#fff" /></div>
              {i ? (
                <div style={{ flex: 1 }}><div style={{ height: 26, width: '90%', background: '#E3DFD7' }} /><div style={{ height: 26, width: '60%', background: '#E3DFD7', marginTop: 20 }} /></div>
              ) : (
                <div><T size={56} w={800} color={h > 0.5 ? '#fff' : INK}>आपका गाना</T><div style={{ display: 'inline-block', background: h > 0.5 ? '#fff' : INK, padding: '6px 16px 0', marginTop: 10 }}><T size={32} w={700} color={h > 0.5 ? RED : '#fff'}>Sponsored</T></div></div>
              )}
            </div>
          );
        })}
      </div>
    </>
  );
};

const Stage = ({ g, at }) => {
  const t = useT();
  const L = ease(t, 0.2, 1.2);
  const S = [0, 0.13, 0.24, 0.36].map((f) => at(1, f));
  const beam = (x, k) => {
    const sway = Math.sin(t * 1.1 + k * 2) * 90;
    return <polygon key={k} points={`${x - 14},270 ${x + 14},270 ${540 + sway + 210},1010 ${540 + sway - 210},1010`} fill={k === 1 ? '#fff' : '#FF4350'} opacity={0.16 * L} />;
  };
  return (
    <>
      <svg width="1080" height="1920" style={{ position: 'absolute', inset: 0 }}>
        {[190, 540, 890].map(beam)}
        <rect x="72" y="256" width="936" height="16" fill="rgba(255,255,255,0.35)" />
        {[190, 540, 890].map((x) => <rect key={x} x={x - 32} y="250" width="64" height="46" fill="#fff" />)}
        <g transform={`translate(540 ${760 + (1 - L) * 200})`} opacity={L}>
          <circle cx="0" cy="-130" r="58" fill="#fff" />
          <path d="M-112 250 C-112 20 -70 -50 0 -50 C70 -50 112 20 112 250 Z" fill="#fff" />
          <path d="M96 20 L150 -60 L70 -112" stroke="#fff" strokeWidth="34" strokeLinecap="round" strokeLinejoin="round" fill="none" />
          <circle cx="52" cy="-108" r="22" fill={RED} />
        </g>
        <rect x={540 - 468 * L} y="1008" width={936 * L} height="22" fill={RED} />
        {Array.from({ length: 22 }).map((_, i) => {
          const row = i % 2;
          const grow = ease(t, i < 8 ? 0.6 + i * 0.05 : at(1, 0.4) + (i - 8) * 0.07, 0.7);
          return <g key={i} transform={`translate(${72 + ((i * 7) % 22) * 44} ${1290 + row * 34 - Math.abs(Math.sin(t * 4 + i)) * 14 + (1 - grow) * 50})`} opacity={grow}><circle r="27" cy="-46" fill={row ? '#5a5a60' : '#3c3c41'} /><path d="M-42 62 C-42 0 -26 -14 0 -14 C26 -14 42 0 42 62 Z" fill={row ? '#5a5a60' : '#3c3c41'} /></g>;
        })}
      </svg>
      <div style={{ position: 'absolute', left: 72, right: 72, top: 1068, display: 'flex', justifyContent: 'center', gap: 18 }}>
        {g.places.map((s, i) => {
          const p = ease(t, S[i], 0.5);
          return <div key={i} style={{ background: '#fff', padding: '18px 34px 10px', opacity: p, transform: `translateY(${(1 - p) * 60}px)` }}><T size={50} w={750} color={INK}>{s}</T></div>;
        })}
      </div>
    </>
  );
};

const Chat = ({ g, at }) => {
  const t = useT();
  const S = [0.36, 0.52, 0.78].map((f) => at(0, f));
  const l = at(1, 0.45);
  const r = at(1, 0.85);
  const bubble = (s, a, mine, k, tick) => {
    const p = ease(t, a, 0.6);
    return (
      <div key={k} style={{ display: 'flex', justifyContent: mine ? 'flex-end' : 'flex-start', marginTop: 24, height: 118 * p, opacity: p, transform: `translateY(${(1 - p) * 50}px)` }}>
        <div style={{ background: mine ? RED : '#fff', border: mine ? 'none' : `3px solid ${INK}`, padding: '26px 30px 16px', height: 'fit-content', display: 'flex', gap: 18, alignItems: 'center' }}><T size={46} w={650} color={mine ? '#fff' : INK} style={{ whiteSpace: 'nowrap' }}>{s}</T>{tick && <Icon C={Check} size={36} color="#fff" at={a + 0.3} w={3.4} />}</div>
      </div>
    );
  };
  return (
    <div style={{ position: 'absolute', left: 72, right: 72, top: 290, height: 1070, background: '#fff', overflow: 'hidden', transform: `translateY(${(1 - ease(t, 0.05, 1)) * 1100}px)` }}>
      <div style={{ height: 156, background: INK, display: 'flex', alignItems: 'center', gap: 28, padding: '0 36px' }}>
        <div style={{ width: 92, height: 92, borderRadius: '50%', background: RED, display: 'flex', alignItems: 'center', justifyContent: 'center' }}><Icon name={g.icon ?? 'Ticket'} size={52} color="#fff" at={0.4} /></div>
        <T size={56} w={800} color="#fff">{g.who ?? 'Show Organizer'}</T>
      </div>
      <div style={{ position: 'absolute', left: 0, right: 0, top: 156, bottom: 0, background: '#EAE6DE' }} />
      <div style={{ position: 'relative', padding: '16px 34px' }}>
        {g.msgs.map((s, i) => bubble(s, S[i], true, i, true))}
        <div style={{ textAlign: 'center', marginTop: 34, opacity: ease(t, at(1, 0.2), 0.5) }}><span style={{ display: 'inline-block', background: INK, padding: '10px 28px 2px' }}><T size={36} w={650} color="#fff">{g.gap ?? '3 दिन बाद'}</T></span></div>
        {g.replyFirst ? bubble(g.replyFirst, at(1, 0.3), false, 'f') : null}
        {bubble(g.later, g.replyFirst ? at(1, 0.6) : l, true, 'l', true)}
        {g.replyFirst ? null : bubble(g.reply, r, false, 'r')}
      </div>
    </div>
  );
};

// ── season 3 scenes ─────────────────────────────────────────────────
const Layers = ({ g, at }) => {
  const t = useT();
  const a = ease(t, at(0, 0.3), 1, IO);
  const b = ease(t, at(1, 0), 1, IO);
  const Slab = ({ i, p, children }) => {
    const [ic, h, s] = g.rows[i];
    const y = i ? 300 + 545 * a : 300;
    const dim = i ? 0 : b;
    return (
      <div style={{ position: 'absolute', left: 72, right: 72, top: y, height: 510, background: i ? INK : RED, overflow: 'hidden', transform: `translateX(${i ? 24 * (1 - a) : 0}px) scale(${1 - 0.03 * dim})`, boxShadow: '0 30px 70px rgba(20,20,22,0.22)' }}>
        <div style={{ position: 'absolute', left: 48, top: 44, display: 'flex', alignItems: 'center', gap: 36, opacity: p, transform: `translateX(${(1 - p) * -80}px)` }}>
          <Icon name={ic} size={130} color="#fff" at={at(i, i ? 0.05 : 0.35)} w={1.7} />
          <div><T size={76} w={800} color="#fff">{h}</T><T size={46} w={550} color="rgba(255,255,255,0.82)">{s}</T></div>
        </div>
        {children}
      </div>
    );
  };
  return (
    <>
      <Slab i={1} p={b}>
        <div style={{ position: 'absolute', left: 48, right: 48, bottom: 48 }}>
          {[78, 92, 64].map((w, k) => <div key={k} style={{ height: 18, marginTop: 28, width: `${w * ease(t, at(1, 0.15) + k * 0.3, 1.1, IO)}%`, background: k === 1 ? '#FF4350' : 'rgba(255,255,255,0.4)' }} />)}
        </div>
      </Slab>
      <Slab i={0} p={a}>
        <div style={{ position: 'absolute', left: 48, right: 48, bottom: 40, height: 210, display: 'flex', alignItems: 'center', gap: 9 }}>
          {Array.from({ length: 48 }).map((_, k) => <div key={k} style={{ flex: 1, height: 16 + 180 * rand(k) * Math.abs(Math.sin(t * 2.2 + k * 0.5)), background: '#fff', opacity: k / 48 < (t * 0.12) % 1 ? 1 : 0.45 }} />)}
        </div>
        <div style={{ position: 'absolute', left: 48, top: 70, opacity: 1 - Math.min(1, a * 2) }}><T size={96} w={800} color="#fff">आपका गाना</T></div>
      </Slab>
    </>
  );
};

const ClaimG = ({ at }) => {
  const t = useT();
  const find = ease(t, at(0, 0.45), 0.8, IO);
  const cut = ease(t, at(1, 0.4), 1, IO);
  const gone = ease(t, at(2, 0), 0.5);
  const c = cut * (1 - gone);
  const lic = ease(t, at(2, 0.3), 0.7);
  const go = ease(t, at(2, 0.7), 0.5, Easing.out(Easing.back(2)));
  const W = 840;
  const [x1, x2] = [0.42 * W, 0.66 * W];
  const seg = (x, w, col, k) => <div key={k} style={{ position: 'absolute', left: x, top: 0, height: 96, width: Math.max(0, w), background: col, display: 'flex', alignItems: 'center', gap: 5, overflow: 'hidden', padding: '0 6px', boxSizing: 'border-box' }}>{Array.from({ length: Math.floor(w / 14) }).map((_, i) => <div key={i} style={{ width: 9, flex: 'none', height: 14 + 60 * rand(i + k * 31), background: 'rgba(255,255,255,0.55)' }} />)}</div>;
  return (
    <>
      <div style={{ position: 'absolute', left: 72, right: 72, top: 280, height: 500, background: INK, transform: `translateY(${(1 - ease(t, 0.05, 0.9)) * -400}px)`, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <div style={{ width: 170, height: 170, borderRadius: '50%', background: RED, display: 'flex', alignItems: 'center', justifyContent: 'center' }}><Play size={78} color="#fff" fill="#fff" /></div>
        <T size={48} w={750} color="#fff" style={{ position: 'absolute', left: 36, top: 28 }}>आपकी video</T>
        <div style={{ position: 'absolute', right: 30, top: 30, background: '#fff', padding: '10px 24px 2px', opacity: ease(t, 0.5, 0.4) }}><T size={38} w={750} color={RED}>Copyright claim</T></div>
      </div>
      <div style={{ position: 'absolute', left: 72, right: 72, top: 810, height: 190, background: '#fff', opacity: ease(t, 0.3, 0.5) }}>
        <div style={{ position: 'absolute', left: 48, top: 47, width: W, height: 96 }}>
          {seg(0, x1, '#9A968E', 1)}
          {seg(x1, (x2 - x1) * (1 - c), find > 0.4 ? RED : '#9A968E', 2)}
          {seg(x2 - (x2 - x1) * c, W - x2, '#9A968E', 3)}
          <div style={{ position: 'absolute', left: x1 - 8, top: -14, width: (x2 - x1) * (1 - c) + 16, height: 124, border: `6px solid ${INK}`, boxSizing: 'border-box', opacity: find * (1 - c), transform: `scale(${1.2 - 0.2 * find})` }} />
          <div style={{ position: 'absolute', left: x1 - 34, top: 12, opacity: ease(t, at(1, 0.15), 0.4) * (1 - gone) }}><div style={{ background: INK, padding: 10, display: 'flex' }}><Icon C={Scissors} size={56} color="#fff" at={at(1, 0.15)} /></div></div>
        </div>
      </div>
      {[['Search', 'हिस्सा देखो', 0], ['Scissors', 'काटो या बदलो', 1], ['FileCheck', 'Dispute करो', 2]].map(([ic, s, i]) => {
        const p = ease(t, at(i, 0.12), 0.6);
        const on = p * (i < 2 ? 1 - ease(t, at(i + 1, 0), 0.4) : 1);
        return (
          <div key={i} style={{ position: 'absolute', left: 72 + i * 317, top: 1030, width: 302, height: 330, background: on > 0.5 ? RED : '#fff', opacity: 0.3 + 0.7 * p, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 22, transform: `translateY(${(1 - p) * 50}px)` }}>
            <Icon name={ic} size={120} color={on > 0.5 ? '#fff' : RED} at={at(i, 0.15)} w={1.8} />
            <T size={40} w={750} color={on > 0.5 ? '#fff' : INK} style={{ textAlign: 'center', whiteSpace: 'nowrap' }}>{s}</T>
          </div>
        );
      })}
      <div style={{ position: 'absolute', left: 212, top: 645, display: 'flex', gap: 24, opacity: lic }}>
        <div style={{ background: '#fff', padding: '22px 30px 12px', display: 'flex', gap: 16, alignItems: 'center' }}><Icon C={Check} size={46} color={RED} at={at(2, 0.4)} w={4} /><T size={46} w={750} color={INK}>License है</T></div>
        <div style={{ background: RED, padding: '22px 40px 12px', transform: `scale(${go})` }}><T size={46} w={750} color="#fff">Dispute</T></div>
      </div>
    </>
  );
};

const Blank = ({ g, tone, at }) => {
  const t = useT();
  return (
    <div style={{ position: 'absolute', left: 72, right: 72, top: 270 }}>
      <Head text={g.title} tone={tone} size={112} at={0.05} />
      {g.rows.map(([q, a], i) => {
        const p = ease(t, at(i, i ? 0.05 : 0.3), 0.7);
        const st = ease(t, at(i, i ? 0.55 : 0.7), 0.35, Easing.in(Easing.quad));
        return (
          <div key={i} style={{ position: 'relative', marginTop: 34, height: 380, background: '#fff', padding: '40px 48px', boxSizing: 'border-box', opacity: p, transform: `translateY(${(1 - p) * 90}px)`, overflow: 'hidden' }}>
            <T size={58} w={750} color={INK}>{q}</T>
            <div style={{ position: 'absolute', left: 48, right: 48, bottom: 74, borderBottom: '6px dashed #B9B4A9' }} />
            <div style={{ position: 'absolute', left: 48, bottom: 92, display: 'flex', alignItems: 'center', transform: `scale(${2.2 - 1.2 * st}) rotate(${-4 * st}deg)`, opacity: st, transformOrigin: '20% 60%', background: RED, padding: '18px 40px 4px' }}><T size={104} w={800} color="#fff" style={{ whiteSpace: 'nowrap', lineHeight: 1.12 }}>{a}</T></div>
          </div>
        );
      })}
      <T size={36} w={550} color={tone.mut} style={{ marginTop: 24, opacity: ease(t, at(0, 0.8), 0.5) }}>{g.source}</T>
    </div>
  );
};

const Donut = ({ g, tone, at }) => {
  const t = useT();
  const S = [at(0, 0.4), at(0, 0.75), at(1, 0.02), at(1, 0.45)];
  const col = [RED, INK, '#8E1620', '#B9B4A9'];
  const R = 270;
  const C = 2 * Math.PI * R;
  const cur = S.reduce((m, s, i) => (t >= s ? i : m), 0);
  let off = 0;
  return (
    <>
      <div style={{ position: 'absolute', left: 72, top: 265 }}><Head text="गाने का *budget*" tone={tone} size={112} at={0.05} /></div>
      <svg width="1080" height="760" style={{ position: 'absolute', left: 0, top: 440 }}>
        <g transform="translate(540 350) rotate(-90)">
          <circle r={R} fill="none" stroke="rgba(20,20,22,0.10)" strokeWidth="104" />
          {g.rows.map(([, v], i) => {
            const p = ease(t, S[i], 0.9, IO);
            const o = off;
            off += v / 100;
            return <circle key={i} r={R} fill="none" stroke={col[i]} strokeWidth={cur === i ? 124 : 104} strokeDasharray={`${Math.max(0, (v / 100) * p * C - 8)} ${C}`} strokeDashoffset={-o * C} opacity={p > 0 ? 1 : 0} />;
          })}
        </g>
      </svg>
      <div style={{ position: 'absolute', left: 340, width: 400, top: 700, textAlign: 'center', opacity: ease(t, S[0], 0.4) }}>
        <T size={130} w={800} color={INK} style={{ lineHeight: 1 }}>{Math.round(g.rows[cur][1] * ease(t, S[cur], 0.7))}%</T>
        <T size={50} w={700} color={RED}>{g.rows[cur][0]}</T>
      </div>
      <div style={{ position: 'absolute', left: 72, right: 72, top: 1150, display: 'flex', flexWrap: 'wrap', gap: 16 }}>
        {g.rows.map(([s, v], i) => {
          const p = ease(t, S[i], 0.5);
          return <div key={i} style={{ width: 460, height: 90, background: '#fff', display: 'flex', alignItems: 'center', gap: 20, padding: '0 26px', boxSizing: 'border-box', opacity: 0.25 + 0.75 * p }}><div style={{ width: 34, height: 34, background: col[i] }} /><T size={44} w={700} color={INK} style={{ flex: 1 }}>{s}</T><T size={44} w={800} color={INK}>{v}%</T></div>;
        })}
      </div>
      <T size={32} w={550} color={tone.mut} style={{ position: 'absolute', left: 0, right: 0, top: 1362, textAlign: 'center' }}>उदाहरण</T>
    </>
  );
};

const Ledger = ({ g, tone, at }) => {
  const t = useT();
  const colm = (title, rows, k) => {
    const s0 = at(0, k ? 0.7 : 0.45);
    const p = ease(t, s0, 0.8);
    return (
      <div style={{ position: 'absolute', left: k ? 548 : 72, top: 500, width: 460, height: 850, background: k ? RED : '#fff', transform: `translateY(${(1 - p) * 900}px)`, padding: '36px 38px', boxSizing: 'border-box' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}><T size={70} w={800} color={k ? '#fff' : INK}>{title}</T><Icon C={IndianRupee} size={64} color={k ? '#fff' : RED} at={s0 + 0.3} w={2.6} /></div>
        {rows.map((r, i) => {
          const q = k ? ease(t, at(1, [0, 0.12, 0.2][i]), 0.6) : ease(t, s0 + 0.4 + i * 0.2, 0.6);
          return (
            <div key={i} style={{ height: 212, borderTop: `3px solid ${k ? 'rgba(255,255,255,0.35)' : 'rgba(20,20,22,0.13)'}`, marginTop: i ? 0 : 18, paddingTop: 40, boxSizing: 'border-box', opacity: 0.25 + 0.75 * q }}>
              <T size={52} w={700} color={k ? '#fff' : INK}>{r}</T>
              <div style={{ marginTop: 18, height: 24, background: k ? 'rgba(255,255,255,0.25)' : '#E9E5DD' }}><div style={{ height: 24, width: `${(k ? [34, 88, 58] : [60, 82, 48])[i] * q}%`, background: k ? '#fff' : INK }} /></div>
            </div>
          );
        })}
      </div>
    );
  };
  return (
    <>
      <div style={{ position: 'absolute', left: 72, top: 265 }}><Head text="हर गाने का *हिसाब*" tone={tone} size={112} at={0.05} /></div>
      {colm('खर्चा', g.out, 0)}{colm('कमाई', g.inn, 1)}
    </>
  );
};

// ── season 4 scenes ─────────────────────────────────────────────────
const typed = (s, k) => Array.from(s).slice(0, Math.round(Math.max(0, Math.min(1, k)) * Array.from(s).length)).join('');
const Prompt = ({ g, at }) => {
  const t = useT();
  const a0 = at(0, 0.2);
  const a1 = at(1, 0.12);
  const a2 = at(2, 0.1);
  const flip = ease(t, at(1, 0), 0.6);
  const total = g.good.length;
  const k = (t - a1) / Math.max(0.1, at(1, 0.95) - a1);
  return (
    <>
      <div style={{ position: 'absolute', left: 72, right: 72, top: 280, height: 250, background: '#fff', borderLeft: `14px solid ${INK}`, boxSizing: 'border-box', padding: '34px 40px', opacity: 1 - 0.55 * flip }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 20 }}><Icon C={X} size={54} color={INK} at={0.3} w={3.6} /><T size={46} w={700} color="#77757A">गलत तरीका</T></div>
        <T size={62} w={750} color={INK} style={{ marginTop: 22 }}>{typed(g.bad, (t - a0) / 1.4)}<span style={{ color: RED, opacity: flip < 0.1 && t % 0.8 < 0.45 ? 1 : 0 }}>|</span></T>
        <div style={{ position: 'absolute', left: 40, bottom: 58, height: 6, width: `${ease(t, at(0, 0.65), 0.7, IO) * 62}%`, background: RED }} />
      </div>
      <div style={{ position: 'absolute', left: 72, right: 72, top: 560, height: 430, background: '#fff', borderLeft: `14px solid ${RED}`, boxSizing: 'border-box', padding: '34px 40px', opacity: flip, transform: `translateY(${(1 - flip) * 120}px)` }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 20 }}><Icon C={Check} size={54} color={RED} at={at(1, 0)} w={3.6} /><T size={46} w={700} color={RED}>सही तरीका</T></div>
        {g.good.map((s, i) => {
          const last = i === total - 1;
          return <T key={i} size={last ? 54 : 58} w={750} color={last ? RED : INK} style={{ marginTop: i ? 8 : 24, height: 74, whiteSpace: 'nowrap' }}>{typed(s, last ? (t - a2) / 1.5 : k * (total - 1) - i)}</T>;
        })}
      </div>
      <div style={{ position: 'absolute', left: 72, right: 72, top: 1024, display: 'flex', flexWrap: 'wrap', gap: 18 }}>
        {g.out.map((s, i) => {
          const p = ease(t, at(2, 0.42 + i * 0.13), 0.6);
          return <div key={i} style={{ width: 459, height: 156, background: i % 3 ? INK : RED, display: 'flex', alignItems: 'center', justifyContent: 'center', opacity: p, transform: `translateY(${(1 - p) * 90}px) scale(${0.9 + 0.1 * p})` }}><T size={48} w={750} color="#fff" style={{ whiteSpace: 'nowrap' }}>{s}</T></div>;
        })}
      </div>
    </>
  );
};

const Room = ({ at }) => {
  const t = useT();
  const soft = ease(t, at(1, 0.05), 1.1, IO);
  const b = ease(t, at(1, 0.22), 0.9, IO);
  const c = ease(t, at(1, 0.38), 0.9, IO);
  const fade = 1 - soft * 0.92;
  const wave = (k) => {
    const r = ((t * 0.5 + k / 4) % 1) * 560;
    return <circle key={k} cx="540" cy="860" r={r} fill="none" stroke={RED} strokeWidth="7" opacity={Math.max(0, 1 - r / 560) * (0.35 + 0.65 * fade)} />;
  };
  const back = (k) => {
    const q = (t * 0.55 + k / 3) % 1;
    const x = 92 + q * 380;
    return <g key={k} opacity={(1 - q) * fade}><path d={`M ${x} 700 Q ${x + 60} 860 ${x} 1020`} fill="none" stroke={INK} strokeWidth="8" /><path d={`M ${1080 - x} 700 Q ${1020 - x} 860 ${1080 - x} 1020`} fill="none" stroke={INK} strokeWidth="8" /></g>;
  };
  const Tag = ({ x, y, s, p, bg = INK }) => <div style={{ position: 'absolute', left: x, top: y, transform: `translate(-50%, ${(1 - p) * 30}px)`, opacity: p, background: bg, padding: '14px 28px 6px', whiteSpace: 'nowrap' }}><T size={44} w={750} color="#fff">{s}</T></div>;
  return (
    <>
      <svg width="1080" height="1920" style={{ position: 'absolute', inset: 0 }}>
        <defs><clipPath id="room"><rect x="80" y="300" width="920" height="1050" /></clipPath></defs>
        <rect x="80" y="300" width="920" height="1050" fill="#fff" />
        <g clipPath="url(#room)">
          {[0, 1, 2, 3].map(wave)}
          {[0, 1, 2].map(back)}
          {/* curtains, mattress, quilt */}
          {Array.from({ length: 5 }).map((_, i) => <rect key={i} x={80 + i * 34} y={300 - (1 - soft) * 1100} width="30" height="1000" fill={i % 2 ? '#B7141F' : RED} />)}
          {Array.from({ length: 5 }).map((_, i) => <rect key={i} x={970 - i * 34} y={300 - (1 - b) * 1100} width="30" height="1000" fill={i % 2 ? '#2A2A2E' : INK} />)}
          <g transform={`translate(0 ${(1 - c) * 300})`} opacity={c}><rect x="262" y="1230" width="556" height="120" rx="26" fill="#CFCBC3" />{Array.from({ length: 6 }).map((_, i) => <circle key={i} cx={320 + i * 88} cy="1290" r="9" fill="#77757A" />)}</g>
        </g>
        <rect x="80" y="300" width="920" height="1050" fill="none" stroke={INK} strokeWidth="14" />
        <g transform="translate(540 860)">
          <rect x="-7" y="70" width="14" height="300" fill={INK} /><rect x="-90" y="362" width="180" height="14" fill={INK} />
          <rect x="-58" y="-120" width="116" height="190" rx="58" fill={INK} /><rect x="-58" y="-34" width="116" height="16" fill={RED} />
        </g>
      </svg>
      <Tag x={540} y={360} s="गूँज" p={ease(t, at(0, 0.35), 0.5) * (1 - soft)} bg={RED} />
      <Tag x={540} y={360} s="आवाज़ साफ़" p={ease(t, at(1, 0.6), 0.6)} bg={RED} />
      <Tag x={300} y={560} s="पर्दे" p={ease(t, at(1, 0.12), 0.5)} />
      <Tag x={784} y={560} s="गद्दा" p={ease(t, at(1, 0.28), 0.5)} />
      <Tag x={540} y={1140} s="रज़ाई" p={ease(t, at(1, 0.42), 0.5)} />
    </>
  );
};

const Person = ({ x, y, s, fill = INK, shade = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M-150 420 C-150 120 -90 60 0 60 C90 60 150 120 150 420 Z" fill={fill} />
    <rect x="-34" y="20" width="68" height="70" rx="20" fill="#DDB28C" />
    <circle cx="0" cy="-50" r="90" fill="#F0C9A4" />
    <path d="M-97 -48 C-112 -196 112 -196 97 -48 C88 -92 60 -108 20 -104 C-20 -100 -70 -112 -97 -48 Z" fill="#26262A" />
    <g fill="#000" opacity={shade * 0.42}><ellipse cx="-34" cy="-46" rx="27" ry="19" /><ellipse cx="34" cy="-46" rx="27" ry="19" /><path d="M-12 -14 L12 -14 L0 14 Z" /><rect x="-34" y="36" width="68" height="40" /></g>
  </g>
);
const Shoot = ({ at }) => {
  const t = useT();
  const inn = ease(t, 0.05, 1);
  const grid = ease(t, at(0, 0.6), 0.8);
  const gold = ease(t, at(1, 0.02), 1.4, IO);
  const noon = ease(t, at(1, 0.5), 0.6) * (1 - ease(t, at(2, -0.05), 0.5));
  const c1 = ease(t, at(2, 0.55), 0.7, IO);
  const c2 = ease(t, at(2, 0.75), 0.7, IO);
  const wide = ease(t, at(2, 0.3), 0.7, IO);
  const z = 1 - 0.42 * wide + 0.5 * c1 + 0.75 * c2;
  const shot = t < at(2, 0.3) ? -1 : t < at(2, 0.55) ? 0 : t < at(2, 0.75) ? 1 : 2;
  return (
    <>
      <div style={{ position: 'absolute', left: 230, top: 270, width: 620, height: 1100, background: INK, borderRadius: 64, padding: 18, boxSizing: 'border-box', transform: `translateY(${(1 - inn) * 1200}px)`, boxShadow: '0 50px 110px rgba(20,20,22,0.35)' }}>
        <div style={{ position: 'relative', width: '100%', height: '100%', borderRadius: 48, overflow: 'hidden', background: '#A9C3D6' }}>
          <svg viewBox="0 0 584 1064" width="584" height="1064">
            <rect width="584" height="1064" fill="#F2A65A" opacity={gold * (1 - noon)} />
            <rect width="584" height="1064" fill="#DCE9F2" opacity={noon} />
            <circle cx={110 + 330 * noon} cy={620 - 200 * gold - 260 * noon} r={64} fill={noon > 0.5 ? '#fff' : '#FFF1C9'} opacity={Math.max(gold, noon)} />
            <g transform={`translate(292 560) scale(${z}) translate(-292 -560)`}>
              <path d="M-400 830 C-100 740 120 800 292 770 C460 740 700 800 1000 760 L1000 1500 L-400 1500 Z" fill={gold > 0.5 && noon < 0.5 ? '#8A5A2B' : '#5F7A4B'} />
              <Person x={292} y={520} s={0.95} fill={RED} shade={noon} />
            </g>
            {[1, 2].map((i) => <g key={i} opacity={grid * 0.7}><line x1={(584 / 3) * i} x2={(584 / 3) * i} y1="0" y2={1064 * grid} stroke="#fff" strokeWidth="3" /><line y1={(1064 / 3) * i} y2={(1064 / 3) * i} x1="0" x2={584 * grid} stroke="#fff" strokeWidth="3" /></g>)}
          </svg>
          <div style={{ position: 'absolute', left: 0, right: 0, bottom: 0, height: 170, background: 'rgba(0,0,0,0.55)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><div style={{ width: 108, height: 108, borderRadius: '50%', border: '8px solid #fff', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><div style={{ width: 70, height: 70, borderRadius: 16 + 20 * Math.abs(Math.sin(t * 2)), background: RED }} /></div></div>
          <div style={{ position: 'absolute', left: 28, top: 30, display: 'flex', gap: 14, alignItems: 'center' }}><div style={{ width: 24, height: 24, borderRadius: '50%', background: RED, opacity: t % 1 < 0.6 ? 1 : 0.2 }} /><T size={36} w={750} color="#fff">REC</T></div>
          {noon > 0.02 && <div style={{ position: 'absolute', left: 0, right: 0, bottom: 200, textAlign: 'center', opacity: noon }}><span style={{ display: 'inline-block', background: INK, padding: '10px 26px 2px' }}><T size={40} w={750} color="#fff">दोपहर: छाया ✕</T></span></div>}
          {gold > 0.02 && noon < 0.4 && shot < 0 && <div style={{ position: 'absolute', left: 0, right: 0, bottom: 200, textAlign: 'center', opacity: gold }}><span style={{ display: 'inline-block', background: RED, padding: '10px 26px 2px' }}><T size={40} w={750} color="#fff">सुबह / शाम ✓</T></span></div>}
        </div>
      </div>
      {['दूर', 'बीच', 'पास'].map((s, i) => {
        const on = shot === i ? 1 : 0;
        return <div key={i} style={{ position: 'absolute', left: i === 1 ? 868 : 42, top: 560 + i * 170, width: 170, background: on ? RED : '#fff', padding: '20px 0 10px', textAlign: 'center', opacity: ease(t, at(2, 0.05) + i * 0.1, 0.5) }}><T size={50} w={800} color={on ? '#fff' : INK}>{s}</T></div>;
      })}
    </>
  );
};

const Thumb = ({ at }) => {
  const t = useT();
  const s1 = at(1, 0);
  const b = ease(t, s1, 0.8);
  const face = ease(t, at(1, 0.38), 0.8);
  const col = ease(t, at(1, 0.55), 0.8, IO);
  const txt = ease(t, at(1, 0.72), 0.5, Easing.out(Easing.back(1.8)));
  const bad = ease(t, at(0, 0.6), 0.6);
  return (
    <>
      <T size={46} w={750} color={INK} style={{ position: 'absolute', left: 72, top: 262 }}>पहले</T>
      <div style={{ position: 'absolute', left: 72, top: 330, width: 936, height: 470, background: '#6FA8C9', overflow: 'hidden', filter: `grayscale(${b * 0.8})`, opacity: 1 - 0.35 * b, transform: `translateY(${(1 - ease(t, 0.05, 0.9)) * -500}px)` }}>
        <svg width="936" height="470">
          {[['#E8B53A', 40, 40, 210], ['#4F8F4A', 640, 30, 240], ['#A64CA6', 300, 250, 190], ['#D9663A', 700, 270, 180], ['#3A58A6', 60, 280, 200]].map(([c, x, y, w], i) => <rect key={i} x={x} y={y} width={w} height={w * 0.7} fill={c} transform={`rotate(${i % 2 ? 5 : -6} ${x} ${y})`} />)}
          {[0, 1, 2, 3].map((i) => <Person key={i} x={150 + i * 215} y={240 + (i % 2) * 60} s={0.5} fill={['#333', '#7A3E9D', '#1F7A5A', '#B06B1F'][i]} />)}
        </svg>
        {['NEW PUNJABI SONG 2027 | OFFICIAL FULL HD VIDEO', 'Singer: आपका नाम | Music: ... | Lyrics: ...', 'SUBSCRIBE | LIKE | SHARE | COMMENT'].map((s, i) => <div key={i} style={{ position: 'absolute', left: 30 + i * 60, top: 24 + i * 186, background: i === 1 ? '#FFE24D' : '#fff', padding: '4px 12px' }}><T size={26} w={700} color={INK} style={{ whiteSpace: 'nowrap' }}>{s}</T></div>)}
        <div style={{ position: 'absolute', right: 24, bottom: 24, transform: `scale(${bad})`, width: 120, height: 120, borderRadius: '50%', background: INK, display: 'flex', alignItems: 'center', justifyContent: 'center' }}><Icon C={X} size={80} color="#fff" at={at(0, 0.65)} w={3.6} /></div>
      </div>
      <T size={46} w={750} color={RED} style={{ position: 'absolute', left: 72, top: 826, opacity: b }}>बाद में</T>
      <div style={{ position: 'absolute', left: 72, top: 894, width: 936, height: 470, background: '#CFCBC3', overflow: 'hidden', opacity: b, transform: `translateY(${(1 - b) * 300}px)`, boxShadow: '0 30px 70px rgba(20,20,22,0.25)' }}>
        <div style={{ position: 'absolute', inset: 0, background: RED, clipPath: `circle(${col * 120}% at 70% 60%)` }} />
        <svg width="936" height="470" style={{ position: 'absolute', inset: 0 }}><g transform={`translate(0 ${(1 - face) * 420})`}><Person x={690} y={215} s={1.25} fill={INK} /></g></svg>
        <div style={{ position: 'absolute', left: 48, top: 110, transform: `scale(${txt})`, transformOrigin: 'left center' }}><T size={136} w={800} color="#fff" style={{ lineHeight: 1.08, whiteSpace: 'nowrap' }}>माँ का<br />Phone</T></div>
      </div>
    </>
  );
};

const Toggle = ({ g, at }) => {
  const t = useT();
  const on = ease(t, at(0, 0.8), 0.5, IO);
  const w = [0.12, 0.62].map((f) => ease(t, at(1, f), 0.7));
  return (
    <>
      <div style={{ position: 'absolute', left: 72, right: 72, top: 280, height: 640, background: '#fff', transform: `translateY(${(1 - ease(t, 0.05, 1)) * 800}px)` }}>
        <div style={{ height: 120, background: INK, display: 'flex', alignItems: 'center', gap: 24, padding: '0 40px' }}><Icon C={Play} size={52} color={RED} at={0.4} w={2.6} /><T size={50} w={750} color="#fff">Video upload</T></div>
        <div style={{ padding: '40px 40px' }}>
          {[80, 56].map((x, i) => <div key={i} style={{ height: 24, marginBottom: 22, width: `${x}%`, background: '#E9E5DD' }} />)}
          <div style={{ marginTop: 34, border: `5px solid ${on > 0.5 ? RED : '#CFCBC3'}`, padding: '34px 34px 26px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <div><T size={64} w={800} color={INK}>AI use</T><T size={42} w={550} color="#77757A">AI से बना या बदला गया?</T></div>
            <div style={{ position: 'relative', width: 200, height: 106, borderRadius: 60, background: on > 0.5 ? RED : '#CFCBC3' }}><div style={{ position: 'absolute', left: 10 + on * 94, top: 10, width: 86, height: 86, borderRadius: '50%', background: '#fff' }} /></div>
          </div>
          <T size={46} w={750} color={RED} style={{ marginTop: 24, opacity: on }}>हाँ, सच बताओ</T>
        </div>
      </div>
      {[['Video हट सकती है', 'VideoOff'], ['कमाई रुक सकती है', 'IndianRupee']].map(([s, ic], i) => (
        <div key={i} style={{ position: 'absolute', left: 72 + i * 477, top: 956, width: 459, height: 330, background: i ? RED : INK, opacity: w[i], transform: `translateY(${(1 - w[i]) * 140}px)`, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 24 }}><Icon name={ic} size={124} color="#fff" at={at(1, i ? 0.62 : 0.12) + 0.2} w={1.8} /><T size={48} w={750} color="#fff">{s}</T></div>
      ))}
      <T size={34} w={550} color="#77757A" style={{ position: 'absolute', left: 72, top: 1314, opacity: ease(t, 1, 0.6) }}>{g.source}</T>
    </>
  );
};

const Days = ({ g, tone, at }) => {
  const t = useT();
  const cur = [0, 1, 2, 3].reduce((m, i) => (t >= at(i, 0) ? i : m), 0);
  return (
    <>
      <div style={{ position: 'absolute', left: 72, top: 265 }}><Head text="30 दिन, *4 हफ़्ते*" tone={tone} size={112} at={0.05} /></div>
      {g.weeks.map(([s, ic], r) => {
        const p = ease(t, at(r, 0), 0.7);
        const on = r === cur ? p : 0;
        return (
          <div key={r} style={{ position: 'absolute', left: 72, right: 72, top: 478 + r * 222, height: 204, background: '#fff', overflow: 'hidden', opacity: 0.4 + 0.6 * p }}>
            <div style={{ position: 'absolute', left: 0, top: 0, bottom: 0, width: 300, background: on > 0.5 ? RED : p > 0.5 ? INK : '#CFCBC3', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 8 }}><Icon name={ic} size={86} color="#fff" at={at(r, 0.05)} w={1.9} /><T size={46} w={800} color="#fff">{s}</T></div>
            <div style={{ position: 'absolute', left: 324, right: 18, top: 0, bottom: 0, display: 'flex', alignItems: 'center', gap: 9 }}>
              {Array.from({ length: r === 3 ? 9 : 7 }).map((_, i) => {
                const n = r * 7 + i + 1;
                const q = ease(t, at(r, 0.12 + i * (r === 3 ? 0.08 : 0.1)), 0.45, Easing.out(Easing.back(1.6)));
                return (
                  <div key={i} style={{ flex: 1, height: 118, background: PAPER, position: 'relative', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <div style={{ position: 'absolute', inset: 0, background: n === 30 ? RED : on > 0.5 ? RED : INK, transform: `scale(${q})` }} />
                    <T size={r === 3 ? 34 : 40} w={750} color={q > 0.5 ? '#fff' : '#9A968E'} style={{ position: 'relative' }}>{n}</T>
                  </div>
                );
              })}
            </div>
          </div>
        );
      })}
    </>
  );
};

// ── season 5 scenes ─────────────────────────────────────────────────
const Phone = ({ x = 230, y = 270, w = 620, h = 1100, t, bg = '#fff', children }) => (
  <div style={{ position: 'absolute', left: x, top: y, width: w, height: h, background: INK, borderRadius: 64, padding: 18, boxSizing: 'border-box', transform: `translateY(${(1 - ease(t, 0.05, 1)) * 1200}px)`, boxShadow: '0 50px 110px rgba(20,20,22,0.35)' }}>
    <div style={{ position: 'relative', width: '100%', height: '100%', borderRadius: 48, overflow: 'hidden', background: bg }}>{children}</div>
  </div>
);
const Singer = ({ s = 1, w = 584, h = 1064, bg = '#3A1216', shirt = RED }) => (
  <svg width={w} height={h} viewBox={`0 0 ${w} ${h}`} style={{ position: 'absolute', inset: 0 }}>
    <rect width={w} height={h} fill={bg} />
    <circle cx={w / 2} cy={h * 0.46} r={w * 0.46} fill="#fff" opacity="0.08" />
    <Person x={w / 2} y={h * 0.5} s={s} fill={shirt} />
  </svg>
);
const ReelG = ({ g, at }) => {
  const t = useT();
  const L = [0, 1, 2].map((i) => at(i, i === 0 ? 0.62 : 0.1));
  const on = L.map((a, i) => ease(t, a, 0.5) * (i < 2 ? 1 - ease(t, L[i + 1], 0.4) : 1));
  const watch = Math.min(1, ease(t, L[0], 2.4, IO));
  const like = ease(t, at(1, 0.4), 0.5, Easing.out(Easing.back(2.4)));
  const sent = [0.35, 0.47, 0.59].map((f) => ease(t, at(2, f), 0.9, IO));
  const side = [[Heart, 470], [MessageCircle, 610], [Send, 750]];
  return (
    <>
      <Phone x={130} t={t} bg="#3A1216">
        <Singer s={1.05} />
        {side.map(([I, y], i) => {
          const hot = i === 0 ? on[1] : i === 2 ? on[2] : 0;
          return <div key={i} style={{ position: 'absolute', right: 22, top: y, width: 104, height: 104, borderRadius: '50%', background: hot > 0.3 ? RED : 'rgba(0,0,0,0.4)', display: 'flex', alignItems: 'center', justifyContent: 'center', transform: `scale(${1 + hot * 0.18})` }}><I size={58} color="#fff" fill={i === 0 && like > 0.5 ? '#fff' : 'none'} strokeWidth={2.2} /></div>;
        })}
        {like > 0.02 && on[1] > 0.02 && <div style={{ position: 'absolute', left: 190, top: 430, transform: `scale(${like})`, opacity: on[1] }}><Heart size={200} color="#fff" fill="#fff" /></div>}
        <div style={{ position: 'absolute', left: 30, bottom: 90 }}><T size={42} w={800} color="#fff">आपका नाम</T><T size={34} w={500} color="rgba(255,255,255,0.8)">नया गाना</T></div>
        <div style={{ position: 'absolute', left: 0, right: 0, bottom: 34, height: 12 + on[0] * 14, background: 'rgba(255,255,255,0.3)' }}><div style={{ height: '100%', width: `${watch * 100}%`, background: RED }} /></div>
      </Phone>
      {sent.map((p, i) => {
        const y = 430 + i * 265;
        return (
          <React.Fragment key={i}>
            {p > 0 && p < 1 && <div style={{ position: 'absolute', left: 700 + 170 * p, top: 1050 + (y - 1010) * p, transform: `rotate(${20 - 40 * p}deg)` }}><Send size={54} color={RED} fill={RED} /></div>}
            <div style={{ position: 'absolute', left: 806, top: y, width: 170, height: 170, borderRadius: '50%', overflow: 'hidden', background: '#D8D3C9', transform: `scale(${ease(p, 0.75, 0.25)})`, border: `8px solid ${RED}`, boxSizing: 'border-box' }}><svg viewBox="-150 -170 300 300" width="154" height="154"><Person x={0} y={30} s={0.95} fill={[INK, '#7E141C', '#55555B'][i]} /></svg></div>
          </React.Fragment>
        );
      })}
      {g.tags.map((s, i) => <div key={i} style={{ position: 'absolute', left: 440, top: 316, transform: `translate(-50%, ${(1 - on[i]) * -30}px)`, opacity: on[i], background: RED, padding: '16px 30px 6px', whiteSpace: 'nowrap' }}><T size={46} w={800} color="#fff">{i + 1}. {s}</T></div>)}
    </>
  );
};

const ProfileG = ({ at }) => {
  const t = useT();
  const e = [0, 1, 2, 3].map((i) => ease(t, at(i, 0.12), 0.6));
  const hot = (i) => e[i] * (i < 3 ? 1 - ease(t, at(i + 1, 0), 0.35) : 1);
  const ring = (i) => ({ outline: `${7 * hot(i)}px solid ${RED}`, outlineOffset: 8 });
  return (
    <Phone x={170} w={740} t={t}>
      <div style={{ height: 96, display: 'flex', alignItems: 'center', justifyContent: 'center', borderBottom: '3px solid #ECE8E0' }}><T size={40} w={750} color={INK}>aapkanaam</T></div>
      <div style={{ padding: '30px 38px 0' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 44 }}>
          <div style={{ width: 200, height: 200, borderRadius: '50%', background: '#D8D3C9', overflow: 'hidden', flex: 'none', ...ring(0) }}><svg viewBox="-150 -190 300 300" width="200" height="200" style={{ opacity: e[0], background: '#F3B9BC' }}><Person x={0} y={0} s={1.15} fill={RED} /></svg></div>
          {['Posts', 'Followers'].map((s) => <div key={s} style={{ textAlign: 'center', flex: 1 }}><div style={{ height: 34, width: 90, margin: '0 auto 12px', background: '#CFCBC3' }} /><T size={34} w={550} color="#77757A">{s}</T></div>)}
        </div>
        <div style={{ marginTop: 34, height: 66, ...ring(1) }}><T size={50} w={800} color={INK}>आपका नाम<span style={{ color: RED, opacity: e[1] }}> | Punjabi Singer</span></T></div>
        <div style={{ marginTop: 24, height: 186, ...ring(2) }}>
          {[['Music', 'पंजाबी sad songs'], ['Play', 'नया गाना: link में'], ['Ticket', 'Booking: message करें']].map(([ic, s], i) => {
            const p = ease(t, at(2, 0.35 + i * 0.2), 0.5);
            return <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 18, height: 62, opacity: p, transform: `translateX(${(1 - p) * 60}px)` }}><Icon name={ic} size={42} color={RED} at={at(2, 0.35 + i * 0.2)} w={2.4} /><T size={42} w={600} color={INK}>{s}</T></div>;
          })}
        </div>
        <div style={{ marginTop: 34, display: 'flex', gap: 12, ...ring(3) }}>
          {[0, 1, 2].map((i) => {
            const p = ease(t, at(3, 0.15) + i * 0.16, 0.6);
            return <div key={i} style={{ position: 'relative', flex: 1, height: 270, background: '#E3DFD7', overflow: 'hidden' }}><div style={{ position: 'absolute', inset: 0, background: [RED, INK, '#7E141C'][i], transform: `translateY(${(1 - p) * 100}%)`, display: 'flex', alignItems: 'center', justifyContent: 'center' }}><Play size={64} color="#fff" fill="#fff" /><div style={{ position: 'absolute', right: 12, top: 12 }}><Pin size={44} color="#fff" fill="#fff" /></div></div></div>;
          })}
        </div>
        <div style={{ marginTop: 12, display: 'flex', gap: 12 }}>{[0, 1, 2].map((i) => <div key={i} style={{ flex: 1, height: 200, background: '#EFEBE4' }} />)}</div>
      </div>
    </Phone>
  );
};

const Spread = ({ g, at }) => {
  const t = useT();
  const hub = ease(t, 0.15, 0.9);
  const chip = (i) => ease(t, at(0, 0.42 + i * 0.17), 0.5);
  const cells = Array.from({ length: 15 }).map((_, i) => {
    const s = i < 5 ? at(1, 0.08) + i * 0.1 : at(1, 0.45) + (i - 5) * 0.11;
    return ease(t, s, 0.6, Easing.out(Easing.back(1.4)));
  });
  return (
    <>
      <div style={{ position: 'absolute', left: 72, right: 72, top: 280, height: 260, background: RED, display: 'flex', alignItems: 'center', gap: 36, padding: '0 44px', boxSizing: 'border-box', transform: `translateY(${(1 - hub) * -400}px)` }}>
        <Vinyl size={190} t={t} label="#fff" icon={<Icon C={Music} size={42} color={RED} at={0.5} w={2.6} />} />
        <div style={{ flex: 1 }}><T size={60} w={800} color="#fff">आपका गाना</T><div style={{ display: 'flex', gap: 7, alignItems: 'center', height: 84 }}>{Array.from({ length: 34 }).map((_, k) => <div key={k} style={{ flex: 1, height: 12 + 66 * Math.abs(Math.sin(t * 3 + k * 0.7) * Math.cos(k * 0.3)), background: '#fff', opacity: 0.85 }} />)}</div></div>
      </div>
      <div style={{ position: 'absolute', left: 72, right: 72, top: 562, display: 'flex', gap: 18 }}>
        {g.ideas.map((s, i) => <div key={i} style={{ flex: 1, height: 112, background: INK, display: 'flex', alignItems: 'center', justifyContent: 'center', opacity: chip(i), transform: `translateY(${(1 - chip(i)) * 50}px)` }}><T size={48} w={750} color="#fff">{s}</T></div>)}
      </div>
      {cells.map((p, i) => (
        <div key={i} style={{ position: 'absolute', left: 72 + (i % 5) * 190, top: 698 + Math.floor(i / 5) * 224, width: 176, height: 210, overflow: 'hidden', background: '#fff' }}>
          <div style={{ position: 'absolute', inset: 0, transform: `scale(${p})`, background: [RED, INK, '#7E141C', '#CFCBC3', '#55555B'][(i * 2) % 5] }}>
            <svg viewBox="-150 -190 300 360" width="176" height="210"><g transform={`rotate(${Math.sin(t * 4 + i) * 7})`}><Person x={0} y={20} s={0.85} fill={(i * 2) % 5 === 0 ? INK : RED} /></g></svg>
            <div style={{ position: 'absolute', left: 10, bottom: 8 }}><Music size={34} color="#fff" strokeWidth={2.6} /></div>
          </div>
        </div>
      ))}
    </>
  );
};

const Trial = ({ at }) => {
  const t = useT();
  const go = ease(t, at(0, 0.3), 1);
  const all = ease(t, at(1, 0.12), 0.7, IO);
  const no = ease(t, at(1, 0.55), 0.6);
  const crowd = (x0, label, lit, k) => (
    <div style={{ position: 'absolute', left: x0, top: 830, width: 459, height: 530, background: lit > 0.5 ? (k ? INK : RED) : '#fff', overflow: 'hidden' }}>
      <T size={48} w={800} color={lit > 0.5 ? '#fff' : INK} style={{ position: 'absolute', left: 34, top: 28 }}>{label}</T>
      <div style={{ position: 'absolute', right: 26, top: 26, opacity: k ? 1 - lit : 0 }}><Lock size={54} color={INK} strokeWidth={2.4} /></div>
      <svg width="459" height="420" style={{ position: 'absolute', left: 0, top: 110 }}>
        {Array.from({ length: 12 }).map((_, i) => {
          const p = k ? lit : ease(t, at(0, 0.32) + i * 0.09, 0.5);
          return <g key={i} transform={`translate(${70 + (i % 4) * 107} ${64 + Math.floor(i / 4) * 134 - Math.abs(Math.sin(t * 3 + i)) * 8 * p})`} opacity={0.25 + 0.75 * p}><circle r="27" fill={lit > 0.5 ? '#fff' : '#9A968E'} /><path d="M-42 76 C-42 36 -24 32 0 32 C24 32 42 36 42 76 Z" fill={lit > 0.5 ? '#fff' : '#9A968E'} /></g>;
        })}
      </svg>
    </div>
  );
  return (
    <>
      <div style={{ position: 'absolute', left: 72, right: 72, top: 280, height: 400, background: '#fff', transform: `translateY(${(1 - ease(t, 0.05, 0.9)) * -500}px)` }}>
        <div style={{ position: 'absolute', left: 36, top: 36, width: 246, height: 328, overflow: 'hidden' }}><Singer w={246} h={328} s={0.5} /></div>
        <T size={62} w={800} color={INK} style={{ position: 'absolute', left: 324, top: 50 }}>Trial reel</T>
        <T size={42} w={550} color="#77757A" style={{ position: 'absolute', left: 324, top: 130 }}>{all > 0.5 ? 'अब सबको दिख रही है' : 'सिर्फ़ अनजान लोगों को'}</T>
        <div style={{ position: 'absolute', left: 324, top: 236, display: 'flex', alignItems: 'center', gap: 28 }}><div style={{ position: 'relative', width: 170, height: 92, borderRadius: 60, background: all > 0.5 ? RED : '#CFCBC3' }}><div style={{ position: 'absolute', left: 9 + all * 78, top: 9, width: 74, height: 74, borderRadius: '50%', background: '#fff' }} /></div><T size={46} w={750} color={all > 0.5 ? RED : INK}>सबको दिखाओ</T></div>
      </div>
      <svg width="1080" height="1920" style={{ position: 'absolute', inset: 0 }}>
        {[[301, go], [779, all]].map(([x, p], i) => <g key={i}><line x1="540" y1="680" x2={540 + (x - 540) * p} y2={680 + 150 * p} stroke={RED} strokeWidth="10" opacity={p > 0 ? 1 : 0} />{p >= 1 && [0, 0.5].map((o) => { const q = (t * 0.9 + o) % 1; return <circle key={o} cx={540 + (x - 540) * q} cy={680 + 150 * q} r="14" fill={INK} />; })}</g>)}
      </svg>
      {crowd(72, 'अनजान लोग', go, 0)}
      {crowd(549, 'Followers', all * (1 - no * 0), 1)}
    </>
  );
};

const Merge = ({ at }) => {
  const t = useT();
  const yes = ease(t, at(0, 0.5), 0.8, IO);
  const cnt = ease(t, at(1, 0.1), 2, IO);
  const card = (k) => {
    const x = k ? 549 : 72;
    return (
      <div key={k} style={{ position: 'absolute', left: x, top: 280, width: 459, height: 620, background: '#fff', transform: `translateX(${(1 - ease(t, 0.1 + k * 0.15, 0.9)) * (k ? 700 : -700)}px)` }}>
        <div style={{ height: 130, display: 'flex', alignItems: 'center', gap: 20, padding: '0 28px' }}><div style={{ width: 88, height: 88, borderRadius: '50%', overflow: 'hidden', background: '#E9D3D4' }}><svg viewBox="-150 -180 300 300" width="88" height="88"><Person x={0} y={10} s={1.05} fill={k ? INK : RED} /></svg></div><T size={48} w={800} color={INK}>{k ? 'Dancer' : 'आप'}</T></div>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, padding: '0 28px' }}>
          {Array.from({ length: 6 }).map((_, i) => {
            const p = i === 0 ? (k ? yes : ease(t, 0.7, 0.6)) : 1;
            return <div key={i} style={{ position: 'relative', width: 127, height: 220, background: '#ECE8E0', overflow: 'hidden' }}>{i === 0 && <div style={{ position: 'absolute', inset: 0, background: RED, transform: `scale(${p})`, display: 'flex', alignItems: 'center', justifyContent: 'center' }}><Play size={54} color="#fff" fill="#fff" /></div>}</div>;
          })}
        </div>
      </div>
    );
  };
  return (
    <>
      {card(0)}{card(1)}
      <div style={{ position: 'absolute', left: 540, top: 590, transform: `translate(-50%,-50%) scale(${ease(t, at(0, 0.45), 0.5, Easing.out(Easing.back(2)))})`, width: 130, height: 130, borderRadius: '50%', background: INK, display: 'flex', alignItems: 'center', justifyContent: 'center' }}><Icon C={Link} size={66} color="#fff" at={at(0, 0.48)} w={2.6} /></div>
      <div style={{ position: 'absolute', left: 72, right: 72, top: 930, height: 420, background: INK, opacity: ease(t, at(0, 0.3), 0.6), padding: '40px 48px', boxSizing: 'border-box' }}>
        <T size={52} w={800} color="#fff">एक reel, दो audience</T>
        {[['Heart', 'Likes', 0.92], ['MessageCircle', 'Comments', 0.62]].map(([ic, s, w], i) => (
          <div key={i} style={{ marginTop: 34, display: 'flex', alignItems: 'center', gap: 28 }}><Icon name={ic} size={70} color="#FF4350" at={at(1, 0) + i * 0.2} w={2.2} /><T size={44} w={700} color="#fff" style={{ width: 210 }}>{s}</T><div style={{ flex: 1, height: 44, display: 'flex', background: 'rgba(255,255,255,0.12)' }}><div style={{ width: `${w * 50 * ease(t, at(0, 0.6), 0.8)}%`, background: RED }} /><div style={{ width: `${w * 50 * cnt}%`, background: '#fff' }} /></div></div>
        ))}
      </div>
    </>
  );
};

const Tags = ({ g, at }) => {
  const t = useT();
  const drop = ease(t, at(0, 0.32), 1, IO);
  const n = Math.round(30 - 25 * drop);
  const S5 = [0.05, 0.2, 0.42, 0.6, 0.78];
  return (
    <>
      <div style={{ position: 'absolute', left: 72, right: 72, top: 270, display: 'flex', alignItems: 'baseline', gap: 26 }}><T size={210} w={800} color={RED} style={{ lineHeight: 1, fontVariantNumeric: 'tabular-nums' }}>{n}</T><T size={70} w={750} color={INK}>hashtag</T></div>
      {Array.from({ length: 30 }).map((_, i) => {
        const p = ease(t, 0.25 + i * 0.03, 0.4);
        const f = ease(t, at(0, 0.32) + rand(i) * 0.5, 0.9, Easing.in(Easing.quad));
        return <div key={i} style={{ position: 'absolute', left: 72 + (i % 5) * 190, top: 520 + Math.floor(i / 5) * 138, width: 176, height: 118, background: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', opacity: p * (1 - f), transform: `translateY(${f * 700}px) rotate(${f * (rand(i) - 0.5) * 90}deg)` }}><Hash size={58} color="#9A968E" strokeWidth={2.6} /></div>;
      })}
      {g.keep.map((s, i) => {
        const p = ease(t, at(0, 0.6) + i * 0.1, 0.7);
        const on = ease(t, at(1, S5[i]), 0.45);
        return (
          <div key={i} style={{ position: 'absolute', left: 72, right: 72, top: 520 + i * 168, height: 152, background: '#fff', overflow: 'hidden', opacity: p, transform: `translateX(${(1 - p) * -200}px)` }}>
            <div style={{ position: 'absolute', inset: 0, background: i % 2 ? INK : RED, transform: `scaleX(${on})`, transformOrigin: 'left' }} />
            <div style={{ position: 'relative', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0 40px' }}><T size={56} w={800} color={on > 0.4 ? '#fff' : INK}>{s}</T><T size={42} w={600} color="#fff" style={{ opacity: on }}>{g.kinds[i]}</T></div>
          </div>
        );
      })}
    </>
  );
};

const Path = ({ g, at }) => {
  const t = useT();
  const S = [at(0, 0.3), at(1, 0.05), at(2, 0.1), at(2, 0.72)];
  const Y = (i) => 280 + i * 276;
  const run = S.reduce((m, s, i) => m + (i ? ease(t, s, 0.6, IO) : 0), 0);
  return (
    <>
      <div style={{ position: 'absolute', left: 176, top: 400, width: 12, height: 828, background: 'rgba(20,20,22,0.13)' }}><div style={{ width: 12, height: (run / 3) * 828, background: RED }} /></div>
      {g.rows.map(([ic, a, b], i) => {
        const p = ease(t, S[i], 0.7);
        const on = p * (i < 3 ? 1 - ease(t, S[i + 1], 0.4) : 1);
        const last = i === 3;
        return (
          <div key={i} style={{ position: 'absolute', left: 72, right: 72, top: Y(i), height: 250, opacity: 0.3 + 0.7 * p }}>
            <div style={{ position: 'absolute', left: 0, top: 13, width: 222, height: 224, borderRadius: '50%', background: p > 0.4 ? (last ? INK : RED) : '#DAD5CB', display: 'flex', alignItems: 'center', justifyContent: 'center', transform: `scale(${0.86 + 0.14 * p + on * 0.04})` }}><Icon name={ic} size={108} color="#fff" at={S[i] + 0.1} w={2} /></div>
            <div style={{ position: 'absolute', left: 262, right: 0, top: 22, bottom: 22, background: '#fff', overflow: 'hidden' }}><div style={{ position: 'absolute', inset: 0, background: last ? RED : INK, transform: `scaleX(${on})`, transformOrigin: 'left' }} /><div style={{ position: 'relative', padding: '42px 40px' }}><T size={66} w={800} color={on > 0.4 ? '#fff' : INK}>{a}</T><T size={44} w={550} color={on > 0.4 ? 'rgba(255,255,255,0.85)' : '#77757A'}>{b}</T></div></div>
          </div>
        );
      })}
    </>
  );
};

// ── season 6 scenes ─────────────────────────────────────────────────
const SProfile = ({ at }) => {
  const t = useT();
  const e = [at(0, 0.6), at(1, 0.15), at(1, 0.6), at(2, 0.3)].map((s) => ease(t, s, 0.7));
  const ring = (p, n) => ({ outline: `${7 * p * (1 - n)}px solid ${RED}`, outlineOffset: -7 });
  return (
    <Phone x={170} w={740} t={t}>
      <div style={{ position: 'relative', height: 420, background: '#CFCBC3', overflow: 'hidden', ...ring(e[1], e[2]) }}>
        <div style={{ position: 'absolute', inset: 0, clipPath: `circle(${e[1] * 120}% at 50% 60%)` }}><Singer w={704} h={420} s={0.95} bg="#7E141C" shirt={INK} /></div>
        <div style={{ position: 'absolute', left: 0, right: 0, bottom: 0, height: 170, background: 'linear-gradient(transparent, rgba(0,0,0,0.75))' }} />
        <T size={74} w={800} color="#fff" style={{ position: 'absolute', left: 36, bottom: 14 }}>आपका नाम</T>
      </div>
      <div style={{ padding: '30px 36px' }}>
        <div style={{ position: 'relative', height: 104, background: '#ECE8E0', overflow: 'hidden' }}><div style={{ position: 'absolute', inset: 0, background: RED, transform: `scaleX(${e[0]})`, transformOrigin: 'left' }} /><div style={{ position: 'relative', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 18 }}>{e[0] > 0.5 && <Icon C={Check} size={54} color="#fff" at={at(0, 0.65)} w={3.4} />}<T size={48} w={800} color={e[0] > 0.5 ? '#fff' : INK}>{e[0] > 0.5 ? 'Profile आपकी हुई' : 'Profile claim करो'}</T></div></div>
        <div style={{ marginTop: 26, height: 236, background: PAPER, padding: '20px 26px', boxSizing: 'border-box', ...ring(e[3], 1 - e[3]) }}>
          <T size={36} w={700} color={RED}>Artist की पसंद</T>
          <div style={{ display: 'flex', alignItems: 'center', gap: 26, marginTop: 8, opacity: e[3], transform: `translateY(${(1 - e[3]) * 90}px)` }}><div style={{ width: 126, height: 126, background: RED, display: 'flex', alignItems: 'center', justifyContent: 'center' }}><Music size={64} color="#fff" strokeWidth={2.4} /></div><div style={{ flex: 1 }}><T size={54} w={800} color={INK}>नया गाना</T><T size={38} w={550} color="#77757A">अभी सुनो</T></div><Pin size={56} color={RED} fill={RED} /></div>
        </div>
        <div style={{ marginTop: 24 }}><T size={38} w={700} color={INK}>मेरी कहानी</T>{[1, 0.72].map((w, i) => <div key={i} style={{ height: 24, marginTop: 14, background: '#ECE8E0' }}><div style={{ height: '100%', width: `${w * 100 * ease(t, at(1, 0.55) + i * 0.4, 0.7, IO)}%`, background: INK }} /></div>)}</div>
      </div>
    </Phone>
  );
};

const PitchG = ({ g, at }) => {
  const t = useT();
  const S = [at(0, 0.3), at(0, 0.42), at(0, 0.55), at(0, 0.8), at(1, 0.35)];
  const sent = ease(t, at(1, 0.78), 0.6);
  return (
    <div style={{ position: 'absolute', left: 72, right: 72, top: 275, height: 1090, background: '#fff', transform: `translateY(${(1 - ease(t, 0.05, 0.9)) * 1200}px)`, overflow: 'hidden' }}>
      <div style={{ height: 130, background: INK, display: 'flex', alignItems: 'center', gap: 24, padding: '0 40px' }}><Icon C={Music} size={60} color="#FF4350" at={0.5} w={2.4} /><T size={54} w={800} color="#fff">गाने की pitch</T></div>
      {g.rows.map(([a, b], i) => {
        const on = t >= S[i] && (i === 4 || t < S[i + 1]);
        const n = Math.round(b.length * Math.min(1, Math.max(0, (t - S[i]) / 0.7)));
        return (
          <div key={i} style={{ position: 'relative', height: 154, borderBottom: '3px solid #ECE8E0', padding: '20px 40px', boxSizing: 'border-box', background: on ? '#FCEBEC' : '#fff' }}>
            <div style={{ position: 'absolute', left: 0, top: 0, bottom: 0, width: 12, background: RED, transform: `scaleY(${on ? 1 : 0})` }} />
            <T size={36} w={650} color={on ? RED : '#77757A'}>{a}</T>
            <T size={54} w={800} color={INK}>{b.slice(0, n)}{on && <span style={{ color: RED }}>|</span>}</T>
          </div>
        );
      })}
      <div style={{ position: 'absolute', left: 40, right: 40, bottom: 32, height: 124, background: sent > 0.5 ? RED : '#CFCBC3', transform: `scale(${1 - 0.06 * Math.sin(Math.PI * sent)})`, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 24 }}><T size={56} w={800} color="#fff">{sent > 0.5 ? 'भेज दिया' : 'भेजो'}</T><Icon C={Send} size={60} color="#fff" at={at(1, 0.78)} w={2.6} /></div>
    </div>
  );
};

const Doors = ({ g, at }) => {
  const t = useT();
  const S = [0, 1, 2].map((i) => at(i, 0.08));
  const sub = [0.72, 0.62, 0.3].map((f, i) => at(i, f));
  return g.rows.map(([ic, a, b], i) => {
    const p = ease(t, S[i], 1, IO);
    const on = p * (i < 2 ? 1 - ease(t, S[i + 1], 0.5) : 1);
    const q = ease(t, sub[i], 0.6);
    return (
      <div key={i} style={{ position: 'absolute', left: 72, right: 72, top: 275 + i * 368, height: 348, background: INK, perspective: 1400, overflow: 'hidden' }}>
        <div style={{ position: 'absolute', inset: 0, background: RED, opacity: on }} />
        <div style={{ position: 'absolute', left: 350, top: 62, opacity: p }}><T size={88} w={800} color="#fff">{a}</T><div style={{ display: 'flex', alignItems: 'center', gap: 18, opacity: q, transform: `translateX(${(1 - q) * 80}px)` }}><T size={54} w={600} color="rgba(255,255,255,0.9)">{b}</T></div></div>
        <div style={{ position: 'absolute', left: 44, top: 54, width: 240, height: 240, background: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><Icon name={ic} size={140} color={RED} at={S[i] + 0.3} w={1.9} /></div>
        {[0, 1].map((k) => (
          <div key={k} style={{ position: 'absolute', top: 0, bottom: 0, [k ? 'right' : 'left']: 0, width: '50%', background: '#fff', borderLeft: k ? `3px solid ${PAPER}` : 'none', transform: `translateX(${(k ? 1 : -1) * p * 101}%)`, display: 'flex', alignItems: 'center', justifyContent: k ? 'flex-start' : 'flex-end' }}><div style={{ width: 16, height: 110, margin: '0 26px', background: RED }} /><T size={150} w={800} color="#E4E0D8" style={{ position: 'absolute', [k ? 'right' : 'left']: 60 }}>{k ? '' : i + 1}</T></div>
        ))}
      </div>
    );
  });
};

const Crash = ({ at }) => {
  const t = useT();
  const up = ease(t, at(0, 0.1), Math.max(1, at(0, 0.95) - at(0, 0.1)), Easing.in(Easing.quad));
  const hit = at(1, 0.3);
  const dn = ease(t, at(1, 0.5), 0.9, Easing.in(Easing.cubic));
  const v = Math.round((50000 * up * (1 - dn)) / 100) * 100;
  const pts = Array.from({ length: 41 }).map((_, i) => {
    const x = i / 40;
    const y = x < 0.68 ? Math.pow(x / 0.68, 2.4) : x < 0.78 ? 1 : Math.max(0.02, 1 - Math.pow((x - 0.78) / 0.14, 1.6));
    return [60 + x * 816, 640 - y * 520];
  });
  const prog = up * 0.7 + (dn > 0 ? 0.08 + dn * 0.22 : 0);
  const shake = t > hit && t < hit + 0.5 ? Math.sin(t * 70) * 10 : 0;
  const bad = t > hit;
  const n = Math.max(2, Math.ceil(prog * 41));
  const head = pts[Math.min(40, n - 1)];
  return (
    <div style={{ position: 'absolute', left: 72, right: 72, top: 275, transform: `translateX(${shake}px)` }}>
      <div style={{ height: 320, background: bad ? RED : INK, padding: '36px 46px', boxSizing: 'border-box' }}><T size={46} w={650} color="rgba(255,255,255,0.8)">Streams</T><T size={170} w={800} color="#fff" style={{ lineHeight: 1.05, fontVariantNumeric: 'tabular-nums' }}>{v.toLocaleString('en-IN')}</T></div>
      <div style={{ position: 'relative', height: 740, marginTop: 20, background: '#fff' }}>
        <svg width="936" height="740">
          {[0, 1, 2, 3, 4].map((i) => <line key={i} x1="60" x2="876" y1={120 + i * 130} y2={120 + i * 130} stroke="#ECE8E0" strokeWidth="3" />)}
          <path d={`M60 640 ${pts.slice(0, n).map((q) => `L${q[0]} ${q[1]}`).join(' ')} L${head[0]} 640 Z`} fill={RED} opacity="0.14" />
          <path d={`M${pts.slice(0, n).map((q) => q.join(' ')).join(' L')}`} fill="none" stroke={RED} strokeWidth="14" strokeLinejoin="round" />
          <circle cx={head[0]} cy={head[1]} r="22" fill={INK} />
        </svg>
        {bad && <div style={{ position: 'absolute', left: 60, top: 190, background: INK, padding: '20px 32px 10px', display: 'flex', alignItems: 'center', gap: 22, transform: `scale(${ease(t, hit, 0.4, Easing.out(Easing.back(2)))}) rotate(-5deg)` }}><Icon C={ShieldAlert} size={80} color="#FF4350" at={hit} w={2.2} /><T size={64} w={800} color="#fff">पकड़ा गया</T></div>}
        <T size={32} w={550} color="#77757A" style={{ position: 'absolute', right: 40, bottom: 20 }}>उदाहरण</T>
      </div>
    </div>
  );
};

const Meter = ({ at }) => {
  const t = useT();
  const a = ease(t, at(0, 0.5), 1.2, IO);
  const low = ease(t, at(1, 0.02), 0.6, IO);
  const k = a * (1 - low * 0.62);
  const ppl = ease(t, at(2, 0.05), 0.6);
  const XT = at(2, 0.55);
  const R = 360;
  const L = Math.PI * R;
  const ok = low < 0.3 && a > 0.95;
  const v = Math.round(k * 1000);
  return (
    <>
      <svg width="1080" height="640" style={{ position: 'absolute', left: 0, top: 270 }}>
        <path d={`M${540 - R} 440 A${R} ${R} 0 0 1 ${540 + R} 440`} fill="none" stroke="#DAD5CB" strokeWidth="96" />
        <path d={`M${540 - R} 440 A${R} ${R} 0 0 1 ${540 + R} 440`} fill="none" stroke={ok ? RED : low > 0.3 ? INK : RED} strokeWidth="96" strokeDasharray={`${L * k} ${L * 2}`} />
      </svg>
      <div style={{ position: 'absolute', left: 0, right: 0, top: 540, textAlign: 'center' }}><T size={170} w={800} color={INK} style={{ lineHeight: 1, fontVariantNumeric: 'tabular-nums' }}>{v.toLocaleString('en-IN')}</T><T size={48} w={650} color="#77757A">streams, 12 महीने में</T></div>
      <div style={{ position: 'absolute', left: 72, right: 72, top: 800, height: 150, background: ok ? RED : low > 0.5 ? INK : '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 26, opacity: Math.max(ease(t, at(0, 0.5), 0.5), 0) }}><Icon name="IndianRupee" size={78} color={ok || low > 0.5 ? '#fff' : RED} at={at(0, 0.6)} w={2.6} /><T size={62} w={800} color={ok || low > 0.5 ? '#fff' : INK}>{low > 0.5 ? 'Recording का पैसा ₹0' : ok ? 'पैसा बनना शुरू' : '1,000 तक पहुँचो'}</T></div>
      {[0, 1].map((c) => {
        const q = ease(t, c ? XT : at(2, 0.1), 0.6);
        return (
          <div key={c} style={{ position: 'absolute', left: c ? 549 : 72, top: 975, width: 459, height: 390, background: '#fff', opacity: ppl, transform: `translateY(${(1 - ppl) * 200}px)`, overflow: 'hidden' }}>
            <T size={42} w={750} color={INK} style={{ position: 'absolute', left: 28, top: 20 }}>{c ? '1 दोस्त बार बार' : 'अलग अलग लोग'}</T>
            <svg width="459" height="300" style={{ position: 'absolute', left: 0, top: 90 }}>
              {Array.from({ length: 8 }).map((_, i) => { const s = ease(q, i * 0.08, 0.4, Easing.linear); return <g key={i} transform={`translate(${72 + (i % 4) * 105} ${62 + Math.floor(i / 4) * 130}) scale(${s})`} opacity={c && i ? 0.28 : 1}><circle r="27" fill={c ? INK : i % 2 ? '#7E141C' : RED} /><path d="M-42 68 C-42 36 -24 32 0 32 C24 32 42 36 42 68 Z" fill={c ? INK : i % 2 ? '#7E141C' : RED} /></g>; })}
            </svg>
            <div style={{ position: 'absolute', right: 18, top: 14, width: 64, height: 64, borderRadius: '50%', background: c ? INK : RED, display: 'flex', alignItems: 'center', justifyContent: 'center', transform: `scale(${q})` }}>{c ? <X size={42} color="#fff" strokeWidth={4} /> : <Check size={42} color="#fff" strokeWidth={4} />}</div>
          </div>
        );
      })}
    </>
  );
};

const FocusG = ({ at }) => {
  const t = useT();
  const sw = ease(t, at(0, 0.52), 0.9, IO);
  return (
    <>
      {Array.from({ length: 10 }).map((_, i) => {
        const p = ease(t, 0.1 + i * 0.09, 0.5);
        const hero = i === 0;
        const x = 72 + (i % 5) * 190;
        const y = 290 + Math.floor(i / 5) * 215;
        const S = hero ? { left: x + (290 - x) * sw, top: y + (560 - y) * sw, width: 176 + 324 * sw, height: 176 + 324 * sw, background: RED, zIndex: 2, boxShadow: sw > 0.1 ? '0 40px 90px rgba(20,20,22,0.35)' : 'none' } : { left: x, top: y + sw * 120 * (1 + rand(i)), width: 176, height: 176, background: '#CFCBC3', opacity: 1 - sw };
        return <div key={i} style={{ position: 'absolute', transform: `scale(${p}) rotate(${hero ? 0 : sw * (rand(i) - 0.5) * 60}deg)`, display: 'flex', alignItems: 'center', justifyContent: 'center', ...S }}><Music size={hero ? 80 + 170 * sw : 80} color="#fff" strokeWidth={2.2} /></div>;
      })}
      <T size={60} w={750} color={INK} style={{ position: 'absolute', left: 0, right: 0, top: 740, textAlign: 'center', opacity: 1 - sw }}>10 गाने, 0 मेहनत</T>
      <svg width="1080" height="1400" style={{ position: 'absolute', left: 0, top: 110, opacity: sw }}>{Array.from({ length: 24 }).map((_, i) => { const a = (i / 24) * Math.PI * 2; const r = 400 + 26 * Math.sin(t * 5 + i * 1.3); return <line key={i} x1={540 + Math.cos(a) * 385} y1={700 + Math.sin(a) * 385} x2={540 + Math.cos(a) * (r + 30)} y2={700 + Math.sin(a) * (r + 30)} stroke={i % 2 ? INK : RED} strokeWidth="12" />; })}</svg>
      <T size={84} w={800} color={RED} style={{ position: 'absolute', left: 0, right: 0, top: 1282, textAlign: 'center', opacity: sw }}>1 गाना, पूरी मेहनत</T>
    </>
  );
};

const CanvasG = ({ at }) => {
  const t = useT();
  const sec = (t * 1) % 6;
  const lip = ease(t, at(1, 0.02), 0.5);
  const show = ease(t, at(0, 0.2), 0.8);
  const road = (t * 420) % 200;
  return (
    <Phone x={210} w={660} t={t} bg={INK}>
      <div style={{ position: 'absolute', inset: 0, clipPath: `inset(${(1 - show) * 50}% 0 ${(1 - show) * 50}% 0)` }}>
        <svg width="624" height="1064" viewBox="0 0 624 1064">
          <defs><linearGradient id="cvs" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#2A0A0E" /><stop offset="0.5" stopColor="#B3202B" /><stop offset="0.52" stopColor="#1A1A1D" /></linearGradient></defs>
          <rect width="624" height="1064" fill="url(#cvs)" />
          <circle cx="312" cy="450" r="110" fill="#FFD9B8" />
          <path d="M0 545 L120 440 L230 520 L380 400 L500 500 L624 430 L624 560 L0 560 Z" fill="#4A0E14" />
          <rect y="545" width="624" height="519" fill="#1A1A1D" />
          <path d="M292 548 L332 548 L600 1064 L24 1064 Z" fill="#3A3A40" />
          {[0, 1, 2, 3].map((i) => { const q = Math.pow(((i * 200 + road) % 800) / 800, 2.2); return <rect key={i} x={312 - 2 - 12 * q} y={548 + q * 516} width={4 + 24 * q} height={8 + 90 * q} fill="#fff" />; })}
          {Array.from({ length: 26 }).map((_, i) => { const y = (rand(i) * 1064 + t * (700 + rand(i + 9) * 400)) % 1064; return <line key={i} x1={rand(i + 40) * 624} x2={rand(i + 40) * 624 - 8} y1={y} y2={y + 44} stroke="#fff" strokeWidth="3" opacity="0.35" />; })}
        </svg>
      </div>
      <div style={{ position: 'absolute', inset: 0, opacity: lip }}><Singer w={624} h={1064} s={1.15} /><svg width="624" height="1064" style={{ position: 'absolute', inset: 0 }}><ellipse cx="312" cy="530" rx="24" ry={6 + 15 * Math.abs(Math.sin(t * 9))} fill="#5A1218" /></svg></div>
      <div style={{ position: 'absolute', left: 32, top: 34, background: RED, padding: '12px 24px 4px' }}><T size={44} w={800} color="#fff">{lip > 0.5 ? 'गाते हुए मत दिखो' : 'Canvas: 3 से 8 second'}</T></div>
      {lip > 0.5 && <div style={{ position: 'absolute', left: 212, top: 600, width: 200, height: 200, borderRadius: '50%', background: INK, display: 'flex', alignItems: 'center', justifyContent: 'center', transform: `scale(${ease(t, at(1, 0.3), 0.5, Easing.out(Easing.back(2)))})` }}><X size={130} color="#fff" strokeWidth={3} /></div>}
      <div style={{ position: 'absolute', left: 36, right: 36, bottom: 40 }}>
        <T size={58} w={800} color="#fff">नया गाना</T><T size={38} w={550} color="rgba(255,255,255,0.8)">आपका नाम</T>
        <div style={{ height: 12, marginTop: 14, background: 'rgba(255,255,255,0.3)' }}><div style={{ width: `${(sec / 6) * 100}%`, height: '100%', background: '#fff' }} /></div>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 70, marginTop: 26 }}><Repeat size={56} color="#FF4350" strokeWidth={2.6} /><div style={{ width: 118, height: 118, borderRadius: '50%', background: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><Play size={58} color={INK} fill={INK} /></div><Heart size={56} color="#fff" strokeWidth={2.4} /></div>
      </div>
    </Phone>
  );
};

const Saves = ({ at }) => {
  const t = useT();
  const fade = ease(t, at(0, 0.5), 1, IO);
  const sv = ease(t, at(1, 0.12), 0.5, Easing.out(Easing.back(2)));
  const side = (k) => {
    const on = k ? 1 : 1 - fade * 0.75;
    const bars = Array.from({ length: 8 }).map((_, i) => (k ? ease(t, at(1, 0.5) + i * 0.14, 0.5) : ease(t, 0.4 + i * 0.05, 0.4) * (i === 0 ? 1 : 0)));
    return (
      <div key={k} style={{ position: 'absolute', left: k ? 549 : 72, top: 275, width: 459, height: 1090, background: k ? INK : '#fff', overflow: 'hidden', transform: `translateY(${(1 - ease(t, k ? at(1, 0) - 0.25 : 0.05, 0.9)) * 1200}px)` }}>
        <T size={54} w={800} color={k ? '#fff' : INK} style={{ position: 'absolute', left: 34, top: 28 }}>{k ? 'Save किया' : 'बस सुना'}</T>
        <div style={{ position: 'absolute', left: 80, top: 140, width: 300, height: 300, background: k ? RED : '#CFCBC3', opacity: on, display: 'flex', alignItems: 'center', justifyContent: 'center' }}><Music size={150} color="#fff" strokeWidth={2.2} /></div>
        <div style={{ position: 'absolute', left: 150, top: 480, width: 160, height: 160, display: 'flex', alignItems: 'center', justifyContent: 'center', transform: `scale(${k ? 0.8 + 0.35 * sv + 0.05 * Math.sin(t * 6) : 0.8})`, opacity: k ? 1 : on }}><Heart size={140} color={k ? '#FF4350' : '#9A968E'} fill={k && sv > 0.5 ? '#FF4350' : 'none'} strokeWidth={2} /></div>
        <T size={40} w={650} color={k ? 'rgba(255,255,255,0.8)' : '#77757A'} style={{ position: 'absolute', left: 34, top: 690 }}>कितनी बार सुना</T>
        <div style={{ position: 'absolute', left: 34, right: 34, bottom: 40, height: 290, display: 'flex', alignItems: 'flex-end', gap: 12 }}>{bars.map((p, i) => <div key={i} style={{ flex: 1, height: '100%', background: k ? 'rgba(255,255,255,0.1)' : PAPER, display: 'flex', alignItems: 'flex-end' }}><div style={{ width: '100%', height: `${p * (k ? 62 + 30 * rand(i + 3) : 45)}%`, background: k ? '#FF4350' : '#9A968E' }} /></div>)}</div>
        {!k && <T size={76} w={800} color={RED} style={{ position: 'absolute', left: 0, right: 0, top: 240, textAlign: 'center', opacity: fade, transform: 'rotate(-7deg)' }}>भूल गया</T>}
      </div>
    );
  };
  return <>{side(0)}{side(1)}</>;
};

const Logo = ({ size, tone }) => (
  <span style={{ fontFamily: F.sans, fontWeight: 800, fontSize: size, letterSpacing: 0, color: tone.fg, whiteSpace: 'nowrap' }}>
    SOCIAL<span style={{ color: tone.acc }}>PARTNER</span> <span style={{ fontWeight: 500, fontSize: size * 0.72, letterSpacing: 2, opacity: 0.75 }}>DIGITAL</span>
  </span>
);
const Outro = ({ g, tone, ad }) => {
  const t = useT();
  return (
    <>
      <div style={{ position: 'absolute', left: 540, top: 830, transform: `translateX(-50%) translateY(${(1 - ease(t, 0, 1.1)) * 1200}px)` }}><Vinyl size={760} t={t} label={PAPER} icon={<Icon C={Play} size={150} color={RED} at={0.5} />} /></div>
      <div style={{ position: 'absolute', left: 72, right: 72, top: 290 }}>
        <Up at={0.15}><T size={54} w={600} color="#fff">{g.next ? 'अगला lesson' : ad.season ? `Season ${ad.season} पूरा` : 'Course पूरा'}</T></Up>
        <Head text={g.next ?? 'अब तुम्हारी बारी'} tone={{ ...tone }} size={Math.min(132, 1720 / Array.from(g.next ?? 'अब तुम्हारी बारी').length)} at={0.25} />
        <Up at={0.7} style={{ marginTop: 60 }}><Logo size={54} tone={tone} /></Up>
      </div>
    </>
  );
};

const KINDS = { title: Title, big: Big, compare: Compare, doc: Doc, search: SearchG, steps: Steps, channel: ChannelG, badge: Badge, daw: Daw, network: Network, countdown: Countdown, timeline: Timeline, short: ShortG, ads: Ads, streams: Streams, growth: Growth, funnel: Funnel, retention: Retention, week: Week, adplayer: AdPlayer, stage: Stage, chat: Chat, layers: Layers, claim: ClaimG, blank: Blank, donut: Donut, ledger: Ledger, prompt: Prompt, room: Room, shoot: Shoot, thumb: Thumb, toggle: Toggle, days: Days, reel: ReelG, profile: ProfileG, spread: Spread, trial: Trial, merge: Merge, tags: Tags, path: Path, sprofile: SProfile, pitch: PitchG, doors: Doors, crash: Crash, meter: Meter, focus: FocusG, canvas: CanvasG, saves: Saves, outro: Outro };

// ── frame ───────────────────────────────────────────────────────────
const WIPE = 0.5;
const wipe = (p) => `polygon(0 ${118 - p * 136}%, 100% ${100 - p * 118}%, 100% 100%, 0 100%)`;
const Scene = ({ sec, ad, first, i }) => {
  const t = useT();
  const { fps } = useVideoConfig();
  const g = sec.graphic;
  const tone = toneOf(g);
  const len = sec.end - sec.start;
  const at = (k, f = 0) => {
    const l = sec.lines[Math.min(k, sec.lines.length - 1)];
    return l.start + f * l.dur;
  };
  const G = KINDS[g.kind];
  const band = first ? 1 : ease(t, 0, WIPE, IO);
  const main = first ? 1 : ease(t, 0.1, WIPE, IO);
  const n = String(ad.n).padStart(2, '0');
  return (
    <AbsoluteFill>
      {band < 1 || main < 1 ? <AbsoluteFill style={{ background: tone.bg === RED ? INK : RED, clipPath: wipe(band) }} /> : null}
      <AbsoluteFill style={{ background: tone.bg, clipPath: main < 1 ? wipe(main) : undefined, overflow: 'hidden' }}>
        <AbsoluteFill style={{ transform: `scale(${1 + 0.022 * (t / Math.max(4, len))})`, transformOrigin: '50% 42%' }}>
          <G g={g} tone={tone} at={at} n={sec.lines.length} ad={ad} fps={fps} />
        </AbsoluteFill>
        <div style={{ position: 'absolute', left: 72, right: 72, top: 112, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <Logo size={34} tone={tone} />
          <T size={34} w={700} color={tone.fg}>{ad.season ? `S${ad.season}\u2002|\u2002` : ''}{n} / {ad.of}</T>
        </div>
        <div style={{ position: 'absolute', left: 72, right: 72, top: 178, height: 4, background: tone.line }}>
          <div style={{ height: 4, width: `${((sec.abs + Math.min(t, len)) / ad.duration) * 100}%`, background: tone.acc }} />
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

const Caption = ({ ad }) => {
  const t = useT();
  const si = ad.sections.reduce((m, s, i) => (t >= s.start + (i ? 0.3 : 0) ? i : m), 0);
  const tone = toneOf(ad.sections[si].graphic);
  const lines = ad.sections[si].lines;
  const li = lines.reduce((m, l, i) => (t >= l.start - 0.05 ? i : m), 0);
  const line = lines[li];
  const words = parseCap(line.cap);
  const total = words.reduce((n, w) => n + w.text.length + 1, 0);
  const wt = wordTimes(line, words.length);
  let acc = 0;
  words.forEach((w, j) => {
    w.t = wt ? wt[j] : line.start + (line.dur * acc) / total;
    acc += w.text.length + 1;
  });
  // break into phrases at punctuation, at most ~30 characters
  const chunks = [[]];
  let len = 0;
  words.forEach((w) => {
    const cur = chunks[chunks.length - 1];
    const prev = cur[cur.length - 1];
    if (cur.length && (len + w.text.length > 30 || (/[।?!…]$/.test(prev.text)) || (/[,]$/.test(prev.text) && len > 14))) {
      chunks.push([]);
      len = 0;
    }
    chunks[chunks.length - 1].push(w);
    len += w.text.length + 1;
  });
  // no lonely last word: pull it back up (captions may wrap to two rows)
  for (let j = chunks.length - 1; j > 0; j--) {
    const L = (ch) => ch.reduce((n, w) => n + w.text.length + 1, 0);
    if (L(chunks[j]) < 13 && L(chunks[j - 1]) + L(chunks[j]) < 48 && !/[।?!…]$/.test(chunks[j - 1][chunks[j - 1].length - 1].text)) chunks[j - 1].push(...chunks.splice(j, 1)[0]);
  }
  const c = chunks.reduce((m, ch, j) => (t >= ch[0].t - 0.06 ? j : m), 0);
  const chunk = chunks[c];
  const p = ease(t, chunk[0].t - 0.06, 0.3);
  const overlay = ['title', 'outro'].includes(ad.sections[si].graphic.kind);
  const chars = chunk.reduce((n, w) => n + w.text.length + 1, 0);
  const fs = chars > 29 && chars < 37 ? 58 : 66; // keep near-misses on one row
  return (
    <div style={{ position: 'absolute', left: 72, right: 72, top: 1410, height: 210, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      <div style={{ fontFamily: F.anek, fontSize: fs, textAlign: 'center', textWrap: 'balance', transform: `translateY(${(1 - p) * 18}px)`, opacity: p, background: overlay ? (tone.bg === RED ? INK : '#000') : 'transparent', padding: overlay ? '18px 34px 8px' : 0 }}>
        {chunk.map((w, j) => (
          <React.Fragment key={j}><span style={{ fontFamily: F.anek, fontWeight: 750, fontSize: fs, lineHeight: 1.25, color: w.star || w.under ? (overlay ? '#FF4350' : tone.acc) : overlay ? '#fff' : tone.fg, opacity: 0.32 + 0.68 * ease(t, w.t - 0.05, 0.15) }}>{w.text}</span>{' '}</React.Fragment>
        ))}
      </div>
    </div>
  );
};

export const CourseReel = ({ ad }) => {
  const { fps } = useVideoConfig();
  return (
    <AbsoluteFill style={{ background: INK }}>
      <style>{'.draw svg *{stroke-dasharray:70;stroke-dashoffset:var(--o)}'}</style>
      {ad.sections.map((s, i) => (
        <Sequence key={i} from={Math.round(s.start * fps)} durationInFrames={Math.max(1, Math.round((s.end - s.start + (i < ad.sections.length - 1 ? 0.7 : 0)) * fps))}>
          <Scene i={i} first={i === 0} ad={ad} sec={{ ...s, abs: s.start, start: 0, end: s.end - s.start, lines: s.lines.map((l) => ({ ...l, start: l.start - s.start })) }} />
        </Sequence>
      ))}
      <Caption ad={ad} />
      <Audio src={staticFile(`voice/${ad.id}.wav`)} />
      <Audio src={staticFile(`music/${ad.id}-bed.wav`)} />
    </AbsoluteFill>
  );
};
