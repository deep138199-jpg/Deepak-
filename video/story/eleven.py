"""ElevenLabs text-to-speech for the reel pipelines.

The key is read from ELEVENLABS_API_KEY; a local .env (written by `elevenlabs onboard`) is loaded if present.
In the cloud environment the network proxy injects the real key, so the variable only needs a placeholder there.
Every line is cached by (text, voice, model, settings), so re-running a build never pays for the same line twice.
"""
import hashlib
import json
import os
import subprocess
from pathlib import Path

from dotenv import find_dotenv, load_dotenv

load_dotenv(find_dotenv(usecwd=True))  # never overrides a variable that is already set

ROOT = Path(__file__).resolve().parent.parent
CACHE = ROOT / '.cache' / 'elevenlabs'

DEFAULT_MODEL = 'eleven_multilingual_v2'  # supports Hindi
DEFAULT_SETTINGS = {'stability': 0.45, 'similarity_boost': 0.8, 'style': 0.2, 'use_speaker_boost': True, 'speed': 1.0}

_client = None


def client():
    global _client
    if _client is None:
        from elevenlabs.client import ElevenLabs
        key = os.environ.get('ELEVENLABS_API_KEY')
        if not key:
            raise SystemExit('ELEVENLABS_API_KEY is not set (run `npx @elevenlabs/cli onboard init`, or set it in the environment).')
        _client = ElevenLabs(api_key=key)
    return _client


def tts(text, out_wav, voice_id, model=DEFAULT_MODEL, settings=None, rate=22050):
    """Speak `text` with an ElevenLabs voice into a mono WAV at `rate` Hz. Returns the WAV path."""
    from elevenlabs import VoiceSettings
    s = {**DEFAULT_SETTINGS, **(settings or {})}
    key = hashlib.sha1(json.dumps([text, voice_id, model, s], ensure_ascii=False).encode()).hexdigest()[:16]
    CACHE.mkdir(parents=True, exist_ok=True)
    mp3 = CACHE / f'{key}.mp3'
    if not mp3.exists():
        audio = client().text_to_speech.convert(
            voice_id=voice_id,
            text=text,
            model_id=model,
            output_format='mp3_44100_128',
            voice_settings=VoiceSettings(**s),
        )
        tmp = mp3.with_suffix('.part')
        with open(tmp, 'wb') as f:
            for chunk in audio:
                f.write(chunk)
        tmp.replace(mp3)
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', str(mp3), '-ac', '1', '-ar', str(rate), str(out_wav)], check=True)
    return Path(out_wav)
