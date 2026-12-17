"""Build a story season: voices, clarity check, word timings, music + SFX bed, timeline JSON.

Usage: HF_HUB_DISABLE_XET=1 python3 story/make_season.py season2 /dir/with/piper/voices [part-id ...]
Needs: piper-tts, faster-whisper (model 'small'), ffmpeg.
Writes public/voice/<id>.wav, public/music/<id>-bed.wav, src/generated/<season>/<id>.json
"""
import importlib
import json
import re
import subprocess
import sys
import unicodedata
import wave
from pathlib import Path

import numpy as np
from faster_whisper import WhisperModel

ROOT = Path(__file__).resolve().parent.parent
sys.path.insert(0, str(Path(__file__).resolve().parent))
from make_story import music  # noqa: E402  (same generated score as season 1)

MOD = sys.argv[1]
VOICES = Path(sys.argv[2])
ONLY = set(sys.argv[3:])
season = importlib.import_module(MOD)
SEASON, SPEAKERS = season.SEASON, season.SPEAKERS

TMP = ROOT / '.cache' / MOD
GEN = ROOT / 'src' / 'generated' / MOD
VOICE = ROOT / 'public' / 'voice'
MUSIC = ROOT / 'public' / 'music'
for d in (TMP, GEN, VOICE, MUSIC):
    d.mkdir(parents=True, exist_ok=True)

RATE = 22050
SR = 48000
FPS = 30
LEAD, GAP, SCENE_GAP, TAIL = 0.15, 0.2, 0.45, 2.0

# Voice chain: cut rumble and mud, lift presence (2–4 kHz) for clarity, tame "s", even out level.
CLARITY = ('highpass=f=90,equalizer=f=250:t=q:w=1:g=-3,equalizer=f=3200:t=q:w=1.2:g=4,'
           'equalizer=f=8000:t=q:w=1:g=1.5,deesser=i=0.4,'
           'acompressor=threshold=-20dB:ratio=3:attack=5:release=80:makeup=2')

whisper = WhisperModel('small', device='cpu', compute_type='int8')


def load16(path):
    out = subprocess.run(['ffmpeg', '-v', 'error', '-i', str(path), '-ac', '1', '-ar', '16000', '-f', 'f32le', '-'],
                         capture_output=True, check=True).stdout
    return np.frombuffer(out, np.float32)


def norm(s):
    return re.sub(r'[\s,।!?:.\-]', '', unicodedata.normalize('NFC', s.replace('़', '')))


def cer(a, b):
    a, b = norm(a), norm(b)
    d = list(range(len(b) + 1))
    for i, ca in enumerate(a, 1):
        p, d[0] = d[0], i
        for j, cb in enumerate(b, 1):
            p, d[j] = d[j], min(d[j] + 1, d[j - 1] + 1, p + (ca != cb))
    return d[-1] / max(1, len(a))


def synth(text, sp, out):
    raw = out.with_suffix('.raw.wav')
    subprocess.run([sys.executable, '-m', 'piper', '-m', str(VOICES / f"hi_IN-{sp['voice']}-medium.onnx"),
                    '--length-scale', str(sp['ls']), '--sentence-silence', '0.1', '-f', str(raw)],
                   input=text.encode(), check=True, capture_output=True)
    p = sp['pitch']
    af = f'asetrate={RATE * p:.0f},aresample={RATE},atempo={1 / p:.4f}' if abs(p - 1) > 1e-3 else 'anull'
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', str(raw), '-af', af, '-ar', str(RATE), '-ac', '1', str(out)], check=True)
    with wave.open(str(out)) as w:
        s = np.frombuffer(w.readframes(w.getnframes()), dtype=np.int16)
    loud = np.nonzero(np.abs(s) > 300)[0]
    a, b = (loud[0], loud[-1]) if len(loud) else (0, len(s) - 1)
    s = s[max(0, a - int(0.02 * RATE)):min(len(s), b + int(0.06 * RATE))]
    clip = out.with_suffix('.clip.wav')
    write_wav(clip, s, RATE)
    return s, clip


def words_and_check(clip, text):
    segs, _ = whisper.transcribe(load16(clip), language='hi', beam_size=5, word_timestamps=True)
    segs = list(segs)
    heard = ''.join(s.text for s in segs)
    starts = [w.start for s in segs for w in (s.words or [])]
    return starts, cer(text, heard), heard


def write_wav(path, data, sr):
    with wave.open(str(path), 'wb') as w:
        w.setnchannels(1)
        w.setsampwidth(2)
        w.setframerate(sr)
        w.writeframes(np.asarray(data, dtype=np.int16).tobytes())


# ---------- sound effects (synthesised) ----------
def sfx_sound(kind, sr=SR):
    def tt(sec):
        return np.arange(int(sec * sr)) / sr
    rng = np.random.default_rng(7)
    if kind == 'whoosh':
        t = tt(0.45)
        n = rng.standard_normal(len(t))
        # sweep a simple one-pole low-pass up then down
        cut = 0.02 + 0.25 * np.sin(np.pi * t / t[-1])
        y = np.zeros_like(n)
        for i in range(1, len(n)):
            y[i] = y[i - 1] + cut[i] * (n[i] - y[i - 1])
        return y * np.sin(np.pi * t / t[-1]) ** 2 * 1.4
    if kind == 'pop':
        t = tt(0.12)
        return np.sin(2 * np.pi * (500 + 900 * np.exp(-t * 40)) * t) * np.exp(-t * 35) * 0.6
    if kind == 'ding':
        t = tt(1.2)
        return sum(np.sin(2 * np.pi * f * t) * a for f, a in [(1318, 0.5), (1976, 0.25), (2637, 0.12)]) * np.exp(-t * 4)
    if kind == 'ping':
        t = tt(0.35)
        y = np.where(t < 0.1, np.sin(2 * np.pi * 988 * t), np.sin(2 * np.pi * 1319 * t))
        return y * np.exp(-((t % 0.1) if False else t) * 9) * 0.6
    if kind == 'boom':
        t = tt(1.0)
        return (np.sin(2 * np.pi * (40 + 80 * np.exp(-t * 6)) * t) * np.exp(-t * 3.5) * 1.2
                + rng.standard_normal(len(t)) * np.exp(-t * 30) * 0.3)
    if kind == 'dhol':
        t = tt(0.3)
        return np.sin(2 * np.pi * (70 + 90 * np.exp(-t * 25)) * t) * np.exp(-t * 12) * 1.0
    if kind == 'tick':
        t = tt(0.4)
        return np.sin(2 * np.pi * 1800 * t) * np.exp(-t * 80) * 0.25
    raise ValueError(kind)


def scene_sfx(sc, nxt_start):
    """(time, sound) list for one scene; times are absolute and mirror the graphic's timings in StoryReel2.jsx."""
    L = sc['lines']
    g = sc['graphic']

    def at(i, f=0.0):
        l = L[min(i, len(L) - 1)]
        return l['start'] + f * l['dur']
    out = []
    k = g['kind']
    if k == 'hook':
        out.append((sc['start'] + 0.2, 'boom'))
    elif k == 'video':
        a = at(g.get('countLine', 0), 0.2)
        out += [(a + i * 0.12, 'tick') for i in range(11)]
        out.append((a + 1.4, 'ding'))
    elif k == 'comments':
        base = at(g.get('goodLine', 0), 0)
        out += [(base + 0.15 + i * 0.45, 'ping') for i in range(len(g['good']))]
    elif k == 'chat':
        out.append((at(g['msgLine'], 0), 'ping'))
        out.append((at(g['cliffLine'], 0), 'boom'))
    elif k == 'cliff':
        out.append((at(g.get('crackLine', 1), 0.6), 'boom'))
        out.append((at(3, 0), 'boom'))
    elif k == 'promo':
        out.append((at(len(L) - 1, 0.2), 'ding'))
    elif k == 'dialog' and g.get('badge'):
        out.append((at(g['badgeLine'], 0.4), 'pop'))
    elif k == 'stage':
        beat = 60 / 100
        t = sc['start'] + 0.3
        i = 0
        while t < nxt_start - 0.3:
            out.append((t, 'dhol' if i % 4 != 3 else 'tick'))
            t += beat / 2
            i += 1
    return out


def envelope(voice, sr, n_frames):
    hop = sr // FPS
    env = np.array([np.sqrt(np.mean((voice[i * hop:(i + 1) * hop] / 32768.0) ** 2) + 1e-12) for i in range(n_frames)])
    env = np.clip(env / (np.percentile(env[env > 1e-4], 95) + 1e-9), 0, 1) if np.any(env > 1e-4) else env
    return env


def build(part):
    pid = part['id']
    t = LEAD
    pieces, scenes, report = [], [], []
    for si, sc in enumerate(part['scenes']):
        if si:
            t += SCENE_GAP - GAP
        s_start = t
        lines = []
        for li, (who, cap, say) in enumerate(sc['lines']):
            pcm, clip = synth(say, SPEAKERS[who], TMP / f'{pid}-{si}-{li}.wav')
            dur = len(pcm) / RATE
            starts, err, heard = words_and_check(clip, say)
            report.append((err, who, cap, heard))
            pieces.append((t, pcm))
            lines.append({'who': who, 'cap': cap, 'start': round(t, 3), 'dur': round(dur, 3),
                          'words': [round(t + w, 3) for w in starts]})
            t += dur + GAP
        scenes.append({'mood': sc['mood'], 'graphic': sc['graphic'], 'lines': lines, 'start': s_start})
    total = t - GAP + TAIL
    for k, sc in enumerate(scenes):
        a = 0 if k == 0 else sc['start'] - SCENE_GAP / 2
        b = total if k == len(scenes) - 1 else scenes[k + 1]['start'] - SCENE_GAP / 2
        sc['start'], sc['end'] = round(a, 3), round(b, 3)

    # voice track with the clarity chain
    buf = np.zeros(int(total * RATE) + 1, dtype=np.int16)
    for start, pcm in pieces:
        off = int(start * RATE)
        buf[off:off + len(pcm)] = pcm[:len(buf) - off]
    raw = TMP / f'{pid}-mix.wav'
    write_wav(raw, buf, RATE)
    vout = VOICE / f'{pid}.wav'
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', str(raw), '-af', CLARITY + ',loudnorm=I=-14:TP=-1.5:LRA=9',
                    '-ar', str(SR), '-ac', '1', str(vout)], check=True)
    with wave.open(str(vout)) as w:
        voice = np.frombuffer(w.readframes(w.getnframes()), dtype=np.int16).astype(np.float64)

    n_frames = int(np.ceil(total * FPS))
    env = envelope(voice, SR, n_frames)

    # bed = music ducked under the voice + sfx
    m, _ = music(part['music'], total, SR)
    m = m.astype(np.float64) / 32767
    n = len(m)
    env_s = np.convolve(env, np.ones(9) / 9, mode='same')  # ~0.3 s smoothing so the duck breathes, not pumps
    duck = np.interp(np.arange(n) / SR, np.arange(n_frames) / FPS, np.clip(env_s * 2.5, 0, 1))
    bed = m * (0.17 - 0.11 * duck)
    for k, sc in enumerate(scenes):
        nxt = scenes[k + 1]['start'] if k + 1 < len(scenes) else total
        events = scene_sfx(sc, nxt)
        if k:
            events.append((sc['start'] - 0.15, 'whoosh'))
        for at, kind in events:
            s = sfx_sound(kind)
            i0 = int(at * SR)
            if 0 <= i0 < n:
                seg = s[:n - i0]
                bed[i0:i0 + len(seg)] += seg * 0.22
    bed = np.clip(bed, -0.98, 0.98)
    write_wav(MUSIC / f'{pid}-bed.wav', (bed * 32767).astype(np.int16), SR)

    speakers = {k: {kk: vv for kk, vv in v.items() if kk in ('name', 'role', 'color', 'face')} for k, v in SPEAKERS.items()}
    data = {'id': pid, 'season': SEASON['season'], 'seasonName': SEASON['name'], 'part': part['part'], 'title': part['title'],
            'duration': round(total, 3), 'speakers': speakers, 'scenes': scenes,
            'env': [int(round(e * 100)) for e in env]}
    (GEN / f'{pid}.json').write_text(json.dumps(data, ensure_ascii=False))
    avg = sum(r[0] for r in report) / len(report)
    print(f'{pid}: {total:.1f}s · avg Whisper CER {avg * 100:.0f}%')
    for err, who, cap, heard in sorted(report, reverse=True)[:3]:
        print(f'   worst {err * 100:3.0f}%  {who:8s} {cap}  ->  {heard.strip()}')


parts = SEASON['parts']
for p in parts:
    if not ONLY or p['id'] in ONLY:
        build(p)

idx = ''.join(f"import p{i} from './{p['id']}.json';\n" for i, p in enumerate(parts))
idx += '\nexport const PARTS = [' + ', '.join(f'p{i}' for i in range(len(parts))) + '];\n'
(GEN / 'index.js').write_text(idx)
