// Topic-specific scenes for reel 26 (YouTube AI turns a long video into Shorts).
// Each scene gets { g, at } like the generic kinds in Reel.jsx; at(i, f) is the
// section-relative time of line i at fraction f.
import React from 'react';
import { Img, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from 'remotion';
import { C, F } from '../theme';

const clamp = { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' };
const RED = '#E5484D';
const DARK = '#0F0F12';
const PANEL = '#1B1B20';

const useT = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  return { t: frame / fps, fps };
};
const useSp = (at, config = { damping: 14, stiffness: 170 }) => {
  const { t, fps } = useT();
  return spring({ frame: (t - at) * fps, fps, config });
};
const ramp = (t, a, b) => interpolate(t, [a, b], [0, 1], clamp);
const Mono = ({ children, style }) => (
  <div style={{ fontFamily: F.mono, fontSize: 26, letterSpacing: 1.5, color: C.muted, ...style }}>{children}</div>
);

// Fake talking-head frame: soft gradient room + the creator cutout.
const Footage = ({ w, h, face = 1, style }) => (
  <div style={{ width: w, height: h, position: 'relative', overflow: 'hidden', background: 'linear-gradient(135deg,#2A2D3A,#151720 60%,#232634)', ...style }}>
    <div style={{ position: 'absolute', left: w * 0.08, top: h * 0.12, width: w * 0.16, height: h * 0.3, border: '3px solid rgba(255,255,255,0.12)', borderRadius: 6 }} />
    {face ? <Img src={staticFile('character/deepak.png')} style={{ position: 'absolute', height: h * 1.05, left: '50%', bottom: -h * 0.2, transform: 'translateX(-50%)' }} /> : null}
  </div>
);

const Wave = ({ n = 64, w = 900, h = 70, seed = 3, color = 'rgba(255,255,255,0.35)', hi }) => (
  <div style={{ display: 'flex', alignItems: 'center', gap: 4, width: w, height: h }}>
    {Array.from({ length: n }).map((_, i) => {
      const v = 0.25 + 0.75 * Math.abs(Math.sin(i * 1.7 + seed) * Math.cos(i * 0.37 + seed * 2));
      const on = hi && hi.some(([a, b]) => i / n >= a && i / n <= b);
      return <div key={i} style={{ flex: 1, height: v * h, borderRadius: 4, background: on ? C.accent : color }} />;
    })}
  </div>
);

// 1 · hook: AI scans one long video, lights up the best moments, three Shorts drop out.
const SEGS = [[0.08, 0.2], [0.44, 0.56], [0.76, 0.88]];
export const AiCut = ({ g, at }) => {
  const { t } = useT();
  const inP = useSp(0.05);
  const scan = ramp(t, at(1, 0), at(1, 0.95));
  const drop = at(2, 0.1);
  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
      <Mono style={{ color: C.ink, marginBottom: 22 }}>{g.kicker}</Mono>
      <div style={{ opacity: inP, transform: `scale(${0.92 + 0.08 * inP})`, background: DARK, borderRadius: 34, padding: 22, width: 940, boxShadow: '0 40px 80px -40px rgba(0,0,0,0.6)' }}>
        <div style={{ position: 'relative', borderRadius: 18, overflow: 'hidden' }}>
          <Footage w={896} h={420} />
          <div style={{ position: 'absolute', top: 18, left: 18, fontFamily: F.mono, fontSize: 24, color: 'white', background: 'rgba(0,0,0,0.55)', padding: '6px 14px', borderRadius: 10 }}>LONG VIDEO · 18:42</div>
          <div style={{ position: 'absolute', top: 0, bottom: 0, left: `${scan * 100}%`, width: 6, background: C.accent, boxShadow: `0 0 40px 14px ${C.accent}`, opacity: scan > 0 && scan < 1 ? 1 : 0 }} />
          {scan > 0 && scan < 1 && (
            <div style={{ position: 'absolute', top: 18, right: 18, fontFamily: F.mono, fontSize: 24, color: 'white', background: C.accent, padding: '6px 14px', borderRadius: 10 }}>AI scanning…</div>
          )}
        </div>
        <div style={{ position: 'relative', marginTop: 18 }}>
          <Wave w={896} h={64} hi={SEGS.filter(([a]) => scan > a)} />
        </div>
      </div>
      <div style={{ display: 'flex', gap: 46, marginTop: 34 }}>
        {SEGS.map((_, i) => {
          const p = spring({ frame: (t - drop - i * 0.18) * 30, fps: 30, config: { damping: 12, stiffness: 160 } });
          return (
            <div key={i} style={{ opacity: p, transform: `translateY(${(1 - p) * -160}px) rotate(${(i - 1) * 5 * p}deg)` }}>
              <div style={{ width: 150, height: 266, borderRadius: 24, overflow: 'hidden', border: `5px solid ${C.ink}`, position: 'relative', boxShadow: '0 24px 40px -20px rgba(0,0,0,0.5)' }}>
                <Footage w={150} h={266} />
                <div style={{ position: 'absolute', bottom: 12, left: 0, right: 0, textAlign: 'center', fontFamily: F.sans, fontWeight: 800, fontSize: 22, color: 'white' }}>SHORT {i + 1}</div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

// 2 · reframe: 16:9 frame, a 9:16 window finds the face, then captions appear on the vertical crop.
export const Reframe = ({ at }) => {
  const { t } = useT();
  const inP = useSp(0.05);
  const find = ramp(t, at(1, 0), at(1, 0.8)); // AI picks the moment / face
  const crop = ramp(t, at(2, 0), at(2, 0.7)); // dim outside, lift the vertical
  const cc = ramp(t, at(3, 0.1), at(3, 0.5));
  const W = 900, H = 506, cw = H * 9 / 16;
  const x = interpolate(find, [0, 1], [40, (W - cw) / 2]);
  return (
    <div style={{ position: 'relative', height: 1000, opacity: inP }}>
      <div style={{ position: 'absolute', left: 30, top: 60, width: W, height: H, borderRadius: 22, overflow: 'hidden', boxShadow: '0 40px 80px -40px rgba(0,0,0,0.5)' }}>
        <Footage w={W} h={H} />
        <div style={{ position: 'absolute', top: 0, bottom: 0, left: 0, width: x, background: `rgba(10,10,14,${0.65 * crop})` }} />
        <div style={{ position: 'absolute', top: 0, bottom: 0, left: x + cw, right: 0, background: `rgba(10,10,14,${0.65 * crop})` }} />
        <div style={{ position: 'absolute', top: 0, left: x, width: cw, height: H, border: `6px solid ${C.accent}`, borderRadius: 10, boxShadow: `0 0 0 4px rgba(47,91,255,0.25)` }} />
        <div style={{ position: 'absolute', top: 14, left: x + 10, fontFamily: F.mono, fontSize: 22, color: 'white', background: C.accent, padding: '4px 10px', borderRadius: 8 }}>9:16</div>
        <Mono style={{ position: 'absolute', top: 16, right: 18, color: 'white' }}>16:9</Mono>
      </div>
      <div style={{ position: 'absolute', left: 30 + x + cw / 2 - 160, top: 620, opacity: crop, transform: `translateY(${(1 - crop) * -60}px)` }}>
        <div style={{ width: 320, height: 380, borderRadius: 32, border: `8px solid ${C.ink}`, overflow: 'hidden', position: 'relative', background: DARK }}>
          <Footage w={320} h={570} style={{ marginTop: -90 }} />
          <div style={{ position: 'absolute', left: 16, right: 16, bottom: 22, textAlign: 'center', opacity: cc, transform: `scale(${0.8 + 0.2 * cc})` }}>
            <span style={{ fontFamily: F.sans, fontWeight: 900, fontSize: 30, color: 'white', background: C.accent, padding: '6px 12px', borderRadius: 10 }}>सबसे बड़ा टिप 👇</span>
          </div>
        </div>
      </div>
      <div style={{ position: 'absolute', right: 20, top: 660, display: 'flex', flexDirection: 'column', gap: 18 }}>
        {[['AI', 'best moment', find], ['9:16', 'auto crop', crop], ['CC', 'captions', cc]].map(([k, v, p], i) => (
          <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 14, opacity: 0.25 + 0.75 * (p > 0.5 ? 1 : 0) }}>
            <div style={{ width: 70, height: 70, borderRadius: 18, background: p > 0.5 ? C.accent : '#D4D4D0', color: 'white', fontFamily: F.mono, fontSize: 22, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>{k}</div>
            <div style={{ fontFamily: F.sans, fontWeight: 800, fontSize: 34, color: C.ink }}>{v}</div>
          </div>
        ))}
      </div>
    </div>
  );
};

// 3 · where: language chips burst out, Hindi lands big; India pin; 3:00 ring.
const LANGS = ['English', 'Français', 'Deutsch', '한국어', 'Português', 'Español'];
export const LangMap = ({ at }) => {
  const { t } = useT();
  const india = useSp(at(1, 0.1));
  const hindi = useSp(at(2, 0.1));
  const ring = ramp(t, at(3, 0), at(3, 0.7));
  return (
    <div style={{ position: 'relative', height: 1000 }}>
      {LANGS.map((l, i) => {
        const a = (i / LANGS.length) * Math.PI * 2 - Math.PI / 2;
        const p = spring({ frame: (t - 0.2 - i * 0.08) * 30, fps: 30, config: { damping: 13, stiffness: 150 } });
        return (
          <div key={l} style={{ position: 'absolute', left: 480 + Math.cos(a) * 340 * p - 110, top: 400 + Math.sin(a) * 300 * p - 34, width: 220, textAlign: 'center', opacity: p * (1 - 0.5 * hindi), fontFamily: F.sans, fontWeight: 700, fontSize: 34, color: C.ink, background: 'white', borderRadius: 40, padding: '14px 0', boxShadow: '0 16px 30px -18px rgba(0,0,0,0.35)' }}>{l}</div>
        );
      })}
      <div style={{ position: 'absolute', left: 480 - 210, top: 400 - 120, width: 420, height: 240, borderRadius: 40, background: C.accent, color: 'white', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', transform: `scale(${hindi})`, boxShadow: `0 30px 60px -20px ${C.accent}` }}>
        <div style={{ fontFamily: F.sans, fontWeight: 900, fontSize: 110, lineHeight: 1 }}>हिंदी</div>
        <Mono style={{ color: 'rgba(255,255,255,0.8)', marginTop: 10 }}>AI SUGGESTIONS</Mono>
      </div>
      <div style={{ position: 'absolute', left: 40, top: 760, display: 'flex', alignItems: 'center', gap: 18, opacity: india, transform: `translateX(${(1 - india) * -80}px)` }}>
        <div style={{ fontSize: 80 }}>📍</div>
        <div>
          <div style={{ fontFamily: F.sans, fontWeight: 900, fontSize: 60, color: C.ink }}>India ✓</div>
          <Mono>10 deshon me se ek</Mono>
        </div>
      </div>
      <div style={{ position: 'absolute', right: 40, top: 720, width: 220, height: 220, opacity: ring > 0 ? 1 : 0 }}>
        <svg width="220" height="220" viewBox="0 0 220 220">
          <circle cx="110" cy="110" r="92" fill="none" stroke="#E6E4DE" strokeWidth="18" />
          <circle cx="110" cy="110" r="92" fill="none" stroke={C.accent} strokeWidth="18" strokeLinecap="round" strokeDasharray={`${578 * ring} 578`} transform="rotate(-90 110 110)" />
        </svg>
        <div style={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
          <div style={{ fontFamily: F.mono, fontSize: 50, color: C.ink }}>{ring > 0.97 ? '3:00' : `${Math.floor(ring * 3)}:${String(Math.floor((ring * 180) % 60)).padStart(2, '0')}`}</div>
          <Mono style={{ fontSize: 20 }}>MAX SHORT</Mono>
        </div>
      </div>
    </div>
  );
};

// 4 · how: dark Studio-style window, cursor walks to "Shorts", AI suggestions slide in, Publish.
const MENU = ['Dashboard', 'Content', 'Analytics', 'Comments', 'Shorts'];
const SUG = [['02:14 – 02:48', 'Hook: sabse bada galti', 92], ['07:30 – 08:05', 'Tip: 3 step setup', 87], ['15:02 – 15:40', 'Result: before / after', 81]];
export const StudioMenu = ({ at }) => {
  const { t } = useT();
  const inP = useSp(0.05);
  const click = at(2, 0.35);
  const cur = ramp(t, at(2, 0) - 0.4, click);
  const pick = at(3, 0.5);
  const pub = at(4, 0.6);
  return (
    <div style={{ opacity: inP, transform: `scale(${0.94 + 0.06 * inP})`, background: DARK, borderRadius: 34, width: 960, height: 900, overflow: 'hidden', display: 'flex', position: 'relative', boxShadow: '0 50px 90px -40px rgba(0,0,0,0.6)' }}>
      <div style={{ width: 300, background: PANEL, padding: '40px 0' }}>
        <div style={{ fontFamily: F.sans, fontWeight: 900, fontSize: 30, color: 'white', padding: '0 30px 30px' }}>Studio</div>
        {MENU.map((m, i) => {
          const on = m === 'Shorts' && t > click;
          return (
            <div key={m} style={{ fontFamily: F.sans, fontWeight: on ? 800 : 500, fontSize: 32, color: on ? 'white' : '#A0A0AA', padding: '22px 30px', background: on ? 'rgba(47,91,255,0.35)' : 'transparent', borderLeft: `6px solid ${on ? C.accent : 'transparent'}` }}>{m}</div>
          );
        })}
      </div>
      <div style={{ flex: 1, padding: 36, position: 'relative' }}>
        <Mono style={{ color: '#A0A0AA' }}>MERA LONG VIDEO · 18:42</Mono>
        <div style={{ fontFamily: F.sans, fontWeight: 800, fontSize: 36, color: 'white', margin: '14px 0 26px' }}>{t > click ? 'AI suggested Shorts' : 'Video details'}</div>
        {t > click && SUG.map(([ts, name, score], i) => {
          const p = spring({ frame: (t - click - 0.2 - i * 0.22) * 30, fps: 30, config: { damping: 14, stiffness: 170 } });
          const chosen = i === 0 && t > pick;
          return (
            <div key={i} style={{ opacity: p, transform: `translateX(${(1 - p) * 80}px)`, display: 'flex', gap: 18, alignItems: 'center', background: chosen ? 'rgba(47,91,255,0.25)' : PANEL, border: `3px solid ${chosen ? C.accent : 'transparent'}`, borderRadius: 22, padding: 16, marginBottom: 18 }}>
              <div style={{ width: 84, height: 140, borderRadius: 12, overflow: 'hidden' }}><Footage w={84} h={140} /></div>
              <div style={{ flex: 1 }}>
                <div style={{ fontFamily: F.mono, fontSize: 22, color: '#A0A0AA' }}>{ts}</div>
                <div style={{ fontFamily: F.sans, fontWeight: 700, fontSize: 28, color: 'white', marginTop: 6 }}>{name}</div>
              </div>
              <div style={{ fontFamily: F.mono, fontSize: 26, color: chosen ? 'white' : '#7DA0FF' }}>{chosen ? '✓' : `${score}%`}</div>
            </div>
          );
        })}
        {t > pub && (
          <div style={{ position: 'absolute', right: 36, bottom: 36, fontFamily: F.sans, fontWeight: 800, fontSize: 32, color: 'white', background: C.ok, padding: '18px 34px', borderRadius: 40, transform: `scale(${spring({ frame: (t - pub) * 30, fps: 30 })})` }}>Published ✓</div>
        )}
      </div>
      <div style={{ position: 'absolute', left: interpolate(cur, [0, 1], [700, 200]), top: interpolate(cur, [0, 1], [820, 40 + 90 + 4 * 76 + 30]), fontSize: 64, opacity: cur > 0 ? 1 : 0, transform: `scale(${t > click && t < click + 0.15 ? 0.82 : 1})` }}>👆</div>
    </div>
  );
};

// 5 · benefit: a Short carries a "related video" link; viewers flow back to the long video.
export const LinkBack = ({ at }) => {
  const { t } = useT();
  const inP = useSp(0.05);
  const link = useSp(at(2, 0.2));
  const flow = ramp(t, at(3, 0), at(3, 1));
  const views = Math.round(1200 + 7400 * flow);
  return (
    <div style={{ position: 'relative', height: 1000, opacity: inP }}>
      <div style={{ position: 'absolute', left: 40, top: 40, width: 360, height: 640, borderRadius: 44, border: `10px solid ${C.ink}`, overflow: 'hidden', background: DARK }}>
        <Footage w={340} h={620} />
        <div style={{ position: 'absolute', right: 16, bottom: 150, display: 'flex', flexDirection: 'column', gap: 26, alignItems: 'center', fontSize: 40 }}>❤️<span>💬</span><span>↗️</span></div>
        <div style={{ position: 'absolute', left: 16, right: 16, bottom: 22, transform: `scale(${link})`, transformOrigin: 'left center', background: 'rgba(255,255,255,0.95)', borderRadius: 16, padding: '12px 14px', display: 'flex', gap: 10, alignItems: 'center' }}>
          <div style={{ width: 40, height: 40, borderRadius: 10, background: C.accent, color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 22 }}>▶</div>
          <div style={{ fontFamily: F.sans, fontWeight: 800, fontSize: 22, color: C.ink }}>Full video dekho</div>
        </div>
      </div>
      <svg style={{ position: 'absolute', left: 380, top: 520 }} width="220" height="200" viewBox="0 0 220 200">
        <path d="M10 170 C 90 170, 120 40, 200 30" fill="none" stroke={C.accent} strokeWidth="10" strokeLinecap="round" strokeDasharray="8 22" strokeDashoffset={-flow * 300} opacity={link} />
        <path d="M180 14 L206 28 L184 50" fill="none" stroke={C.accent} strokeWidth="10" strokeLinecap="round" opacity={link} />
      </svg>
      <div style={{ position: 'absolute', right: 20, top: 220, width: 480, borderRadius: 26, background: 'white', padding: 16, boxShadow: '0 30px 60px -30px rgba(0,0,0,0.4)', opacity: link }}>
        <div style={{ borderRadius: 16, overflow: 'hidden' }}><Footage w={448} h={252} /></div>
        <div style={{ fontFamily: F.sans, fontWeight: 800, fontSize: 30, color: C.ink, marginTop: 14 }}>Long video</div>
        <div style={{ fontFamily: F.mono, fontSize: 40, color: C.accent, marginTop: 6 }}>{views.toLocaleString('en-IN')} views</div>
      </div>
      <div style={{ position: 'absolute', left: 40, right: 20, top: 760, display: 'flex', gap: 16 }}>
        {[1, 2, 3, 4].map((i) => {
          const p = useSp(at(1, 0.15) + i * 0.12);
          return <div key={i} style={{ flex: 1, height: 150, borderRadius: 20, overflow: 'hidden', opacity: p, transform: `translateY(${(1 - p) * 60}px)`, border: `4px solid ${C.ink}` }}><Footage w={220} h={150} /></div>;
        })}
      </div>
      <Mono style={{ position: 'absolute', left: 40, top: 930, color: C.ink }}>EK VIDEO → KAI SHORTS → WAPAS FULL VIDEO</Mono>
    </div>
  );
};

// 6 · checks: hook timer, Hindi caption typo fixed, a cut that stops mid-sentence moved to the pause.
export const QaCheck = ({ at }) => {
  const { t } = useT();
  const inP = useSp(0.05);
  const hook = ramp(t, at(1, 0), at(1, 0.8));
  const fix = t > at(2, 0.55);
  const typo = t > at(2, 0.05);
  const cut = ramp(t, at(3, 0.2), at(3, 0.8));
  const row = (i, label, content) => {
    const p = useSp(at(0, 0.2) + (i - 1) * 0.18);
    return (
      <div style={{ opacity: p, transform: `translateX(${(1 - p) * 60}px)`, background: 'white', borderRadius: 28, padding: '26px 30px', marginBottom: 26, boxShadow: '0 20px 40px -28px rgba(0,0,0,0.35)' }}>
        <Mono style={{ marginBottom: 14 }}>{label}</Mono>
        {content}
      </div>
    );
  };
  return (
    <div style={{ opacity: inP }}>
      {row(1, 'CHECK 1 · HOOK', (
        <div style={{ display: 'flex', alignItems: 'center', gap: 20 }}>
          <div style={{ flex: 1, height: 26, borderRadius: 14, background: '#EEE', position: 'relative', overflow: 'hidden' }}>
            <div style={{ position: 'absolute', left: 0, top: 0, bottom: 0, width: `${hook * 100}%`, background: hook < 1 ? C.accent : C.ok }} />
          </div>
          <div style={{ fontFamily: F.mono, fontSize: 40, color: C.ink, width: 140 }}>0:0{Math.min(2, Math.floor(hook * 2.99))}</div>
        </div>
      ))}
      {row(2, 'CHECK 2 · HINDI CAPTION', (
        <div style={{ fontFamily: F.sans, fontWeight: 900, fontSize: 58, color: C.ink }}>
          ये है सबसे बड़ा{' '}
          <span style={{ color: fix ? C.ok : typo ? RED : C.ink, textDecoration: typo && !fix ? `underline wavy ${RED}` : 'none' }}>{fix ? 'शॉर्ट्स' : 'शोर्टस'}</span>{' '}
          {fix ? '✓' : ''}
        </div>
      ))}
      {row(3, 'CHECK 3 · CUT', (
        <div style={{ position: 'relative' }}>
          <Wave n={48} w={880} h={80} seed={5} color="#C9C9D1" />
          <div style={{ position: 'absolute', top: -8, bottom: -8, left: interpolate(cut, [0, 1], [380, 600]), width: 6, background: cut < 1 ? RED : C.ok }} />
          <div style={{ position: 'absolute', top: -46, left: interpolate(cut, [0, 1], [330, 550]), fontSize: 40 }}>✂️</div>
          <Mono style={{ marginTop: 12, color: cut < 1 ? RED : C.ok }}>{cut < 1 ? 'baat beech me kat rahi hai' : 'pause pe cut ✓'}</Mono>
        </div>
      ))}
    </div>
  );
};

// 7 · plan: one long video on Monday splits into Hook / Tip / Result Shorts across the week.
const DAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
const PLAN = [[1, 'HOOK', '#111114'], [2, 'TIP', C.accent], [3, 'RESULT', C.ok]];
export const WeekPlan = ({ at }) => {
  const { t } = useT();
  const inP = useSp(0.05);
  return (
    <div style={{ opacity: inP, background: 'white', borderRadius: 36, padding: 36, boxShadow: '0 40px 80px -40px rgba(0,0,0,0.35)' }}>
      <Mono style={{ color: C.ink, marginBottom: 24 }}>IS HAFTE KA PLAN</Mono>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', gap: 12 }}>
        {DAYS.map((d) => <Mono key={d} style={{ textAlign: 'center', fontSize: 24 }}>{d}</Mono>)}
        {DAYS.map((d, i) => {
          const plan = PLAN.find(([day]) => day === i);
          const p = plan ? spring({ frame: (t - at(Math.min(3, PLAN.indexOf(plan) + 1), 0.4)) * 30, fps: 30, config: { damping: 12, stiffness: 170 } }) : 0;
          const isLong = i === 0;
          const lp = isLong ? spring({ frame: (t - 0.2) * 30, fps: 30 }) : 0;
          return (
            <div key={d} style={{ height: 300, borderRadius: 18, background: '#F3F2EE', position: 'relative', overflow: 'hidden' }}>
              {isLong && (
                <div style={{ position: 'absolute', inset: 8, borderRadius: 12, background: C.ink, transform: `scale(${lp})`, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <div style={{ fontFamily: F.sans, fontWeight: 900, fontSize: 26, color: 'white', writingMode: 'vertical-rl', transform: 'rotate(180deg)' }}>LONG VIDEO</div>
                </div>
              )}
              {plan && (
                <div style={{ position: 'absolute', inset: 8, borderRadius: 12, background: plan[2], transform: `translateX(${(1 - p) * -(i * 130)}px) scale(${0.6 + 0.4 * p})`, opacity: p, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <div style={{ fontFamily: F.sans, fontWeight: 900, fontSize: 24, color: 'white', writingMode: 'vertical-rl', transform: 'rotate(180deg)' }}>SHORT · {plan[1]}</div>
                </div>
              )}
            </div>
          );
        })}
      </div>
      <div style={{ display: 'flex', alignItems: 'center', gap: 16, marginTop: 30, opacity: ramp(t, at(4, 0), at(4, 0.4)) }}>
        <div style={{ fontSize: 50 }}>📅</div>
        <div style={{ fontFamily: F.sans, fontWeight: 800, fontSize: 40, color: C.ink }}>Roz ek post · 1 video = 3 Shorts</div>
      </div>
    </div>
  );
};

export const SHORTS_KINDS = { aiCut: AiCut, reframe: Reframe, langMap: LangMap, studioMenu: StudioMenu, linkBack: LinkBack, qaCheck: QaCheck, weekPlan: WeekPlan };
