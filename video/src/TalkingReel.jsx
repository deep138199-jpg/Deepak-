import React from 'react';
import {
  AbsoluteFill,
  Img,
  OffthreadVideo,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import { C, F, BRAND } from './theme';
import { TAKE2 } from './takes/take2';

// On-camera reel: Deepak's footage + word-by-word captions + motion cards.
// Layout (1080x1920): face sits in y≈320–1200, captions just under the chin,
// cards below them, bottom ~220px left clear for Instagram's UI.

const clamp = { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' };
const HANDLE = BRAND.handle;
const CAPTION_TOP = 1245;
const CARD_TOP = 1430;

const useT = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  return { t: frame / fps, fps };
};

const springAt = (t, at, fps, config = { damping: 15, stiffness: 160 }) =>
  spring({ frame: Math.max(0, (t - at) * fps), fps, config });

// ---------- footage with punch-in zooms ----------
const Footage = ({ take }) => {
  const { t, fps } = useT();
  let scale = take.zooms[0][1];
  for (let i = 1; i < take.zooms.length; i++) {
    const [at, to] = take.zooms[i];
    if (t < at) break;
    const from = take.zooms[i - 1][1];
    scale = from + (to - from) * springAt(t, at, fps, { damping: 20, stiffness: 120 });
  }
  return (
    <AbsoluteFill style={{ transform: `scale(${scale})`, transformOrigin: take.zoomOrigin }}>
      <OffthreadVideo
        src={staticFile(take.footage)}
        style={{ width: '100%', height: '100%', objectFit: 'cover', filter: 'contrast(1.06) saturate(1.08)' }}
      />
    </AbsoluteFill>
  );
};

// ---------- captions ----------
const Caption = ({ captions, end }) => {
  const { t, fps } = useT();
  const idx = captions.findIndex(([at], i) => t >= at && t < (captions[i + 1]?.[0] ?? end));
  if (idx < 0) return null;
  const [at, text] = captions[idx];
  const next = captions[idx + 1]?.[0] ?? end;
  // '*Google Ads*' stays one token so a keyword gets a single pill
  const words = text.match(/\*[^*]+\*|\S+/g);
  const per = Math.min(0.22, (next - at) / Math.max(words.length, 1));
  return (
    <div
      style={{
        position: 'absolute',
        top: CAPTION_TOP,
        left: 60,
        right: 60,
        display: 'flex',
        justifyContent: 'center',
        flexWrap: 'wrap',
        gap: '0 18px',
        maxWidth: 960,
        margin: '0 auto',
      }}
    >
      {words.map((raw, i) => {
        const key = raw.startsWith('*');
        const word = raw.replace(/\*/g, '');
        const p = springAt(t, at + i * per, fps, { damping: 14, stiffness: 220 });
        return (
          <span
            key={i}
            style={{
              fontFamily: F.sans,
              fontWeight: 850,
              fontSize: 66,
              lineHeight: 1.12,
              letterSpacing: -1.5,
              color: '#fff',
              opacity: p,
              transform: `translateY(${(1 - p) * 24}px) scale(${0.92 + 0.08 * p})`,
              padding: key ? '2px 18px 8px' : 0,
              borderRadius: 18,
              background: key ? C.accent : 'transparent',
              textShadow: key ? 'none' : '0 4px 18px rgba(0,0,0,0.55), 0 2px 4px rgba(0,0,0,0.6)',
            }}
          >
            {word}
          </span>
        );
      })}
    </div>
  );
};

// ---------- shared card bits ----------
const Appear = ({ from, to, children, style }) => {
  const { t, fps } = useT();
  if (t < from - 0.05 || t > to + 0.35) return null;
  const pin = springAt(t, from, fps);
  const pout = t > to ? interpolate(t, [to, to + 0.3], [1, 0], clamp) : 1;
  return (
    <div
      style={{
        position: 'absolute',
        left: 0,
        right: 0,
        top: CARD_TOP,
        display: 'flex',
        justifyContent: 'center',
        opacity: Math.min(pin, pout),
        transform: `translateY(${(1 - pin) * 60}px) scale(${0.9 + 0.1 * pin})`,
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
      background: 'rgba(255,255,255,0.96)',
      borderRadius: 40,
      boxShadow: '0 40px 80px -30px rgba(0,0,0,0.55)',
      padding: '36px 48px',
      fontFamily: F.sans,
      color: C.ink,
      ...style,
    }}
  >
    {children}
  </div>
);

const Mono = ({ children, style }) => (
  <div style={{ fontFamily: F.mono, fontSize: 26, letterSpacing: 2, color: C.muted, textTransform: 'uppercase', ...style }}>
    {children}
  </div>
);

const Count = ({ at, to, dur = 0.9, format }) => {
  const { t } = useT();
  const v = interpolate(t, [at, at + dur], [0, to], { ...clamp, easing: (x) => 1 - Math.pow(1 - x, 3) });
  return <>{format(Math.round(v))}</>;
};
const inr = (n) => '₹' + n.toLocaleString('en-IN');

// ---------- take-specific cards ----------
const Hook = () => {
  const { t, fps } = useT();
  const p = springAt(t, 0.1, fps);
  const out = interpolate(t, [4.3, 4.65], [1, 0], clamp);
  return (
    <div
      style={{
        position: 'absolute',
        top: 150,
        left: 0,
        right: 0,
        display: 'flex',
        justifyContent: 'center',
        opacity: Math.min(p, out),
        transform: `translateY(${(1 - p) * -40}px)`,
      }}
    >
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: 18,
          background: 'rgba(255,255,255,0.95)',
          borderRadius: 999,
          padding: '18px 36px',
          boxShadow: '0 20px 50px -20px rgba(0,0,0,0.5)',
        }}
      >
        <YtIcon size={54} />
        <span style={{ fontFamily: F.sans, fontWeight: 800, fontSize: 46, color: C.ink, letterSpacing: -1 }}>
          Subscribers
        </span>
        <span style={{ fontFamily: F.serif, fontStyle: 'italic', fontSize: 58, color: C.accent }}>kaise badhayein?</span>
      </div>
    </div>
  );
};

const YtIcon = ({ size = 48 }) => (
  <svg width={size * 1.4} height={size} viewBox="0 0 28 20">
    <rect width="28" height="20" rx="5" fill="#FF0033" />
    <path d="M11 5.5v9l8-4.5z" fill="#fff" />
  </svg>
);

const GoogleAds = () => (
  <Appear from={9.98} to={12.2}>
    <Card style={{ display: 'flex', alignItems: 'center', gap: 28 }}>
      <svg width="86" height="78" viewBox="0 0 44 40">
        <rect x="4" y="2" width="11" height="34" rx="5.5" transform="rotate(30 9.5 19)" fill="#FBBC04" />
        <rect x="23" y="2" width="11" height="34" rx="5.5" transform="rotate(-30 28.5 19)" fill="#4285F4" />
        <circle cx="9" cy="32" r="6" fill="#34A853" />
      </svg>
      <div>
        <Mono>Method</Mono>
        <div style={{ fontWeight: 850, fontSize: 64, letterSpacing: -1.5 }}>Google Ads</div>
      </div>
    </Card>
  </Appear>
);

const PriceRow = ({ at, subs, price, label }) => (
  <div style={{ display: 'flex', alignItems: 'center', gap: 30 }}>
    <div style={{ minWidth: 400 }}>
      <Mono>{label}</Mono>
      <div style={{ fontWeight: 850, fontSize: 62, letterSpacing: -2 }}>
        <Count at={at} to={subs} format={(n) => n.toLocaleString('en-IN')} />
        <span style={{ fontSize: 30, color: C.muted, fontWeight: 600, letterSpacing: 0 }}> subs</span>
      </div>
    </div>
    <div style={{ fontSize: 60, color: C.muted }}>→</div>
    <div
      style={{
        fontWeight: 850,
        fontSize: 64,
        letterSpacing: -2,
        color: '#fff',
        background: C.accent,
        borderRadius: 24,
        padding: '6px 26px 12px',
      }}
    >
      <Count at={at + 0.3} to={price} format={inr} />
    </div>
  </div>
);

const Pricing = () => {
  const { t, fps } = useT();
  const second = springAt(t, 21.9, fps);
  return (
    <Appear from={13.0} to={27.6}>
      <Card style={{ width: 900, padding: '28px 44px' }}>
        <PriceRow at={13.0} subs={1000} price={5000} label="Starter" />
        {t >= 21.8 && (
          <div
            style={{
              opacity: second,
              transform: `translateY(${(1 - second) * 30}px)`,
              borderTop: `2px solid ${C.line}`,
              marginTop: 18,
              paddingTop: 16,
            }}
          >
            <PriceRow at={21.9} subs={100000} price={35000} label="1 Lakh" />
          </div>
        )}
      </Card>
    </Appear>
  );
};

const Organic = () => (
  <Appear from={28.6} to={29.8}>
    <Card style={{ display: 'flex', alignItems: 'center', gap: 24, padding: '28px 44px' }}>
      <div
        style={{
          width: 78,
          height: 78,
          borderRadius: 999,
          background: C.ok,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        <svg width="44" height="44" viewBox="0 0 24 24">
          <path d="M4 12.5l5 5L20 6.5" fill="none" stroke="#fff" strokeWidth="3.4" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </div>
      <div style={{ fontWeight: 850, fontSize: 66, letterSpacing: -1.5 }}>
        100% <span style={{ fontFamily: F.serif, fontStyle: 'italic', fontWeight: 400, color: C.ok }}>organic</span>
      </div>
    </Card>
  </Appear>
);

const Cta = () => {
  const { t } = useT();
  const msg = 'SUBSCRIBERS';
  const typed = msg.slice(0, Math.max(0, Math.floor((t - 30.6) * 14)));
  return (
    <Appear from={29.95} to={34}>
      <Card style={{ width: 880 }}>
        <Mono>Contact karo · WhatsApp / Instagram</Mono>
        <div style={{ fontWeight: 850, fontSize: 62, letterSpacing: -1.5, marginTop: 6 }}>
          DM karo{' '}
          <span
            style={{
              fontFamily: F.mono,
              fontWeight: 500,
              fontSize: 54,
              background: C.accentSoft,
              color: C.accent,
              borderRadius: 14,
              padding: '0 14px',
            }}
          >
            {typed}
            <span style={{ opacity: Math.floor(t * 2.5) % 2 ? 0 : 1 }}>|</span>
          </span>
        </div>
        <div style={{ display: 'flex', gap: 16, marginTop: 22, flexWrap: 'wrap' }}>
          {[HANDLE, 'WhatsApp · Instagram DM'].map((h) => (
            <div
              key={h}
              style={{ fontWeight: 700, fontSize: 34, padding: '10px 22px', borderRadius: 999, border: `2px solid ${C.line}` }}
            >
              {h}
            </div>
          ))}
        </div>
      </Card>
    </Appear>
  );
};

// ---------- chrome: progress + handle ----------
const Chrome = ({ end }) => {
  const { t } = useT();
  return (
    <>
      <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: 10, background: 'rgba(255,255,255,0.25)' }}>
        <div style={{ height: '100%', width: `${Math.min(1, t / end) * 100}%`, background: C.accent }} />
      </div>
      <div
        style={{
          position: 'absolute',
          top: 46,
          left: 40,
          fontFamily: F.sans,
          fontWeight: 700,
          fontSize: 30,
          color: '#fff',
          background: 'rgba(0,1,10,0.7)',
          borderRadius: 999,
          padding: '6px 22px 6px 6px',
          display: 'flex',
          alignItems: 'center',
          gap: 12,
        }}
      >
        <Img src={staticFile(BRAND.mark)} style={{ width: 52, height: 52, borderRadius: 26 }} />
        {HANDLE}
      </div>
    </>
  );
};

export const TalkingReel = ({ take = TAKE2 }) => (
  <AbsoluteFill style={{ background: '#000' }}>
    <Footage take={take} />
    {/* soft gradient so captions and cards read on the hoodie */}
    <AbsoluteFill style={{ background: 'linear-gradient(180deg, rgba(0,0,0,0) 55%, rgba(0,0,0,0.45) 100%)' }} />
    <Hook />
    <GoogleAds />
    <Pricing />
    <Organic />
    <Cta />
    <Caption captions={take.captions} end={take.duration} />
    <Chrome end={take.duration} />
  </AbsoluteFill>
);

export { TAKE2 };
