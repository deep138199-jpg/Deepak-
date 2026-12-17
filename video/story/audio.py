"""Shared audio helpers: Piper synth, clarity chain, Whisper check + word times, SFX, envelope."""
import re
import subprocess
import sys
import unicodedata
import wave

import numpy as np

RATE = 22050
SR = 48000
FPS = 30

# Voice chain: cut rumble and mud, lift presence for clarity, tame "s", even out level.
CLARITY = ('highpass=f=90,equalizer=f=250:t=q:w=1:g=-3,equalizer=f=3200:t=q:w=1.2:g=4,'
           'equalizer=f=8000:t=q:w=1:g=1.5,deesser=i=0.4,'
           'acompressor=threshold=-20dB:ratio=3:attack=5:release=80:makeup=2')

_whisper = None


def whisper():
    global _whisper
    if _whisper is None:
        from faster_whisper import WhisperModel
        _whisper = WhisperModel('small', device='cpu', compute_type='int8')
    return _whisper


def write_wav(path, data, sr):
    with wave.open(str(path), 'wb') as w:
        w.setnchannels(1)
        w.setsampwidth(2)
        w.setframerate(sr)
        w.writeframes(np.asarray(data, dtype=np.int16).tobytes())


def load16(path):
    out = subprocess.run(['ffmpeg', '-v', 'error', '-i', str(path), '-ac', '1', '-ar', '16000', '-f', 'f32le', '-'],
                         capture_output=True, check=True).stdout
    return np.frombuffer(out, np.float32)


def norm(s):
    return re.sub(r'[\s,।!?:.\-…]', '', unicodedata.normalize('NFC', s.replace('़', '')))


def cer(a, b):
    a, b = norm(a), norm(b)
    d = list(range(len(b) + 1))
    for i, ca in enumerate(a, 1):
        p, d[0] = d[0], i
        for j, cb in enumerate(b, 1):
            p, d[j] = d[j], min(d[j] + 1, d[j - 1] + 1, p + (ca != cb))
    return d[-1] / max(1, len(a))


def _trim(path):
    """Load a WAV, cut leading/trailing silence, save the clip next to it. Returns (pcm, clip path)."""
    with wave.open(str(path)) as w:
        s = np.frombuffer(w.readframes(w.getnframes()), dtype=np.int16)
    loud = np.nonzero(np.abs(s) > 300)[0]
    a, b = (loud[0], loud[-1]) if len(loud) else (0, len(s) - 1)
    s = s[max(0, a - int(0.02 * RATE)):min(len(s), b + int(0.06 * RATE))]
    clip = path.with_suffix('.clip.wav')
    write_wav(clip, s, RATE)
    return s, clip


def synth(text, model, ls, pitch, out):
    """Piper TTS -> trimmed int16 PCM at RATE, plus the path of the trimmed clip."""
    raw = out.with_suffix('.raw.wav')
    subprocess.run([sys.executable, '-m', 'piper', '-m', str(model), '--length-scale', str(ls),
                    '--sentence-silence', '0.1', '-f', str(raw)], input=text.encode(), check=True, capture_output=True)
    af = f'asetrate={RATE * pitch:.0f},aresample={RATE},atempo={1 / pitch:.4f}' if abs(pitch - 1) > 1e-3 else 'anull'
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', str(raw), '-af', af, '-ar', str(RATE), '-ac', '1', str(out)], check=True)
    return _trim(out)


def synth_eleven(text, voice_id, out, model=None, settings=None):
    """ElevenLabs TTS -> trimmed int16 PCM at RATE, plus the path of the trimmed clip."""
    from eleven import DEFAULT_MODEL, tts
    tts(text, out, voice_id, model or DEFAULT_MODEL, settings, rate=RATE)
    return _trim(out)


def words_and_check(clip, text):
    pad = 0.5  # Whisper hallucinates on very short clips; silence on both sides fixes most of it
    a = load16(clip)
    z = np.zeros(int(16000 * pad), np.float32)
    segs, _ = whisper().transcribe(np.concatenate([z, a, z]), language='hi', beam_size=5, word_timestamps=True)
    segs = list(segs)
    heard = ''.join(s.text for s in segs)
    starts = [max(0.0, w.start - pad) for s in segs for w in (s.words or [])]
    return starts, cer(text, heard), heard


def sfx_sound(kind, sr=SR):
    def tt(sec):
        return np.arange(int(sec * sr)) / sr
    rng = np.random.default_rng(7)
    if kind == 'whoosh':
        t = tt(0.45)
        n = rng.standard_normal(len(t))
        cut = 0.02 + 0.25 * np.sin(np.pi * t / t[-1])
        y = np.zeros_like(n)
        for i in range(1, len(n)):
            y[i] = y[i - 1] + cut[i] * (n[i] - y[i - 1])
        return y * np.sin(np.pi * t / t[-1]) ** 2 * 1.2
    if kind == 'pop':
        t = tt(0.12)
        return np.sin(2 * np.pi * (500 + 900 * np.exp(-t * 40)) * t) * np.exp(-t * 35) * 0.6
    if kind == 'ding':
        t = tt(1.2)
        return sum(np.sin(2 * np.pi * f * t) * a for f, a in [(1318, 0.5), (1976, 0.25), (2637, 0.12)]) * np.exp(-t * 4)
    if kind == 'ping':
        t = tt(0.35)
        return np.where(t < 0.1, np.sin(2 * np.pi * 988 * t), np.sin(2 * np.pi * 1319 * t)) * np.exp(-t * 9) * 0.6
    if kind == 'boom':
        t = tt(1.0)
        return (np.sin(2 * np.pi * (40 + 80 * np.exp(-t * 6)) * t) * np.exp(-t * 3.5) * 1.2
                + rng.standard_normal(len(t)) * np.exp(-t * 30) * 0.3)
    if kind == 'tick':
        t = tt(0.4)
        return np.sin(2 * np.pi * 1800 * t) * np.exp(-t * 80) * 0.25
    if kind == 'key':
        t = tt(0.06)
        return rng.standard_normal(len(t)) * np.exp(-t * 120) * 0.35
    raise ValueError(kind)


def envelope(voice, sr, n_frames):
    hop = sr // FPS
    env = np.array([np.sqrt(np.mean((voice[i * hop:(i + 1) * hop] / 32768.0) ** 2) + 1e-12) for i in range(n_frames)])
    if np.any(env > 1e-4):
        env = np.clip(env / (np.percentile(env[env > 1e-4], 95) + 1e-9), 0, 1)
    return env
