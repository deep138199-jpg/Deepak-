"""Natural Hindi voice: pre-render course lines with Chatterbox Multilingual v3 (MIT) into .cache/cb/<hash>.wav.

Runs in its own venv: python ads/tts_chatterbox.py MODEL_DIR REF.wav THREADS SHARD N_SHARDS [seed file.json]
"""
import hashlib
import json
import sys
import time
from pathlib import Path

sys.modules['spacy_pkuseg'] = None  # Chinese segmenter, not needed for Hindi
import soundfile as sf  # noqa: E402
import torch  # noqa: E402
import chatterbox.mtl_tts as M  # noqa: E402

ROOT = Path(__file__).resolve().parent.parent
sys.path.insert(0, str(ROOT / 'ads'))
from music_course import MUSIC_COURSE  # noqa: E402
from music_course2 import MUSIC_COURSE2  # noqa: E402
from music_course3 import MUSIC_COURSE3  # noqa: E402
from music_course4 import MUSIC_COURSE4  # noqa: E402
from music_course5 import MUSIC_COURSE5  # noqa: E402
from music_course6 import MUSIC_COURSE6  # noqa: E402

model_dir, ref, threads, shard, n = sys.argv[1], sys.argv[2], int(sys.argv[3]), int(sys.argv[4]), int(sys.argv[5])
seeds = json.loads(Path(sys.argv[6]).read_text()) if len(sys.argv) > 6 else None  # {hash: seed}: only redo these
OUT = ROOT / '.cache' / 'cb'
OUT.mkdir(parents=True, exist_ok=True)
torch.set_num_threads(threads)
_load = M.S3Gen.load_state_dict  # v3 weights leave out two buffers that are computed at init
M.S3Gen.load_state_dict = lambda s, sd, strict=True: _load(s, sd, strict=False)
m = M.ChatterboxMultilingualTTS.from_local(model_dir, 'cpu')
m.prepare_conditionals(ref, exaggeration=0.6)
texts = [say for ad in MUSIC_COURSE + MUSIC_COURSE2 + MUSIC_COURSE3 + MUSIC_COURSE4 + MUSIC_COURSE5 + MUSIC_COURSE6 for s in ad['sections'] for _, say in s['lines']]
for i, say in enumerate(texts):
    h = hashlib.md5(say.encode()).hexdigest()[:12]
    out = OUT / f'{h}.wav'
    if i % n != shard or (seeds is None and out.exists()) or (seeds is not None and h not in seeds):
        continue
    seed = (seeds or {}).get(h, 1)
    torch.manual_seed(seed)
    t = time.time()
    w = m.generate(say, 'hi', exaggeration=0.6, cfg_weight=0.4, temperature=0.7)
    sf.write(out if seeds is None else OUT / f'{h}.s{seed}.wav', w[0].numpy(), m.sr)
    print(f'DONE {i}/{len(texts)} {w.shape[1] / m.sr:.1f}s in {time.time() - t:.0f}s', flush=True)
