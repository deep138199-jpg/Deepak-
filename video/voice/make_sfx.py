"""Synthesize the reel sound effects (no third-party samples, so no licensing questions).

Usage: python3 voice/make_sfx.py   -> public/sfx/*.wav (48 kHz mono)
"""
import wave
from pathlib import Path

import numpy as np

SR = 48000
OUT = Path(__file__).resolve().parent.parent / 'public' / 'sfx'
OUT.mkdir(parents=True, exist_ok=True)
rng = np.random.default_rng(7)


def t(d):
    return np.arange(int(SR * d)) / SR


def env(n, a=0.005, r=None):
    e = np.ones(n)
    k = max(1, int(SR * a))
    e[:k] = np.linspace(0, 1, k)
    if r:
        e *= np.exp(-np.arange(n) / (SR * r))
    return e


def lowpass(x, cut):
    # one-pole low-pass, cut may vary per sample
    cut = np.broadcast_to(cut, x.shape)
    y = np.zeros_like(x)
    prev = 0.0
    for i, (v, c) in enumerate(zip(x, cut)):
        a = 1 - np.exp(-2 * np.pi * c / SR)
        prev += a * (v - prev)
        y[i] = prev
    return y


def save(name, x, peak=0.9):
    x = x / (np.max(np.abs(x)) + 1e-9) * peak
    with wave.open(str(OUT / f'{name}.wav'), 'wb') as w:
        w.setnchannels(1)
        w.setsampwidth(2)
        w.setframerate(SR)
        w.writeframes((x * 32767).astype(np.int16).tobytes())


# whoosh: noise through a rising-then-falling low-pass, soft attack and tail
d = 0.5
tt = t(d)
shape = np.sin(np.pi * tt / d) ** 1.5
noise = rng.standard_normal(len(tt))
save('whoosh', lowpass(noise, 300 + 5200 * shape) * shape, 0.8)

# pop: quick upward pitch blip
tt = t(0.09)
f = 420 + 900 * (tt / 0.09)
save('pop', np.sin(2 * np.pi * np.cumsum(f) / SR) * env(len(tt), 0.002, 0.025))

# ding: bell-ish partials
tt = t(0.9)
x = sum(a * np.sin(2 * np.pi * fr * tt) for fr, a in [(1318.5, 1), (2637, 0.35), (3951, 0.15)])
save('ding', x * env(len(tt), 0.002, 0.22), 0.7)

# click: tiny tick for taps
tt = t(0.035)
x = rng.standard_normal(len(tt)) * env(len(tt), 0.0005, 0.004) + 0.6 * np.sin(2 * np.pi * 2200 * tt) * env(len(tt), 0.0005, 0.008)
save('click', x)

# typing: 2 s loop of soft key ticks with human-ish timing
x = np.zeros(int(SR * 2.0))
pos = 0.0
while pos < 1.95:
    n = int(SR * 0.03)
    k = rng.standard_normal(n) * env(n, 0.0005, 0.005)
    k = lowpass(k, 3500)
    i = int(pos * SR)
    x[i:i + n] += k * rng.uniform(0.6, 1.0)
    pos += rng.uniform(0.06, 0.11)
save('typing', x, 0.8)

# alert: two short descending tones
tt = t(0.12)
a = np.sin(2 * np.pi * 880 * tt) * env(len(tt), 0.003, 0.05)
b = np.sin(2 * np.pi * 622 * tt) * env(len(tt), 0.003, 0.06)
save('alert', np.concatenate([a, np.zeros(int(SR * 0.03)), b]), 0.6)

# buzz: soft "wrong" tone for red crosses
tt = t(0.22)
x = np.sign(np.sin(2 * np.pi * 150 * tt)) * 0.5 + np.sin(2 * np.pi * 300 * tt)
save('buzz', lowpass(x, 1200) * env(len(tt), 0.004, 0.09), 0.5)

# success: quick major arpeggio
x = np.concatenate([np.sin(2 * np.pi * fr * t(0.11)) * env(int(SR * 0.11), 0.002, 0.06) for fr in (784, 988, 1175)])
tail = t(0.4)
x = np.concatenate([x, np.sin(2 * np.pi * 1568 * tail) * env(len(tail), 0.002, 0.12)])
save('success', x, 0.6)

print('sfx ->', sorted(p.name for p in OUT.glob('*.wav')))
