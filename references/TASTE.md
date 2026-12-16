# Mera Taste — Editing Style Guide

5 reference reels ko study karke banaya (frames, cut detection, color sampling, Whisper transcripts).
**Rule #1: inspired, copy nahi.** Unke characters, logos, layouts, fonts ya exact animations use nahi honge.
Har video me **mera chehra, meri awaaz, mera brand** rahega.

---

## 1. Data jo mila

| Reel | Length | Fps | Speaking pace | Dead air (>0.4s gaps) | Look |
|---|---|---|---|---|---|
| Infowt AI | 100s | 30 | ~150 words/min | 4 | Light grey-white, ek red accent |
| teq_nik | 56s | 30 | ~165 words/min | 3 | Black → maroon glow, yellow accent |
| Aaditya Nishad | 20s | 60 | ~270 words/min (very fast) | 1 | Black, har step ka alag neon color |
| ta_nu_007__ | 107s | 30 | ~150 words/min | 3 | Cream paper, italic serif, coral/blue/green |
| The Dev Index | 31s | 30 | — | — | Pink-white, red caption pills |

Sab 9:16, 1080×1920. Pehla word **0.0s pe** — koi intro, koi logo sting nahi.

## 2. Pacing

- **Hook 0–3s:** ek number ya stakes wala sawaal. ("₹4,999 kyun dena?", "1 Feb se pehle?", "400 → 200K"). 
- **Voice non-stop:** 150–170 words/min, poori reel me sirf 1–4 pauses. Saari dead air kaatni hai.
- **Har 2–3s kuch naya screen pe** (card, number, check-mark) — par hard cuts kam. Reel ek continuous canvas jaisa chalta hai.
- **Sections 6–10s ke**, numbered: `01 / 02 / 03` ya `STEP 02 OF 04`. Section change pe ~0.2s ka quick transition (blur ya flash).
- **Hamesha progress dikhe:** progress bar, dots, ya timeline — viewer ko pata rahe kitna bacha hai.
- **Length:** 30–60s sweet spot. Long tutorial max ~100s.
- **End:** CTA — "Comment me ___ likho, DM karunga" + Follow. Last 3–5s.

## 3. Captions

- **Word-by-word reveal**, voice ke saath sync (Whisper word timestamps).
- **2–4 words per chunk**, ek line. Bade, bold, center.
- **1 keyword per chunk accent color me** — baaki white/black. Kabhi kabhi keyword ke peeche filled pill (red box).
- **Contrast trick:** normal sans-serif + emphasis word *italic serif* me.
- **Hinglish:** jaise bola waise likha — Roman me, English tech words as-is.
- Position: upper third ya lower third — **face ko kabhi cover nahi karna**.

## 4. Color

Do directions dikhe — mujhe ek chunna hai aur hamesha wahi rakhna hai:

- **Light:** off-white/cream base + **sirf ek** bold accent + halka radial glow center me.
- **Dark:** black base + center me deep colored radial glow + **ek** bright accent (yellow/neon).

Common rule: **1 base + 1 accent + white/black text.** Rainbow nahi (sirf steps ko color-code karna ho to).

## 5. Motion

- **UI mockup cards:** asli app jaisi screens (dashboard, settings, checkout) — spring se pop-in, halki shadow.
- **Numbers animate:** counter 0 → 4,000, progress bar fill, purana number strike-through → naya number.
- **Cursor + tap:** steps dikhane ke liye cursor click, toggle ON, check-mark.
- **Keyword highlight box** (design-tool selection handles jaisa) important shabd ke around.
- **Typewriter** comment box CTA ke liye.
- Easing smooth (spring/ease-out), kuch bhi jerky nahi. Elements ek ek karke aate hain, ek saath nahi.
- **Persistent brand:** logo/handle har frame pe chhota sa.

## 6. Meri apni style (inspired, copy nahi)

Reference reels me koi asli chehra nahi tha — sirf graphics/avatar. **Meri reels me main khud on-camera.** Plan:

- **Layout:** face neeche ~55% frame me (talking head), upar ~40% me motion-graphic cards. Section change pe kabhi kabhi full-screen graphic, phir wapas face.
- **Punch-in zoom** (100% → 110%) har important line pe — talking head ke liye ye "cuts" ka kaam karega.
- **Captions** face ke upar wale gap me, word-by-word, mera accent color.
- **Apna brand:** apna naam/handle, apna logo, apna ek accent color, apni font jodi (ek bold sans + ek italic serif).
- **Audio:** meri awaaz clear (noise cleanup + loudness −14 LUFS), halki background music voice ke neeche.

## 7. Abhi chahiye (mujhse)

1. **Raw footage** → `raw-footage/` (phone vertical, 1080×1920, face + voice).
2. **Brand:** naam/handle, logo (PNG), accent color, light ya dark?
3. (Optional) background music jo use karne ka right ho.
