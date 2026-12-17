import React from 'react';
import { AbsoluteFill, Audio, Sequence, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from 'remotion';
import { F } from './theme';

// Story series look: night-in-the-village, dark base + one warm gold accent.
const S = {
  bg: '#0B0910',
  ink: '#FFFFFF',
  muted: 'rgba(255,255,255,0.6)',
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

const useSec = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  return { t: frame / fps, fps };
};
const useSpring = (at, config = { damping: 14, stiffness: 170 }) => {
  const { t, fps } = useSec();
  return spring({ frame: (t - at) * fps, fps, config });
};
const Pop = ({ at, children, from = 50, style }) => {
  const p = useSpring(at);
  return (
    <div style={{ opacity: interpolate(p, [0, 1], [0, 1], clamp), transform: `translateY(${(1 - p) * from}px) scale(${0.9 + 0.1 * p})`, ...style }}>{children}</div>
  );
};
const Card = ({ children, style }) => (
  <div style={{ background: S.card, borderRadius: 40, boxShadow: '0 40px 90px -40px rgba(0,0,0,0.8), 0 0 0 2px rgba(255,255,255,0.06)', padding: 48, ...style }}>{children}</div>
);
const Mono = ({ children, style }) => (
  <div style={{ fontFamily: F.mono, fontSize: 30, color: S.muted, letterSpacing: 1.5, ...style }}>{children}</div>
);
const Rich = ({ text, size, color = S.ink, accent = S.gold }) =>
  text.split(/(\*[^*]+\*)/).map((part, i) =>
    part.startsWith('*') ? (
      <span key={i} style={{ fontFamily: F.serif, fontStyle: 'italic', fontWeight: 400, color: accent, fontSize: size * 1.12 }}>{part.slice(1, -1)}</span>
    ) : (
      <span key={i} style={{ color }}>{part}</span>
    )
  );
const Chip = ({ children, color = S.gold, style }) => (
  <div style={{ display: 'inline-block', fontFamily: F.mono, fontSize: 30, color, background: 'rgba(255,255,255,0.07)', border: `2px solid ${color}55`, padding: '12px 28px', borderRadius: 50, letterSpacing: 1.5, ...style }}>{children}</div>
);
const fmt = (n) => Math.round(n).toLocaleString('en-IN');

const Avatar = ({ sp, size = 220, active = true }) => (
  <div style={{ textAlign: 'center', opacity: active ? 1 : 0.45, transform: `scale(${active ? 1 : 0.8})` }}>
    <div
      style={{
        width: size,
        height: size,
        borderRadius: size,
        margin: '0 auto',
        background: `radial-gradient(circle at 50% 35%, ${sp.color}55, ${sp.color}18 70%)`,
        border: `${Math.max(4, size / 34)}px solid ${active ? sp.color : 'rgba(255,255,255,0.15)'}`,
        boxShadow: active ? `0 0 ${size / 3}px ${sp.color}66` : 'none',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        fontSize: size * 0.56,
      }}
    >
      {sp.face}
    </div>
    <div style={{ fontFamily: F.sans, fontWeight: 800, fontSize: Math.max(30, size * 0.17), color: S.ink, marginTop: size * 0.08 }}>{sp.name}</div>
    {sp.role && <div style={{ fontFamily: F.mono, fontSize: Math.max(22, size * 0.11), color: S.muted, marginTop: 4 }}>{sp.role}</div>}
  </div>
);

// Graphics fill the upper stage (y 210 → 1210).
const Stage = ({ children }) => (
  <div style={{ position: 'absolute', top: 210, left: 60, width: 960, height: 1000, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
    <div style={{ width: 960 }}>{children}</div>
  </div>
);

// ---------- graphic kinds ----------
const Hook = ({ g }) => {
  const { t } = useSec();
  const shake = Math.sin(t * 40) * interpolate(t, [0.2, 0.6], [10, 0], clamp);
  return (
    <div style={{ textAlign: 'center' }}>
      <Pop at={0.05}>
        <Chip>{g.kicker}</Chip>
      </Pop>
      <Pop at={0.15} from={-120}>
        <div style={{ fontSize: 260, marginTop: 40, transform: `rotate(${shake}deg)`, filter: 'drop-shadow(0 30px 40px rgba(0,0,0,0.6))' }}>{g.icon}</div>
      </Pop>
      <Pop at={0.35}>
        <div style={{ fontFamily: F.sans, fontWeight: 800, fontSize: 120, lineHeight: 1.05, letterSpacing: -3, marginTop: 30, whiteSpace: 'pre-line' }}>
          <Rich text={g.big} size={120} />
        </div>
      </Pop>
    </div>
  );
};

const Thumb = ({ song, h = 420 }) => (
  <div style={{ height: h, borderRadius: 28, background: 'linear-gradient(135deg,#3B1D5E,#B45309 60%,#FFB020)', position: 'relative', overflow: 'hidden', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
    <div style={{ position: 'absolute', bottom: -40, left: -20, right: -20, height: 160, background: '#1E3A1A', borderRadius: '50% 50% 0 0' }} />
    <div style={{ fontSize: h * 0.36, zIndex: 1 }}>🎤</div>
    <div style={{ position: 'absolute', top: 26, left: 30, fontFamily: F.serif, fontStyle: 'italic', fontSize: 56, color: 'white', textShadow: '0 4px 20px rgba(0,0,0,0.5)' }}>{song}</div>
  </div>
);

const Video = ({ g, at }) => {
  const { t } = useSec();
  const a = at(g.countLine ?? 0, 0.2);
  const k = interpolate(t, [a, a + 1.4], [0, 1], { ...clamp, easing: (x) => 1 - Math.pow(1 - x, 3) });
  const v = g.from + (g.to - g.from) * k;
  const up = g.to > g.from;
  return (
    <Pop at={0.1}>
      <Card style={{ padding: 30, position: 'relative' }}>
        <Thumb song={g.song} />
        <div style={{ display: 'flex', gap: 22, alignItems: 'center', marginTop: 30 }}>
          <div style={{ width: 86, height: 86, borderRadius: 86, background: S.goldSoft, border: `3px solid ${S.gold}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 50, flex: 'none' }}>👳🏽‍♂️</div>
          <div>
            <div style={{ fontFamily: F.sans, fontWeight: 800, fontSize: 46 }}>{g.song} | Guri</div>
            <div style={{ fontFamily: F.sans, fontSize: 32, color: S.muted, marginTop: 6 }}>{g.channel} · {g.ago}</div>
          </div>
        </div>
        <div style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'center', gap: 20, marginTop: 40, paddingTop: 30, borderTop: `2px solid ${S.line}` }}>
          <div style={{ fontFamily: F.sans, fontWeight: 800, fontSize: 150, letterSpacing: -5, color: g.bad ? S.red : up && k > 0.05 ? S.gold : S.ink, fontVariantNumeric: 'tabular-nums' }}>{fmt(v)}</div>
          <div style={{ fontFamily: F.serif, fontStyle: 'italic', fontSize: 70, color: S.muted }}>views</div>
          {up && k > 0.05 && <div style={{ fontSize: 80, color: S.green, fontWeight: 800 }}>↑</div>}
          {g.bad && <div style={{ fontSize: 80 }}>😔</div>}
        </div>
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
  return (
    <div style={{ textAlign: 'center' }}>
      <Pop at={0.05}>
        <Chip>{g.place}</Chip>
      </Pop>
      <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 50, marginTop: 70 }}>
        {g.cast.map((c, i) => (
          <Pop key={c} at={0.15 + i * 0.15} from={80}>
            <Avatar sp={sp[c]} size={g.cast.length === 1 ? 380 : 320} active={g.cast.length === 1 || who === c} />
          </Pop>
        ))}
      </div>
      {g.stamp && (
        <Pop at={at(0, 0.6)} from={-60}>
          <div style={{ display: 'inline-block', marginTop: 60, transform: 'rotate(-6deg)', border: `8px solid ${S.red}`, color: S.red, fontFamily: F.sans, fontWeight: 800, fontSize: 80, padding: '10px 40px', borderRadius: 20, letterSpacing: 4 }}>{g.stamp}</div>
        </Pop>
      )}
    </div>
  );
};

const Ad = ({ g, at, cur, sp }) => {
  const { t } = useSec();
  const left = Math.max(0, 5 - Math.floor(t * 1.6));
  const skipT = at(1, 0.4);
  const tapped = t > skipT && t < skipT + 0.25;
  const stayed = t > at(2, 0);
  return (
    <div>
      <Pop at={0.1}>
        <Card style={{ padding: 26 }}>
          <div style={{ position: 'relative' }}>
            <Thumb song="Pind Diyan Gallan" h={460} />
            <div style={{ position: 'absolute', top: 24, right: 24, background: S.gold, color: '#1A1200', fontFamily: F.sans, fontWeight: 800, fontSize: 30, padding: '6px 16px', borderRadius: 10 }}>Ad</div>
            <div style={{ position: 'absolute', bottom: 30, right: 0, background: 'rgba(0,0,0,0.75)', color: 'white', fontFamily: F.sans, fontWeight: 700, fontSize: 36, padding: '18px 30px', border: '2px solid rgba(255,255,255,0.4)', transform: `scale(${tapped ? 0.9 : 1})` }}>
              {stayed ? 'Poora sun riha ❤️' : left > 0 ? `Skip in ${left}` : 'Skip Ad ▸'}
            </div>
            <div style={{ position: 'absolute', bottom: 0, left: 0, height: 10, width: `${Math.min(100, t * 9)}%`, background: S.gold }} />
          </div>
          <div style={{ fontFamily: F.sans, fontWeight: 700, fontSize: 38, marginTop: 24 }}>{g.song}</div>
          <Mono style={{ marginTop: 6, fontSize: 26 }}>YouTube · Punjab · skippable ad</Mono>
        </Card>
      </Pop>
      <div style={{ display: 'flex', justifyContent: 'center', gap: 80, marginTop: 50 }}>
        {g.cast.map((c, i) => (
          <Pop key={c} at={0.3 + i * 0.15}>
            <Avatar sp={sp[c]} size={200} active={cur?.who === c} />
          </Pop>
        ))}
      </div>
    </div>
  );
};

const Comment = ({ c, bad, struck }) => (
  <div style={{ display: 'flex', gap: 24, alignItems: 'flex-start', background: bad ? 'rgba(244,63,94,0.12)' : S.card, border: `2px solid ${bad ? S.red : S.line}`, borderRadius: 30, padding: '28px 32px', marginTop: 22, opacity: struck ? 0.4 : 1 }}>
    <div style={{ width: 76, height: 76, borderRadius: 76, flex: 'none', background: bad ? S.red : S.goldSoft, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 40 }}>{bad ? '😈' : '🙂'}</div>
    <div>
      <div style={{ fontFamily: F.mono, fontSize: 28, color: S.muted }}>@{c.user}</div>
      <div style={{ fontFamily: F.sans, fontWeight: 700, fontSize: 44, marginTop: 6, textDecoration: struck ? 'line-through' : 'none' }}>{c.text}</div>
    </div>
  </div>
);

const Comments = ({ g, at }) => {
  const { t } = useSec();
  const goodAt = at(g.goodLine ?? 3, 0);
  return (
    <div>
      <Pop at={0.1}>
        <Mono style={{ textAlign: 'center', color: S.ink, fontSize: 34 }}>💬 COMMENTS</Mono>
      </Pop>
      <Pop at={at(0, 0.5)} from={-60}>
        <Comment c={g.bad} bad struck={t > goodAt} />
      </Pop>
      {g.good.map((c, i) => (
        <Pop key={i} at={goodAt + 0.15 + i * 0.35} from={40}>
          <Comment c={c} />
        </Pop>
      ))}
      <Pop at={goodAt + 1.4}>
        <div style={{ textAlign: 'center', marginTop: 34 }}>
          <Chip color={S.green}>✓ Ludhiana · Bathinda · Amritsar</Chip>
        </div>
      </Pop>
    </div>
  );
};

const Call = ({ g, at }) => {
  const { t } = useSec();
  const cliff = at(g.cliffLine ?? 3, 0);
  const ring = (t * 1.2) % 1;
  return (
    <div style={{ textAlign: 'center', position: 'relative' }}>
      <Pop at={at(0, 0.6)}>
        <Mono style={{ color: S.ink, fontSize: 34 }}>RAAT 11:04 PM</Mono>
        <div style={{ position: 'relative', width: 360, height: 360, margin: '50px auto 0' }}>
          {[0, 0.5].map((o) => {
            const r = (ring + o) % 1;
            return <div key={o} style={{ position: 'absolute', inset: 0, borderRadius: 400, border: `6px solid ${S.green}`, opacity: 1 - r, transform: `scale(${1 + r * 0.6})` }} />;
          })}
          <div style={{ position: 'absolute', inset: 0, borderRadius: 400, background: 'rgba(34,197,94,0.15)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 170, transform: `rotate(${Math.sin(t * 30) * 8}deg)` }}>📞</div>
        </div>
        <div style={{ fontFamily: F.sans, fontWeight: 800, fontSize: 80, marginTop: 60 }}>{g.who}</div>
        <div style={{ fontFamily: F.serif, fontStyle: 'italic', fontSize: 64, color: S.gold }}>{g.where}</div>
        <div style={{ display: 'flex', justifyContent: 'center', gap: 160, marginTop: 60 }}>
          <div style={{ width: 130, height: 130, borderRadius: 130, background: S.red, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 60 }}>✕</div>
          <div style={{ width: 130, height: 130, borderRadius: 130, background: S.green, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 60, transform: `scale(${1 + 0.08 * Math.sin(t * 8)})` }}>✓</div>
        </div>
      </Pop>
      {t > cliff - 0.1 && <NextPart n={g.next} at={cliff} overlay />}
    </div>
  );
};

const NextPart = ({ n, at, overlay }) => {
  const { t } = useSec();
  const p = useSpring(at, { damping: 11, stiffness: 160 });
  const nudge = Math.sin(t * 6) * 14;
  return (
    <div style={overlay ? { position: 'absolute', inset: -40, background: 'rgba(11,9,16,0.93)', display: 'flex', alignItems: 'center', justifyContent: 'center', opacity: p } : {}}>
      <div style={{ textAlign: 'center', transform: `scale(${0.7 + 0.3 * p})` }}>
        <div style={{ display: 'inline-flex', alignItems: 'center', gap: 24, background: S.gold, color: '#1A1200', fontFamily: F.sans, fontWeight: 800, fontSize: 110, padding: '26px 60px', borderRadius: 40, boxShadow: `0 0 80px ${S.gold}88` }}>
          PART {n} <span style={{ transform: `translateX(${nudge}px)` }}>👉</span>
        </div>
        <div style={{ fontFamily: F.sans, fontWeight: 700, fontSize: 46, marginTop: 40 }}>Follow karo, miss na ho jaye!</div>
      </div>
    </div>
  );
};

const Cliff = ({ g, at }) => {
  const { t } = useSec();
  const crack = at(1, 0.6);
  const broke = t > crack;
  const shake = broke ? 0 : Math.sin(t * 35) * interpolate(t, [crack - 1, crack], [0, 12], clamp);
  const next = at(3, 0);
  return (
    <div style={{ textAlign: 'center' }}>
      <Pop at={0.05}>
        <Chip>{g.kicker}</Chip>
      </Pop>
      <Pop at={0.2}>
        <div style={{ position: 'relative', fontSize: 280, marginTop: 50, transform: `rotate(${shake}deg) scale(${broke ? 1.1 : 1})` }}>
          {g.icon}
          {broke && <div style={{ position: 'absolute', inset: 0, fontSize: 200, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>💥</div>}
        </div>
      </Pop>
      <Pop at={at(2, 0)}>
        <div style={{ fontFamily: F.sans, fontWeight: 800, fontSize: 84, marginTop: 30, letterSpacing: -2 }}>
          <Rich text="Agge *ki* hoya?" size={84} />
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

const Analytics = ({ g, at }) => {
  const { t } = useSec();
  const grow = at(1, 0);
  return (
    <Pop at={0.1}>
      <Card style={{ position: 'relative' }}>
        <Mono>YOUTUBE ANALYTICS · PIND DIYAN GALLAN</Mono>
        <div style={{ fontFamily: F.sans, fontWeight: 800, fontSize: 140, letterSpacing: -5, color: S.gold, marginTop: 10 }}>{g.total}</div>
        <div style={{ fontFamily: F.serif, fontStyle: 'italic', fontSize: 52, color: S.muted, marginTop: -10 }}>views · top cities</div>
        <div style={{ marginTop: 30 }}>
          {g.cities.map(([c, v], i) => {
            const w = interpolate(t, [grow + i * 0.12, grow + i * 0.12 + 0.6], [0, v], clamp);
            return (
              <div key={c} style={{ display: 'flex', alignItems: 'center', gap: 24, marginTop: 20 }}>
                <div style={{ width: 230, fontFamily: F.sans, fontWeight: 700, fontSize: 38 }}>{c}</div>
                <div style={{ flex: 1, height: 44, borderRadius: 12, background: 'rgba(255,255,255,0.06)' }}>
                  <div style={{ width: `${w}%`, height: '100%', borderRadius: 12, background: `linear-gradient(90deg, ${S.gold}, #FB923C)` }} />
                </div>
              </div>
            );
          })}
        </div>
        <div style={{ position: 'absolute', top: -34, right: 30 }}>
          <Pop at={at(g.dealLine ?? 3, 0.4)}>
            <div style={{ transform: 'rotate(4deg)', background: S.green, color: 'white', fontFamily: F.sans, fontWeight: 800, fontSize: 40, padding: '16px 30px', borderRadius: 18 }}>{g.deal}</div>
          </Pop>
        </div>
      </Card>
    </Pop>
  );
};

const Confetti = () => {
  const { t } = useSec();
  const bits = Array.from({ length: 46 }, (_, i) => {
    const x = (i * 137.5) % 100;
    const speed = 160 + ((i * 53) % 120);
    const y = ((t * speed + i * 97) % 1200) - 100;
    const col = ['#FFB020', '#22C55E', '#F43F5E', '#38BDF8', '#F0ABFC'][i % 5];
    return <div key={i} style={{ position: 'absolute', left: `${x}%`, top: y, width: 18, height: 30, background: col, borderRadius: 4, transform: `rotate(${t * 200 + i * 40}deg)`, opacity: 0.85 }} />;
  });
  return <div style={{ position: 'absolute', inset: '-210px -60px 0', overflow: 'hidden', pointerEvents: 'none' }}>{bits}</div>;
};

const Crowd = ({ g, cur, sp }) => {
  const { t } = useSec();
  return (
    <div style={{ textAlign: 'center', position: 'relative' }}>
      <Confetti />
      <Pop at={0.05}>
        <Chip>{g.place}</Chip>
      </Pop>
      <div style={{ fontSize: 200, marginTop: 30, transform: `rotate(${Math.sin(t * 12) * 6}deg)` }}>🥁</div>
      <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '20px 30px', marginTop: 30 }}>
        {g.cast.map((c, i) => (
          <Pop key={c} at={0.3 + i * 0.12} from={60}>
            <div style={{ transform: `translateY(${Math.sin(t * 10 + i) * 8}px)` }}>
              <Avatar sp={{ ...sp[c], role: '' }} size={c === 'guri' ? 230 : 170} active={!cur || cur.who === 'narrator' || cur.who === c || c === 'guri'} />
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
  return (
    <div>
      <Pop at={0.05}>
        <Card style={{ padding: '44px 48px', border: `3px solid ${S.gold}`, boxShadow: `0 0 120px -30px ${S.gold}` }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 22 }}>
            <div style={{ width: 90, height: 90, borderRadius: 26, background: S.gold, color: '#1A1200', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: F.sans, fontWeight: 800, fontSize: 40 }}>SPD</div>
            <div style={{ fontFamily: F.sans, fontWeight: 800, fontSize: 54 }}>{g.name}</div>
          </div>
          <div style={{ display: 'flex', alignItems: 'baseline', gap: 24, marginTop: 34, flexWrap: 'wrap' }}>
            <div style={{ fontFamily: F.sans, fontWeight: 800, fontSize: 104, letterSpacing: -3 }}>{g.big}</div>
            <div style={{ fontFamily: F.serif, fontStyle: 'italic', fontSize: 70, color: S.muted }}>sirf</div>
            <div style={{ fontFamily: F.sans, fontWeight: 800, fontSize: 104, color: S.gold, letterSpacing: -3 }}>{g.price}</div>
          </div>
          <div style={{ marginTop: 20 }}>
            {pts.map((p, i) => (
              <Pop key={p} at={g.compact ? 0.4 + i * 0.3 : at(Math.min(i, lines - 2), 0.3) + (i >= lines - 2 ? (i - lines + 2) * 0.4 : 0)} from={30}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 22, fontFamily: F.sans, fontWeight: 700, fontSize: 42, marginTop: 20 }}>
                  <div style={{ width: 52, height: 52, flex: 'none', borderRadius: 52, background: S.green, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 30 }}>✓</div>
                  {p}
                </div>
              </Pop>
            ))}
          </div>
        </Card>
      </Pop>
      <Pop at={phoneAt}>
        <div style={{ display: 'flex', justifyContent: 'center', marginTop: 50 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 22, background: S.green, color: 'white', padding: '30px 54px', borderRadius: 80, fontFamily: F.sans, fontWeight: 800, fontSize: 64, boxShadow: `0 24px 60px -18px ${S.green}`, transform: `scale(${pulse})` }}>
            💬 {g.phone}
          </div>
        </div>
        <div style={{ textAlign: 'center', fontFamily: F.sans, fontWeight: 700, fontSize: 38, marginTop: 22 }}>Hune message karo!</div>
        {g.end && <Mono style={{ textAlign: 'center', fontSize: 22, marginTop: 20 }}>* Kahani kaalpanik hai · Google Ads paid promotion</Mono>}
      </Pop>
    </div>
  );
};

const KINDS = { hook: Hook, video: Video, dialog: Dialog, ad: Ad, comments: Comments, call: Call, cliff: Cliff, analytics: Analytics, crowd: Crowd, promo: Promo };

// ---------- scene + persistent layers ----------
const currentLine = (lines, t) => {
  let cur = null;
  for (const l of lines) if (t >= l.start - 0.05) cur = l;
  return cur;
};

const SceneView = ({ sc, sp }) => {
  const { t } = useSec();
  const len = sc.end - sc.start;
  const a = interpolate(t, [0, 0.22, len - 0.22, len], [0, 1, 1, 0], clamp);
  const at = (i, f = 0) => {
    const l = sc.lines[Math.min(i, sc.lines.length - 1)];
    return l ? l.start + f * l.dur : 0.3;
  };
  const G = KINDS[sc.graphic.kind];
  const zoom = 1 + 0.03 * (t / len);
  return (
    <AbsoluteFill style={{ opacity: a, filter: `blur(${(1 - a) * 14}px)` }}>
      <AbsoluteFill style={{ background: `radial-gradient(ellipse 85% 45% at 50% 36%, ${MOOD[sc.mood]}, rgba(11,9,16,0) 72%)` }} />
      <div style={{ transform: `scale(${zoom})`, transformOrigin: '50% 35%', position: 'absolute', inset: 0 }}>
        <Stage>
          <G g={sc.graphic} at={at} lines={sc.lines.length} cur={currentLine(sc.lines, t)} sp={sp} />
        </Stage>
      </div>
    </AbsoluteFill>
  );
};

const Stars = () => {
  const { t } = useSec();
  return (
    <AbsoluteFill>
      {Array.from({ length: 60 }, (_, i) => {
        const x = (i * 71.3) % 100;
        const y = (i * 37.7) % 100;
        const o = 0.25 + 0.35 * (0.5 + 0.5 * Math.sin(t * 2 + i));
        return <div key={i} style={{ position: 'absolute', left: `${x}%`, top: `${y * 0.75}%`, width: 4, height: 4, borderRadius: 4, background: 'white', opacity: o }} />;
      })}
    </AbsoluteFill>
  );
};

// Village skyline at the bottom: fields, houses, a tree, a tubewell.
const Village = () => (
  <svg viewBox="0 0 1080 420" width="1080" height="420" style={{ position: 'absolute', bottom: 0, left: 0 }}>
    <defs>
      <linearGradient id="fade" x1="0" y1="0" x2="0" y2="1">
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
    <g stroke="#221C2E" strokeWidth="4" fill="none">
      {Array.from({ length: 9 }, (_, i) => (
        <path key={i} d={`M${-100 + i * 150} 420 L ${300 + i * 60} 170`} />
      ))}
    </g>
    <rect x="0" y="0" width="1080" height="420" fill="url(#fade)" />
  </svg>
);

const TopBar = ({ story }) => {
  const { t } = useSec();
  return (
    <>
      <div style={{ position: 'absolute', top: 0, left: 0, height: 10, width: `${(t / story.duration) * 100}%`, background: S.gold }} />
      <div style={{ position: 'absolute', top: 80, left: 60, right: 60, display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 14, background: 'rgba(255,255,255,0.08)', border: '2px solid rgba(255,255,255,0.12)', padding: '14px 26px', borderRadius: 40, fontFamily: F.sans, fontWeight: 800, fontSize: 30, letterSpacing: 2 }}>
          🎤 {S.series}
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
  const total = words.reduce((n, w) => n + w.text.length + 1, 0);
  let acc = 0;
  for (const w of words) {
    w.t = line.start + (line.dur * acc) / total;
    acc += w.text.length + 1;
  }
  const k = Math.max(0.66, Math.min(1, 22 / total));
  const tagP = spring({ frame: (t - line.start) * fps, fps, config: { damping: 16, stiffness: 200 } });
  return (
    <div style={{ position: 'absolute', top: 1235, left: 50, right: 50, height: 300 }}>
      <div style={{ height: 62, display: 'flex', justifyContent: 'center' }}>
        {who.name && (
          <div style={{ display: 'flex', alignItems: 'center', gap: 12, background: who.color, color: '#120E18', padding: '8px 26px 8px 14px', borderRadius: 40, fontFamily: F.sans, fontWeight: 800, fontSize: 32, opacity: tagP, transform: `scale(${0.8 + 0.2 * tagP})` }}>
            <span style={{ fontSize: 36 }}>{who.face}</span> {who.name}
          </div>
        )}
      </div>
      <div style={{ height: 230, display: 'flex', alignItems: 'center', justifyContent: 'center', alignContent: 'center', flexWrap: 'wrap', whiteSpace: 'nowrap', gap: `0 ${22 * k}px`, lineHeight: 1.15, textAlign: 'center' }}>
        {words.map((w, j) => {
          const p = spring({ frame: (t - w.t) * fps, fps, config: { damping: 15, stiffness: 220 } });
          const shown = t >= w.t;
          return (
            <span key={j} style={{ fontFamily: w.emph ? F.serif : F.sans, fontStyle: w.emph ? 'italic' : 'normal', fontWeight: w.emph ? 400 : 800, fontSize: (w.emph ? 100 : 78) * k, color: w.emph ? S.gold : S.ink, opacity: shown ? p : 0.15, transform: `translateY(${shown ? (1 - p) * 22 : 0}px)`, letterSpacing: w.emph ? 0 : -1, textShadow: '0 6px 30px rgba(0,0,0,0.6)' }}>
              {w.text}
            </span>
          );
        })}
      </div>
    </div>
  );
};

export const StoryReel = ({ story }) => {
  const { fps } = useVideoConfig();
  const lines = story.scenes.flatMap((s) => s.lines);
  const sp = story.speakers;
  return (
    <AbsoluteFill style={{ background: S.bg, color: S.ink, fontFamily: F.sans }}>
      <Stars />
      {story.scenes.map((sc, i) => (
        <Sequence key={i} from={Math.round(sc.start * fps)} durationInFrames={Math.max(1, Math.round((sc.end - sc.start) * fps))}>
          <SceneView sp={sp} sc={{ ...sc, start: 0, end: sc.end - sc.start, lines: sc.lines.map((l) => ({ ...l, start: l.start - sc.start })) }} />
        </Sequence>
      ))}
      <Village />
      <TopBar story={story} />
      <Captions lines={lines} sp={sp} />
      <div style={{ position: 'absolute', top: 1560, left: 0, right: 0, textAlign: 'center' }}>
        <Mono style={{ color: 'rgba(255,255,255,0.55)', fontSize: 28 }}>
          {S.brand} · 💬 {S.phone}
        </Mono>
      </div>
      <Audio src={staticFile(`voice/${story.id}.wav`)} />
      <Audio src={staticFile(`music/${story.id}.wav`)} volume={0.13} />
    </AbsoluteFill>
  );
};
