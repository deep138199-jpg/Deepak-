"""Per-frame mouth openness (0..1) from each reel's voice track, for the talking character.

Usage: python3 voice/mouth.py reel-id [...]   (adds "mouth" to src/generated/<id>.json)
"""
import json
import sys
import wave
from pathlib import Path

import numpy as np

ROOT = Path(__file__).resolve().parent.parent
FPS = 30

for rid in sys.argv[1:]:
    with wave.open(str(ROOT / 'public' / 'voice' / f'{rid}.wav')) as w:
        sr, ch = w.getframerate(), w.getnchannels()
        x = np.frombuffer(w.readframes(w.getnframes()), dtype=np.int16).astype(np.float32)
    x = x.reshape(-1, ch).mean(axis=1) / 32768
    hop = sr // FPS
    n = len(x) // hop
    rms = np.sqrt((x[: n * hop].reshape(n, hop) ** 2).mean(axis=1))
    v = np.clip(rms / (np.percentile(rms, 95) + 1e-9), 0, 1)
    v[v < 0.12] = 0  # closed in pauses
    # quick open, slower close
    out, prev = [], 0.0
    for s in v:
        prev = s if s > prev else prev * 0.55 + s * 0.45
        out.append(round(float(prev), 2))
    p = ROOT / 'src' / 'generated' / f'{rid}.json'
    data = json.loads(p.read_text())
    data['mouth'] = out
    p.write_text(json.dumps(data, ensure_ascii=False, indent=1))
    print(rid, len(out), 'frames')
