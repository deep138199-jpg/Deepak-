"""Voice, background music and timeline for the story parts in story.py.

Usage: python3 story/make_story.py /path/to/hi_IN-pratham-medium.onnx [story-id ...]
Writes public/voice/<id>.wav, public/music/<id>.wav, src/generated/story/<id>.json
"""
import json
import subprocess
import sys
import wave
from pathlib import Path

import numpy as np

ROOT = Path(__file__).resolve().parent.parent
sys.path.insert(0, str(Path(__file__).resolve().parent))
from story import PARTS, SPEAKERS  # noqa: E402

TMP = ROOT / '.cache' / 'story'
GEN = ROOT / 'src' / 'generated' / 'story'
VOICE = ROOT / 'public' / 'voice'
MUSIC = ROOT / 'public' / 'music'

RATE = 22050
LEAD = 0.12
GAP = 0.16           # pause between lines (a bit more than the explainer reels: it is dialogue)
SCENE_GAP = 0.4
TAIL = 2.0
LENGTH_SCALE = '0.9'


def synth(text, pitch, out):
    raw = out.with_suffix('.raw.wav')
    subprocess.run([sys.executable, '-m', 'piper', '-m', MODEL, '--length-scale', LENGTH_SCALE, '-f', str(raw)],
                   input=text.encode(), check=True, capture_output=True)
    if abs(pitch - 1) > 1e-3:
        # shift pitch, keep tempo: each character gets a slightly different voice
        subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', str(raw), '-af',
                        f'asetrate={RATE * pitch:.0f},aresample={RATE},atempo={1 / pitch:.4f}', '-ac', '1', str(out)], check=True)
    else:
        raw.replace(out)
    with wave.open(str(out)) as w:
        frames = w.readframes(w.getnframes())
    s = np.frombuffer(frames, dtype=np.int16)
    loud = np.nonzero(np.abs(s) > 300)[0]
    a, b = (loud[0], loud[-1]) if len(loud) else (0, len(s) - 1)
    a = max(0, a - int(0.02 * RATE))
    b = min(len(s) - 1, b + int(0.05 * RATE))
    return s[a:b + 1]


# ---------- background music: soft synth pad + light pulse, generated here (no licensing issues) ----------
NOTE = {'C': 0, 'C#': 1, 'D': 2, 'D#': 3, 'E': 4, 'F': 5, 'F#': 6, 'G': 7, 'G#': 8, 'A': 9, 'A#': 10, 'B': 11}
PROGS = {
    'sad': [('A', 'min'), ('F', 'maj'), ('C', 'maj'), ('G', 'maj')],
    'up': [('D', 'min'), ('A#', 'maj'), ('F', 'maj'), ('C', 'maj')],
    'joy': [('G', 'maj'), ('D', 'maj'), ('E', 'min'), ('C', 'maj')],
}
BPM = {'sad': 72, 'up': 92, 'joy': 100}


def hz(name, octave):
    return 440 * 2 ** ((NOTE[name] + 12 * (octave - 4) - 9) / 12)


def music(kind, seconds, sr=48000):
    n = int(seconds * sr)
    t = np.arange(n) / sr
    out = np.zeros(n)
    bar = 4 * 60 / BPM[kind]
    prog = PROGS[kind]
    for k in range(int(seconds / bar) + 1):
        root, q = prog[k % len(prog)]
        r = NOTE[root]
        third = 3 if q == 'min' else 4
        notes = [hz(root, 3), hz(root, 4), 440 * 2 ** ((r + third + 48 - 57) / 12), 440 * 2 ** ((r + 7 + 48 - 57) / 12)]
        a, b = int(k * bar * sr), min(n, int((k + 1) * bar * sr + 0.6 * sr))
        if a >= n:
            break
        tt = t[a:b] - k * bar
        env = np.minimum(1, tt / 0.5) * np.minimum(1, np.maximum(0, (bar + 0.6 - tt) / 0.6))
        chord = sum(np.sin(2 * np.pi * f * tt) * 0.5 + np.sin(2 * np.pi * f * 2.003 * tt) * 0.12 for f in notes)
        out[a:b] += chord * env * 0.18
        # plucked arpeggio on every beat (a soft tumbi-like pluck)
        beat = 60 / BPM[kind]
        arp = [notes[1], notes[2], notes[3], notes[2] * 2] if kind != 'sad' else [notes[1], notes[2], notes[3], notes[2]]
        for j in range(4 if kind == 'sad' else 8):
            st = k * bar + j * beat / (1 if kind == 'sad' else 2)
            i0 = int(st * sr)
            if i0 >= n:
                break
            L = min(n - i0, int(0.6 * sr))
            pt = np.arange(L) / sr
            f = arp[j % 4] * 2
            out[i0:i0 + L] += np.sin(2 * np.pi * f * pt) * np.exp(-pt * 7) * 0.22
        # light dhol-ish thump for the upbeat parts
        if kind != 'sad':
            for j in range(4):
                i0 = int((k * bar + j * beat) * sr)
                if i0 >= n:
                    break
                L = min(n - i0, int(0.25 * sr))
                pt = np.arange(L) / sr
                vol = 0.5 if j % 2 == 0 else 0.3
                out[i0:i0 + L] += np.sin(2 * np.pi * (110 * np.exp(-pt * 18) + 55) * pt) * np.exp(-pt * 16) * vol
    out *= np.minimum(1, t / 1.0) * np.minimum(1, (seconds - t) / 1.5)
    out = out / (np.max(np.abs(out)) + 1e-9) * 0.8
    return (out * 32767).astype(np.int16), sr


def write_wav(path, data, sr):
    with wave.open(str(path), 'wb') as w:
        w.setnchannels(1)
        w.setsampwidth(2)
        w.setframerate(sr)
        w.writeframes(data.tobytes())


def build(part):
    pid = part['id']
    t = LEAD
    pieces, scenes = [], []
    for si, sc in enumerate(part['scenes']):
        if si:
            t += SCENE_GAP - GAP
        s_start = t
        lines = []
        for li, (who, cap, say) in enumerate(sc['lines']):
            pcm = synth(say, SPEAKERS[who]['pitch'], TMP / f'{pid}-{si}-{li}.wav')
            dur = len(pcm) / RATE
            pieces.append((t, pcm))
            lines.append({'who': who, 'cap': cap, 'start': round(t, 3), 'dur': round(dur, 3)})
            t += dur + GAP
        scenes.append({'mood': sc['mood'], 'graphic': sc['graphic'], 'lines': lines, 'start': s_start})
    total = t - GAP + TAIL
    for k, sc in enumerate(scenes):
        a = 0 if k == 0 else sc['start'] - SCENE_GAP / 2
        b = total if k == len(scenes) - 1 else scenes[k + 1]['start'] - SCENE_GAP / 2
        sc['start'], sc['end'] = round(a, 3), round(b, 3)

    buf = np.zeros(int(total * RATE) + 1, dtype=np.int16)
    for start, pcm in pieces:
        off = int(start * RATE)
        buf[off:off + len(pcm)] = pcm[:len(buf) - off]
    raw = TMP / f'{pid}-mix.wav'
    write_wav(raw, buf, RATE)
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', str(raw), '-af',
                    'highpass=f=80,loudnorm=I=-14:TP=-1.5:LRA=11', '-ar', '48000', str(VOICE / f'{pid}.wav')], check=True)

    m, sr = music(part['music'], total)
    write_wav(MUSIC / f'{pid}.wav', m, sr)

    speakers = {k: {kk: vv for kk, vv in v.items() if kk != 'pitch'} for k, v in SPEAKERS.items()}
    data = {'id': pid, 'part': part['part'], 'title': part['title'], 'duration': round(total, 3),
            'speakers': speakers, 'scenes': scenes}
    (GEN / f'{pid}.json').write_text(json.dumps(data, ensure_ascii=False, indent=1))
    print(f'{pid}: {total:.1f}s')


if __name__ == '__main__':
    MODEL = sys.argv[1]
    ONLY = set(sys.argv[2:])
    for d in (TMP, GEN, VOICE, MUSIC):
        d.mkdir(parents=True, exist_ok=True)
    for p in PARTS:
        if not ONLY or p['id'] in ONLY:
            build(p)

    ids = [p['id'] for p in PARTS]
    idx = ''.join(f"import s{i} from './{pid}.json';\n" for i, pid in enumerate(ids))
    idx += '\nexport const STORIES = [' + ', '.join(f's{i}' for i in range(len(ids))) + '];\n'
    (GEN / 'index.js').write_text(idx)
