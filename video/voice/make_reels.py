"""Voice + timeline for every reel in reels/reels.py and reels/podcast_shorts.py.

Usage: python3 voice/make_reels.py /path/to/hi_IN-pratham-medium.onnx [reel-id ...]
Writes public/voice/<id>.wav, src/generated/<id>.json and src/generated/index.js
"""
import json
import subprocess
import sys
import wave
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
sys.path.insert(0, str(ROOT / 'reels'))
from reels import REELS as _REELS  # noqa: E402
from podcast_shorts import SHORTS  # noqa: E402

REELS = _REELS + SHORTS

MODEL = sys.argv[1]
ONLY = set(sys.argv[2:])
TMP = ROOT / '.cache' / 'voice'
GEN = ROOT / 'src' / 'generated'
VOICE = ROOT / 'public' / 'voice'
for d in (TMP, GEN, VOICE):
    d.mkdir(parents=True, exist_ok=True)

LEAD = 0.12          # voice starts right away
GAP = 0.08           # pause between lines inside a section
SECTION_GAP = 0.28   # pause at a section change
TAIL = 1.5           # hold after the last word
LENGTH_SCALE = '0.86'


def synth(text, out):
    subprocess.run([sys.executable, '-m', 'piper', '-m', MODEL, '--length-scale', LENGTH_SCALE, '-f', str(out)],
                   input=text.encode(), check=True, capture_output=True)
    with wave.open(str(out)) as w:
        rate = w.getframerate()
        frames = w.readframes(w.getnframes())
    s = memoryview(frames).cast('h')
    thr = 300
    a = next((k for k in range(len(s)) if abs(s[k]) > thr), 0)
    b = next((k for k in range(len(s) - 1, -1, -1) if abs(s[k]) > thr), len(s) - 1)
    a = max(0, a - int(0.02 * rate))
    b = min(len(s) - 1, b + int(0.04 * rate))
    return rate, frames[a * 2:(b + 1) * 2]


def build(reel):
    rid = reel['id']
    t = LEAD
    rate = 22050
    pieces = []
    sections = []
    for si, sec in enumerate(reel['sections']):
        if si:
            t += SECTION_GAP - GAP
        s_start = t
        lines = []
        for li, (cap, say) in enumerate(sec['lines']):
            rate, pcm = synth(say, TMP / f'{rid}-{si}-{li}.wav')
            dur = len(pcm) / 2 / rate
            pieces.append((t, pcm))
            lines.append({'cap': cap, 'start': round(t, 3), 'dur': round(dur, 3)})
            t += dur + GAP
        sections.append({'label': sec['label'], 'graphic': sec['graphic'], 'lines': lines, 'start': s_start})
    total = t - GAP + TAIL

    # section bounds: each section runs until the next one starts (minus half the gap)
    for k, sec in enumerate(sections):
        a = 0 if k == 0 else sec['start'] - SECTION_GAP / 2
        b = total if k == len(sections) - 1 else sections[k + 1]['start'] - SECTION_GAP / 2
        sec['start'], sec['end'] = round(a, 3), round(b, 3)

    buf = bytearray(int(total * rate) * 2)
    for start, pcm in pieces:
        off = int(start * rate) * 2
        buf[off:off + len(pcm)] = pcm
    raw = TMP / f'{rid}-mix.wav'
    with wave.open(str(raw), 'wb') as w:
        w.setnchannels(1)
        w.setsampwidth(2)
        w.setframerate(rate)
        w.writeframes(bytes(buf))
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', str(raw), '-af',
                    'highpass=f=80,loudnorm=I=-14:TP=-1.5:LRA=11', '-ar', '48000', str(VOICE / f'{rid}.wav')], check=True)

    data = {'id': rid, 'title': reel['title'], 'duration': round(total, 3), 'sections': sections}
    (GEN / f'{rid}.json').write_text(json.dumps(data, ensure_ascii=False, indent=1))
    print(f'{rid}: {total:.1f}s')


for reel in REELS:
    if not ONLY or reel['id'] in ONLY:
        build(reel)

ids = [r['id'] for r in REELS]
idx = ''.join(f"import r{i} from './{rid}.json';\n" for i, rid in enumerate(ids))
idx += '\nexport const REELS = [' + ', '.join(f'r{i}' for i in range(len(ids))) + '];\n'
(GEN / 'index.js').write_text(idx)
