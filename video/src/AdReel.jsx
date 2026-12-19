import React from 'react';
import { AbsoluteFill, Audio, Sequence, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from 'remotion';
import { F } from './theme';

// Light explainer-ad look: off-white grid, one red accent, Hindi captions on top, step timeline on the left.
const A = {
  bg: '#F6F5F1',
  ink: '#111114',
  grey: '#C9C7C2',
  muted: '#8A8A93',
  card: '#FFFFFF',
  line: '#ECEAE4',
  red: '#E5232E',
  redSoft: 'rgba(229,35,46,0.10)',
  green: '#16A34A',
  greenSoft: 'rgba(22,163,74,0.12)',
  phone: '62393 89580',
};
const clamp = { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' };
const easeOut = (x) => 1 - Math.pow(1 - x, 3);
const isLatin = (s) => /[A-Za-z]/.test(s) && !/[\u0900-\u0963\u0966-\u097F]/.test(s); // । and ॥ are punctuation

const useSec = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  return { t: frame / fps, fps };
};
const useSpring = (at, config = { damping: 15, stiffness: 180 }) => {
  const { t, fps } = useSec();
  return spring({ frame: (t - at) * fps, fps, config });
};
const Pop = ({ at, children, from = 40, x = 0, style }) => {
  const p = useSpring(at);
  return (
    <div style={{ opacity: interpolate(p, [0, 1], [0, 1], clamp), transform: `translate(${(1 - p) * x}px, ${(1 - p) * from}px) scale(${0.92 + 0.08 * p})`, ...style }}>{children}</div>
  );
};
const Card = ({ children, style }) => (
  <div style={{ background: A.card, borderRadius: 30, boxShadow: '0 30px 70px -30px rgba(17,17,20,0.28), 0 0 0 1px rgba(17,17,20,0.05)', padding: 44, ...style }}>{children}</div>
);
const H = ({ children, size = 40, w = 700, color = A.ink, style }) => <div style={{ fontFamily: F.hind, fontWeight: w, fontSize: size, color, lineHeight: 1.25, ...style }}>{children}</div>;
const Small = ({ children, style }) => <div style={{ fontFamily: F.hind, fontWeight: 500, fontSize: 26, color: A.muted, ...style }}>{children}</div>;
const Tag = ({ children, color = A.red, bg = A.redSoft, style }) => (
  <span style={{ display: 'inline-block', fontFamily: F.hind, fontWeight: 700, fontSize: 24, color, background: bg, padding: '6px 16px', borderRadius: 30, ...style }}>{children}</span>
);
const Check = ({ on, size = 44 }) => (
  <div style={{ width: size, height: size, flex: 'none', borderRadius: size, background: on ? A.green : 'transparent', border: on ? 'none' : `3px solid ${A.line}`, color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: size * 0.55, fontWeight: 800, fontFamily: F.sans }}>{on ? '✓' : ''}</div>
);
const Cross = ({ size = 44 }) => (
  <div style={{ width: size, height: size, flex: 'none', borderRadius: size, background: A.red, color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: size * 0.5, fontWeight: 800, fontFamily: F.sans }}>✕</div>
);
// Hand-drawn style underline that draws in.
const Underline = ({ at, color = A.red }) => {
  const { t } = useSec();
  const k = easeOut(interpolate(t, [at, at + 0.35], [0, 1], clamp));
  return (
    <svg viewBox="0 0 100 12" preserveAspectRatio="none" style={{ position: 'absolute', left: -4, right: -4, bottom: -10, width: 'calc(100% + 8px)', height: 16 }}>
      <path d="M2 8 Q 30 3, 55 6 T 98 5" fill="none" stroke={color} strokeWidth="3.2" strokeLinecap="round" pathLength="1" strokeDasharray="1" strokeDashoffset={1 - k} vectorEffect="non-scaling-stroke" />
    </svg>
  );
};
const fmt = (n) => Math.round(n).toLocaleString('en-IN');

// Graphics live in the middle band, right of the timeline.
const Stage = ({ children }) => (
  <div style={{ position: 'absolute', top: 640, left: 150, width: 860, height: 820, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
    <div style={{ width: 860, position: 'relative' }}>{children}</div>
  </div>
);

// ---------- graphic kinds ----------
const YT = ({ g, at }) => {
  const warn = at(g.warnLine ?? 1, 0.3);
  return (
    <div style={{ position: 'relative' }}>
      <Pop at={0.1}>
        <Card>
          <div style={{ display: 'flex', alignItems: 'center', gap: 18 }}>
            <div style={{ width: 70, height: 50, borderRadius: 14, background: A.red, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <div style={{ width: 0, height: 0, borderLeft: '20px solid white', borderTop: '12px solid transparent', borderBottom: '12px solid transparent', marginLeft: 4 }} />
            </div>
            <div>
              <H size={34}>YouTube Studio</H>
              <Small>Channel analytics · पिछले 28 दिन</Small>
            </div>
          </div>
          <div style={{ marginTop: 30, height: 230, borderRadius: 20, background: 'linear-gradient(135deg,#2B2B33,#5A2A2E)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 110 }}>🎵</div>
          <H size={34} style={{ marginTop: 20 }}>{g.title}</H>
          <div style={{ display: 'flex', marginTop: 24, borderTop: `2px solid ${A.line}`, paddingTop: 24 }}>
            <div style={{ flex: 1 }}>
              <Small>Views</Small>
              <H size={84} color={A.red} style={{ lineHeight: 1.05 }}>{g.views}</H>
            </div>
            <div style={{ flex: 1 }}>
              <Small>Subscribers</Small>
              <H size={84} style={{ lineHeight: 1.05 }}>{g.subs}</H>
            </div>
          </div>
        </Card>
      </Pop>
      <div style={{ position: 'absolute', top: -26, right: -10 }}>
        <Pop at={warn} from={-30}>
          <div style={{ transform: 'rotate(5deg)', background: A.red, color: 'white', fontFamily: F.hind, fontWeight: 700, fontSize: 36, padding: '12px 26px', borderRadius: 16, boxShadow: '0 20px 40px -16px rgba(229,35,46,0.6)' }}>⚠ {g.warn}</div>
        </Pop>
      </div>
    </div>
  );
};

const Think = ({ g }) => {
  const { t } = useSec();
  return (
    <div style={{ textAlign: 'center' }}>
      <Pop at={0.1} from={-60}>
        <div style={{ fontSize: 240, transform: `rotate(${Math.sin(t * 3) * 6}deg)` }}>{g.icon}</div>
      </Pop>
      <Pop at={0.35}>
        <H size={96} style={{ marginTop: 20 }}>
          <Rich text={g.text} size={96} />
        </H>
      </Pop>
    </div>
  );
};

const Price = ({ g, at }) => {
  const { t } = useSec();
  const a = at(1, 0);
  const k = easeOut(interpolate(t, [a - 0.2, a + 0.9], [0, 1], clamp));
  const target = Number(g.big.replace(/,/g, ''));
  return (
    <Pop at={0.1}>
      <Card style={{ textAlign: 'center', padding: '50px 44px', position: 'relative' }}>
        <Tag>{g.tag}</Tag>
        <div style={{ fontFamily: F.sans, fontWeight: 800, fontSize: 150, letterSpacing: -5, color: A.ink, marginTop: 20, lineHeight: 1, fontVariantNumeric: 'tabular-nums' }}>{fmt(target * k)}</div>
        <div style={{ fontFamily: F.serif, fontStyle: 'italic', fontSize: 70, color: A.red }}>{g.unit}</div>
        <div style={{ height: 2, background: A.line, margin: '30px 0' }} />
        <Pop at={a + 0.3}>
          <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'baseline', gap: 20 }}>
            <H size={56} w={500} color={A.muted}>सिर्फ़</H>
            <span style={{ position: 'relative', fontFamily: F.sans, fontWeight: 800, fontSize: 110, color: A.red, letterSpacing: -3 }}>
              {g.price}
              <Underline at={a + 0.5} />
            </span>
          </div>
          <Small style={{ marginTop: 18, fontSize: 30 }}>{g.sub}</Small>
        </Pop>
      </Card>
    </Pop>
  );
};

const MapG = ({ g, at, lines }) => {
  const { t } = useSec();
  const a = at(1, 0);
  const ring = (t * 0.9) % 1;
  return (
    <Pop at={0.1}>
      <Card>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <H size={34}>🎯 {g.title}</H>
          <Tag color={A.green} bg={A.greenSoft}>Google Ads</Tag>
        </div>
        <div style={{ position: 'relative', height: 260, margin: '26px 0', borderRadius: 24, background: '#F3F1EC', display: 'flex', alignItems: 'center', justifyContent: 'center', overflow: 'hidden' }}>
          {[0, 0.5].map((o) => {
            const r = (ring + o) % 1;
            return <div key={o} style={{ position: 'absolute', width: 200, height: 200, borderRadius: 200, border: `4px solid ${A.red}`, opacity: 1 - r, transform: `scale(${0.5 + r * 1.6})` }} />;
          })}
          <div style={{ position: 'relative', textAlign: 'center' }}>
            <div style={{ fontSize: 90 }}>📍</div>
            <H size={56} color={A.red} style={{ marginTop: -10 }}>{g.region}</H>
          </div>
        </div>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 14 }}>
          {g.cities.map((c, i) => (
            <Pop key={c} at={a + i * ((at(lines - 1, 0.8) - a) / g.cities.length)} from={20}>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: 8, fontFamily: F.hind, fontWeight: 700, fontSize: 30, background: '#F3F1EC', padding: '10px 20px', borderRadius: 30 }}>
                <span style={{ color: A.green }}>✓</span> {c}
              </span>
            </Pop>
          ))}
        </div>
      </Card>
    </Pop>
  );
};

const Tips = ({ g, at, lines }) => {
  const { t } = useSec();
  return (
    <div>
      {g.items.map((it, i) => {
        const a = at(i, 0.1);
        const active = t >= a && (i === g.items.length - 1 ? t < at(g.badgeLine ?? lines - 1, 0) : t < at(i + 1, 0.1));
        return (
          <Pop key={i} at={a} from={30}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 26, background: A.card, borderRadius: 26, padding: '26px 30px', marginTop: 20, border: `3px solid ${active ? A.red : 'transparent'}`, boxShadow: active ? '0 24px 50px -24px rgba(229,35,46,0.45)' : '0 20px 40px -26px rgba(17,17,20,0.3)', transform: `scale(${active ? 1.03 : 1})` }}>
              <div style={{ width: 90, height: 90, flex: 'none', borderRadius: 22, background: '#F3F1EC', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 50 }}>{it.icon}</div>
              <div>
                <Small style={{ color: A.red, fontWeight: 700 }}>{g.step ?? 'तरीका'} {i + 1}</Small>
                <H size={44}>{it.title}</H>
                <Small style={{ fontSize: 28 }}>{it.sub}</Small>
              </div>
            </div>
          </Pop>
        );
      })}
      {g.badge && (
        <Pop at={at(g.badgeLine ?? lines - 1, 0.2)}>
          <div style={{ textAlign: 'center', marginTop: 30 }}>
            <Tag color={A.green} bg={A.greenSoft} style={{ fontSize: 30, padding: '12px 26px', border: `2px solid ${A.green}55` }}>🛡 {g.badge}</Tag>
          </div>
        </Pop>
      )}
    </div>
  );
};

// List items appear spread from the first line to the last one (mirrors make_ads.item_times).
const itemTimes = (at, n, lines) => {
  const a = at(0, 0.2);
  const b = at(lines - 1, 0.6);
  return Array.from({ length: n }, (_, i) => a + ((b - a) * i) / Math.max(1, n - 1));
};

const Brand = ({ size = 40 }) => (
  <span style={{ fontFamily: F.sans, fontWeight: 800, fontSize: size, letterSpacing: 0.5 }}>
    SOCIAL<span style={{ color: A.red }}>PARTNER</span> <span style={{ fontWeight: 600, color: A.muted, fontSize: size * 0.7, letterSpacing: 2 }}>DIGITAL</span>
  </span>
);

const Checklist = ({ g, at, lines }) => {
  const { t } = useSec();
  const ts = itemTimes(at, g.items.length, lines);
  const btn = at(lines - 1, 0.4);
  return (
    <Pop at={0.1}>
      <Card>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          {g.heading ? <H size={44}>{g.heading}</H> : <Brand size={36} />}
          <Tag>{g.title}</Tag>
        </div>
        <Small style={{ marginTop: 10 }}>{g.tag}</Small>
        <div style={{ marginTop: 16 }}>
          {g.items.map((it, i) => (
            <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 22, padding: '20px 0', borderBottom: i < g.items.length - 1 ? `2px solid ${A.line}` : 'none' }}>
              <Check on={t > ts[i]} />
              <H size={40} color={t > ts[i] ? A.ink : A.grey}>{it}</H>
            </div>
          ))}
        </div>
        <Pop at={btn}>
          <div style={{ marginTop: 24, background: A.ink, color: 'white', textAlign: 'center', borderRadius: 18, padding: '22px 0', fontFamily: F.hind, fontWeight: 700, fontSize: 38 }}>{g.button} ✓</div>
        </Pop>
      </Card>
    </Pop>
  );
};

const Who = ({ g, at, lines }) => {
  const ts = itemTimes(at, g.items.length, lines);
  return (
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 24, justifyContent: 'center' }}>
      {g.items.map(([icon, name], i) => (
        <Pop key={name} at={ts[i]} from={50}>
          <div style={{ width: 400, background: A.card, borderRadius: 30, padding: '40px 20px', textAlign: 'center', boxShadow: '0 24px 50px -28px rgba(17,17,20,0.35)' }}>
            <div style={{ width: 120, height: 120, margin: '0 auto', borderRadius: 34, background: i % 2 ? '#F3F1EC' : A.redSoft, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 64 }}>{icon}</div>
            <H size={44} style={{ marginTop: 18 }}>{name}</H>
          </div>
        </Pop>
      ))}
    </div>
  );
};

const Alert = ({ g, at }) => {
  const { t } = useSec();
  const a = at(g.line ?? 1, 0.2);
  const shake = Math.sin(t * 45) * interpolate(t, [a, a + 0.4], [10, 0], clamp);
  return (
    <div style={{ textAlign: 'center' }}>
      <Pop at={0.1}>
        <Card style={{ padding: '50px 44px', transform: `rotate(${shake * 0.3}deg)` }}>
          <div style={{ fontSize: 150 }}>{g.icon}</div>
          <div style={{ fontFamily: F.serif, fontStyle: 'italic', fontSize: 96, color: A.ink }}>{g.title}</div>
          <div style={{ display: 'flex', justifyContent: 'center', gap: 18, marginTop: 20, opacity: 0.5 }}>
            {['🤖', '🤖', '🤖', '🤖'].map((b, i) => (
              <div key={i} style={{ fontSize: 56 }}>{b}</div>
            ))}
          </div>
        </Card>
      </Pop>
      <Pop at={a} from={-60}>
        <div style={{ display: 'inline-block', marginTop: 40, transform: 'rotate(-4deg)', border: `6px solid ${A.red}`, color: A.red, fontFamily: F.hind, fontWeight: 700, fontSize: 56, padding: '10px 36px', borderRadius: 18, background: 'white' }}>✕ {g.text}</div>
      </Pop>
    </div>
  );
};

const Compare = ({ g, at }) => {
  const Side = ({ s, a }) => (
    <Pop at={a} from={60} style={{ flex: 1 }}>
      <Card style={{ padding: '34px 28px', border: `4px solid ${s.ok ? A.red : 'transparent'}`, opacity: s.ok ? 1 : 0.85, height: 560 }}>
        <div style={{ textAlign: 'center' }}>
          <div style={isLatin(s.label) ? { fontFamily: F.serif, fontStyle: 'italic', fontSize: 52, color: s.ok ? A.red : A.muted } : { fontFamily: F.hind, fontWeight: 700, fontSize: 44, color: s.ok ? A.red : A.muted }}>{s.label}</div>
        </div>
        <div style={{ marginTop: 26 }}>
          {s.items.map((it, i) => (
            <Pop key={i} at={a + 0.2 + i * 0.2} from={20}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 16, padding: '20px 0', borderTop: `2px solid ${A.line}` }}>
                {s.ok ? <Check on size={40} /> : <Cross size={40} />}
                <H size={34}>{it}</H>
              </div>
            </Pop>
          ))}
        </div>
      </Card>
    </Pop>
  );
  return (
    <div style={{ display: 'flex', gap: 24 }}>
      <Side s={g.left} a={at(0, 0.2)} />
      <Side s={g.right} a={at(1, 0.1)} />
    </div>
  );
};

const AdMock = ({ g, at }) => {
  const { t } = useSec();
  const skip = at(g.skipLine ?? 1, 0.2);
  const left = Math.max(0, 5 - Math.floor(t * 1.8));
  return (
    <Pop at={0.1}>
      <Card style={{ padding: 24 }}>
        <div style={{ position: 'relative', height: 440, borderRadius: 20, overflow: 'hidden', background: 'linear-gradient(135deg,#2B2B33,#5A2A2E 60%,#E5232E)' }}>
          <div style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 140, transform: `scale(${1 + 0.03 * Math.sin(t * 4)})` }}>🎤</div>
          <div style={{ position: 'absolute', top: 22, left: 22, background: '#FACC15', color: A.ink, fontFamily: F.sans, fontWeight: 800, fontSize: 28, padding: '6px 14px', borderRadius: 8 }}>Ad</div>
          <div style={{ position: 'absolute', bottom: 34, right: 0, background: 'rgba(0,0,0,0.72)', color: 'white', fontFamily: F.hind, fontWeight: 700, fontSize: 34, padding: '16px 28px', border: '2px solid rgba(255,255,255,0.4)' }}>
            {t > skip ? 'पूरा सुन रहे हैं ❤️' : left > 0 ? `Skip in ${left}` : 'Skip Ad ▸'}
          </div>
          <div style={{ position: 'absolute', bottom: 0, left: 0, height: 10, width: `${Math.min(100, t * 12)}%`, background: '#FACC15' }} />
        </div>
        <H size={38} style={{ marginTop: 20 }}>{g.title}</H>
        <Small>YouTube · Punjab · skippable in-stream ad</Small>
      </Card>
    </Pop>
  );
};

const Bill = ({ g, at }) => {
  const { t } = useSec();
  const bad = at(g.badLine ?? 1, 0.4);
  return (
    <Pop at={0.1}>
      <Card style={{ padding: '44px 48px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <H size={40}>🧾 {g.title}</H>
        </div>
        <div style={{ borderTop: `3px dashed ${A.line}`, marginTop: 24 }}>
          {g.rows.map(([k, v], i) => {
            const last = i === g.rows.length - 1;
            const hot = last && t > bad;
            return (
              <Pop key={k} at={last ? bad - 0.2 : 0.3 + i * 0.35} from={20}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '26px 0', borderBottom: `2px solid ${A.line}`, background: hot ? A.redSoft : 'transparent', margin: hot ? '0 -20px' : 0, paddingLeft: hot ? 20 : 0, paddingRight: hot ? 20 : 0, borderRadius: hot ? 14 : 0 }}>
                  <H size={42} w={500} color={hot ? A.red : A.ink}>{k}</H>
                  <H size={50} color={hot ? A.red : A.ink}>{v}{hot ? ' ⚠' : ''}</H>
                </div>
              </Pop>
            );
          })}
        </div>
        <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 26 }}>
          <H size={42}>Total</H>
          <H size={56}>₹40,000</H>
        </div>
      </Card>
    </Pop>
  );
};

const Progress = ({ g, at }) => {
  const { t } = useSec();
  const a = at(g.line ?? 0, 0.2);
  const k = (g.stop ?? 1) * easeOut(interpolate(t, [a, a + 1.2], [0, 1], clamp));
  return (
    <Pop at={0.1}>
      <Card style={{ padding: '50px 44px' }}>
        <H size={44}>{g.title ?? '🚀 Views का सफ़र'}</H>
        <div style={{ position: 'relative', height: 120, marginTop: 60 }}>
          <div style={{ position: 'absolute', top: 50, left: 20, right: 20, height: 10, borderRadius: 10, background: A.line }} />
          <div style={{ position: 'absolute', top: 50, left: 20, width: `calc(${k} * (100% - 40px))`, height: 10, borderRadius: 10, background: A.green }} />
          <div style={{ position: 'absolute', top: 30, left: 0, width: 50, height: 50, borderRadius: 50, background: A.ink }} />
          <div style={{ position: 'absolute', top: 18, right: 0, width: 74, height: 74, borderRadius: 74, background: k > 0.98 ? A.green : 'white', border: `5px solid ${A.green}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 38 }}>🏁</div>
          <div style={{ position: 'absolute', top: 30, left: `calc(${k} * (100% - 40px))`, width: 50, height: 50, borderRadius: 50, background: 'white', border: `6px solid ${A.green}`, boxShadow: '0 8px 20px rgba(0,0,0,0.15)' }} />
        </div>
        <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 10 }}>
          <div>
            <Small>{g.left}</Small>
            <H size={64} color={A.muted}>{g.from}</H>
          </div>
          <div style={{ textAlign: 'right' }}>
            <Small>{g.right}</Small>
            <H size={64} color={A.green}>{g.to}</H>
          </div>
        </div>
        <div style={{ display: 'flex', gap: 16, marginTop: 30 }}>
          {(g.tags ?? ['✓ Google Ads', '✓ असली viewers']).map((tg) => (
            <Tag key={tg} color={A.green} bg={A.greenSoft} style={{ fontSize: 30, padding: '10px 22px' }}>{tg}</Tag>
          ))}
        </div>
      </Card>
    </Pop>
  );
};

const Cta = ({ g, at }) => {
  const { t } = useSec();
  const a = at(g.numberLine ?? 1, 0);
  const b = at(g.numberLine ?? 1, 1);
  const digits = g.phone.replace(/\D/g, '');
  const n = Math.floor(interpolate(t, [a, b], [0, digits.length], clamp));
  let shown = '';
  let c = 0;
  for (const ch of g.phone) {
    if (c >= n) break;
    shown += ch;
    if (/\d/.test(ch)) c++;
  }
  const brandAt = at(g.brandLine ?? 2, 0);
  return (
    <div style={{ textAlign: 'center' }}>
      <Pop at={0.1}>
        <div style={{ fontFamily: F.hind, fontWeight: 700, fontSize: 38, color: A.red, background: A.redSoft, display: 'inline-block', padding: '10px 26px', borderRadius: 40 }}>{g.top}</div>
      </Pop>
      <Pop at={0.2}>
        <Card style={{ marginTop: 26, padding: '40px 30px' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 16 }}>
            <div style={{ width: 60, height: 60, borderRadius: 60, background: '#25D366', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 34 }}>💬</div>
            <H size={44}>WhatsApp करो</H>
          </div>
          <div style={{ fontFamily: F.sans, fontWeight: 800, fontSize: 108, color: A.red, marginTop: 16, letterSpacing: -2, height: 130, fontVariantNumeric: 'tabular-nums' }}>
            {shown}
            <span style={{ color: A.grey, fontWeight: 300, opacity: n < digits.length && Math.floor(t * 2.5) % 2 === 0 ? 1 : n < digits.length ? 0.3 : 0 }}>|</span>
          </div>
        </Card>
      </Pop>
      <Pop at={brandAt}>
        <div style={{ marginTop: 50 }}>
          <Brand size={68} />
          <H size={40} w={500} style={{ marginTop: 10 }}>
            {g.whose ?? 'आपके गाने का'} <span style={{ fontFamily: F.serif, fontStyle: 'italic', color: A.red, fontWeight: 400, fontSize: 48 }}>growth partner</span>
          </H>
          <Small style={{ fontSize: 22, marginTop: 16 }}>{g.note ?? '* Paid Google Ads promotion · views campaign settings पे depend करते हैं'}</Small>
        </div>
      </Pop>
    </div>
  );
};

const News = ({ g, at }) => {
  const { t } = useSec();
  const st = at(g.stampLine ?? 1, 0.2);
  return (
    <div style={{ position: 'relative' }}>
      <Pop at={0.1}>
        <Card style={{ padding: '44px 44px 50px' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
              <div style={{ width: 16, height: 16, borderRadius: 16, background: A.red, opacity: 0.5 + 0.5 * Math.sin(t * 6) }} />
              <H size={30} color={A.red}>NEWS · {g.source}</H>
            </div>
            <Small style={{ fontSize: 28 }}>{g.date}</Small>
          </div>
          <div style={{ height: 2, background: A.line, margin: '26px 0 30px' }} />
          <div style={{ fontFamily: F.hind, fontWeight: 700, fontSize: 86, lineHeight: 1.2, whiteSpace: 'pre-line' }}>
            {g.headline.split('\n').map((ln, i) => (
              <Pop key={i} at={0.3 + i * 0.25} from={20}>
                <div>
                  <Rich text={ln} size={86} />
                </div>
              </Pop>
            ))}
          </div>
          {g.sub && <Small style={{ fontSize: 32, marginTop: 24 }}>{g.sub}</Small>}
          <div style={{ display: 'flex', gap: 14, marginTop: 30 }}>
            {[70, 45, 60].map((w, i) => (
              <div key={i} style={{ height: 16, width: `${w}%`, maxWidth: 300, borderRadius: 10, background: '#EFEDE8' }} />
            ))}
          </div>
        </Card>
      </Pop>
      {g.stamp && (
        <div style={{ position: 'absolute', top: -30, right: -6 }}>
          <Pop at={st} from={-30}>
            <div style={{ transform: 'rotate(5deg)', background: A.red, color: 'white', fontFamily: F.hind, fontWeight: 700, fontSize: 36, padding: '12px 26px', borderRadius: 16, boxShadow: '0 20px 40px -16px rgba(229,35,46,0.6)' }}>{g.stamp}</div>
          </Pop>
        </div>
      )}
    </div>
  );
};

const TV = ({ g, at }) => {
  const { t } = useSec();
  const shift = (t * 70) % 230;
  const badge = at(g.badgeLine ?? 1, 0.2);
  return (
    <div style={{ textAlign: 'center' }}>
      <Pop at={0.1}>
        <div style={{ width: 820, margin: '0 auto', background: '#17171C', borderRadius: 30, padding: 22, boxShadow: '0 40px 80px -30px rgba(17,17,20,0.5)' }}>
          <div style={{ height: 440, borderRadius: 14, overflow: 'hidden', background: 'linear-gradient(135deg,#833AB4,#E1306C 55%,#F77737)', position: 'relative' }}>
            <div style={{ position: 'absolute', top: 18, left: 24, fontFamily: F.sans, fontWeight: 800, fontSize: 30, color: 'white' }}>{g.app}</div>
            <div style={{ position: 'absolute', top: 80, left: -shift, display: 'flex', gap: 20 }}>
              {Array.from({ length: 7 }, (_, i) => (
                <div key={i} style={{ width: 210, height: 330, borderRadius: 18, background: 'rgba(255,255,255,0.18)', border: '3px solid rgba(255,255,255,0.35)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 70 }}>{['🎤', '🎵', '💃', '🎧', '🎤', '🎵', '💃'][i]}</div>
              ))}
            </div>
          </div>
        </div>
        <div style={{ width: 200, height: 26, margin: '0 auto', background: '#17171C', borderRadius: '0 0 16px 16px' }} />
        <div style={{ width: 340, height: 14, margin: '0 auto', background: '#2A2A31', borderRadius: 10 }} />
      </Pop>
      <div style={{ display: 'flex', justifyContent: 'center', gap: 14, marginTop: 34 }}>
        {g.sub.map((s, i) => (
          <Pop key={s} at={0.5 + i * 0.2} from={20}>
            <Tag color={A.ink} bg="white" style={{ fontSize: 30, padding: '10px 22px', boxShadow: '0 10px 24px -14px rgba(17,17,20,0.35)' }}>{s}</Tag>
          </Pop>
        ))}
      </div>
      <Pop at={badge}>
        <div style={{ marginTop: 26 }}>
          <Tag style={{ fontSize: 36, padding: '12px 30px' }}>{g.badge}</Tag>
        </div>
      </Pop>
    </div>
  );
};

const Calendar = ({ g, at }) => {
  const { t } = useSec();
  const b = at(g.badgeLine ?? 1, 0.2);
  const flip = interpolate(t, [0.2, 0.6], [90, 0], clamp);
  return (
    <div style={{ display: 'flex', justifyContent: 'center', position: 'relative' }}>
      <Pop at={0.1}>
        <div style={{ width: 420, borderRadius: 30, overflow: 'hidden', background: 'white', boxShadow: '0 30px 70px -30px rgba(17,17,20,0.35)', textAlign: 'center' }}>
          <div style={{ background: A.red, color: 'white', fontFamily: F.sans, fontWeight: 800, fontSize: 52, letterSpacing: 4, padding: '20px 0' }}>{g.month}</div>
          <div style={{ fontFamily: F.sans, fontWeight: 800, fontSize: 230, lineHeight: 1.1, transform: `perspective(600px) rotateX(${flip}deg)`, transformOrigin: 'top' }}>{g.day}</div>
          <div style={{ fontFamily: F.sans, fontWeight: 600, fontSize: 44, color: A.muted, paddingBottom: 30 }}>{g.year}</div>
        </div>
      </Pop>
      <div style={{ position: 'absolute', top: -24, right: 120 }}>
        <Pop at={b} from={-30}>
          <div style={{ transform: 'rotate(6deg)', background: A.red, color: 'white', fontFamily: F.hind, fontWeight: 700, fontSize: 36, padding: '12px 26px', borderRadius: 16 }}>⏰ {g.badge}</div>
        </Pop>
      </div>
    </div>
  );
};

const Chart = ({ g, at }) => {
  const { t } = useSec();
  const hi = at(g.hiLine ?? 1, 0.2);
  return (
    <div style={{ position: 'relative' }}>
      <Pop at={0.1}>
        <Card style={{ padding: '44px 40px' }}>
          <H size={40}>📊 {g.title}</H>
          <Small style={{ fontSize: 28, marginTop: 6 }}>{g.sub}</Small>
          <div style={{ marginTop: 24 }}>
            {g.rows.map(([rank, name, meta, val], i) => {
              const on = i === g.highlight && t > hi;
              return (
                <Pop key={i} at={0.4 + i * 0.3} from={24}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 22, padding: '24px 22px', marginTop: 14, borderRadius: 22, background: on ? A.redSoft : '#F6F5F1', border: `3px solid ${on ? A.red : 'transparent'}`, transform: `scale(${on ? 1.03 : 1})` }}>
                    <div style={{ width: 84, height: 84, flex: 'none', borderRadius: 20, background: on ? A.red : A.ink, color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: F.sans, fontWeight: 800, fontSize: 32 }}>{rank}</div>
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <div style={isLatin(name) ? { fontFamily: F.serif, fontStyle: 'italic', fontSize: 62, color: on ? A.red : A.ink, lineHeight: 1.1 } : { fontFamily: F.hind, fontWeight: 700, fontSize: 50, color: on ? A.red : A.ink }}>{name}</div>
                      <Small style={{ fontSize: 28 }}>{meta}</Small>
                    </div>
                    <H size={38} style={{ whiteSpace: 'nowrap' }}>{val}</H>
                  </div>
                </Pop>
              );
            })}
          </div>
        </Card>
      </Pop>
      {g.badge && (
        <div style={{ position: 'absolute', top: -30, right: -6 }}>
          <Pop at={hi + 0.2} from={-30}>
            <div style={{ transform: 'rotate(5deg)', background: A.red, color: 'white', fontFamily: F.hind, fontWeight: 700, fontSize: 36, padding: '12px 26px', borderRadius: 16, boxShadow: '0 20px 40px -16px rgba(229,35,46,0.6)' }}>{g.badge}</div>
          </Pop>
        </div>
      )}
    </div>
  );
};

const LogoG = ({ g }) => {
  const { t } = useSec();
  const k = easeOut(interpolate(t, [0.1, 0.9], [0, 1], clamp));
  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', paddingTop: 150 }}>
      <div style={{ opacity: k, transform: `scale(${0.85 + 0.15 * k})` }}>
        <Brand size={86} />
      </div>
      <div style={{ width: `${70 * k}%`, height: 8, borderRadius: 8, background: A.red, marginTop: 34 }} />
    </div>
  );
};

const KINDS = { yt: YT, think: Think, price: Price, map: MapG, tips: Tips, checklist: Checklist, who: Who, alert: Alert, compare: Compare, ad: AdMock, bill: Bill, progress: Progress, cta: Cta, news: News, tv: TV, calendar: Calendar, chart: Chart, logo: LogoG };

// ---------- captions ----------
// *x* = red accent (Latin -> italic serif), _x_ = red + hand-drawn underline. Future words stay light grey.
export const parseCap = (cap) => {
  const out = [];
  let star = false;
  let under = false;
  for (const raw of cap.split(' ')) {
    let w = raw;
    if (w.startsWith('*')) star = true;
    if (w.startsWith('_')) under = true;
    const s = star;
    const u = under;
    if (/\*[^\w\u0900-\u097F]*$/.test(w.replace(/_/g, ''))) star = false;
    if (/_[^\w\u0900-\u097F]*$/.test(w.replace(/\*/g, ''))) under = false;
    w = w.replace(/[*_]/g, '');
    out.push({ text: w, star: s, under: u });
  }
  return out;
};

export const wordTimes = (line, n) => {
  const ws = (line.words || []).filter((w) => w >= line.start - 0.05 && w <= line.start + line.dur);
  if (ws.length >= 2 && n > 1) {
    const out = [];
    for (let j = 0; j < n; j++) out.push(ws[Math.round((j * (ws.length - 1)) / (n - 1))]);
    out[0] = Math.min(out[0], line.start + 0.05);
    for (let j = 1; j < n; j++) out[j] = Math.max(out[j], out[j - 1] + 0.07);
    return out;
  }
  return null;
};

const Rich = ({ text, size }) =>
  parseCap(text).map((w, i) => {
    const latin = isLatin(w.text);
    const acc = w.star || w.under;
    return (
      <span key={i} style={{ fontFamily: acc && latin ? F.serif : F.hind, fontStyle: acc && latin ? 'italic' : 'normal', fontWeight: acc && latin ? 400 : 700, color: acc ? A.red : A.ink, fontSize: acc && latin ? size * 1.08 : size, marginRight: size * 0.25 }}>
        {w.text}
      </span>
    );
  });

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
  const size = Math.max(56, Math.min(80, 1700 / Math.max(14, total)));
  return (
    <div style={{ position: 'absolute', top: 250, left: 60, right: 60, height: 240, display: 'flex', alignItems: 'center', justifyContent: 'center', flexWrap: 'wrap', alignContent: 'center', gap: `6px ${size * 0.26}px`, textAlign: 'center' }}>
      {words.map((w, j) => {
        const latin = isLatin(w.text);
        const accent = w.star || w.under;
        const shown = t >= w.t;
        const p = spring({ frame: (t - w.t) * fps, fps, config: { damping: 16, stiffness: 220 } });
        return (
          <span
            key={`${i}-${j}`}
            style={{
              position: 'relative',
              fontFamily: accent && latin ? F.serif : latin && !accent ? F.serif : F.hind,
              fontStyle: latin ? 'italic' : 'normal',
              fontWeight: latin ? 400 : 700,
              fontSize: latin ? size * 1.1 : size,
              lineHeight: 1.25,
              color: !shown ? A.grey : accent ? A.red : latin ? '#55555C' : A.ink,
              transform: `translateY(${shown ? (1 - p) * 10 : 0}px)`,
              whiteSpace: 'nowrap',
            }}
          >
            {w.text}
            {w.under && shown && <Underline at={w.t} />}
          </span>
        );
      })}
    </div>
  );
};

// ---------- section view, timeline, header ----------
const SectionView = ({ sec }) => {
  const { t } = useSec();
  const len = sec.end - sec.start;
  const a = interpolate(t, [0, 0.2, len - 0.22, len], [0, 1, 1, 0], clamp);
  const at = (i, f = 0) => {
    const l = sec.lines[Math.min(i, sec.lines.length - 1)];
    return l ? l.start + f * l.dur : 0.3;
  };
  const G = KINDS[sec.graphic.kind];
  return (
    <AbsoluteFill style={{ opacity: a, filter: `blur(${(1 - a) * 12}px)` }}>
      <Stage>
        <G g={sec.graphic} at={at} lines={sec.lines.length} />
      </Stage>
    </AbsoluteFill>
  );
};

const StepPill = ({ ad }) => {
  const { t, fps } = useSec();
  const idx = Math.max(0, ad.sections.findIndex((s) => t >= s.start && t < s.end));
  const sec = ad.sections[idx];
  const p = spring({ frame: (t - sec.start) * fps, fps, config: { damping: 15, stiffness: 200 } });
  return (
    <div style={{ position: 'absolute', top: 515, left: 0, right: 0, display: 'flex', justifyContent: 'center' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 14, background: 'white', borderRadius: 50, padding: '10px 26px 10px 10px', boxShadow: '0 12px 30px -14px rgba(17,17,20,0.3)', transform: `scale(${0.85 + 0.15 * p})`, opacity: p }}>
        <div style={{ width: 50, height: 50, borderRadius: 50, background: A.red, color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: F.sans, fontWeight: 800, fontSize: 22 }}>{String(idx + 1).padStart(2, '0')}</div>
        <div style={{ fontFamily: F.hind, fontWeight: 700, fontSize: 32, color: A.ink }}>{sec.label}</div>
      </div>
    </div>
  );
};

const Timeline = ({ ad }) => {
  const { t, fps } = useSec();
  const n = ad.sections.length;
  const top = 660;
  const bottom = 1440;
  const step = (bottom - top) / (n - 1);
  const idx = Math.max(0, ad.sections.findIndex((s) => t >= s.start && t < s.end));
  const sec = ad.sections[idx];
  const p = spring({ frame: (t - sec.start) * fps, fps, config: { damping: 18, stiffness: 160 } });
  const fill = (idx - 1 + p) * step;
  return (
    <div style={{ position: 'absolute', left: 72, top: 0 }}>
      <div style={{ position: 'absolute', left: -2, top, width: 4, height: bottom - top, background: '#DEDBD4' }} />
      <div style={{ position: 'absolute', left: -3, top, width: 6, height: Math.max(0, idx === 0 ? 0 : fill), background: A.red }} />
      {ad.sections.map((_, i) => {
        const y = top + i * step;
        const cur = i === idx;
        const past = i < idx;
        const s = cur ? 44 : 20;
        return (
          <div key={i} style={{ position: 'absolute', left: -s / 2, top: y - s / 2, width: s, height: s, borderRadius: s, background: cur || past ? A.red : 'white', border: cur || past ? 'none' : '3px solid #CFCBC3', boxShadow: cur ? `0 0 0 ${8 * p}px rgba(229,35,46,0.18)` : 'none', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: F.sans, fontWeight: 800, fontSize: 18, transform: `scale(${cur ? 0.7 + 0.3 * p : 1})` }}>
            {cur ? String(i + 1).padStart(2, '0') : ''}
          </div>
        );
      })}
    </div>
  );
};

const Header = ({ plain }) => {
  const { t } = useSec();
  return (
    <div style={{ position: 'absolute', top: 70, left: 56, right: 56, display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
      <Brand size={42} />
      {!plain && <div style={{ display: 'flex', alignItems: 'center', gap: 12, background: A.ink, color: 'white', padding: '14px 26px', borderRadius: 40, fontFamily: F.sans, fontWeight: 700, fontSize: 28 }}>
        <div style={{ width: 14, height: 14, borderRadius: 14, background: '#25D366', opacity: 0.6 + 0.4 * Math.sin(t * 4) }} />
        {A.phone}
      </div>}
    </div>
  );
};

export const AdReel = ({ ad }) => {
  const { fps } = useVideoConfig();
  const lines = ad.sections.flatMap((s) => s.lines);
  return (
    <AbsoluteFill style={{ background: A.bg }}>
      <AbsoluteFill style={{ backgroundImage: 'linear-gradient(rgba(17,17,20,0.035) 2px, transparent 2px), linear-gradient(90deg, rgba(17,17,20,0.035) 2px, transparent 2px)', backgroundSize: '60px 60px' }} />
      <AbsoluteFill style={{ background: 'radial-gradient(ellipse 55% 28% at 55% 54%, rgba(229,35,46,0.13), rgba(246,245,241,0) 70%)' }} />
      {ad.sections.map((sec, i) => (
        <Sequence key={i} from={Math.round(sec.start * fps)} durationInFrames={Math.max(1, Math.round((sec.end - sec.start) * fps))}>
          <SectionView sec={{ ...sec, start: 0, end: sec.end - sec.start, lines: sec.lines.map((l) => ({ ...l, start: l.start - sec.start })) }} />
        </Sequence>
      ))}
      <Header plain={ad.plain} />
      <Caption lines={lines} />
      <StepPill ad={ad} />
      <Timeline ad={ad} />
      <Audio src={staticFile(`voice/${ad.id}.wav`)} />
      <Audio src={staticFile(`music/${ad.id}-bed.wav`)} />
    </AbsoluteFill>
  );
};
