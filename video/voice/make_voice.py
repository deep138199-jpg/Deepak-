"""Build a placeholder AI voiceover (Piper, Hindi) and the timeline the video follows.

Usage: python3 voice/make_voice.py /path/to/hi_IN-pratham-medium.onnx
Writes: public/voice.wav  and  src/timeline.json

When the creator records their own voice, replace public/voice.wav with it and
rebuild timeline.json from Whisper word timestamps instead.
"""
import json
import subprocess
import sys
import wave
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
MODEL = sys.argv[1]
TMP = ROOT / '.cache' / 'voice'
TMP.mkdir(parents=True, exist_ok=True)

# Spoken text (Devanagari, for correct pronunciation) for each caption chunk in src/script.js.
SPOKEN = [
    'एक रील एडिट करने में',
    'तीन घंटे?',
    'अब बस दस मिनट।',
    'पहला स्टेप:',
    'रॉ फ़ुटेज, फ़ोल्डर में डालो।',
    'बस फ़िल्म करो,',
    'और ड्रॉप करो।',
    'दूसरा:',
    'अपना टेस्ट बताओ।',
    'पाँच रील्स, जो',
    'तुम्हें पसंद हैं।',
    'इंस्पायर्ड, कॉपी नहीं।',
    'तीसरा:',
    'क्लॉड एडिट करेगा,',
    'डेड एयर काटेगा,',
    'कैप्शन्स लगाएगा,',
    'म्यूज़िक सेट करेगा।',
    'पूरा सेटअप चाहिए?',
    'कमेंट में एडिट लिखो।',
    'और फ़ॉलो करो!',
]
# First chunk index of each section (intro, 01, 02, 03, cta).
SECTION_STARTS = [0, 3, 7, 12, 17]
GAP = 0.08          # pause between chunks inside a section
SECTION_GAP = 0.25  # pause at a section change
TAIL = 1.6          # hold after the last word
LENGTH_SCALE = '0.88'  # a bit faster than default, closer to the references' pace

rate = None
pieces = []  # (start, path, duration)
t = 0.15
for i, text in enumerate(SPOKEN):
    if i in SECTION_STARTS[1:]:
        t += SECTION_GAP
    out = TMP / f'c{i:02d}.wav'
    subprocess.run(
        [sys.executable, '-m', 'piper', '-m', MODEL, '--length-scale', LENGTH_SCALE, '-f', str(out)],
        input=text.encode(), check=True, capture_output=True,
    )
    with wave.open(str(out)) as w:
        rate = w.getframerate()
        frames = w.readframes(w.getnframes())
    # trim leading/trailing near-silence (16-bit mono) so chunks butt together tightly
    samples = memoryview(frames).cast('h')
    thr = 300
    a = next((k for k in range(len(samples)) if abs(samples[k]) > thr), 0)
    b = next((k for k in range(len(samples) - 1, -1, -1) if abs(samples[k]) > thr), len(samples) - 1)
    trimmed = frames[a * 2:(b + 1) * 2]
    dur = len(trimmed) / 2 / rate
    tp = TMP / f't{i:02d}.raw'
    tp.write_bytes(trimmed)
    pieces.append((t, tp, dur))
    t += dur + GAP

total = t - GAP + TAIL

# Mix into one track
buf = bytearray(int(total * rate) * 2)
for start, path, dur in pieces:
    data = path.read_bytes()
    off = int(start * rate) * 2
    buf[off:off + len(data)] = data
(ROOT / 'public').mkdir(exist_ok=True)
raw = TMP / 'mix.wav'
with wave.open(str(raw), 'wb') as w:
    w.setnchannels(1)
    w.setsampwidth(2)
    w.setframerate(rate)
    w.writeframes(bytes(buf))
# Loudness to -14 LUFS (Reels/Shorts standard), light high-pass
subprocess.run(
    ['ffmpeg', '-v', 'error', '-y', '-i', str(raw), '-af',
     'highpass=f=80,loudnorm=I=-14:TP=-1.5:LRA=11', '-ar', '48000', str(ROOT / 'public' / 'voice.wav')],
    check=True,
)

starts = [p[0] for p in pieces]
durs = [p[2] for p in pieces]
sec_bounds = [starts[s] - (0.15 if k == 0 else SECTION_GAP / 2) for k, s in enumerate(SECTION_STARTS)]
sec_bounds[0] = 0
sec_bounds.append(total)
timeline = {
    'duration': round(total, 3),
    'chunks': [{'start': round(s, 3), 'dur': round(d, 3)} for s, d in zip(starts, durs)],
    'sections': [[round(sec_bounds[k], 3), round(sec_bounds[k + 1], 3)] for k in range(len(SECTION_STARTS))],
}
(ROOT / 'src' / 'timeline.json').write_text(json.dumps(timeline, indent=2))
print(f'voice: {total:.2f}s, {len(pieces)} chunks')
for k, (a, b) in enumerate(timeline['sections']):
    print(f'  section {k}: {a:.2f} → {b:.2f}')
