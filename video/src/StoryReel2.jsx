import React, { createContext, useContext } from 'react';
import { AbsoluteFill, Audio, Sequence, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from 'remotion';
import { F } from './theme';

// Season 2 look: same night-village base as season 1, with motion driven by the actual voice.
const S = {
  bg: '#0B0910',
  ink: '#FFFFFF',
  muted: 'rgba(255,255,255,0.62)',
  card: '#17141F',
  line: 'rgba(255,255,255,0.10)',
  gold: '#FFB020',
  goldSoft: 'rgba(255,176,32,0.16)',
  red: '#F43F5E',
  green: '#22C55E',
  series: 'PIND DA GAAYAK',
  brand: 'Social Partner Digital',
  phone: '6239389580',
};
const MOOD = { night: '#3B2A7A', warm: '#7A3E12', tense: '#7A1622', hope: '#0F5E5A', promo: '#7A5200', joy: '#8A4A00' };
const clamp = { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' };
const easeOut = (x) => 1 - Math.pow(1 - x, 3);

// Voice loudness per frame (0..1) for the whole reel; scenes add their offset to read it.
const VoiceCtx = createContext({ env: [], offset: 0 });

const useSec = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  return { t: frame / fps, fps, frame };
};
const useVoice = (back = 0) => {
  const { env, offset } = useContext(VoiceCtx);
  const { t, fps } = useSec();
  const i = Math.round((t + offset) * fps) - back;
  return i >= 0 && i < env.length ? env[i] / 100 : 0;
};
const useSpring = (at, config = { damping: 14, stiffness: 170 }) => {
  const { t, fps } = useSec();
  return spring({ frame: (t - at) * fps, fps, config });
};
const Pop = ({ at, children, from = 50, x = 0, style }) => {
  const p = useSpring(at);
  return (
    <div style={{ opacity: interpolate(p, [0, 1], [0, 1], clamp), transform: `translate(${(1 - p) * x}px, ${(1 - p) * from}px) scale(${0.88 + 0.12 * p})`, ...style }}>{children}</div>
  );
};
const Card = ({ children, style }) => (
  <div style={{ background: S.card, borderRadius: 40, boxShadow: '0 40px 90px -40px rgba(0,0,0,0.85), 0 0 0 2px rgba(255,255,255,0.06)', padding: 48, ...style }}>{children}</div>
);
const Mono = ({ children, style }) => <div style={{ fontFamily: F.mono, fontSize: 30, color: S.muted, letterSpacing: 1.5, ...style }}>{children}</div>;
const Rich = ({ text, size, color = S.ink, accent = S.gold }) =>
  text.split(/(\*[^*]+\*)/).map((part, i) =>
    part.startsWith('*') ? (
      <span key={i} style={{ fontFamily: F.serif, fontStyle: 'italic', fontWeight: 400, color: accent, fontSize: size * 1.12 }}>{part.slice(1, -1)}</span>
    ) : (
      <span key={i} style={{ color }}>{part}</span>
    )
  );
const Chip = ({ children, color = S.gold, style }) => (
  <div style={{ display: 'inline-block', fontFamily: F.mono, fontSize: 30, color, background: 'rgba(255,255,255,0.07)', border: `2px solid ${color}55`, padding: '12px 28px', borderRadius: 50, letterSpacing: 1.5, backdropFilter: 'blur(6px)', ...style }}>{children}</div>
);
const fmt = (n) => Math.round(n).toLocaleString('en-IN');

// Shine that sweeps across a card once, starting at `at`.
const Shine = ({ at, radius = 40 }) => {
  const { t } = useSec();
  const x = interpolate(t, [at, at + 0.9], [-60, 160], clamp);
  return (
    <div style={{ position: 'absolute', inset: 0, borderRadius: radius, overflow: 'hidden', pointerEvents: 'none' }}>
      <div style={{ position: 'absolute', top: '-20%', bottom: '-20%', left: `${x}%`, width: '28%', background: 'linear-gradient(100deg, rgba(255,255,255,0), rgba(255,255,255,0.22), rgba(255,255,255,0))', transform: 'skewX(-18deg)' }} />
    </div>
  );
};

const Burst = ({ at, color = S.gold, n = 12, r = 220 }) => {
  const { t } = useSec();
  const k = interpolate(t, [at, at + 0.6], [0, 1], clamp);
  if (k <= 0 || k >= 1) return null;
  return (
    <div style={{ position: 'absolute', left: '50%', top: '50%', pointerEvents: 'none' }}>
      {Array.from({ length: n }, (_, i) => {
        const a = (i / n) * Math.PI * 2;
        const d = easeOut(k) * r;
        return <div key={i} style={{ position: 'absolute', left: Math.cos(a) * d - 8, top: Math.sin(a) * d - 8, width: 16, height: 16, borderRadius: 16, background: i % 2 ? color : '#fff', opacity: 1 - k, transform: `scale(${1 - k * 0.6})` }} />;
      })}
    </div>
  );
};

// ---------- talking avatar ----------
const Avatar = ({ sp, size = 220, active = true, speaking = false, showRole = true }) => {
  const { t } = useSec();
  const v = useVoice();
  const lv = speaking ? v : 0;
  const breathe = Math.sin(t * 2.2 + size) * 4;
  return (
    <div style={{ textAlign: 'center', opacity: active ? 1 : 0.42, transform: `translateY(${breathe}px) scale(${active ? 1 : 0.82})`, transition: 'none' }}>
      <div style={{ position: 'relative', width: size, height: size, margin: '0 auto' }}>
        {speaking &&
          [0, 0.5].map((o) => {
            const r = (t * 1.3 + o) % 1;
            return <div key={o} style={{ position: 'absolute', inset: 0, borderRadius: size, border: `4px solid ${sp.color}`, opacity: (1 - r) * 0.7 * (0.3 + lv), transform: `scale(${1 + r * 0.35})` }} />;
          })}
        <div
          style={{
            position: 'absolute',
            inset: 0,
            borderRadius: size,
            background: `radial-gradient(circle at 50% 35%, ${sp.color}66, ${sp.color}18 70%)`,
            border: `${Math.max(4, size / 30)}px solid ${active ? sp.color : 'rgba(255,255,255,0.15)'}`,
            boxShadow: active ? `0 0 ${size / 4 + lv * size / 3}px ${sp.color}88` : 'none',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: size * 0.56,
            transform: `scale(${1 + lv * 0.07})`,
          }}
        >
          <span style={{ transform: `translateY(${-lv * size * 0.03}px)` }}>{sp.face}</span>
        </div>
      </div>
      <div style={{ fontFamily: F.sans, fontWeight: 800, fontSize: Math.max(30, size * 0.16), color: S.ink, marginTop: size * 0.08 }}>{sp.name}</div>
      {showRole && sp.role && <div style={{ fontFamily: F.mono, fontSize: Math.max(22, size * 0.1), color: S.muted, marginTop: 4 }}>{sp.role}</div>}
      <div style={{ height: 40, display: 'flex', gap: 6, justifyContent: 'center', alignItems: 'center', marginTop: 8 }}>
        {speaking &&
          [0, 1, 2, 3, 4].map((i) => {
            const h = 8 + 32 * lv * (0.55 + 0.45 * Math.abs(Math.sin(t * 9 + i * 1.7)));
            return <div key={i} style={{ width: 8, height: h, borderRadius: 8, background: sp.color }} />;
          })}
      </div>
    </div>
  );
};

const Stage = ({ children }) => (
  <div style={{ position: 'absolute', top: 210, left: 60, width: 960, height: 1000, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
    <div style={{ width: 960, position: 'relative' }}>{children}</div>
  </div>
);

// ---------- graphic kinds ----------
const Hook = ({ g }) => {
  const { t } = useSec();
  const shake = Math.sin(t * 40) * interpolate(t, [0.2, 0.7], [12, 0], clamp);
  const glow = 0.5 + 0.5 * Math.sin(t * 3);
  const words = [];
  g.big.split('\n').forEach((ln, li) => {
    if (li) words.push({ br: true });
    let emph = false;
    ln.split(' ').forEach((w) => {
      if (w.startsWith('*')) emph = true;
      words.push({ w: w.replace(/\*/g, ''), emph });
      if (w.endsWith('*')) emph = false;
    });
  });
  let k = 0;
  return (
    <div style={{ textAlign: 'center' }}>
      <Pop at={0.05}>
        <Chip>{g.kicker}</Chip>
      </Pop>
      <Pop at={0.15} from={-140}>
        <div style={{ position: 'relative', display: 'inline-block', marginTop: 40 }}>
          <div style={{ position: 'absolute', inset: -60, borderRadius: 400, background: `radial-gradient(circle, ${S.gold}${Math.round(40 + 40 * glow).toString(16)}, transparent 65%)` }} />
          <div style={{ position: 'relative', fontSize: 250, transform: `rotate(${shake}deg)`, filter: 'drop-shadow(0 30px 40px rgba(0,0,0,0.6))' }}>{g.icon}</div>
          <Burst at={0.2} />
        </div>
      </Pop>
      <div style={{ fontFamily: F.sans, fontWeight: 800, fontSize: 116, lineHeight: 1.08, letterSpacing: -3, marginTop: 30 }}>
        {words.map((w, i) =>
          w.br ? (
            <br key={i} />
          ) : (
            <Pop key={i} at={0.4 + 0.12 * k++} from={-40} style={{ display: 'inline-block', margin: '0 14px' }}>
              <span style={w.emph ? { fontFamily: F.serif, fontStyle: 'italic', fontWeight: 400, color: S.gold, fontSize: 130 } : {}}>{w.w}</span>
            </Pop>
          )
        )}
      </div>
    </div>
  );
};

const Thumb = ({ song, face = '🎤', h = 400 }) => {
  const { t } = useSec();
  return (
    <div style={{ height: h, borderRadius: 28, background: 'linear-gradient(135deg,#3B1D5E,#B45309 60%,#FFB020)', position: 'relative', overflow: 'hidden', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      <div style={{ position: 'absolute', bottom: -40, left: -20, right: -20, height: 150, background: '#1E3A1A', borderRadius: '50% 50% 0 0' }} />
      <div style={{ position: 'absolute', top: 40, right: 60, width: 90, height: 90, borderRadius: 90, background: '#FFE9B0', opacity: 0.85, boxShadow: '0 0 60px #FFE9B0' }} />
      <div style={{ fontSize: h * 0.34, zIndex: 1, transform: `scale(${1 + 0.03 * Math.sin(t * 4)})` }}>{face}</div>
      <div style={{ position: 'absolute', top: 24, left: 30, fontFamily: F.serif, fontStyle: 'italic', fontSize: 54, color: 'white', textShadow: '0 4px 20px rgba(0,0,0,0.5)' }}>{song}</div>
    </div>
  );
};

const Video = ({ g, at }) => {
  const { t } = useSec();
  const a = at(g.countLine ?? 0, 0.2);
  const k = easeOut(interpolate(t, [a, a + 1.4], [0, 1], clamp));
  const v = g.from + (g.to - g.from) * k;
  const counting = t > a && t < a + 1.4;
  const bump = counting ? 1 + 0.04 * Math.abs(Math.sin(t * 26)) : 1 + 0.08 * Math.max(0, 1 - (t - a - 1.4) * 4) * (t > a + 1.4 ? 1 : 0);
  // little growth chart drawn as the number climbs
  const pts = Array.from({ length: 12 }, (_, i) => {
    const x = (i / 11) * 100;
    const y = 100 - Math.pow(i / 11, 2.2) * 90 * k - 5;
    return `${x},${y}`;
  }).join(' ');
  return (
    <Pop at={0.1}>
      <Card style={{ padding: 30, position: 'relative' }}>
        <Thumb song={g.song} face={g.face} />
        <div style={{ display: 'flex', gap: 22, alignItems: 'center', marginTop: 26 }}>
          <div style={{ width: 80, height: 80, borderRadius: 80, background: S.goldSoft, border: `3px solid ${S.gold}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 44, flex: 'none' }}>{g.face ?? '👳🏽‍♂️'}</div>
          <div>
            <div style={{ fontFamily: F.sans, fontWeight: 800, fontSize: 44 }}>{g.song}</div>
            <div style={{ fontFamily: F.sans, fontSize: 30, color: S.muted, marginTop: 4 }}>{g.channel} · {g.ago}</div>
          </div>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 20, marginTop: 30, paddingTop: 26, borderTop: `2px solid ${S.line}` }}>
          <div style={{ flex: 1, position: 'relative' }}>
            <div style={{ fontFamily: F.sans, fontWeight: 800, fontSize: 130, letterSpacing: -5, color: k > 0.05 ? S.gold : S.ink, fontVariantNumeric: 'tabular-nums', transform: `scale(${bump})`, transformOrigin: 'left center' }}>{fmt(v)}</div>
            <div style={{ fontFamily: F.serif, fontStyle: 'italic', fontSize: 54, color: S.muted, marginTop: -14 }}>views ↑</div>
            <Burst at={a + 1.4} r={260} />
          </div>
          <svg viewBox="0 0 100 100" width="250" height="170" preserveAspectRatio="none">
            <polyline points={pts} fill="none" stroke={S.green} strokeWidth="5" strokeLinejoin="round" strokeLinecap="round" vectorEffect="non-scaling-stroke" />
          </svg>
        </div>
        <Shine at={a + 1.3} />
        {g.badge && (
          <div style={{ position: 'absolute', top: -30, right: 30 }}>
            <Pop at={0.4}>
              <div style={{ transform: 'rotate(4deg)', background: S.gold, color: '#1A1200', fontFamily: F.sans, fontWeight: 800, fontSize: 40, padding: '14px 30px', borderRadius: 18 }}>{g.badge}</div>
            </Pop>
          </div>
        )}
      </Card>
    </Pop>
  );
};

const Dialog = ({ g, at, cur, sp }) => {
  const who = cur?.who;
  const solo = g.cast.length === 1;
  const size = solo ? 380 : g.cast.length === 2 ? 320 : 250;
  return (
    <div style={{ textAlign: 'center' }}>
      <Pop at={0.05}>
        <Chip>{g.place}</Chip>
      </Pop>
      <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'flex-start', gap: g.cast.length > 2 ? 24 : 50, marginTop: 60 }}>
        {g.cast.map((c, i) => (
          <Pop key={c} at={0.15 + i * 0.15} from={80}>
            <Avatar sp={sp[c]} size={size} active={solo || who === c || who === 'narrator'} speaking={who === c} />
          </Pop>
        ))}
      </div>
      {g.badge && (
        <div style={{ position: 'relative', marginTop: 40 }}>
          <Pop at={at(g.badgeLine ?? 0, 0.4)} from={-60}>
            <div style={{ display: 'inline-block', transform: 'rotate(-4deg)', background: S.gold, color: '#1A1200', fontFamily: F.sans, fontWeight: 800, fontSize: 64, padding: '14px 44px', borderRadius: 24, boxShadow: `0 0 60px ${S.gold}66` }}>{g.badge}</div>
          </Pop>
          <Burst at={at(g.badgeLine ?? 0, 0.4)} />
        </div>
      )}
    </div>
  );
};

// Voice memo: live waveform from the real voice loudness.
const Record = ({ g, at, cur }) => {
  const { t } = useSec();
  const { env, offset } = useContext(VoiceCtx);
  const { fps } = useVideoConfig();
  const i0 = Math.round((t + offset) * fps);
  const N = 36;
  const noorSings = cur?.who === 'noor';
  const sec = Math.floor(t);
  return (
    <div style={{ textAlign: 'center' }}>
      <Pop at={0.05}>
        <Chip>{g.place}</Chip>
      </Pop>
      <Pop at={0.2}>
        <Card style={{ marginTop: 50, padding: '50px 40px' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
              <div style={{ width: 30, height: 30, borderRadius: 30, background: S.red, opacity: Math.floor(t * 2) % 2 ? 1 : 0.3 }} />
              <div style={{ fontFamily: F.sans, fontWeight: 800, fontSize: 38, color: S.red }}>REC</div>
            </div>
            <Mono style={{ color: S.ink, fontSize: 40 }}>00:{String(12 + sec).padStart(2, '0')}</Mono>
          </div>
          <div style={{ fontSize: 200, margin: '30px 0', filter: `drop-shadow(0 0 ${30 + 40 * (noorSings ? useVoiceSafe(env, i0) : 0)}px ${S.gold})` }}>🎙️</div>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 7, height: 200 }}>
            {Array.from({ length: N }, (_, k) => {
              const j = i0 - (N - 1 - k) * 2;
              const v = j >= 0 && j < env.length ? env[j] / 100 : 0;
              return <div key={k} style={{ width: 14, height: 10 + v * 180, borderRadius: 14, background: k === N - 1 ? S.gold : `rgba(255,176,32,${0.25 + 0.6 * (k / N)})` }} />;
            })}
          </div>
          <div style={{ fontFamily: F.sans, fontWeight: 700, fontSize: 40, marginTop: 30 }}>{g.title}</div>
        </Card>
      </Pop>
    </div>
  );
};
const useVoiceSafe = (env, i) => (i >= 0 && i < env.length ? env[i] / 100 : 0);

const Comment = ({ c, bad, struck, hearts }) => (
  <div style={{ display: 'flex', gap: 24, alignItems: 'center', background: bad ? 'rgba(244,63,94,0.12)' : S.card, border: `2px solid ${bad ? S.red : S.line}`, borderRadius: 30, padding: '26px 32px', marginTop: 22, opacity: struck ? 0.4 : 1, textAlign: 'left' }}>
    <div style={{ width: 76, height: 76, borderRadius: 76, flex: 'none', background: bad ? S.red : S.goldSoft, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 40 }}>{bad ? '😈' : '🙂'}</div>
    <div style={{ flex: 1 }}>
      <div style={{ fontFamily: F.mono, fontSize: 28, color: S.muted }}>@{c.user}</div>
      <div style={{ fontFamily: F.sans, fontWeight: 700, fontSize: 42, marginTop: 6, textDecoration: struck ? 'line-through' : 'none' }}>{c.text}</div>
    </div>
    {hearts != null && (
      <div style={{ textAlign: 'center', fontFamily: F.sans, fontWeight: 700, fontSize: 28, color: S.muted }}>
        <div style={{ fontSize: 40 }}>❤️</div>
        {hearts}
      </div>
    )}
  </div>
);

const Comments = ({ g, at }) => {
  const { t } = useSec();
  const goodAt = at(g.goodLine ?? 0, 0);
  return (
    <div>
      <Pop at={0.1}>
        <Mono style={{ textAlign: 'center', color: S.ink, fontSize: 34 }}>💬 COMMENTS · {fmt(interpolate(t, [goodAt, goodAt + 2], [120, 2400], clamp))}</Mono>
      </Pop>
      {g.bad && (
        <Pop at={at(0, 0.5)} from={-60}>
          <Comment c={g.bad} bad struck={t > goodAt} />
        </Pop>
      )}
      {g.good.map((c, i) => {
        const a = goodAt + 0.15 + i * 0.45;
        return (
          <Pop key={i} at={a} from={0} x={300}>
            <Comment c={c} hearts={fmt(interpolate(t, [a, a + 1.5], [0, [842, 517, 1290][i % 3]], clamp))} />
          </Pop>
        );
      })}
    </div>
  );
};

const NextPart = ({ n, at, overlay }) => {
  const { t } = useSec();
  const p = useSpring(at, { damping: 11, stiffness: 160 });
  const nudge = Math.sin(t * 6) * 14;
  const rays = (t - at) * 20;
  return (
    <div style={overlay ? { position: 'absolute', inset: -60, background: 'rgba(11,9,16,0.93)', display: 'flex', alignItems: 'center', justifyContent: 'center', opacity: p, borderRadius: 40 } : { position: 'relative' }}>
      <div style={{ position: 'absolute', left: '50%', top: '50%', width: 1200, height: 1200, marginLeft: -600, marginTop: -600, background: `repeating-conic-gradient(from ${rays}deg, ${S.gold}22 0deg 10deg, transparent 10deg 20deg)`, maskImage: 'radial-gradient(circle, black 10%, transparent 60%)', WebkitMaskImage: 'radial-gradient(circle, black 10%, transparent 60%)', opacity: p }} />
      <div style={{ position: 'relative', textAlign: 'center', transform: `scale(${0.7 + 0.3 * p})` }}>
        <div style={{ display: 'inline-flex', alignItems: 'center', gap: 24, background: S.gold, color: '#1A1200', fontFamily: F.sans, fontWeight: 800, fontSize: 110, padding: '26px 60px', borderRadius: 40, boxShadow: `0 0 80px ${S.gold}88` }}>
          PART {n} <span style={{ transform: `translateX(${nudge}px)` }}>👉</span>
        </div>
        <div style={{ fontFamily: F.sans, fontWeight: 700, fontSize: 46, marginTop: 40 }}>Follow karo, miss na ho jaye!</div>
      </div>
    </div>
  );
};

const Chat = ({ g, at, sp }) => {
  const { t } = useSec();
  const msgAt = at(g.msgLine ?? 1, 0);
  const cliff = at(g.cliffLine ?? 3, 0);
  const typing = t > msgAt - 1.2 && t < msgAt;
  const pinky = sp.pinky;
  return (
    <div style={{ position: 'relative' }}>
      <Pop at={0.1}>
        <div style={{ borderRadius: 44, overflow: 'hidden', background: '#0F1A14', boxShadow: '0 40px 90px -40px rgba(0,0,0,0.85)', border: '2px solid rgba(255,255,255,0.08)' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 20, padding: '28px 34px', background: '#1F2C24' }}>
            <div style={{ fontSize: 40, color: S.muted }}>‹</div>
            <div style={{ width: 84, height: 84, borderRadius: 84, background: `${pinky.color}33`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 48 }}>{pinky.face}</div>
            <div>
              <div style={{ fontFamily: F.sans, fontWeight: 800, fontSize: 40 }}>{g.who}</div>
              <div style={{ fontFamily: F.sans, fontSize: 28, color: S.green }}>{typing ? 'typing…' : 'online'}</div>
            </div>
          </div>
          <div style={{ padding: '30px 34px 40px', minHeight: 640 }}>
            <Pop at={0.4} x={-200} from={0}>
              <div style={{ width: 640, background: '#202C33', borderRadius: '8px 30px 30px 30px', padding: 16 }}>
                <Mono style={{ fontSize: 24, marginBottom: 10 }}>↪ Forwarded many times</Mono>
                <Thumb song="" face="🎙️" h={260} />
                <div style={{ fontFamily: F.sans, fontWeight: 700, fontSize: 32, padding: '14px 6px 4px' }}>{g.song}</div>
              </div>
            </Pop>
            {typing && (
              <div style={{ display: 'inline-flex', gap: 10, marginTop: 24, background: '#202C33', borderRadius: 30, padding: '24px 30px' }}>
                {[0, 1, 2].map((i) => (
                  <div key={i} style={{ width: 16, height: 16, borderRadius: 16, background: S.muted, transform: `translateY(${Math.sin(t * 10 + i) * 6}px)` }} />
                ))}
              </div>
            )}
            <Pop at={msgAt} x={-200} from={0}>
              <div style={{ display: 'inline-block', maxWidth: 740, marginTop: 24, background: '#202C33', borderRadius: '8px 30px 30px 30px', padding: '24px 30px', fontFamily: F.sans, fontWeight: 600, fontSize: 44, lineHeight: 1.3 }}>
                {g.msg}
                <div style={{ textAlign: 'right', fontFamily: F.sans, fontSize: 24, color: S.muted, marginTop: 6 }}>11:42 PM</div>
              </div>
            </Pop>
          </div>
        </div>
      </Pop>
      {t > cliff - 0.1 && <NextPart n={g.next} at={cliff} overlay />}
    </div>
  );
};

const Cliff = ({ g, at }) => {
  const { t } = useSec();
  const crack = at(g.crackLine ?? 1, 0.6);
  const broke = t > crack;
  const shake = broke ? 0 : Math.sin(t * 35) * interpolate(t, [crack - 1, crack], [0, 12], clamp);
  const next = at(3, 0);
  return (
    <div style={{ textAlign: 'center' }}>
      <Pop at={0.05}>
        <Chip>{g.kicker}</Chip>
      </Pop>
      <Pop at={0.2}>
        <div style={{ position: 'relative', fontSize: 260, marginTop: 50, transform: `rotate(${shake}deg) scale(${broke ? 1.08 : 1})` }}>
          {g.icon}
          <Burst at={crack} color={S.red} r={260} n={16} />
        </div>
      </Pop>
      <Pop at={at(2, 0)}>
        <div style={{ fontFamily: F.sans, fontWeight: 800, fontSize: 84, marginTop: 30, letterSpacing: -2 }}>
          <Rich text={g.question || 'Agge *ki* hoya?'} size={84} />
        </div>
      </Pop>
      {t > next - 0.1 && (
        <div style={{ marginTop: 60 }}>
          <NextPart n={g.next} at={next} />
        </div>
      )}
    </div>
  );
};

const Confetti = () => {
  const { t } = useSec();
  return (
    <div style={{ position: 'absolute', inset: '-210px -60px -200px', overflow: 'hidden', pointerEvents: 'none' }}>
      {Array.from({ length: 50 }, (_, i) => {
        const x = (i * 137.5) % 100;
        const speed = 160 + ((i * 53) % 120);
        const y = ((t * speed + i * 97) % 1400) - 100;
        const col = ['#FFB020', '#22C55E', '#F43F5E', '#38BDF8', '#F0ABFC'][i % 5];
        return <div key={i} style={{ position: 'absolute', left: `${x + Math.sin(t * 2 + i) * 2}%`, top: y, width: 18, height: 30, background: col, borderRadius: 4, transform: `rotate(${t * 200 + i * 40}deg)`, opacity: 0.85 }} />;
      })}
    </div>
  );
};

// Mela stage: swinging spotlights on the singer, family in the front row.
const StageG = ({ g, cur, sp }) => {
  const { t } = useSec();
  const sw = Math.sin(t * 1.4) * 14;
  return (
    <div style={{ textAlign: 'center', position: 'relative', height: 1000 }}>
      <Confetti />
      {[-1, 1].map((s) => (
        <div key={s} style={{ position: 'absolute', top: -120, left: s < 0 ? 40 : 'auto', right: s > 0 ? 40 : 'auto', width: 300, height: 900, background: `linear-gradient(${S.gold}55, transparent 85%)`, clipPath: 'polygon(45% 0, 55% 0, 100% 100%, 0 100%)', transformOrigin: '50% 0', transform: `rotate(${s * (-22 + sw * s)}deg)`, filter: 'blur(6px)' }} />
      ))}
      <Pop at={0.05}>
        <Chip>{g.place}</Chip>
      </Pop>
      <div style={{ position: 'relative', marginTop: 40 }}>
        <Pop at={0.25} from={100}>
          <Avatar sp={sp[g.star]} size={330} speaking={cur?.who === g.star} showRole={false} />
        </Pop>
        <div style={{ width: 760, height: 60, margin: '10px auto 0', borderRadius: '50%', background: 'radial-gradient(ellipse, #5B3A14, #2A1A0A 70%)', boxShadow: `0 0 80px ${S.gold}44` }} />
      </div>
      <div style={{ display: 'flex', justifyContent: 'center', gap: 24, marginTop: 40 }}>
        {g.front.map((c, i) => (
          <Pop key={c} at={0.5 + i * 0.12} from={60}>
            <div style={{ position: 'relative' }}>
              <Avatar sp={sp[c]} size={150} speaking={cur?.who === c} showRole={false} />
              {c === 'bapu' && <div style={{ position: 'absolute', top: -50 - ((t * 60) % 60), right: -10, fontSize: 56, opacity: 1 - ((t * 1) % 1) }}>👏</div>}
            </div>
          </Pop>
        ))}
      </div>
    </div>
  );
};

const Promo = ({ g, at, lines }) => {
  const { t } = useSec();
  const pts = g.compact ? g.points.slice(0, 2) : g.points;
  const phoneAt = at(lines - 1, 0.2);
  const pulse = t > phoneAt ? 1 + 0.04 * Math.sin((t - phoneAt) * 7) : 1;
  const tapT = phoneAt + 0.9;
  const cur = interpolate(t, [tapT - 0.6, tapT - 0.1], [0, 1], clamp);
  const tap = t > tapT && t < tapT + 0.18;
  return (
    <div>
      <Pop at={0.05}>
        <div style={{ position: 'relative' }}>
          <Card style={{ padding: '44px 48px', border: `3px solid ${S.gold}`, boxShadow: `0 0 120px -30px ${S.gold}` }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 22 }}>
              <div style={{ width: 90, height: 90, borderRadius: 26, background: S.gold, color: '#1A1200', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: F.sans, fontWeight: 800, fontSize: 40 }}>SPD</div>
              <div style={{ fontFamily: F.sans, fontWeight: 800, fontSize: 54 }}>{g.name}</div>
            </div>
            <div style={{ display: 'flex', alignItems: 'baseline', gap: 24, marginTop: 34, flexWrap: 'wrap' }}>
              <div style={{ fontFamily: F.sans, fontWeight: 800, fontSize: 104, letterSpacing: -3 }}>{g.big}</div>
              <div style={{ fontFamily: F.serif, fontStyle: 'italic', fontSize: 70, color: S.muted }}>sirf</div>
              <Pop at={0.6} from={-30} style={{ display: 'inline-block' }}>
                <div style={{ fontFamily: F.sans, fontWeight: 800, fontSize: 104, color: S.gold, letterSpacing: -3 }}>{g.price}</div>
              </Pop>
            </div>
            <div style={{ marginTop: 20 }}>
              {pts.map((p, i) => (
                <Pop key={p} at={g.compact ? 0.4 + i * 0.3 : 0.5 + i * ((at(lines - 1, 0) - 0.8) / pts.length)} from={0} x={-80}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 22, fontFamily: F.sans, fontWeight: 700, fontSize: 42, marginTop: 20 }}>
                    <div style={{ width: 52, height: 52, flex: 'none', borderRadius: 52, background: S.green, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 30 }}>✓</div>
                    {p}
                  </div>
                </Pop>
              ))}
            </div>
          </Card>
          <Shine at={0.3} />
        </div>
      </Pop>
      <Pop at={phoneAt}>
        <div style={{ display: 'flex', justifyContent: 'center', marginTop: 50, position: 'relative' }}>
          <div style={{ position: 'relative', display: 'flex', alignItems: 'center', gap: 22, background: S.green, color: 'white', padding: '30px 54px', borderRadius: 80, fontFamily: F.sans, fontWeight: 800, fontSize: 64, boxShadow: `0 24px 60px -18px ${S.green}`, transform: `scale(${tap ? 0.94 : pulse})` }}>
            💬 {g.phone}
            <Shine at={phoneAt + 0.3} radius={80} />
          </div>
          <div style={{ position: 'absolute', left: 620 + (1 - cur) * 160, top: 70 + (1 - cur) * 200, opacity: cur, fontSize: 80 }}>👆</div>
        </div>
        <div style={{ textAlign: 'center', fontFamily: F.sans, fontWeight: 700, fontSize: 38, marginTop: 22 }}>Hune message karo!</div>
        {g.end && <Mono style={{ textAlign: 'center', fontSize: 22, marginTop: 20 }}>* Kahani kaalpanik hai · Google Ads paid promotion</Mono>}
      </Pop>
    </div>
  );
};

const KINDS = { hook: Hook, video: Video, dialog: Dialog, record: Record, comments: Comments, chat: Chat, cliff: Cliff, stage: StageG, promo: Promo };

// ---------- scene + persistent layers ----------
const currentLine = (lines, t) => {
  let cur = null;
  for (const l of lines) if (t >= l.start - 0.05) cur = l;
  return cur;
};

const SceneView = ({ sc, sp, first }) => {
  const { t, fps } = useSec();
  const len = sc.end - sc.start;
  const pin = first ? 1 : spring({ frame: t * fps, fps, config: { damping: 18, stiffness: 140 } });
  const pout = interpolate(t, [len - 0.28, len], [0, 1], clamp);
  const at = (i, f = 0) => {
    const l = sc.lines[Math.min(i, sc.lines.length - 1)];
    return l ? l.start + f * l.dur : 0.3;
  };
  const G = KINDS[sc.graphic.kind];
  const zoom = 1 + 0.035 * (t / len);
  return (
    <AbsoluteFill style={{ opacity: Math.min(pin, 1 - pout) }}>
      <AbsoluteFill style={{ background: `radial-gradient(ellipse 85% 45% at 50% 36%, ${MOOD[sc.mood]}, rgba(11,9,16,0) 72%)` }} />
      <div style={{ position: 'absolute', inset: 0, transform: `translateX(${(1 - pin) * 140 - pout * 140}px) scale(${zoom * (0.96 + 0.04 * pin)})`, transformOrigin: '50% 35%', filter: `blur(${pout * 10}px)` }}>
        <Stage>
          <G g={sc.graphic} at={at} lines={sc.lines.length} cur={currentLine(sc.lines, t)} sp={sp} />
        </Stage>
      </div>
    </AbsoluteFill>
  );
};

// Gold light sweep at every scene change.
const Sweep = ({ at }) => {
  const { t } = useSec();
  const k = interpolate(t, [at - 0.18, at + 0.22], [0, 1], clamp);
  if (k <= 0 || k >= 1) return null;
  return <AbsoluteFill style={{ background: `linear-gradient(110deg, transparent ${k * 140 - 40}%, ${S.gold}33 ${k * 140 - 20}%, transparent ${k * 140}%)`, pointerEvents: 'none' }} />;
};

const Sky = ({ mood }) => {
  const { t } = useSec();
  return (
    <AbsoluteFill>
      <div style={{ position: 'absolute', width: 900, height: 900, borderRadius: 900, left: 200 + Math.sin(t * 0.3) * 200, top: 300 + Math.cos(t * 0.25) * 120, background: `radial-gradient(circle, ${MOOD[mood]}55, transparent 65%)` }} />
      {Array.from({ length: 60 }, (_, i) => {
        const x = (i * 71.3) % 100;
        const y = (i * 37.7) % 100;
        const o = 0.2 + 0.35 * (0.5 + 0.5 * Math.sin(t * 2 + i));
        return <div key={i} style={{ position: 'absolute', left: `${x}%`, top: `${y * 0.7}%`, width: 4, height: 4, borderRadius: 4, background: 'white', opacity: o }} />;
      })}
      {Array.from({ length: 16 }, (_, i) => {
        const x = ((i * 61.7) % 100) + Math.sin(t * 0.8 + i) * 3;
        const y = 100 - (((t * (2 + (i % 4)) + i * 13) % 45) + 40);
        const o = 0.5 + 0.5 * Math.sin(t * 3 + i * 2);
        return <div key={`f${i}`} style={{ position: 'absolute', left: `${x}%`, top: `${y}%`, width: 10, height: 10, borderRadius: 10, background: '#FFE08A', boxShadow: '0 0 18px 6px rgba(255,200,80,0.5)', opacity: o * 0.8 }} />;
      })}
    </AbsoluteFill>
  );
};

const Grain = () => {
  const { frame } = useSec();
  return (
    <AbsoluteFill style={{ pointerEvents: 'none', opacity: 0.07, mixBlendMode: 'overlay' }}>
      <svg width="1080" height="1920">
        <filter id="g">
          <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" seed={Math.floor(frame / 2) % 50} />
        </filter>
        <rect width="1080" height="1920" filter="url(#g)" />
      </svg>
    </AbsoluteFill>
  );
};

const Village = () => (
  <svg viewBox="0 0 1080 420" width="1080" height="420" style={{ position: 'absolute', bottom: 0, left: 0 }}>
    <defs>
      <linearGradient id="fade2" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#0B0910" stopOpacity="0" />
        <stop offset="0.35" stopColor="#0B0910" stopOpacity="0.85" />
        <stop offset="1" stopColor="#0B0910" />
      </linearGradient>
    </defs>
    <g fill="#1C1628">
      <path d="M0 150 Q 270 90 540 140 T 1080 120 V420 H0Z" />
      <rect x="120" y="70" width="140" height="90" />
      <polygon points="110,72 190,20 270,72" />
      <rect x="300" y="95" width="110" height="65" />
      <rect x="760" y="80" width="160" height="80" />
      <rect x="800" y="40" width="40" height="40" />
      <circle cx="610" cy="40" r="70" />
      <rect x="600" y="60" width="20" height="100" />
      <circle cx="990" cy="70" r="40" />
      <rect x="984" y="80" width="12" height="80" />
    </g>
    <g fill="#FFB020" opacity="0.75">
      <rect x="150" y="95" width="18" height="22" />
      <rect x="210" y="95" width="18" height="22" />
      <rect x="340" y="110" width="16" height="20" />
      <rect x="790" y="100" width="20" height="24" />
      <rect x="870" y="100" width="20" height="24" />
    </g>
    <rect x="0" y="0" width="1080" height="420" fill="url(#fade2)" />
  </svg>
);

const TopBar = ({ story }) => {
  const { t } = useSec();
  return (
    <>
      <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: 10, display: 'flex', gap: 6 }}>
        {story.scenes.map((sc, i) => {
          const f = interpolate(t, [sc.start, sc.end], [0, 100], clamp);
          return (
            <div key={i} style={{ flex: sc.end - sc.start, background: 'rgba(255,255,255,0.15)' }}>
              <div style={{ width: `${f}%`, height: '100%', background: S.gold }} />
            </div>
          );
        })}
      </div>
      <div style={{ position: 'absolute', top: 80, left: 60, right: 60, display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 14, background: 'rgba(255,255,255,0.08)', border: '2px solid rgba(255,255,255,0.12)', padding: '14px 26px', borderRadius: 40, fontFamily: F.sans, fontWeight: 800, fontSize: 30, letterSpacing: 2 }}>
          🎤 {S.series} <span style={{ color: S.gold }}>S{story.season}</span>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <Mono style={{ color: S.ink, fontSize: 28 }}>PART {story.part}/3</Mono>
          {[1, 2, 3].map((n) => (
            <div key={n} style={{ height: 16, width: n === story.part ? 48 : 16, borderRadius: 16, background: n <= story.part ? S.gold : 'rgba(255,255,255,0.2)' }} />
          ))}
        </div>
      </div>
    </>
  );
};

// Word times: Whisper word starts mapped onto the caption's words; falls back to spreading by length.
const wordTimes = (line, n) => {
  const ws = (line.words || []).filter((w) => w >= line.start - 0.05 && w <= line.start + line.dur);
  if (ws.length >= 2 && n > 1) {
    const out = [];
    for (let j = 0; j < n; j++) out.push(ws[Math.round((j * (ws.length - 1)) / (n - 1))]);
    out[0] = Math.min(out[0], line.start + 0.05);
    for (let j = 1; j < n; j++) out[j] = Math.max(out[j], out[j - 1] + 0.08);
    return out;
  }
  return null;
};

const Captions = ({ lines, sp }) => {
  const { t, fps } = useSec();
  const i = lines.findIndex((l, k) => t >= l.start && (k === lines.length - 1 || t < lines[k + 1].start));
  if (i < 0) return null;
  const line = lines[i];
  const who = sp[line.who];
  const words = [];
  let emph = false;
  for (const raw of line.cap.split(' ')) {
    if (raw.startsWith('*')) emph = true;
    words.push({ text: raw.replace(/\*/g, ''), emph });
    if (raw.endsWith('*')) emph = false;
  }
  const wt = wordTimes(line, words.length);
  const total = words.reduce((n, w) => n + w.text.length + 1, 0);
  let acc = 0;
  words.forEach((w, j) => {
    w.t = wt ? wt[j] : line.start + (line.dur * acc) / total;
    acc += w.text.length + 1;
  });
  // chunks of at most 4 words, balanced
  const nChunks = Math.ceil(words.length / 4);
  const per = Math.ceil(words.length / nChunks);
  const chunks = [];
  for (let k = 0; k < words.length; k += per) chunks.push(words.slice(k, k + per));
  let ci = 0;
  chunks.forEach((c, k) => {
    if (t >= c[0].t - 0.02) ci = k;
  });
  const chunk = chunks[ci];
  const curW = chunk.reduce((m, w, j) => (t >= w.t ? j : m), -1);
  const len = chunk.reduce((n, w) => n + w.text.length + 1, 0);
  const k = Math.max(0.7, Math.min(1, 20 / len));
  const tagP = spring({ frame: (t - line.start) * fps, fps, config: { damping: 16, stiffness: 200 } });
  return (
    <div style={{ position: 'absolute', top: 1235, left: 40, right: 40, height: 300 }}>
      <div style={{ height: 62, display: 'flex', justifyContent: 'center' }}>
        {who.name && (
          <div style={{ display: 'flex', alignItems: 'center', gap: 12, background: who.color, color: '#120E18', padding: '8px 26px 8px 14px', borderRadius: 40, fontFamily: F.sans, fontWeight: 800, fontSize: 32, opacity: tagP, transform: `scale(${0.8 + 0.2 * tagP})` }}>
            <span style={{ fontSize: 36 }}>{who.face}</span> {who.name}
          </div>
        )}
      </div>
      <div style={{ height: 230, display: 'flex', alignItems: 'center', justifyContent: 'center', alignContent: 'center', flexWrap: 'wrap', whiteSpace: 'nowrap', gap: `10px ${14 * k}px`, lineHeight: 1.1 }}>
        {chunk.map((w, j) => {
          const p = spring({ frame: (t - w.t) * fps, fps, config: { damping: 14, stiffness: 240 } });
          const shown = t >= w.t;
          const isCur = j === curW;
          return (
            <span
              key={`${ci}-${j}`}
              style={{
                fontFamily: w.emph ? F.serif : F.sans,
                fontStyle: w.emph ? 'italic' : 'normal',
                fontWeight: w.emph ? 400 : 800,
                fontSize: (w.emph ? 104 : 84) * k,
                color: isCur ? '#1A1200' : w.emph ? S.gold : S.ink,
                background: isCur ? S.gold : 'transparent',
                padding: `0 ${14 * k}px`,
                borderRadius: 18,
                opacity: shown ? 0.3 + 0.7 * p : 0.25,
                transform: `translateY(${shown ? (1 - p) * 20 : 0}px) scale(${isCur ? 1 + 0.06 * p : 1})`,
                letterSpacing: w.emph ? 0 : -1,
                textShadow: isCur ? 'none' : '0 6px 30px rgba(0,0,0,0.6)',
                boxShadow: isCur ? `0 10px 40px -10px ${S.gold}` : 'none',
              }}
            >
              {w.text}
            </span>
          );
        })}
      </div>
    </div>
  );
};

export const StoryReel2 = ({ story }) => {
  const { fps } = useVideoConfig();
  const frame = useCurrentFrame();
  const t = frame / fps;
  const lines = story.scenes.flatMap((s) => s.lines);
  const sp = story.speakers;
  const curScene = story.scenes.find((s) => t >= s.start && t < s.end) || story.scenes[0];
  return (
    <AbsoluteFill style={{ background: S.bg, color: S.ink, fontFamily: F.sans }}>
      <Sky mood={curScene.mood} />
      {story.scenes.map((sc, i) => (
        <Sequence key={i} from={Math.round(sc.start * fps)} durationInFrames={Math.max(1, Math.round((sc.end - sc.start) * fps))}>
          <VoiceCtx.Provider value={{ env: story.env, offset: sc.start }}>
            <SceneView first={i === 0} sp={sp} sc={{ ...sc, start: 0, end: sc.end - sc.start, lines: sc.lines.map((l) => ({ ...l, start: l.start - sc.start })) }} />
          </VoiceCtx.Provider>
        </Sequence>
      ))}
      {story.scenes.slice(1).map((sc, i) => (
        <Sweep key={i} at={sc.start} />
      ))}
      <Village />
      <AbsoluteFill style={{ background: 'radial-gradient(ellipse 80% 70% at 50% 45%, transparent 55%, rgba(0,0,0,0.55))', pointerEvents: 'none' }} />
      <Grain />
      <TopBar story={story} />
      <Captions lines={lines} sp={sp} />
      <div style={{ position: 'absolute', top: 1560, left: 0, right: 0, textAlign: 'center' }}>
        <Mono style={{ color: 'rgba(255,255,255,0.55)', fontSize: 28 }}>
          {S.brand} · 💬 {S.phone}
        </Mono>
      </div>
      <Audio src={staticFile(`voice/${story.id}.wav`)} />
      <Audio src={staticFile(`music/${story.id}-bed.wav`)} />
    </AbsoluteFill>
  );
};
