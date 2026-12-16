import React from 'react';
import {
  AbsoluteFill,
  Img,
  Audio,
  staticFile,
  Sequence,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import { C, F, BRAND } from './theme';
import { SECTIONS, parseChunks, DURATION_S, cue } from './script';

// Cue time of chunk i (at fraction f) relative to the start of section k.
const rel = (k, i, f = 0) => cue(i, f) - SECTIONS[k][0];

const CHUNKS = parseChunks();
const clamp = { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' };

// ---------- helpers ----------
const useSec = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  return { t: frame / fps, frame, fps };
};

const usePop = (at, config = { damping: 14, stiffness: 160 }) => {
  const { frame, fps } = useSec();
  return spring({ frame: frame - at * fps, fps, config });
};

const Card = ({ children, style }) => (
  <div
    style={{
      background: C.card,
      borderRadius: 36,
      boxShadow: '0 30px 60px -30px rgba(17,17,20,0.25), 0 0 0 1px rgba(17,17,20,0.05)',
      padding: 44,
      ...style,
    }}
  >
    {children}
  </div>
);

const Mono = ({ children, style }) => (
  <div style={{ fontFamily: F.mono, fontSize: 26, color: C.muted, letterSpacing: 1, ...style }}>
    {children}
  </div>
);

const Pop = ({ at, children, from = 40, style }) => {
  const p = usePop(at);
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

const Check = ({ size = 40 }) => (
  <div
    style={{
      width: size,
      height: size,
      borderRadius: size,
      background: C.ok,
      color: 'white',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      fontSize: size * 0.6,
      fontWeight: 800,
    }}
  >
    ✓
  </div>
);

// Section wrapper: quick blur/fade in and out (~0.25s) between steps.
const Section = ({ len, children }) => {
  const { t } = useSec();
  const a = interpolate(t, [0, 0.25, len - 0.25, len], [0, 1, 1, 0], clamp);
  return (
    <AbsoluteFill style={{ opacity: a, filter: `blur(${(1 - a) * 16}px)` }}>{children}</AbsoluteFill>
  );
};

// Graphics live in the top area (y 200 → 760).
const Stage = ({ children }) => (
  <div
    style={{
      position: 'absolute',
      top: 200,
      left: 60,
      width: 960,
      height: 560,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
    }}
  >
    {children}
  </div>
);

// ---------- sections ----------
const Hook = () => {
  const { t } = useSec();
  const strike = interpolate(t, [rel(0, 2, 0.3), rel(0, 2, 0.5)], [0, 100], clamp);
  return (
    <Stage>
      <Pop at={0.05} style={{ width: 960 }}>
        <Card style={{ textAlign: 'center' }}>
          <Mono>EDITING TIME · PER REEL</Mono>
          <div style={{ position: 'relative', display: 'inline-block', marginTop: 20 }}>
            <div
              style={{
                fontFamily: F.sans,
                fontWeight: 800,
                fontSize: 170,
                color: t > rel(0, 2, 0.45) ? C.muted : C.ink,
                letterSpacing: -4,
              }}
            >
              3:00:00
            </div>
            <div
              style={{
                position: 'absolute',
                top: '52%',
                left: 0,
                height: 14,
                width: `${strike}%`,
                background: C.accent,
                borderRadius: 8,
              }}
            />
          </div>
          <Pop at={rel(0, 2, 0.5)}>
            <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 24 }}>
              <span style={{ fontFamily: F.serif, fontStyle: 'italic', fontSize: 110, color: C.accent }}>
                0:10:00
              </span>
            </div>
          </Pop>
        </Card>
      </Pop>
    </Stage>
  );
};

const FileRow = ({ at, name, dur }) => (
  <Pop at={at} from={-60}>
    <div
      style={{
        display: 'flex',
        alignItems: 'center',
        gap: 22,
        padding: '22px 26px',
        borderRadius: 22,
        background: '#F7F7F5',
        border: `1px solid ${C.line}`,
        marginTop: 16,
      }}
    >
      <div style={{ width: 22, height: 22, borderRadius: 22, background: '#EF4444' }} />
      <div style={{ fontFamily: F.mono, fontSize: 32, color: C.ink, flex: 1 }}>{name}</div>
      <div style={{ fontFamily: F.mono, fontSize: 28, color: C.muted }}>{dur}</div>
    </div>
  </Pop>
);

const Footage = () => (
  <Stage>
    <Pop at={0.1} style={{ width: 960 }}>
      <Card>
        <div style={{ display: 'flex', alignItems: 'center', gap: 22 }}>
          <div style={{ position: 'relative', width: 84, height: 64 }}>
            <div style={{ position: 'absolute', top: 0, left: 0, width: 38, height: 16, borderRadius: 6, background: C.accent }} />
            <div style={{ position: 'absolute', top: 8, left: 0, width: 84, height: 56, borderRadius: 10, background: C.accent }} />
          </div>
          <div style={{ fontFamily: F.sans, fontWeight: 800, fontSize: 52, color: C.ink }}>raw-footage/</div>
        </div>
        <FileRow at={rel(1, 4, 0.2)} name="clip_001.mp4" dur="0:48" />
        <FileRow at={rel(1, 5, 0.3)} name="clip_002.mp4" dur="0:21" />
        <FileRow at={rel(1, 6, 0.4)} name="clip_003.mp4" dur="0:35" />
        <Pop at={rel(1, 6, 0.95)}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 16, marginTop: 26 }}>
            <Check />
            <div style={{ fontFamily: F.sans, fontWeight: 600, fontSize: 34, color: C.ok }}>3 clips · ready</div>
          </div>
        </Pop>
      </Card>
    </Pop>
  </Stage>
);

const THUMBS = [
  { bg: '#EDEDED', bar: '#E11D48', text: '#111' },
  { bg: 'radial-gradient(circle at 50% 40%, #5a0d0d, #0b0b0b)', bar: '#FACC15', text: '#fff' },
  { bg: '#0B0B12', bar: '#22D3EE', text: '#fff' },
  { bg: '#F3EEE6', bar: '#F97352', text: '#333' },
  { bg: '#FBEFF1', bar: '#DC2626', text: '#111' },
];

const Thumb = ({ i, at }) => {
  const p = usePop(at);
  const rot = (i - 2) * 6;
  const th = THUMBS[i];
  return (
    <div
      style={{
        width: 160,
        height: 284,
        borderRadius: 22,
        background: th.bg,
        margin: '0 -6px',
        boxShadow: '0 20px 40px -20px rgba(0,0,0,0.45), 0 0 0 1px rgba(0,0,0,0.06)',
        transform: `translateY(${(1 - p) * 120 + Math.abs(i - 2) * 16}px) rotate(${rot * p}deg) scale(${0.8 + 0.2 * p})`,
        opacity: interpolate(p, [0, 1], [0, 1], clamp),
        padding: 18,
        display: 'flex',
        flexDirection: 'column',
        gap: 12,
      }}
    >
      <div style={{ height: 14, width: '70%', borderRadius: 6, background: th.bar }} />
      <div style={{ height: 10, width: '90%', borderRadius: 6, background: th.text, opacity: 0.25 }} />
      <div style={{ flex: 1, borderRadius: 12, background: th.text, opacity: 0.08, marginTop: 8 }} />
      <div style={{ height: 10, width: '50%', borderRadius: 6, background: th.bar, opacity: 0.8 }} />
    </div>
  );
};

const Taste = () => (
  <Stage>
    <div style={{ width: 960, display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
      <Pop at={0.15}>
        <div
          style={{
            fontFamily: F.mono,
            fontSize: 34,
            color: C.accent,
            background: C.accentSoft,
            padding: '12px 28px',
            borderRadius: 40,
          }}
        >
          references/TASTE.md
        </div>
      </Pop>
      <div style={{ display: 'flex', marginTop: 40, height: 320 }}>
        {THUMBS.map((_, i) => (
          <Thumb key={i} i={i} at={rel(2, 9, 0) + i * 0.18} />
        ))}
      </div>
      <Pop at={rel(2, 11, 0.4)}>
        <div style={{ display: 'flex', gap: 20, marginTop: 10 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12, background: C.card, padding: '16px 26px', borderRadius: 40, boxShadow: '0 10px 30px -15px rgba(0,0,0,0.3)' }}>
            <Check size={34} />
            <span style={{ fontFamily: F.sans, fontWeight: 700, fontSize: 34 }}>Inspired</span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12, background: C.card, padding: '16px 26px', borderRadius: 40, boxShadow: '0 10px 30px -15px rgba(0,0,0,0.3)' }}>
            <div style={{ width: 34, height: 34, borderRadius: 34, background: '#DC2626', color: 'white', fontWeight: 800, fontSize: 22, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>✕</div>
            <span style={{ fontFamily: F.sans, fontWeight: 700, fontSize: 34, textDecoration: 'line-through', color: C.muted }}>Copy</span>
          </div>
        </div>
      </Pop>
    </div>
  </Stage>
);

const Track = ({ label, children }) => (
  <div style={{ display: 'flex', alignItems: 'center', gap: 24, marginTop: 26 }}>
    <div style={{ width: 190, fontFamily: F.sans, fontWeight: 600, fontSize: 32, color: C.ink }}>{label}</div>
    <div style={{ flex: 1, height: 64, borderRadius: 16, background: '#F3F3F0', display: 'flex', alignItems: 'center', padding: '0 10px', gap: 6, overflow: 'hidden' }}>
      {children}
    </div>
  </div>
);

const Edit = () => {
  const { t } = useSec();
  const gap = interpolate(t, [rel(3, 14, 0), rel(3, 14, 0.7)], [1, 0], clamp);
  const prog = interpolate(t, [0.5, rel(3, 16, 1) + 0.2], [0, 100], clamp);
  const cuts = [90, 140, 70, 120, 100];
  return (
    <Stage>
      <Pop at={0.1} style={{ width: 960 }}>
        <Card>
          <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
            <div style={{ width: 18, height: 18, borderRadius: 18, background: C.accent, opacity: 0.5 + 0.5 * Math.sin(t * 8) }} />
            <div style={{ fontFamily: F.sans, fontWeight: 800, fontSize: 44 }}>Claude · editing</div>
          </div>
          <Track label="Cuts">
            {cuts.map((w, i) => (
              <React.Fragment key={i}>
                <div style={{ width: w, height: 44, borderRadius: 10, background: C.accent }} />
                {i < cuts.length - 1 && (
                  <div
                    style={{
                      width: 46 * gap,
                      height: 44,
                      borderRadius: 10,
                      background: 'repeating-linear-gradient(45deg,#d4d4d4 0 6px,#ececec 6px 12px)',
                      opacity: gap,
                    }}
                  />
                )}
              </React.Fragment>
            ))}
          </Track>
          <Track label="Captions">
            {[0, 1, 2, 3, 4].map((i) => {
              const p = interpolate(t, [rel(3, 15, 0) + i * 0.08, rel(3, 15, 0) + 0.2 + i * 0.08], [0, 1], clamp);
              return <div key={i} style={{ width: 100, height: 30, borderRadius: 30, background: C.ink, opacity: p, transform: `scale(${p})` }} />;
            })}
          </Track>
          <Track label="Music">
            {Array.from({ length: 48 }).map((_, i) => {
              const h = interpolate(t, [rel(3, 16, 0.3) + i * 0.01, rel(3, 16, 0.3) + 0.4 + i * 0.01], [0, 1], clamp) * (14 + 30 * Math.abs(Math.sin(i * 1.7) * Math.cos(i * 0.6)));
              return <div key={i} style={{ width: 7, height: h, borderRadius: 4, background: '#7C8BA6' }} />;
            })}
          </Track>
          <div style={{ marginTop: 34, height: 16, borderRadius: 16, background: '#ECECE8', overflow: 'hidden' }}>
            <div style={{ width: `${prog}%`, height: '100%', background: C.accent, borderRadius: 16 }} />
          </div>
          <Mono style={{ marginTop: 12, textAlign: 'right' }}>{Math.round(prog)}% · exports/reel.mp4</Mono>
        </Card>
      </Pop>
    </Stage>
  );
};

const Cta = () => {
  const { t } = useSec();
  const word = 'EDIT';
  const typed = word.slice(0, Math.max(0, Math.min(word.length, Math.floor((t - rel(4, 18, 0.45)) / 0.09) + 1)));
  const sent = t > rel(4, 18, 1) + 0.1;
  const cursor = Math.floor(t * 2.5) % 2 === 0 && !sent;
  return (
    <Stage>
      <div style={{ width: 960 }}>
        <Pop at={0.1}>
          <Card style={{ padding: 34 }}>
            <Mono>COMMENT KARO</Mono>
            <div style={{ display: 'flex', alignItems: 'center', gap: 22, marginTop: 18 }}>
              <div style={{ width: 80, height: 80, borderRadius: 80, background: C.accentSoft }} />
              <div
                style={{
                  flex: 1,
                  border: `3px solid ${C.accent}`,
                  borderRadius: 22,
                  padding: '14px 24px',
                  fontFamily: F.sans,
                  fontWeight: 800,
                  fontSize: 64,
                  color: C.ink,
                  letterSpacing: 4,
                  height: 96,
                  boxSizing: 'border-box',
                  display: 'flex',
                  alignItems: 'center',
                }}
              >
                {typed}
                <span style={{ opacity: cursor ? 1 : 0, color: C.accent, fontWeight: 500 }}>|</span>
              </div>
              <div
                style={{
                  padding: '22px 30px',
                  borderRadius: 22,
                  background: sent ? C.ok : C.ink,
                  color: 'white',
                  fontFamily: F.sans,
                  fontWeight: 700,
                  fontSize: 32,
                }}
              >
                {sent ? 'Sent ✓' : 'Send'}
              </div>
            </div>
          </Card>
        </Pop>
        <Pop at={rel(4, 19, 0.2)}>
          <div style={{ display: 'flex', justifyContent: 'center', marginTop: 40 }}>
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 18,
                background: C.accent,
                color: 'white',
                padding: '24px 44px',
                borderRadius: 60,
                fontFamily: F.sans,
                fontWeight: 800,
                fontSize: 44,
                boxShadow: `0 20px 40px -16px ${C.accent}`,
              }}
            >
              + Follow {BRAND.handle}
            </div>
          </div>
        </Pop>
      </div>
    </Stage>
  );
};

// ---------- persistent layers ----------
const TopBar = () => {
  const { t } = useSec();
  const idx = SECTIONS.findIndex(([s, e]) => t >= s && t < e);
  const cur = SECTIONS[Math.max(0, idx)];
  return (
    <>
      <div style={{ position: 'absolute', top: 0, left: 0, height: 8, width: `${(t / DURATION_S) * 100}%`, background: C.accent }} />
      <div style={{ position: 'absolute', top: 70, left: 60, right: 60, display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, background: BRAND.dark, color: 'white', padding: '6px 24px 6px 8px', borderRadius: 40, fontFamily: F.sans, fontWeight: 800, fontSize: 26, letterSpacing: 1, whiteSpace: 'nowrap' }}>
          <Img src={staticFile(BRAND.mark)} style={{ width: 52, height: 52, borderRadius: 26 }} />
          {BRAND.name}
        </div>
        <Mono style={{ color: C.ink, fontSize: 26, whiteSpace: 'nowrap' }}>// {cur[2]}</Mono>
        <div style={{ display: 'flex', gap: 8 }}>
          {SECTIONS.map((_, i) => (
            <div key={i} style={{ height: 14, width: i === idx ? 44 : 14, borderRadius: 14, background: i <= idx ? C.accent : '#D4D4D0' }} />
          ))}
        </div>
      </div>
    </>
  );
};

const Captions = () => {
  const { t, fps } = useSec();
  const chunk = CHUNKS.find((c) => t >= c.start && t < c.end);
  if (!chunk) return null;
  // Long lines shrink so a chunk always stays on one line and never spills onto the face.
  const len = chunk.words.reduce((n, w) => n + w.text.length + 1, 0);
  const k = Math.max(0.66, Math.min(1, 20 / len));
  return (
    <div style={{ position: 'absolute', top: 790, left: 40, right: 40, height: 160, display: 'flex', alignItems: 'center', justifyContent: 'center', flexWrap: 'nowrap', whiteSpace: 'nowrap', gap: `0 ${22 * k}px` }}>
      {chunk.words.map((w, i) => {
        const p = spring({ frame: (t - w.t) * fps, fps, config: { damping: 15, stiffness: 220 } });
        const shown = t >= w.t;
        return (
          <span
            key={i}
            style={{
              fontFamily: w.emph ? F.serif : F.sans,
              fontStyle: w.emph ? 'italic' : 'normal',
              fontWeight: w.emph ? 400 : 800,
              fontSize: (w.emph ? 96 : 76) * k,
              color: w.emph ? C.accent : C.ink,
              opacity: shown ? p : 0.12,
              transform: `translateY(${shown ? (1 - p) * 20 : 0}px)`,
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

// Placeholder for the creator's face. Punch-in zoom on each emphasised line,
// which is what replaces hard cuts on a talking head.
const FaceZone = () => {
  const { t, fps } = useSec();
  const emphStarts = CHUNKS.filter((c) => c.words.some((w) => w.emph)).map((c) => c.start);
  const k = emphStarts.filter((s) => s <= t).length;
  const last = emphStarts[k - 1] ?? 0;
  const p = spring({ frame: (t - last) * fps, fps, config: { damping: 20, stiffness: 260 } });
  const prev = (k - 1) % 2 === 0 ? 1 : 1.07;
  const target = k % 2 === 0 ? 1 : 1.07;
  const zoom = k === 0 ? 1 : prev + (target - prev) * p;
  const rec = Math.floor(t * 1.5) % 2 === 0;
  const corner = (pos) => ({ position: 'absolute', width: 70, height: 70, borderColor: C.ink, borderStyle: 'solid', borderWidth: 0, opacity: 0.35, ...pos });
  return (
    <div style={{ position: 'absolute', top: 990, left: 40, right: 40, bottom: 60, borderRadius: 48, overflow: 'hidden', background: 'linear-gradient(180deg,#ECEBE6,#E2E0D9)' }}>
      <div style={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
        <div style={{ width: 230 * zoom, height: 230 * zoom, borderRadius: 230, background: '#CFCCC3' }} />
        <div style={{ width: 460 * zoom, height: 230 * zoom, borderRadius: `${230 * zoom}px ${230 * zoom}px 0 0`, background: '#CFCCC3', marginTop: 24 * zoom }} />
        <div style={{ position: 'absolute', bottom: 120, textAlign: 'center' }}>
          <div style={{ fontFamily: F.sans, fontWeight: 700, fontSize: 48 * zoom, color: C.ink }}>Aapka chehra yahan</div>
          <Mono style={{ marginTop: 10 }}>raw-footage/clip_001.mp4</Mono>
        </div>
      </div>
      <div style={{ ...corner({ top: 30, left: 30, borderTopWidth: 6, borderLeftWidth: 6, borderTopLeftRadius: 24 }) }} />
      <div style={{ ...corner({ top: 30, right: 30, borderTopWidth: 6, borderRightWidth: 6, borderTopRightRadius: 24 }) }} />
      <div style={{ ...corner({ bottom: 30, left: 30, borderBottomWidth: 6, borderLeftWidth: 6, borderBottomLeftRadius: 24 }) }} />
      <div style={{ ...corner({ bottom: 30, right: 30, borderBottomWidth: 6, borderRightWidth: 6, borderBottomRightRadius: 24 }) }} />
      <div style={{ position: 'absolute', top: 54, left: 120, display: 'flex', alignItems: 'center', gap: 12 }}>
        <div style={{ width: 20, height: 20, borderRadius: 20, background: '#EF4444', opacity: rec ? 1 : 0.25 }} />
        <Mono style={{ color: C.ink }}>REC</Mono>
      </div>
    </div>
  );
};

// ---------- composition ----------
export const DemoReel = () => {
  const { fps } = useVideoConfig();
  const comps = [Hook, Footage, Taste, Edit, Cta];
  return (
    <AbsoluteFill style={{ background: C.bg }}>
      <AbsoluteFill style={{ background: `radial-gradient(ellipse 70% 30% at 50% 26%, ${C.accentSoft}, rgba(246,245,241,0) 70%)` }} />
      {SECTIONS.map(([s, e], i) => {
        const Comp = comps[i];
        return (
          <Sequence key={i} from={Math.round(s * fps)} durationInFrames={Math.round((e - s) * fps)}>
            <Section len={e - s}>
              <Comp />
            </Section>
          </Sequence>
        );
      })}
      <TopBar />
      <Captions />
      <FaceZone />
      <Audio src={staticFile('voice.wav')} />
    </AbsoluteFill>
  );
};
