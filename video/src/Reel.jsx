import React from 'react';
import {
  AbsoluteFill,
  Audio,
  Img,
  Sequence,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import { C, F, BRAND } from './theme';
import { SHORTS_KINDS } from './scenes/shorts';

const clamp = { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' };
const BAD = '#E5484D';

// ---------- helpers ----------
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
    <div
      style={{
        opacity: interpolate(p, [0, 1], [0, 1], clamp),
        transform: `translateY(${(1 - p) * from}px) scale(${0.9 + 0.1 * p})`,
        ...style,
      }}
    >
      {children}
    </div>
  );
};

const Card = ({ children, style }) => (
  <div
    style={{
      background: C.card,
      borderRadius: 40,
      boxShadow: '0 40px 80px -40px rgba(17,17,20,0.30), 0 0 0 1px rgba(17,17,20,0.05)',
      padding: 52,
      ...style,
    }}
  >
    {children}
  </div>
);

const Mono = ({ children, style }) => (
  <div style={{ fontFamily: F.mono, fontSize: 30, color: C.muted, letterSpacing: 1.5, ...style }}>{children}</div>
);

const Icon = ({ ok, size = 56 }) => (
  <div
    style={{
      width: size,
      height: size,
      flex: 'none',
      borderRadius: size,
      background: ok ? C.ok : BAD,
      color: 'white',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      fontSize: size * 0.55,
      fontWeight: 800,
      fontFamily: F.sans,
    }}
  >
    {ok ? '✓' : '✕'}
  </div>
);

// "*word*" -> accent serif italic
const Rich = ({ text, size, color = C.ink, accent = C.accent }) =>
  text.split(/(\*[^*]+\*)/).map((part, i) =>
    part.startsWith('*') ? (
      <span key={i} style={{ fontFamily: F.serif, fontStyle: 'italic', fontWeight: 400, color: accent, fontSize: size * 1.12 }}>
        {part.slice(1, -1)}
      </span>
    ) : (
      <span key={i} style={{ color }}>{part}</span>
    )
  );

// Graphics fill the upper stage (y 210 → 1230).
const Stage = ({ children }) => (
  <div style={{ position: 'absolute', top: 210, left: 60, width: 960, height: 1020, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
    <div style={{ width: 960 }}>{children}</div>
  </div>
);

// ---------- graphic kinds ----------
const Title = ({ g, at }) => (
  <div style={{ textAlign: 'center' }}>
    <Pop at={0.1}>
      <div style={{ display: 'inline-block', fontFamily: F.mono, fontSize: 30, color: C.accent, background: C.accentSoft, padding: '14px 30px', borderRadius: 50, letterSpacing: 2 }}>
        {g.kicker}
      </div>
    </Pop>
    <Pop at={0.25}>
      <div style={{ fontFamily: F.sans, fontWeight: 800, fontSize: 112, lineHeight: 1.08, letterSpacing: -3, marginTop: 40, whiteSpace: 'pre-line' }}>
        <Rich text={g.big} size={112} />
      </div>
    </Pop>
    {g.sub && (
      <Pop at={at(1, 0) ?? 0.6}>
        <div style={{ fontFamily: F.sans, fontWeight: 600, fontSize: 44, color: C.muted, marginTop: 36 }}>{g.sub}</div>
      </Pop>
    )}
  </div>
);

const NumberG = ({ g, at }) => {
  const { t } = useSec();
  const sw = at(g.switchLine ?? 1, 0.35);
  const strike = interpolate(t, [sw - 0.15, sw + 0.1], [0, 100], clamp);
  const col = g.bad ? BAD : C.accent;
  return (
    <Pop at={0.1}>
      <Card style={{ textAlign: 'center', position: 'relative', padding: '70px 52px' }}>
        <Mono>{g.label}</Mono>
        <div style={{ position: 'relative', display: 'inline-block', marginTop: 24 }}>
          <div style={{ fontFamily: F.sans, fontWeight: 800, fontSize: 190, letterSpacing: -6, color: t > sw ? '#B9B9BF' : C.ink }}>{g.from}</div>
          <div style={{ position: 'absolute', top: '50%', left: -10, height: 16, width: `calc(${strike}% + 20px)`, background: col, borderRadius: 10 }} />
        </div>
        <Pop at={sw + 0.05}>
          <div style={{ fontFamily: F.serif, fontStyle: 'italic', fontSize: 200, color: col, lineHeight: 1 }}>{g.to}</div>
        </Pop>
        {g.badge && (
          <div style={{ position: 'absolute', top: -34, right: 40 }}>
            <Pop at={0.45}>
              <div style={{ transform: 'rotate(4deg)', background: col, color: 'white', fontFamily: F.sans, fontWeight: 800, fontSize: 36, padding: '16px 28px', borderRadius: 18, letterSpacing: 1 }}>
                {g.badge}
              </div>
            </Pop>
          </div>
        )}
      </Card>
    </Pop>
  );
};

const Table = ({ g, at }) => (
  <Pop at={0.1}>
    <Card style={{ padding: '40px 44px' }}>
      <div style={{ display: 'flex', fontFamily: F.mono, fontSize: 28, color: C.muted, paddingBottom: 18, borderBottom: `2px solid ${C.line}` }}>
        <div style={{ flex: 1.6 }}>{g.head[0]}</div>
        <div style={{ flex: 1, textAlign: 'center' }}>{g.head[1]}</div>
        <div style={{ flex: 1, textAlign: 'center', color: C.accent }}>{g.head[2]}</div>
      </div>
      {g.rows.map((r, i) => {
        const changed = r[1] !== r[2];
        return (
          <Pop key={i} at={at(g.rowLines?.[i] ?? i, 0.2)} from={30}>
            <div style={{ display: 'flex', alignItems: 'center', padding: '34px 0', borderBottom: i < g.rows.length - 1 ? `2px solid ${C.line}` : 'none' }}>
              <div style={{ flex: 1.6, fontFamily: F.sans, fontWeight: 600, fontSize: 38 }}>{r[0]}</div>
              <div style={{ flex: 1, textAlign: 'center', fontFamily: F.sans, fontWeight: 700, fontSize: 48, color: changed ? '#A1A1A8' : C.ink, textDecoration: changed ? 'line-through' : 'none' }}>{r[1]}</div>
              <div style={{ flex: 1, textAlign: 'center' }}>
                <span style={{ fontFamily: F.sans, fontWeight: 800, fontSize: 52, color: changed ? 'white' : C.ink, background: changed ? C.accent : 'transparent', padding: changed ? '6px 18px' : 0, borderRadius: 14 }}>{r[2]}</span>
              </div>
            </div>
          </Pop>
        );
      })}
    </Card>
  </Pop>
);

const Checklist = ({ g, at }) => (
  <div>
    <Pop at={0.1}>
      <div style={{ fontFamily: F.sans, fontWeight: 800, fontSize: 72, letterSpacing: -2, marginBottom: 36, textAlign: 'center' }}>
        <Rich text={g.title} size={72} />
      </div>
    </Pop>
    {g.items.map((it, i) => (
      <Pop key={i} at={at(it.line ?? i, 0.15)} from={40}>
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 30,
            background: C.card,
            borderRadius: 32,
            padding: '34px 38px',
            marginTop: 22,
            boxShadow: '0 24px 50px -30px rgba(17,17,20,0.35)',
            borderLeft: `10px solid ${it.ok ? C.ok : BAD}`,
          }}
        >
          <Icon ok={it.ok} />
          <div style={{ fontFamily: F.sans, fontWeight: 700, fontSize: 46, color: C.ink }}>{it.text}</div>
        </div>
      </Pop>
    ))}
  </div>
);

const Phone = ({ g, at }) => {
  const { t } = useSec();
  const on = at(g.toggleLine ?? 1, 0.4);
  const k = interpolate(t, [on, on + 0.18], [0, 1], clamp);
  const cursorIn = interpolate(t, [on - 0.6, on - 0.1], [0, 1], clamp);
  return (
    <Pop at={0.1} style={{ display: 'flex', justifyContent: 'center' }}>
      <div style={{ width: 600, height: 960, borderRadius: 80, background: '#111114', padding: 18, boxShadow: '0 50px 90px -40px rgba(0,0,0,0.5)' }}>
        <div style={{ width: '100%', height: '100%', borderRadius: 64, background: '#FAFAF8', overflow: 'hidden', position: 'relative' }}>
          <div style={{ width: 170, height: 40, borderRadius: 30, background: '#111114', margin: '20px auto 0' }} />
          <div style={{ fontFamily: F.sans, fontWeight: 800, fontSize: 40, padding: '40px 44px 20px' }}>{g.title}</div>
          {g.rows.map((r, i) => {
            const isT = i === g.toggle;
            return (
              <div key={i} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '34px 44px', borderTop: `2px solid ${C.line}`, background: isT ? `rgba(47,91,255,${0.1 * k})` : 'transparent' }}>
                <div style={{ fontFamily: F.sans, fontWeight: isT ? 800 : 500, fontSize: 38, color: C.ink }}>{r}</div>
                {isT ? (
                  <div style={{ width: 110, height: 62, borderRadius: 62, background: k > 0.5 ? C.accent : '#D4D4D0', position: 'relative' }}>
                    <div style={{ position: 'absolute', top: 6, left: 6 + 48 * k, width: 50, height: 50, borderRadius: 50, background: 'white' }} />
                  </div>
                ) : (
                  <div style={{ fontSize: 40, color: C.muted }}>›</div>
                )}
              </div>
            );
          })}
          <div style={{ position: 'absolute', left: 430 + (1 - cursorIn) * 200, top: 160 + 140 * (g.toggle + 1) + (1 - cursorIn) * 300, opacity: cursorIn, fontSize: 70, transform: `scale(${t > on && t < on + 0.15 ? 0.85 : 1})` }}>
            👆
          </div>
          {k > 0.9 && (
            <div style={{ position: 'absolute', bottom: 60, left: 44, right: 44 }}>
              <Pop at={on + 0.2}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 18, background: C.ink, color: 'white', borderRadius: 26, padding: '24px 30px', fontFamily: F.sans, fontWeight: 700, fontSize: 34 }}>
                  <Icon ok size={44} /> {g.rows[g.toggle]} ON
                </div>
              </Pop>
            </div>
          )}
        </div>
      </div>
    </Pop>
  );
};

const Chat = ({ g, at, lines }) => {
  const { t } = useSec();
  const start = at(0, 0.3);
  const end = Math.max(start + 0.8, at(Math.max(0, lines - 1), 0));
  const n = Math.round(interpolate(t, [start, end], [0, g.text.length], clamp));
  const typing = n < g.text.length;
  return (
    <div>
      <Pop at={0.1}>
        <Card style={{ padding: 48 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 18, marginBottom: 26 }}>
            <div style={{ width: 54, height: 54, borderRadius: 16, background: C.accent, color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: F.sans, fontWeight: 800, fontSize: 30 }}>✦</div>
            <Mono style={{ color: C.ink, fontSize: 32 }}>{g.who}</Mono>
          </div>
          <div style={{ fontFamily: F.mono, fontSize: 44, lineHeight: 1.45, color: C.ink, minHeight: 330, background: '#F5F5F2', borderRadius: 24, padding: 34 }}>
            {g.text.slice(0, n)}
            <span style={{ color: C.accent, opacity: typing || Math.floor(t * 2.5) % 2 ? 1 : 0 }}>▍</span>
          </div>
        </Card>
      </Pop>
      {g.note && (
        <Pop at={at(lines - 1, 0.1)}>
          <div style={{ display: 'flex', justifyContent: 'center', marginTop: 34 }}>
            <div style={{ fontFamily: F.sans, fontWeight: 700, fontSize: 36, color: C.accent, background: C.accentSoft, padding: '18px 32px', borderRadius: 50 }}>{g.note}</div>
          </div>
        </Pop>
      )}
    </div>
  );
};

const Cards = ({ g, at }) => {
  const { t } = useSec();
  const nx = at(g.nextLine ?? 1, 0.1);
  const progress = interpolate(t, [nx, nx + 1.4], [0, g.cards.length], clamp);
  return (
    <div style={{ display: 'flex', gap: 26, justifyContent: 'center' }}>
      {g.cards.map((c, i) => {
        const active = progress >= i && progress < i + 1;
        const fill = interpolate(progress, [i, i + 1], [0, 100], clamp);
        return (
          <Pop key={i} at={0.15 + i * 0.15} from={80}>
            <div style={{ width: 290, height: 516, borderRadius: 34, background: i === 0 ? C.ink : i === 1 ? C.accent : '#E9E7E1', color: i === 2 ? C.ink : 'white', padding: 30, display: 'flex', flexDirection: 'column', justifyContent: 'space-between', boxShadow: active ? `0 0 0 8px ${C.accentSoft}, 0 30px 60px -30px rgba(0,0,0,0.5)` : '0 30px 60px -30px rgba(0,0,0,0.4)', transform: `scale(${active ? 1.05 : 1})` }}>
              <div style={{ fontFamily: F.mono, fontSize: 30, opacity: 0.85 }}>{c.top}</div>
              <div>
                <div style={{ fontFamily: F.sans, fontWeight: 800, fontSize: 48, lineHeight: 1.1 }}>{c.title}</div>
                <div style={{ height: 10, borderRadius: 10, background: 'rgba(255,255,255,0.3)', marginTop: 24, overflow: 'hidden' }}>
                  <div style={{ width: `${fill}%`, height: '100%', background: i === 2 ? C.accent : 'white' }} />
                </div>
              </div>
            </div>
          </Pop>
        );
      })}
    </div>
  );
};

const Alert = ({ g, at }) => {
  const shown = at(g.line ?? 1, 0.2);
  return (
    <div style={{ textAlign: 'center' }}>
      <Pop at={0.1}>
        <div style={{ width: 300, height: 340, margin: '0 auto', borderRadius: '150px 150px 140px 140px', background: C.accentSoft, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 170 }}>🛡️</div>
        <div style={{ fontFamily: F.sans, fontWeight: 800, fontSize: 64, marginTop: 30 }}>{g.app}</div>
      </Pop>
      <Pop at={shown} from={-80}>
        <Card style={{ marginTop: 50, padding: 36, textAlign: 'left', display: 'flex', gap: 28, alignItems: 'center', borderLeft: `12px solid ${BAD}` }}>
          <div style={{ width: 90, height: 90, flex: 'none', borderRadius: 24, background: BAD, color: 'white', fontSize: 52, display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 800, fontFamily: F.sans }}>!</div>
          <div>
            <div style={{ fontFamily: F.sans, fontWeight: 800, fontSize: 44 }}>{g.title}</div>
            <div style={{ fontFamily: F.sans, fontWeight: 500, fontSize: 34, color: C.muted, marginTop: 8 }}>{g.text}</div>
          </div>
        </Card>
      </Pop>
    </div>
  );
};

const Compare = ({ g, at }) => {
  const Side = ({ s, delay }) => (
    <Pop at={delay} style={{ flex: 1 }}>
      <Card style={{ textAlign: 'center', padding: '56px 30px', border: `6px solid ${s.ok ? C.accent : 'transparent'}` }}>
        <Mono style={{ fontSize: 32 }}>{s.label}</Mono>
        <div style={{ margin: '40px auto', width: 120 }}>
          <Icon ok={s.ok} size={120} />
        </div>
        <div style={{ fontFamily: F.sans, fontWeight: 800, fontSize: 52, color: s.ok ? C.accent : C.ink }}>{s.value}</div>
      </Card>
    </Pop>
  );
  return (
    <div style={{ display: 'flex', gap: 30 }}>
      <Side s={g.right} delay={at(0, 0.3)} />
      <Side s={g.left} delay={at(1, 0.1)} />
    </div>
  );
};

const Bars = ({ g, at }) => {
  const { t } = useSec();
  const grow = at(0, 0);
  const mark = at(1, 0.2);
  const max = Math.max(...g.values);
  return (
    <Pop at={0.1}>
      <Card style={{ padding: '44px 44px 34px' }}>
        <Mono style={{ marginBottom: 30 }}>{g.title}</Mono>
        <div style={{ position: 'relative', height: 560, display: 'flex', alignItems: 'flex-end', gap: 22 }}>
          {g.values.map((v, i) => {
            const h = interpolate(t, [grow + i * 0.07, grow + i * 0.07 + 0.4], [0, v / max], clamp) * 520;
            const lost = i >= g.marker && t > mark;
            return (
              <div key={i} style={{ flex: 1, textAlign: 'center' }}>
                <div style={{ height: h, borderRadius: 14, background: lost ? '#F3B7B9' : C.accent }} />
              </div>
            );
          })}
          <div style={{ position: 'absolute', left: `${(g.marker / g.values.length) * 100}%`, top: 0, bottom: 0, width: 5, marginLeft: -13, background: BAD, opacity: interpolate(t, [mark, mark + 0.2], [0, 1], clamp) }} />
          <div style={{ position: 'absolute', left: `${(g.marker / g.values.length) * 100}%`, top: 0, marginLeft: 0, opacity: interpolate(t, [mark, mark + 0.2], [0, 1], clamp) }}>
            <div style={{ background: BAD, color: 'white', fontFamily: F.sans, fontWeight: 800, fontSize: 34, padding: '10px 20px', borderRadius: 14 }}>{g.markerLabel} · yahan bhaage</div>
          </div>
        </div>
        <div style={{ display: 'flex', gap: 22, marginTop: 16 }}>
          {g.values.map((_, i) => (
            <div key={i} style={{ flex: 1, textAlign: 'center', fontFamily: F.mono, fontSize: 26, color: C.muted }}>{i}s</div>
          ))}
        </div>
      </Card>
    </Pop>
  );
};

const Tools = ({ g, at }) => (
  <div style={{ display: 'flex', flexWrap: 'wrap', gap: 26, justifyContent: 'center' }}>
    {g.items.map((it, i) => (
      <Pop key={i} at={at(i, 0.05)} from={60}>
        <div style={{ width: 290, background: C.card, borderRadius: 34, padding: '34px 24px', textAlign: 'center', boxShadow: '0 30px 60px -34px rgba(0,0,0,0.4)' }}>
          <div style={{ width: 110, height: 110, borderRadius: 30, margin: '0 auto', background: [C.accent, '#111114', '#0E9F6E', '#E5484D', '#7C3AED'][i % 5], color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: F.sans, fontWeight: 800, fontSize: 48 }}>
            {it.abbr}
          </div>
          <div style={{ fontFamily: F.sans, fontWeight: 800, fontSize: 40, marginTop: 22 }}>{it.name}</div>
          <div style={{ fontFamily: F.mono, fontSize: 28, color: C.muted, marginTop: 6 }}>{it.what}</div>
        </div>
      </Pop>
    ))}
  </div>
);

const Cta = ({ g, at, lines }) => {
  const { t } = useSec();
  const last = at(lines - 1, 0.1);
  const act = at(Math.max(0, lines - 2), 0.35);
  const done = t > act + 0.5;
  let body;
  if (g.mode === 'comment') {
    const n = Math.max(0, Math.min(g.word.length, Math.floor((t - act) / 0.09) + 1));
    body = (
      <Card style={{ padding: 40 }}>
        <Mono>COMMENT KARO</Mono>
        <div style={{ display: 'flex', alignItems: 'center', gap: 22, marginTop: 22 }}>
          <div style={{ width: 90, height: 90, borderRadius: 90, background: C.accentSoft, flex: 'none' }} />
          <div style={{ flex: 1, border: `4px solid ${C.accent}`, borderRadius: 24, padding: '0 26px', height: 110, display: 'flex', alignItems: 'center', fontFamily: F.sans, fontWeight: 800, fontSize: 66, letterSpacing: 3 }}>
            {t > act ? g.word.slice(0, n) : ''}
            <span style={{ color: C.accent, fontWeight: 400, opacity: !done && Math.floor(t * 2.5) % 2 === 0 ? 1 : 0 }}>|</span>
          </div>
          <div style={{ padding: '30px 34px', borderRadius: 24, background: done ? C.ok : C.ink, color: 'white', fontFamily: F.sans, fontWeight: 700, fontSize: 36 }}>{done ? 'Sent ✓' : 'Send'}</div>
        </div>
      </Card>
    );
  } else if (g.mode === 'share') {
    body = (
      <Card style={{ padding: 40 }}>
        <Mono>SHARE KARO</Mono>
        <div style={{ display: 'flex', alignItems: 'center', gap: 26, marginTop: 24 }}>
          <div style={{ width: 100, height: 100, borderRadius: 100, background: 'linear-gradient(135deg,#FDE68A,#F97316)', flex: 'none', fontSize: 54, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>🙂</div>
          <div style={{ flex: 1, fontFamily: F.sans, fontWeight: 800, fontSize: 52 }}>{g.word}</div>
          <div style={{ padding: '28px 36px', borderRadius: 24, background: done ? C.ok : C.accent, color: 'white', fontFamily: F.sans, fontWeight: 700, fontSize: 38 }}>{done ? 'Sent ✓' : 'Send ➤'}</div>
        </div>
      </Card>
    );
  } else {
    const k = interpolate(t, [act, act + 0.25], [0, 1], clamp);
    body = (
      <div style={{ textAlign: 'center' }}>
        <div style={{ width: 230, height: 290, margin: '0 auto', position: 'relative' }}>
          <svg viewBox="0 0 100 126" width="230" height="290">
            <path d="M8 6 h84 v112 l-42 -30 l-42 30 z" fill={k > 0.5 ? C.accent : 'none'} stroke={C.ink} strokeWidth="7" strokeLinejoin="round" />
          </svg>
        </div>
        <div style={{ display: 'inline-block', marginTop: 34, fontFamily: F.sans, fontWeight: 800, fontSize: 48, color: 'white', background: k > 0.5 ? C.ok : C.ink, padding: '22px 44px', borderRadius: 60 }}>{k > 0.5 ? 'Saved ✓' : 'Tap to save'}</div>
      </div>
    );
  }
  return (
    <div>
      <Pop at={0.1}>{body}</Pop>
      <Pop at={last}>
        <div style={{ display: 'flex', justifyContent: 'center', marginTop: 56 }}>
          <div style={{ background: C.accent, color: 'white', padding: '28px 54px', borderRadius: 70, fontFamily: F.sans, fontWeight: 800, fontSize: 52, boxShadow: `0 24px 50px -18px ${C.accent}` }}>
            + Follow {BRAND.handle}
          </div>
        </div>
      </Pop>
    </div>
  );
};

const KINDS = { title: Title, number: NumberG, table: Table, checklist: Checklist, phone: Phone, chat: Chat, cards: Cards, alert: Alert, compare: Compare, bars: Bars, tools: Tools, cta: Cta, ...SHORTS_KINDS };

// ---------- section + persistent layers ----------
const SectionView = ({ sec }) => {
  const { t } = useSec();
  const len = sec.end - sec.start;
  const a = interpolate(t, [0, 0.22, len - 0.22, len], [0, 1, 1, 0], clamp);
  // time (relative to the section) of line i at fraction f
  const at = (i, f = 0) => {
    const l = sec.lines[Math.min(i, sec.lines.length - 1)];
    return l ? l.start + f * l.dur - sec.start : 0.3;
  };
  const G = KINDS[sec.graphic.kind];
  return (
    <AbsoluteFill style={{ opacity: a, filter: `blur(${(1 - a) * 14}px)` }}>
      <Stage>
        <G g={sec.graphic} at={at} lines={sec.lines.length} />
      </Stage>
    </AbsoluteFill>
  );
};

const TopBar = ({ reel }) => {
  const { t } = useSec();
  const idx = Math.max(0, reel.sections.findIndex((s) => t >= s.start && t < s.end));
  return (
    <>
      <div style={{ position: 'absolute', top: 0, left: 0, height: 10, width: `${(t / reel.duration) * 100}%`, background: C.accent }} />
      <div style={{ position: 'absolute', top: 80, left: 60, right: 60, display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, background: BRAND.dark, color: 'white', padding: '6px 24px 6px 8px', borderRadius: 40, fontFamily: F.sans, fontWeight: 800, fontSize: 26, letterSpacing: 1, whiteSpace: 'nowrap' }}>
          <Img src={staticFile(BRAND.mark)} style={{ width: 56, height: 56, borderRadius: 28 }} />
          {BRAND.name}
        </div>
        <Mono style={{ color: C.ink, fontSize: 26, whiteSpace: 'nowrap' }}>// {reel.sections[idx].label}</Mono>
        <div style={{ display: 'flex', gap: 8 }}>
          {reel.sections.map((_, i) => (
            <div key={i} style={{ height: 16, width: i === idx ? 48 : 16, borderRadius: 16, background: i <= idx ? C.accent : '#D4D4D0' }} />
          ))}
        </div>
      </div>
    </>
  );
};

const Captions = ({ lines }) => {
  const { t, fps } = useSec();
  const i = lines.findIndex((l, k) => t >= l.start && (k === lines.length - 1 || t < lines[k + 1].start));
  if (i < 0) return null;
  const line = lines[i];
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
  // Short lines stay big on one line; long ones shrink a little and wrap to two lines.
  const k = Math.max(0.72, Math.min(1, 21 / total));
  return (
    <div style={{ position: 'absolute', top: 1270, left: 60, right: 60, height: 220, display: 'flex', alignItems: 'center', justifyContent: 'center', alignContent: 'center', flexWrap: 'wrap', whiteSpace: 'nowrap', gap: `0 ${24 * k}px`, lineHeight: 1.15 }}>
      {words.map((w, j) => {
        const p = spring({ frame: (t - w.t) * fps, fps, config: { damping: 15, stiffness: 220 } });
        const shown = t >= w.t;
        return (
          <span
            key={j}
            style={{
              fontFamily: w.emph ? F.serif : F.sans,
              fontStyle: w.emph ? 'italic' : 'normal',
              fontWeight: w.emph ? 400 : 800,
              fontSize: (w.emph ? 104 : 82) * k,
              color: w.emph ? C.accent : C.ink,
              opacity: shown ? p : 0.13,
              transform: `translateY(${shown ? (1 - p) * 22 : 0}px)`,
              letterSpacing: w.emph ? 0 : -1,
            }}
          >
            {w.text}
          </span>
        );
      })}
    </div>
  );
};

// ---------- sound effects ----------
// Event times mirror the graphic timings above (SectionView's `at`), in absolute seconds.
const sfxEvents = (reel) => {
  const ev = [];
  const add = (t, name, volume, dur) => ev.push({ t: Math.max(0, t), name, volume, dur });
  reel.sections.forEach((sec, k) => {
    const g = sec.graphic;
    const n = sec.lines.length;
    const at = (i, f = 0) => {
      const l = sec.lines[Math.min(i, n - 1)];
      return l ? l.start + f * l.dur : sec.start + 0.3;
    };
    if (k > 0) add(sec.start - 0.12, 'whoosh', 0.32);
    const s0 = sec.start;
    switch (g.kind) {
      case 'title':
        add(s0 + 0.25, 'pop', 0.3);
        break;
      case 'number':
        add(s0 + 0.1, 'pop', 0.3);
        add(at(g.switchLine ?? 1, 0.35) - 0.1, 'whoosh', 0.22);
        add(at(g.switchLine ?? 1, 0.35) + 0.05, 'ding', 0.28);
        break;
      case 'table':
        g.rows.forEach((_, i) => add(at(g.rowLines?.[i] ?? i, 0.2), 'pop', 0.28));
        break;
      case 'checklist':
        add(s0 + 0.1, 'pop', 0.25);
        g.items.forEach((it, i) => add(at(it.line ?? i, 0.15), it.ok ? 'ding' : 'buzz', it.ok ? 0.22 : 0.3));
        break;
      case 'phone':
        add(s0 + 0.1, 'pop', 0.3);
        add(at(g.toggleLine ?? 1, 0.4), 'click', 0.55);
        add(at(g.toggleLine ?? 1, 0.4) + 0.25, 'success', 0.3);
        break;
      case 'chat': {
        add(s0 + 0.1, 'pop', 0.3);
        const a = at(0, 0.3);
        const b = Math.max(a + 0.8, at(Math.max(0, n - 1), 0));
        add(a, 'typing', 0.22, b - a);
        break;
      }
      case 'cards':
        g.cards.forEach((_, i) => add(s0 + 0.15 + i * 0.15, 'pop', 0.26));
        break;
      case 'alert':
        add(s0 + 0.1, 'pop', 0.3);
        add(at(g.line ?? 1, 0.2), 'alert', 0.32);
        break;
      case 'compare':
        add(at(0, 0.3), 'pop', 0.3);
        add(at(1, 0.1), 'pop', 0.3);
        break;
      case 'bars':
        add(at(0, 0), 'whoosh', 0.2);
        add(at(1, 0.2), 'alert', 0.28);
        break;
      case 'tools':
        g.items.forEach((_, i) => add(at(i, 0.05), 'pop', 0.26));
        break;
      case 'cta': {
        add(s0 + 0.1, 'pop', 0.3);
        const act = at(Math.max(0, n - 2), 0.35);
        if (g.mode === 'comment') add(act, 'typing', 0.25, g.word.length * 0.09 + 0.1);
        add(act + 0.5, 'success', 0.32);
        add(at(n - 1, 0.1), 'pop', 0.32);
        break;
      }
      default:
        // Topic scenes list their own cues: [line, fraction, sound, volume, duration?]
        add(s0 + 0.1, 'pop', 0.28);
        (g.sfx || []).forEach(([i, f, name, vol, dur]) => add(at(i, f), name, vol ?? 0.28, dur));
        break;
    }
  });
  return ev;
};

const Sfx = ({ reel }) => {
  const { fps } = useVideoConfig();
  return (
    <>
      {sfxEvents(reel).map((e, i) => (
        <Sequence key={i} from={Math.round(e.t * fps)} durationInFrames={e.dur ? Math.max(1, Math.round(e.dur * fps)) : undefined} layout="none">
          <Audio src={staticFile(`sfx/${e.name}.wav`)} volume={e.volume} loop={e.name === 'typing'} />
        </Sequence>
      ))}
    </>
  );
};

// ---------- talking character (Deepak's photo as a puppet) ----------
// Asset: public/character/deepak.png (650x650 cutout). The jaw below the lip line
// moves with the voice; the head bobs, hops on section changes and grows for the CTA.
const JAW = [[190, 447.5], [465, 447.5], [452.5, 505], [405, 545], [325, 567.5], [250, 545], [200, 505]];
const jawClip = `polygon(${JAW.map(([x, y]) => `${(x / 650) * 100}% ${(y / 650) * 100}%`).join(', ')})`;

const Character = ({ reel }) => {
  const { t, fps } = useSec();
  const frame = Math.round(t * fps);
  const mouth = reel.mouth?.[frame] ?? 0;
  const size = 300;
  const k = size / 650;
  const enter = spring({ frame: (t - 0.15) * fps, fps, config: { damping: 11, stiffness: 140 } });
  const secStart = [...reel.sections].reverse().find((s) => t >= s.start)?.start ?? 0;
  const hop = secStart > 0 ? Math.sin(Math.min(1, (t - secStart) / 0.35) * Math.PI) : 0;
  const last = reel.sections[reel.sections.length - 1];
  const cta = spring({ frame: (t - last.start) * fps, fps, config: { damping: 14, stiffness: 120 } });
  const bob = Math.sin(t * 2.2) * 4;
  const tilt = Math.sin(t * 1.3) * 2.2 + mouth * 1.5;
  const open = mouth * 12; // px in 650 space
  return (
    <div
      style={{
        position: 'absolute',
        left: 50,
        top: 1520,
        width: size,
        height: size,
        transformOrigin: '50% 100%',
        transform: `translateY(${(1 - enter) * 360 - hop * 26 + bob}px) scale(${(0.6 + 0.4 * enter) * (1 + 0.12 * cta)}) rotate(${tilt}deg)`,
      }}
    >
      <div style={{ position: 'absolute', inset: 0, borderRadius: size, background: C.accent, boxShadow: `0 0 0 10px ${C.accentSoft}, 0 30px 60px -24px rgba(17,17,20,0.5)` }} />
      <div style={{ position: 'absolute', inset: 0, borderRadius: size, overflow: 'hidden' }}>
        <div style={{ position: 'absolute', left: (size - 650 * k * 1.25) / 2, top: -30, width: 650 * k * 1.25, height: 650 * k * 1.25 }}>
          <div style={{ position: 'absolute', inset: 0, transform: `scale(${1.25})`, transformOrigin: '0 0', width: 650 * k, height: 650 * k }}>
            <Img src={staticFile('character/deepak.png')} style={{ position: 'absolute', inset: 0, width: '100%', height: '100%' }} />
            {/* open mouth: dark oval in the gap the jaw leaves */}
            <div
              style={{
                position: 'absolute',
                left: (314 - 52) * k,
                top: (447.5 - 4) * k,
                width: 104 * k,
                height: (8 + open * 1.3) * k,
                borderRadius: '50%',
                background: 'radial-gradient(ellipse at 50% 30%, #5A1E1E, #2A0B0B 70%)',
                opacity: mouth > 0.02 ? 1 : 0,
              }}
            />
            {/* jaw */}
            <Img
              src={staticFile('character/deepak.png')}
              style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', clipPath: jawClip, transform: `translateY(${open * k}px)` }}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

const NameTag = () => {
  const { t, fps } = useSec();
  const p = spring({ frame: (t - 0.45) * fps, fps, config: { damping: 14, stiffness: 160 } });
  return (
    <div style={{ position: 'absolute', left: 380, top: 1610, opacity: p, transform: `translateX(${(1 - p) * -40}px)` }}>
      <div style={{ fontFamily: F.sans, fontWeight: 800, fontSize: 46, color: C.ink, letterSpacing: -1 }}>Deepak</div>
      <Mono style={{ color: C.accent, marginTop: 4 }}>{BRAND.handle}</Mono>
    </div>
  );
};

export const Reel = ({ reel }) => {
  const { fps } = useVideoConfig();
  const lines = reel.sections.flatMap((s) => s.lines);
  return (
    <AbsoluteFill style={{ background: C.bg }}>
      <AbsoluteFill style={{ background: `radial-gradient(ellipse 75% 38% at 50% 36%, ${C.accentSoft}, rgba(246,245,241,0) 70%)` }} />
      {reel.sections.map((sec, i) => (
        <Sequence key={i} from={Math.round(sec.start * fps)} durationInFrames={Math.max(1, Math.round((sec.end - sec.start) * fps))}>
          <SectionView sec={{ ...sec, start: 0, end: sec.end - sec.start, lines: sec.lines.map((l) => ({ ...l, start: l.start - sec.start })) }} />
        </Sequence>
      ))}
      <TopBar reel={reel} />
      <Captions lines={lines} />
      <Character reel={reel} />
      <NameTag />
      <Audio src={staticFile(`voice/${reel.id}.wav`)} />
      <Sfx reel={reel} />
    </AbsoluteFill>
  );
};
