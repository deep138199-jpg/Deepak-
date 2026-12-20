import React from 'react';
import { AbsoluteFill, Audio, Sequence, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from 'remotion';
import { F } from './theme';
import { parseCap, wordTimes } from './AdReel';

// Dark "AI tips & tools" look: neon glows over a moving perspective grid, story bars, 3D glass cards with
// light sweeps, and punchy 3-4 word captions at the bottom. Only the logo, no offer.
const THEMES = {
  dark: {
    bg: '#05050B', ink: '#FFFFFF', dim: 'rgba(255,255,255,0.30)', muted: 'rgba(255,255,255,0.64)',
    glass: 'rgba(255,255,255,0.055)', edge: 'rgba(255,255,255,0.12)', soft: 'rgba(255,255,255,0.06)',
    violet: '#8B5CF6', cyan: '#22D3EE', pink: '#F472B6', amber: '#FBBF24', green: '#34D399',
    card: 'linear-gradient(160deg, rgba(28,24,48,0.96), rgba(10,10,20,0.96))', solid: '#0B0A18', onGrad: '#0B0B12',
    shadow: '0 4px 24px rgba(0,0,0,0.8)', light: false,
  },
  // the red & white look of the earlier explainer reels
  light: {
    bg: '#F6F5F1', ink: '#111114', dim: '#C9C7C2', muted: '#6B6B73',
    glass: '#FFFFFF', edge: 'rgba(17,17,20,0.09)', soft: 'rgba(229,35,46,0.08)',
    violet: '#E5232E', cyan: '#E5232E', pink: '#FF6B6B', amber: '#F59E0B', green: '#16A34A',
    card: '#FFFFFF', solid: '#FFFFFF', onGrad: '#FFFFFF',
    shadow: 'none', light: true,
  },
};
let D = THEMES.dark;
let GRAD = '';
const setTheme = (name) => {
  D = THEMES[name] ?? THEMES.dark;
  GRAD = D.light ? 'linear-gradient(100deg, #E5232E, #FF4B55)' : `linear-gradient(100deg, ${D.cyan}, ${D.violet} 55%, ${D.pink})`;
};
setTheme('dark');
const clamp = { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' };
const easeOut = (x) => 1 - Math.pow(1 - x, 3);
const rand = (i) => {
  const x = Math.sin(i * 127.1 + 311.7) * 43758.5453;
  return x - Math.floor(x);
};

const useSec = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  return { t: frame / fps, fps };
};
const useSpr = (at, config = { damping: 14, stiffness: 160 }) => {
  const { t, fps } = useSec();
  return spring({ frame: (t - at) * fps, fps, config });
};
// 3D entrance: tilts up from below like a card being dealt
const Enter3D = ({ at, children, style, from = 120, tilt = 38 }) => {
  const p = useSpr(at);
  return (
    <div style={{ perspective: 1600, ...style }}>
      <div style={{ opacity: interpolate(p, [0, 0.6], [0, 1], clamp), transform: `translateY(${(1 - p) * from}px) rotateX(${(1 - p) * tilt}deg) scale(${0.86 + 0.14 * p})`, transformOrigin: '50% 100%' }}>{children}</div>
    </div>
  );
};
const Pop = ({ at, children, style }) => {
  const p = useSpr(at, { damping: 11, stiffness: 200 });
  return <div style={{ opacity: interpolate(p, [0, 0.5], [0, 1], clamp), transform: `scale(${0.4 + 0.6 * p})`, ...style }}>{children}</div>;
};

// Glass card with a rotating gradient rim and a light sweep that passes once after it lands
const Glass = ({ children, style, at = 0, glow = D.violet, rim = true }) => {
  const { t } = useSec();
  const sweep = interpolate(t, [at + 0.35, at + 1.25], [-60, 160], clamp);
  const ang = (t * 70) % 360;
  return (
    <div style={{ position: 'relative', borderRadius: 42, padding: 3, background: rim ? (D.light ? `conic-gradient(from ${ang}deg, #E5232E, #FFD5D7, #FFFFFF, #FFD5D7, #E5232E)` : `conic-gradient(from ${ang}deg, ${D.cyan}, ${D.violet}, ${D.pink}, ${D.cyan}88, ${D.cyan})`) : D.edge, boxShadow: D.light ? '0 40px 90px -36px rgba(17,17,20,0.30)' : `0 50px 140px -40px ${glow}aa`, ...style }}>
      <div style={{ position: 'relative', overflow: 'hidden', borderRadius: 40, background: D.card, padding: style?.padding ?? 48 }}>
        <div style={{ position: 'absolute', top: 0, bottom: 0, left: `${sweep}%`, width: '35%', background: D.light ? 'linear-gradient(100deg, transparent, rgba(229,35,46,0.10), transparent)' : 'linear-gradient(100deg, transparent, rgba(255,255,255,0.13), transparent)', transform: 'skewX(-18deg)', pointerEvents: 'none' }} />
        {children}
      </div>
    </div>
  );
};
const GradText = ({ children, style }) => (
  <span style={{ background: GRAD, WebkitBackgroundClip: 'text', backgroundClip: 'text', color: 'transparent', ...style }}>{children}</span>
);
const Rich = ({ text }) =>
  text.split(/([*_][^*_]+[*_])/).map((p, i) => (/^[*_].*[*_]$/.test(p) ? <GradText key={i}>{p.slice(1, -1)}</GradText> : <span key={i}>{p}</span>));
const Txt = ({ children, size = 48, w = 700, color = D.ink, style }) => (
  <div style={{ fontFamily: F.hind, fontWeight: w, fontSize: size, color, lineHeight: 1.25, ...style }}>{children}</div>
);
// Headline whose words rise out of a mask one by one; *x* words get the gradient
const Kinetic = ({ text, at, size = 96, gap = 0.09, align = 'center' }) => {
  const { t, fps } = useSec();
  let k = 0;
  return (
    <div style={{ textAlign: align }}>
      {text.split('\n').map((row, r) => (
        <div key={r} style={{ display: 'flex', flexWrap: 'wrap', justifyContent: align === 'center' ? 'center' : 'flex-start', gap: `0 ${size * 0.26}px` }}>
          {row.split(/(\*[^*]+\*)/).filter(Boolean).flatMap((seg) => {
            const acc = seg.startsWith('*');
            return seg.replace(/\*/g, '').trim().split(' ').filter(Boolean).map((w) => ({ w, acc }));
          }).map(({ w, acc }) => {
            const i = k++;
            const p = spring({ frame: (t - at - i * gap) * fps, fps, config: { damping: 15, stiffness: 170 } });
            return (
              <span key={i} style={{ display: 'inline-block', overflow: 'hidden', paddingBottom: size * 0.12 }}>
                <span style={{ display: 'inline-block', transform: `translateY(${(1 - p) * 110}%) rotate(${(1 - p) * 6}deg)`, fontFamily: F.hind, fontWeight: 700, fontSize: size, lineHeight: 1.15, color: D.ink }}>
                  {acc ? <GradText>{w}</GradText> : w}
                </span>
              </span>
            );
          })}
        </div>
      ))}
    </div>
  );
};

const Logo = ({ size = 36 }) => (
  <span style={{ fontFamily: F.sans, fontWeight: 800, fontSize: size, letterSpacing: 1, color: D.ink, whiteSpace: 'nowrap' }}>
    SOCIAL<GradText>PARTNER</GradText> <span style={{ fontWeight: 600, color: D.muted, fontSize: size * 0.7, letterSpacing: 3 }}>DIGITAL</span>
  </span>
);
const Chip = ({ children, color = D.cyan, style }) => (
  <div style={{ display: 'inline-flex', alignItems: 'center', gap: 10, padding: '12px 26px', borderRadius: 40, background: `${color}1f`, border: `2px solid ${color}77`, fontFamily: F.hind, fontWeight: 700, fontSize: 32, color: D.ink, ...style }}>{children}</div>
);
// App-icon style tile with a monogram: no real logos
const AppTile = ({ g, size = 150 }) => (
  <div style={{ width: size, height: size, borderRadius: size * 0.27, background: `linear-gradient(145deg, ${g.color}, ${g.color2 ?? D.violet})`, display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: `0 20px 60px -14px ${g.color}cc, inset 0 2px 0 rgba(255,255,255,0.35)`, flex: 'none' }}>
    <span style={{ fontFamily: F.sans, fontWeight: 900, fontSize: size * 0.42, color: 'white', letterSpacing: -1, textShadow: '0 4px 14px rgba(0,0,0,0.3)' }}>{g.mono}</span>
  </div>
);

// ── graphics ────────────────────────────────────────────────────────
const Hook = ({ g, at }) => {
  const { t } = useSec();
  const ring = (t * 90) % 360;
  const p = useSpr(0.02, { damping: 10, stiffness: 120 });
  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center' }}>
      <div style={{ position: 'relative', width: 330, height: 330, transform: `scale(${p})` }}>
        <div style={{ position: 'absolute', inset: 0, borderRadius: '50%', background: `conic-gradient(from ${ring}deg, ${D.cyan}, transparent 30%, ${D.violet} 50%, transparent 70%, ${D.pink})`, filter: 'blur(1px)' }} />
        <div style={{ position: 'absolute', inset: 10, borderRadius: '50%', background: D.solid }} />
        {[0, 1, 2].map((i) => {
          const a = t * 1.6 + (i * Math.PI * 2) / 3;
          return <div key={i} style={{ position: 'absolute', left: 165 + Math.cos(a) * 178 - 10, top: 165 + Math.sin(a) * 178 - 10, width: 20, height: 20, borderRadius: 20, background: [D.cyan, D.violet, D.pink][i], boxShadow: `0 0 24px ${[D.cyan, D.violet, D.pink][i]}` }} />;
        })}
        <div style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 170, transform: `translateY(${Math.sin(t * 2.4) * 8}px)` }}>{g.icon}</div>
      </div>
      <div style={{ marginTop: 50 }}>
        <Kinetic text={g.big} at={0.25} size={100} />
      </div>
      {g.sub && (
        <Pop at={at(g.subLine ?? 1, 0)} style={{ marginTop: 40 }}>
          <Chip color={D.violet}>{g.sub}</Chip>
        </Pop>
      )}
    </div>
  );
};

const Tip = ({ g, at }) => {
  const { t } = useSec();
  const k = easeOut(interpolate(t, [0, 0.9], [0, 1], clamp));
  return (
    <div style={{ position: 'relative' }}>
      <div style={{ position: 'absolute', top: -230, right: -20, fontFamily: F.sans, fontWeight: 900, fontSize: 380, lineHeight: 1, color: 'transparent', WebkitTextStroke: D.light ? `3px rgba(229,35,46,${0.28 * k})` : `3px rgba(255,255,255,${0.18 * k})`, transform: `translateX(${(1 - k) * 120}px)` }}>
        {g.big ?? String(g.n).padStart(2, '0')}
      </div>
      <Pop at={0.05}>
        <div style={{ display: 'inline-flex', padding: '14px 30px', borderRadius: 40, background: GRAD, fontFamily: F.sans, fontWeight: 800, fontSize: 30, letterSpacing: 4, color: D.onGrad, boxShadow: `0 10px 40px ${D.violet}88` }}>
          {g.tag ?? `TIP ${String(g.n).padStart(2, '0')}`}
        </div>
      </Pop>
      <Enter3D at={0.15} style={{ marginTop: 34 }}>
        <Glass at={0.15}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 32 }}>
            <div style={{ width: 140, height: 140, flex: 'none', borderRadius: 38, background: D.soft, border: `2px solid ${D.violet}77`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 80, transform: `rotate(${Math.sin(t * 2) * 4}deg)` }}>{g.icon}</div>
            <Txt size={62}><Rich text={g.title} /></Txt>
          </div>
          {g.sub && (
            <Enter3D at={at(g.subLine ?? 1, 0)} from={30} tilt={20}>
              <div style={{ marginTop: 36, paddingTop: 32, borderTop: `2px solid ${D.edge}` }}>
                <Txt size={42} w={500} color={D.muted}><Rich text={g.sub} /></Txt>
              </div>
            </Enter3D>
          )}
        </Glass>
      </Enter3D>
    </div>
  );
};

const Tool = ({ g, at }) => {
  const { t } = useSec();
  const p = useSpr(0.05, { damping: 10, stiffness: 140 });
  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
      <Pop at={0.02}>
        <div style={{ fontFamily: F.sans, fontWeight: 800, fontSize: 30, letterSpacing: 6, color: D.muted }}>AI TOOL #{g.n}</div>
      </Pop>
      <div style={{ position: 'relative', marginTop: 40, transform: `scale(${p}) rotate(${(1 - p) * -20}deg) translateY(${Math.sin(t * 2.2) * 10}px)` }}>
        {[0, 1].map((i) => {
          const r = ((t * 0.8 + i * 0.5) % 1);
          return <div key={i} style={{ position: 'absolute', left: '50%', top: '50%', width: 260 + r * 260, height: 260 + r * 260, marginLeft: -(130 + r * 130), marginTop: -(130 + r * 130), borderRadius: '50%', border: `3px solid ${g.color}`, opacity: (1 - r) * 0.5 }} />;
        })}
        <AppTile g={g} size={260} />
      </div>
      <div style={{ marginTop: 56 }}>
        <Kinetic text={g.name} at={0.3} size={92} />
      </div>
      <Enter3D at={at(1, 0)} style={{ marginTop: 40, width: '100%' }} from={60}>
        <Glass at={at(1, 0)} glow={g.color} style={{ padding: 40 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 24 }}>
            <div style={{ fontSize: 64 }}>{g.icon}</div>
            <Txt size={48}><Rich text={g.use} /></Txt>
          </div>
        </Glass>
      </Enter3D>
    </div>
  );
};

const Tools = ({ g, at, lines }) => {
  const { t } = useSec();
  const n = g.items.length;
  const a = at(0, 0.05);
  const b = at(0, 0.95);
  return (
    <div>
      <div style={{ marginBottom: 50 }}>
        <Kinetic text={g.title} at={0.1} size={76} />
      </div>
      <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '40px 34px' }}>
        {g.items.map((it, i) => {
          const ti = a + ((b - a) * i) / Math.max(1, n - 1);
          const on = t >= ti && t < ti + (b - a) / n + 0.25;
          return (
            <Pop key={i} at={0.2 + i * 0.12}>
              <div style={{ width: 270, display: 'flex', flexDirection: 'column', alignItems: 'center', transform: `scale(${on ? 1.12 : 1}) translateY(${Math.sin(t * 2 + i) * 6}px)`, filter: t >= at(lines - 1, 0) ? `drop-shadow(0 0 22px ${it.color}aa)` : 'none' }}>
                <AppTile g={it} size={170} />
                <Txt size={34} style={{ marginTop: 18, textAlign: 'center', fontFamily: F.sans, fontWeight: 800 }}>{it.short ?? it.name}</Txt>
                <Txt size={28} w={500} color={on ? D.cyan : D.muted} style={{ textAlign: 'center' }}>{it.job}</Txt>
              </div>
            </Pop>
          );
        })}
      </div>
    </div>
  );
};

const Prompt = ({ g, at }) => {
  const { t } = useSec();
  const a = at(g.typeLine ?? 0, 0);
  const b = at(g.typeEnd ?? g.typeLine ?? 0, 1);
  const n = Math.round(interpolate(t, [a, b], [0, g.text.length], clamp));
  const ra = at(g.replyLine ?? 99, 0);
  const rn = Math.round(interpolate(t, [ra, ra + 0.7], [0, g.reply ? g.reply.length : 0], clamp));
  const showReply = g.reply && t >= ra;
  const dots = g.reply && t >= b && !showReply;
  return (
    <div>
      <Pop at={0.05} style={{ display: 'flex', justifyContent: 'center', marginBottom: 34 }}>
        <Chip color={D.green}><span style={{ width: 16, height: 16, borderRadius: 16, background: D.green, boxShadow: `0 0 18px ${D.green}` }} />{g.label ?? 'AI chat'}</Chip>
      </Pop>
      <Enter3D at={0.15}>
        <Glass at={0.15} style={{ padding: 42, marginLeft: 60 }}>
          <Txt size={22} w={500} color={D.muted} style={{ fontFamily: F.sans, letterSpacing: 4 }}>YOU</Txt>
          <Txt size={44} w={500} style={{ marginTop: 12, minHeight: 60 }}>
            {g.text.slice(0, n)}
            <span style={{ display: 'inline-block', width: 6, height: 50, marginLeft: 4, verticalAlign: 'middle', background: D.cyan, boxShadow: `0 0 14px ${D.cyan}`, opacity: Math.sin(t * 10) > 0 ? 1 : 0 }} />
          </Txt>
        </Glass>
      </Enter3D>
      {dots && (
        <div style={{ display: 'flex', gap: 16, marginTop: 34, marginLeft: 24 }}>
          {[0, 1, 2].map((i) => (
            <div key={i} style={{ width: 24, height: 24, borderRadius: 24, background: D.cyan, transform: `translateY(${Math.sin(t * 9 + i) * 8}px)`, opacity: 0.5 + 0.5 * Math.abs(Math.sin(t * 5 + i)) }} />
          ))}
        </div>
      )}
      {showReply && (
        <Enter3D at={ra} from={40} style={{ marginTop: 34, marginRight: 60 }}>
          <Glass at={ra} glow={D.cyan} rim={false} style={{ padding: 42 }}>
            <Txt size={22} w={500} color={D.cyan} style={{ fontFamily: F.sans, letterSpacing: 4 }}>AI</Txt>
            <Txt size={46} style={{ marginTop: 12 }}>{g.reply.slice(0, rn).replace(/[*_]/g, '')}</Txt>
          </Glass>
        </Enter3D>
      )}
    </div>
  );
};

const List = ({ g, at, lines }) => {
  const { t } = useSec();
  const n = g.items.length;
  const ts = g.items.map((_, i) => (g.itemLines ? at(g.itemLines[i], 0.1) : at(0, 0.15) + ((at(lines - 1, 0.5) - at(0, 0.15)) * i) / Math.max(1, n - 1)));
  return (
    <div>
      <div style={{ marginBottom: 40 }}>
        <Kinetic text={g.title} at={0.05} size={72} />
      </div>
      {g.items.map(([icon, text], i) => {
        const cur = t >= ts[i] && (i === n - 1 || t < ts[i + 1]);
        return (
          <Enter3D key={i} at={ts[i]} from={60} style={{ marginTop: 24 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 30, padding: '30px 36px', borderRadius: 32, background: cur ? (D.light ? 'rgba(229,35,46,0.07)' : 'linear-gradient(100deg, rgba(34,211,238,0.18), rgba(139,92,246,0.14))') : D.glass, border: `2px solid ${cur ? D.cyan : D.edge}`, transform: `scale(${cur ? 1.04 : 1})`, boxShadow: cur ? `0 20px 60px -20px ${D.cyan}` : 'none' }}>
              <div style={{ width: 90, height: 90, borderRadius: 26, background: D.soft, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 56 }}>{icon}</div>
              <Txt size={48}><Rich text={text} /></Txt>
            </div>
          </Enter3D>
        );
      })}
    </div>
  );
};

const Formula = ({ g, at }) => {
  const { t } = useSec();
  const colors = [D.cyan, D.violet, D.pink, D.amber];
  return (
    <div>
      <div style={{ marginBottom: 46 }}>
        <Kinetic text={g.title} at={0.05} size={76} />
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 28 }}>
        {g.items.map(([en, hi], i) => {
          const a0 = at(g.itemLines?.[i] ?? i, 0.1);
          const on = t >= a0;
          const c = colors[i % 4];
          const pulse = on ? 1 + 0.03 * Math.sin((t - a0) * 6) * Math.exp(-(t - a0) * 2) : 1;
          return (
            <Enter3D key={i} at={a0} from={70}>
              <div style={{ height: 250, borderRadius: 36, padding: 36, background: on ? (D.light ? `linear-gradient(150deg, ${c}22, #FFFFFF)` : `linear-gradient(150deg, ${c}33, rgba(10,10,20,0.9))`) : D.glass, border: `3px solid ${on ? c : D.edge}`, boxShadow: on ? `0 30px 80px -30px ${c}` : 'none', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', transform: `scale(${pulse})` }}>
                <div style={{ fontFamily: F.sans, fontWeight: 900, fontSize: 32, color: c, letterSpacing: 3 }}>{String(i + 1).padStart(2, '0')}</div>
                <div>
                  <div style={{ fontFamily: F.hind, fontWeight: 700, fontSize: 62, color: D.ink, lineHeight: 1.15 }}>{en}</div>
                  <Txt size={34} w={500} color={D.muted}>{hi}</Txt>
                </div>
              </div>
            </Enter3D>
          );
        })}
      </div>
    </div>
  );
};

// One source in the middle, outputs around it; lines draw out, then each output pops
const Flow = ({ g, at }) => {
  const { t } = useSec();
  const W = 920;
  const H = 1000;
  const cx = W / 2;
  const cy = 250;
  const n = g.items.length;
  const pts = g.items.map((_, i) => ({ x: (W * (i + 0.5)) / n, y: 780 }));
  const ts = g.items.map((_, i) => at(g.itemLines?.[i] ?? i, 0.1));
  return (
    <div style={{ position: 'relative', width: W, height: H, margin: '0 auto' }}>
      <svg width={W} height={H} style={{ position: 'absolute', inset: 0, overflow: 'visible' }}>
        <defs>
          <linearGradient id="fl" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor={D.violet} />
            <stop offset="1" stopColor={D.cyan} />
          </linearGradient>
        </defs>
        {pts.map((p, i) => {
          const d = `M ${cx} ${cy + 110} C ${cx} ${cy + 330}, ${p.x} ${p.y - 330}, ${p.x} ${p.y - 110}`;
          const k = easeOut(interpolate(t, [ts[i] - 0.5, ts[i]], [0, 1], clamp));
          const len = 800;
          return (
            <g key={i}>
              <path d={d} fill="none" stroke="rgba(255,255,255,0.08)" strokeWidth={6} />
              <path d={d} fill="none" stroke="url(#fl)" strokeWidth={6} strokeLinecap="round" strokeDasharray={len} strokeDashoffset={len * (1 - k)} style={{ filter: `drop-shadow(0 0 10px ${D.cyan})` }} />
            </g>
          );
        })}
      </svg>
      <Pop at={0.05} style={{ position: 'absolute', left: cx - 170, top: cy - 110, width: 340 }}>
        <Glass at={0.05} style={{ padding: 30 }}>
          <div style={{ textAlign: 'center' }}>
            <div style={{ fontSize: 80 }}>{g.center[0]}</div>
            <Txt size={44}>{g.center[1]}</Txt>
          </div>
        </Glass>
      </Pop>
      {g.items.map(([icon, label], i) => (
        <Pop key={i} at={ts[i]} style={{ position: 'absolute', left: pts[i].x - 140, top: pts[i].y - 110, width: 280 }}>
          <div style={{ borderRadius: 32, padding: '28px 16px', textAlign: 'center', background: D.light ? '#FFFFFF' : 'linear-gradient(160deg, rgba(34,211,238,0.16), rgba(139,92,246,0.12))', border: `2px solid ${D.cyan}88`, boxShadow: `0 20px 60px -20px ${D.cyan}` }}>
            <div style={{ fontSize: 70 }}>{icon}</div>
            <Txt size={38}>{label}</Txt>
          </div>
        </Pop>
      ))}
    </div>
  );
};

const Warn = ({ g, at }) => {
  const { t } = useSec();
  const a = at(g.line ?? 0, 0.1);
  const shake = t > a && t < a + 0.5 ? Math.sin(t * 60) * 10 * (1 - (t - a) / 0.5) : 0;
  return (
    <Enter3D at={0.05}>
      <div style={{ transform: `translateX(${shake}px)` }}>
        <Glass at={0.05} glow={D.amber} style={{ padding: 50 }}>
          <div style={{ textAlign: 'center' }}>
            <div style={{ fontSize: 150 }}>⚠️</div>
            <Txt size={64} style={{ marginTop: 10 }}><Rich text={g.title} /></Txt>
            {g.text && (
              <Enter3D at={at(g.textLine ?? 1, 0)} from={20} tilt={15}>
                <Txt size={40} w={500} color={D.muted} style={{ marginTop: 26 }}><Rich text={g.text} /></Txt>
              </Enter3D>
            )}
          </div>
        </Glass>
      </div>
    </Enter3D>
  );
};

const Outro = () => {
  const { t } = useSec();
  const k = easeOut(interpolate(t, [0.1, 1.0], [0, 1], clamp));
  const burst = interpolate(t, [0.1, 1.2], [0, 1], clamp);
  return (
    <div style={{ position: 'relative', display: 'flex', flexDirection: 'column', alignItems: 'center', paddingTop: 120 }}>
      <div style={{ position: 'absolute', top: 160 - burst * 300, width: burst * 900, height: burst * 900, marginTop: -burst * 150, borderRadius: '50%', border: `4px solid ${D.violet}`, opacity: 1 - burst }} />
      <div style={{ opacity: k, transform: `scale(${0.7 + 0.3 * k})`, filter: `blur(${(1 - k) * 16}px)` }}>
        <Logo size={70} />
      </div>
      <div style={{ width: `${80 * k}%`, height: 10, borderRadius: 10, background: GRAD, marginTop: 44, boxShadow: `0 0 40px ${D.violet}` }} />
    </div>
  );
};

// Big number that counts up inside a ring that fills
const Stat = ({ g, at }) => {
  const { t } = useSec();
  const a = at(g.line ?? 0, 0.3);
  const k = easeOut(interpolate(t, [a, a + 1.4], [0, 1], clamp));
  const R = 230;
  const C = 2 * Math.PI * R;
  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center' }}>
      <Pop at={0.05}>
        <div style={{ position: 'relative', width: 540, height: 540 }}>
          <svg width={540} height={540} style={{ position: 'absolute', inset: 0, transform: 'rotate(-90deg)' }}>
            <circle cx={270} cy={270} r={R} fill="none" stroke={D.light ? 'rgba(17,17,20,0.08)' : 'rgba(255,255,255,0.1)'} strokeWidth={34} />
            <circle cx={270} cy={270} r={R} fill="none" stroke={D.violet} strokeWidth={34} strokeLinecap="round" strokeDasharray={C} strokeDashoffset={C * (1 - (k * g.value) / 100)} style={{ filter: `drop-shadow(0 0 16px ${D.violet}88)` }} />
          </svg>
          <div style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <span style={{ fontFamily: F.sans, fontWeight: 900, fontSize: 190, color: D.ink, letterSpacing: -6 }}>{Math.round(k * g.value)}</span>
            <span style={{ fontFamily: F.sans, fontWeight: 900, fontSize: 100, color: D.violet, marginTop: 40 }}>{g.suffix ?? '%'}</span>
          </div>
        </div>
      </Pop>
      <Enter3D at={at(g.labelLine ?? 1, 0)} style={{ marginTop: 40, width: '100%' }} from={50}>
        <Glass at={at(g.labelLine ?? 1, 0)} style={{ padding: 40 }}>
          <Txt size={48}><Rich text={g.label} /></Txt>
          {g.source && <Txt size={28} w={500} color={D.muted} style={{ marginTop: 16 }}>{g.source}</Txt>}
        </Glass>
      </Enter3D>
    </div>
  );
};

const KINDS = { hook: Hook, tip: Tip, tool: Tool, tools: Tools, prompt: Prompt, list: List, formula: Formula, flow: Flow, warn: Warn, stat: Stat, logo: Outro };

// ── frame pieces ─────────────────────────────────────────────────────
const Backdrop = () => {
  const { t } = useSec();
  const blob = (c, x, y, r, sp, ph, o) => (
    <div style={{ position: 'absolute', left: x + Math.sin(t * sp + ph) * 140, top: y + Math.cos(t * sp * 0.8 + ph) * 160, width: r, height: r, borderRadius: r, background: c, filter: 'blur(150px)', opacity: o }} />
  );
  const floor = D.light
    ? 'linear-gradient(rgba(229,35,46,0.22) 2px, transparent 2px), linear-gradient(90deg, rgba(17,17,20,0.10) 2px, transparent 2px)'
    : 'linear-gradient(rgba(139,92,246,0.35) 2px, transparent 2px), linear-gradient(90deg, rgba(34,211,238,0.28) 2px, transparent 2px)';
  return (
    <AbsoluteFill style={{ background: D.bg, overflow: 'hidden' }}>
      {D.light && <AbsoluteFill style={{ backgroundImage: 'linear-gradient(rgba(17,17,20,0.035) 2px, transparent 2px), linear-gradient(90deg, rgba(17,17,20,0.035) 2px, transparent 2px)', backgroundSize: '60px 60px' }} />}
      {blob(D.violet, -250, 150, 850, 0.32, 0, D.light ? 0.16 : 0.42)}
      {blob(D.cyan, 520, 850, 720, 0.28, 2, D.light ? 0.12 : 0.42)}
      {blob(D.pink, -150, 1350, 620, 0.38, 4, D.light ? 0.12 : 0.42)}
      <div style={{ position: 'absolute', left: -600, right: -600, bottom: -200, height: 900, perspective: 700 }}>
        <div style={{ position: 'absolute', inset: 0, transform: 'rotateX(68deg)', transformOrigin: '50% 100%', backgroundImage: floor, backgroundSize: '90px 90px', backgroundPosition: `0 ${(t * 60) % 90}px`, maskImage: 'linear-gradient(to top, black, transparent 85%)', WebkitMaskImage: 'linear-gradient(to top, black, transparent 85%)' }} />
      </div>
      {Array.from({ length: 34 }).map((_, i) => {
        const x = rand(i) * 1080;
        const sp = 20 + rand(i + 50) * 50;
        const y = 1920 - ((t * sp + rand(i + 99) * 1920) % 2000);
        const s = 3 + rand(i + 7) * 6;
        const c = D.light ? (i % 3 ? '#E5232E' : '#111114') : i % 3 ? D.cyan : D.pink;
        return <div key={i} style={{ position: 'absolute', left: x + Math.sin(t + i) * 20, top: y, width: s, height: s, borderRadius: s, background: c, opacity: (D.light ? 0.12 : 0.25) + rand(i + 3) * (D.light ? 0.25 : 0.5), boxShadow: D.light ? 'none' : `0 0 ${s * 3}px ${c}` }} />;
      })}
      {!D.light && <AbsoluteFill style={{ background: 'radial-gradient(ellipse at 50% 45%, transparent 45%, rgba(0,0,0,0.65))' }} />}
    </AbsoluteFill>
  );
};

// Diagonal light streak + flash at every section change
const Transitions = ({ ad }) => {
  const { t } = useSec();
  return (
    <>
      {ad.sections.slice(1).map((s, i) => {
        const k = interpolate(t, [s.start - 0.25, s.start + 0.35], [0, 1], clamp);
        if (k <= 0 || k >= 1) return null;
        const flash = Math.sin(k * Math.PI);
        return (
          <AbsoluteFill key={i} style={{ pointerEvents: 'none' }}>
            <div style={{ position: 'absolute', top: -400, bottom: -400, left: `${-60 + k * 200}%`, width: 260, background: D.light ? 'linear-gradient(90deg, transparent, rgba(229,35,46,0.25), rgba(255,255,255,0.9), rgba(229,35,46,0.25), transparent)' : `linear-gradient(90deg, transparent, ${D.cyan}55, #ffffffaa, ${D.violet}55, transparent)`, transform: 'rotate(18deg)', filter: 'blur(6px)' }} />
            <AbsoluteFill style={{ background: `radial-gradient(circle at 50% 50%, ${D.violet}44, transparent 60%)`, opacity: flash }} />
          </AbsoluteFill>
        );
      })}
    </>
  );
};

const Bars = ({ ad }) => {
  const { t } = useSec();
  return (
    <div style={{ position: 'absolute', top: 60, left: 56, right: 56, display: 'flex', gap: 12 }}>
      {ad.sections.map((s, i) => {
        const p = interpolate(t, [s.start, s.end], [0, 1], clamp);
        return (
          <div key={i} style={{ flex: 1, height: 8, borderRadius: 8, background: D.light ? 'rgba(17,17,20,0.10)' : 'rgba(255,255,255,0.16)', overflow: 'hidden' }}>
            <div style={{ width: `${p * 100}%`, height: '100%', background: GRAD, boxShadow: `0 0 12px ${D.cyan}` }} />
          </div>
        );
      })}
    </div>
  );
};

const Header = () => (
  <div style={{ position: 'absolute', top: 104, left: 56, right: 56, display: 'flex', justifyContent: 'center' }}>
    <Logo size={38} />
  </div>
);

// Captions in punchy chunks of up to 4 words; the spoken word gets a gradient pill
const Caption = ({ lines }) => {
  const { t, fps } = useSec();
  const i = lines.findIndex((l, k) => t >= l.start - 0.05 && (k === lines.length - 1 || t < lines[k + 1].start - 0.05));
  if (i < 0) return null;
  const line = lines[i];
  const words = parseCap(line.cap);
  const wt = wordTimes(line, words.length);
  const total = words.reduce((n, w) => n + w.text.length + 1, 0);
  let acc = 0;
  words.forEach((w, j) => {
    w.t = wt ? wt[j] : line.start + (line.dur * acc) / total;
    acc += w.text.length + 1;
  });
  const per = words.length <= 5 ? words.length : Math.ceil(words.length / Math.ceil(words.length / 4));
  const chunks = [];
  for (let j = 0; j < words.length; j += per) chunks.push(words.slice(j, j + per));
  let c = 0;
  chunks.forEach((ch, j) => {
    if (t >= ch[0].t - 0.05) c = j;
  });
  const chunk = chunks[c];
  const cs = chunk[0].t;
  const pin = spring({ frame: (t - cs + 0.05) * fps, fps, config: { damping: 13, stiffness: 220 } });
  const cur = chunk.reduce((m, w, j) => (t >= w.t ? j : m), 0);
  const len = chunk.reduce((n, w) => n + w.text.length + 1, 0);
  const size = Math.max(64, Math.min(92, 1500 / Math.max(10, len)));
  return (
    <div style={{ position: 'absolute', top: 1450, left: 50, right: 50, height: 300, display: 'flex', alignItems: 'center', justifyContent: 'center', flexWrap: 'wrap', alignContent: 'center', gap: `12px ${size * 0.22}px`, transform: `scale(${0.85 + 0.15 * pin})`, opacity: pin }}>
      {chunk.map((w, j) => {
        const shown = t >= w.t;
        const isCur = j === cur;
        const accent = w.star || w.under;
        return (
          <span
            key={`${i}-${c}-${j}`}
            style={{
              fontFamily: F.hind,
              fontWeight: 700,
              fontSize: size,
              lineHeight: 1.2,
              padding: '4px 18px',
              borderRadius: 18,
              background: isCur ? GRAD : 'transparent',
              boxShadow: isCur ? `0 10px 40px ${D.violet}aa` : 'none',
              color: isCur ? D.onGrad : !shown ? D.dim : accent ? D.cyan : D.ink,
              transform: `scale(${isCur ? 1.08 : 1}) rotate(${isCur ? -2 : 0}deg)`,
              whiteSpace: 'nowrap',
              textShadow: isCur ? 'none' : D.shadow,
            }}
          >
            {w.text}
          </span>
        );
      })}
    </div>
  );
};

const SectionView = ({ sec }) => {
  const { t } = useSec();
  const len = sec.end - sec.start;
  const out = interpolate(t, [len - 0.3, len], [0, 1], clamp);
  const inn = interpolate(t, [0, 0.25], [0, 1], clamp);
  const at = (i, f = 0) => {
    const l = sec.lines[Math.min(i, sec.lines.length - 1)];
    return l ? l.start + f * l.dur : 0.3;
  };
  const G = KINDS[sec.graphic.kind];
  return (
    <AbsoluteFill style={{ opacity: inn * (1 - out), transform: `scale(${1 - out * 0.12}) translateY(${-out * 60}px)`, filter: `blur(${out * 14}px)` }}>
      <div style={{ position: 'absolute', top: 260, left: 80, right: 80, height: 1150, display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
        <G g={sec.graphic} at={at} lines={sec.lines.length} />
      </div>
    </AbsoluteFill>
  );
};

export const TipReel = ({ ad }) => {
  setTheme(ad.theme);
  const { fps } = useVideoConfig();
  const lines = ad.sections.flatMap((s) => s.lines);
  return (
    <AbsoluteFill>
      <Backdrop />
      {ad.sections.map((sec, i) => (
        <Sequence key={i} from={Math.round(sec.start * fps)} durationInFrames={Math.max(1, Math.round((sec.end - sec.start) * fps))}>
          <SectionView sec={{ ...sec, start: 0, end: sec.end - sec.start, lines: sec.lines.map((l) => ({ ...l, start: l.start - sec.start })) }} />
        </Sequence>
      ))}
      <Transitions ad={ad} />
      <Bars ad={ad} />
      <Header />
      <Caption lines={lines} />
      <Audio src={staticFile(`voice/${ad.id}.wav`)} />
      <Audio src={staticFile(`music/${ad.id}-bed.wav`)} />
    </AbsoluteFill>
  );
};
