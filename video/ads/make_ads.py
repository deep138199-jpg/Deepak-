"""Voice, bed (music + SFX) and timeline for the explainer ads in ads.py.

Usage: HF_HUB_DISABLE_XET=1 python3 ads/make_ads.py /dir/with/piper/voices [ad-id ...]
Voice: hi_IN-pratham-medium at speed 0.86, the closest match to the reference reel's voice.
"""
import hashlib
import json
import os
import subprocess
import sys
import wave
from pathlib import Path

import numpy as np

ROOT = Path(__file__).resolve().parent.parent
sys.path.insert(0, str(ROOT / 'story'))
sys.path.insert(0, str(Path(__file__).resolve().parent))
from audio import CLARITY, FPS, RATE, SR, _trim, envelope, sfx_sound, synth, synth_eleven, words_and_check, write_wav  # noqa: E402
from make_story import music  # noqa: E402
from ads import ADS  # noqa: E402
from trends import TRENDS  # noqa: E402
from ai_tips import AI_TIPS  # noqa: E402
from yt_course import YT_COURSE  # noqa: E402
from trends3 import TRENDS3  # noqa: E402
from music_course import MUSIC_COURSE  # noqa: E402
from music_course2 import MUSIC_COURSE2  # noqa: E402
from music_course3 import MUSIC_COURSE3  # noqa: E402
from music_course4 import MUSIC_COURSE4  # noqa: E402
from music_course5 import MUSIC_COURSE5  # noqa: E402
from music_course6 import MUSIC_COURSE6  # noqa: E402

ADS = ADS + TRENDS + AI_TIPS + YT_COURSE + TRENDS3 + MUSIC_COURSE + MUSIC_COURSE2 + MUSIC_COURSE3 + MUSIC_COURSE4 + MUSIC_COURSE5 + MUSIC_COURSE6

VOICES = Path(sys.argv[1])
ONLY = set(sys.argv[2:])
MODEL = VOICES / f"hi_IN-{os.environ.get('PIPER_VOICE', 'pratham')}-medium.onnx"
LS, PITCH = 0.86, 1.0

# TTS_ENGINE=elevenlabs ELEVEN_VOICE_ID=<id> switches the voice to ElevenLabs (key from ELEVENLABS_API_KEY / .env).
ENGINE = os.environ.get('TTS_ENGINE', 'piper')
ELEVEN_VOICE = os.environ.get('ELEVEN_VOICE_ID')
ELEVEN_MODEL = os.environ.get('ELEVEN_MODEL')
if ENGINE == 'elevenlabs' and not ELEVEN_VOICE:
    raise SystemExit('Set ELEVEN_VOICE_ID to the ElevenLabs voice to use.')


def cb_file(text):
    h = hashlib.md5(text.encode()).hexdigest()[:12]
    return ROOT / '.cache' / 'cb' / f'{h}.wav'


def speak(text, out, opt):
    if ENGINE == 'chatterbox':  # pre-rendered by tts_chatterbox.py; a touch faster, trimmed
        subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', str(cb_file(text)), '-af', f"atempo={os.environ.get('CB_TEMPO', '1.06')}",
                        '-ar', str(RATE), '-ac', '1', str(out)], check=True)
        return _trim(out)
    if ENGINE == 'elevenlabs':
        # ElevenLabs paces itself; slow the phone number a little through its speed setting instead of length-scale
        speed = 0.9 if opt.get('ls', LS) > LS else float(os.environ.get('ELEVEN_SPEED', '1.08'))
        return synth_eleven(text, ELEVEN_VOICE, out, ELEVEN_MODEL, {'speed': speed})
    return synth(text, MODEL, opt.get('ls', LS), PITCH, out)

TMP = ROOT / '.cache' / 'ads'
GEN = ROOT / 'src' / 'generated' / 'ads'
VOICE = ROOT / 'public' / 'voice'
MUSIC = ROOT / 'public' / 'music'
for d in (TMP, GEN, VOICE, MUSIC):
    d.mkdir(parents=True, exist_ok=True)

LEAD, GAP, SECTION_GAP, TAIL = 0.1, 0.1, 0.32, 1.8


def item_times(at, n_items, n_lines):
    """When list items appear: spread from the first line to the last one (same formula as AdReel.jsx)."""
    a, b = at(0, 0.2), at(n_lines - 1, 0.6)
    return [a + (b - a) * i / max(1, n_items - 1) for i in range(n_items)]


def section_sfx(sec, course=False):
    L = sec['lines']
    g = sec['graphic']

    def at(i, f=0.0):
        l = L[min(i, len(L) - 1)]
        return l['start'] + f * l['dur']
    k = g['kind']
    if course:
        return [(at(i, 0.02), 'tick') for i in range(1, len(L))] + ([(at(g.get('valueLine', 1), 0.25) + 1.6, 'ding')] if k == 'countdown' else [])
    out = [(sec['start'] + 0.08, 'pop')]
    if k == 'price':
        out.append((at(1, 0.3), 'ding'))
    elif k == 'alert':
        out.append((at(g.get('line', 1), 0.2), 'boom'))
    elif k == 'stat':
        out.append((at(g.get('line', 0), 0.3) + 1.4, 'ding'))
    elif k == 'tool':
        out.append((sec['start'] + 0.15, 'ping'))
    elif k == 'tools':
        out += [(sec['start'] + 0.2 + i * 0.12, 'pop') for i in range(len(g['items']))]
    elif k in ('list', 'formula', 'flow'):
        n = len(g['items'])
        out += [(at(i, 0.1), 'pop') for i in (g.get('itemLines') or range(n))]
    elif k == 'warn':
        out.append((at(g.get('line', 0), 0.1), 'boom'))
    elif k in ('tips', 'checklist', 'who'):
        n = len(g['items'])
        ts = [at(i, 0.1) for i in range(n)] if k == 'tips' else item_times(at, n, len(L))
        out += [(t, 'pop') for t in ts]
        if k == 'tips' and g.get('badge'):
            out.append((at(g['badgeLine'], 0.2), 'ping'))
    elif k == 'cta':
        a, b = at(g['numberLine'], 0.0), at(g['numberLine'], 1.0)
        digits = sum(c.isdigit() for c in g['phone'])
        out += [(a + (b - a) * i / digits, 'key') for i in range(digits)]
        out.append((b, 'ding'))
    elif k == 'yt':
        out.append((at(g.get('warnLine', 1), 0.3), 'boom'))
    elif k == 'progress':
        out.append((at(g.get('line', 0), 0.2) + 1.2, 'ding'))
    return out


def build(ad):
    aid = ad['id'] + ('-el' if ENGINE == 'elevenlabs' else '')  # ElevenLabs builds sit next to the Piper ones
    t = LEAD
    pieces, sections, report = [], [], []
    for si, sec in enumerate(ad['sections']):
        if si:
            t += SECTION_GAP - GAP
        s_start = t
        lines = []
        for li, (cap, say, *opt) in enumerate(sec['lines']):
            o = opt[0] if opt else {}
            pcm, clip = speak(say, TMP / f'{ENGINE}-{aid}-{si}-{li}.wav', o)
            dur = len(pcm) / RATE
            starts, err, heard = words_and_check(clip, say)
            report.append((err, cap, heard))
            pieces.append((t, pcm))
            lines.append({'cap': cap, 'start': round(t, 3), 'dur': round(dur, 3), 'words': [round(t + w, 3) for w in (starts if err <= 0.6 else [])]})
            t += dur + (0.24 if ad.get('style') == 'course' else GAP)
        sections.append({'label': sec['label'], 'graphic': sec['graphic'], 'lines': lines, 'start': s_start})
    total = t - GAP + TAIL
    for k, sec in enumerate(sections):
        a = 0 if k == 0 else sec['start'] - SECTION_GAP / 2
        b = total if k == len(sections) - 1 else sections[k + 1]['start'] - SECTION_GAP / 2
        sec['start'], sec['end'] = round(a, 3), round(b, 3)

    buf = np.zeros(int(total * RATE) + 1, dtype=np.int16)
    for start, pcm in pieces:
        off = int(start * RATE)
        buf[off:off + len(pcm)] = pcm[:len(buf) - off]
    raw = TMP / f'{aid}-mix.wav'
    write_wav(raw, buf, RATE)
    vout = VOICE / f'{aid}.wav'
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', str(raw), '-af', CLARITY + ',loudnorm=I=-14:TP=-1.5:LRA=9',
                    '-ar', str(SR), '-ac', '1', str(vout)], check=True)
    with wave.open(str(vout)) as w:
        voice = np.frombuffer(w.readframes(w.getnframes()), dtype=np.int16).astype(np.float64)
    n_frames = int(np.ceil(total * FPS))
    env = envelope(voice, SR, n_frames)

    if ad.get('style') == 'course':  # licensed Mixkit track kept in .cache/music (not committed)
        track = ROOT / '.cache' / 'music' / f"{['763', '764', '738'][ad['n'] % 3]}.mp3"
        raw_m = subprocess.run(['ffmpeg', '-v', 'error', '-stream_loop', '-1', '-i', str(track), '-t', f'{total:.3f}', '-af',
                                f'loudnorm=I=-16:TP=-2,afade=t=in:d=0.4,afade=t=out:st={total - 1.6:.2f}:d=1.6', '-ac', '1', '-ar', str(SR), '-f', 's16le', '-'],
                               capture_output=True, check=True).stdout
        m = np.frombuffer(raw_m, np.int16).astype(np.float64) / 32767 * 1.5
    else:
        m, _ = music('up', total, SR)
        m = m.astype(np.float64) / 32767
    n = len(m)
    env_s = np.convolve(env, np.ones(9) / 9, mode='same')
    duck = np.interp(np.arange(n) / SR, np.arange(n_frames) / FPS, np.clip(env_s * 2.5, 0, 1))
    bed = m * (0.12 - 0.08 * duck)
    for k, sec in enumerate(sections):
        events = section_sfx(sec, ad.get('style') == 'course')
        if k:
            events.append((sec['start'] - 0.15, 'whoosh'))
        for at, kind in events:
            s = sfx_sound(kind)
            i0 = int(at * SR)
            if 0 <= i0 < n:
                seg = s[:n - i0]
                bed[i0:i0 + len(seg)] += seg * 0.2
    write_wav(MUSIC / f'{aid}-bed.wav', (np.clip(bed, -0.98, 0.98) * 32767).astype(np.int16), SR)

    data = {'id': aid, 'title': ad['title'], 'duration': round(total, 3), 'sections': sections, 'plain': bool(ad.get('plain')), 'style': ad.get('style', 'light'), 'theme': ad.get('theme', 'dark'), **{k: ad[k] for k in ('n', 'of', 'season') if k in ad}}
    (GEN / f'{aid}.json').write_text(json.dumps(data, ensure_ascii=False))
    avg = sum(r[0] for r in report) / len(report)
    print(f'{aid}: {total:.1f}s · avg Whisper CER {avg * 100:.0f}%')
    for err, cap, heard in sorted(report, reverse=True)[:3]:
        print(f'   worst {err * 100:3.0f}%  {cap}  ->  {heard.strip()}')


for ad in ADS:
    if not ONLY or ad['id'] in ONLY:
        build(ad)

ids = sorted(p.stem for p in GEN.glob('*.json'))
idx = ''.join(f"import a{i} from './{i_d}.json';\n" for i, i_d in enumerate(ids))
idx += '\nexport const ADS = [' + ', '.join(f'a{i}' for i in range(len(ids))) + '];\n'
(GEN / 'index.js').write_text(idx)
