"""Voiceover + timeline. python3 voice.py <kokoro_dir> <voice> <out_dir> <reel>
Free Kokoro-82M Hindi male voice; ElevenLabs can replace synth() once credits are available."""
import json, sys, subprocess, numpy as np, onnxruntime as ort, soundfile as sf, espeakng_loader
from pathlib import Path
from phonemizer.backend import EspeakBackend
from phonemizer.backend.espeak.wrapper import EspeakWrapper
from scripts import REELS, LEAD, TAIL
LINES = REELS[sys.argv[4]]
KD, V, OUT = Path(sys.argv[1]), sys.argv[2], Path(sys.argv[3]); SPEED = 1.3
EspeakWrapper.set_library(espeakng_loader.get_library_path()); EspeakWrapper.set_data_path(espeakng_loader.get_data_path())
g2p = EspeakBackend('hi', preserve_punctuation=True, with_stress=True, language_switch='remove-flags')
vocab = json.load(open(KD/'tok.json'))['model']['vocab']; vocab = vocab if isinstance(vocab, dict) else dict(vocab)
sess = ort.InferenceSession(str(KD/'model.onnx')); style = np.fromfile(KD/f'{V}.bin', np.float32).reshape(-1, 1, 256); SR = 24000
def synth(text):
    p = g2p.phonemize([text.replace('।', '.')], strip=True)[0].replace('ɖʰɖʰ', 'ɖɖʰ')
    ids = [vocab[c] for c in p if c in vocab]
    a = sess.run(None, {'input_ids': np.array([[0, *ids, 0]], np.int64), 'style': style[len(ids)], 'speed': np.array([SPEED], np.float32)})[0].reshape(-1)
    idx = np.where(np.abs(a) > 0.012)[0]
    return a[max(0, idx[0]-300): idx[-1]+900]
t, parts, tl = LEAD, [], []
BEEP = .32 * np.sin(2*np.pi*1000*np.arange(int(.55*SR))/SR).astype(np.float32); BEEP[:120] *= np.linspace(0, 1, 120); BEEP[-120:] *= np.linspace(1, 0, 120)
for scene, cap, say, gap in LINES:
    words, beeps, t0 = [], [], t
    for i, (c, x) in enumerate(zip(cap.split('[BEEP]'), say.split('[BEEP]'))):
        if i:
            words.append({'w': '#@$%!', 't': round(t, 3)}); beeps.append(round(t, 3)); parts.append((t, BEEP)); t += len(BEEP)/SR + .03
        ws = c.split()
        if not ws: continue
        a = synth(x); d = len(a)/SR; wt = [len(w)+1.5 for w in ws]; acc = 0
        for w, k in zip(ws, wt): words.append({'w': w, 't': round(t + d*acc/sum(wt), 3)}); acc += k
        parts.append((t, a)); t += d
    tl.append({'scene': scene, 'start': round(t0, 3), 'end': round(t, 3), 'words': words, 'beeps': beeps}); t += gap
total = round(t + TAIL, 2); buf = np.zeros(int(total*SR)+SR, np.float32)
for s, a in parts: i = int(s*SR); buf[i:i+len(a)] += a
OUT.mkdir(parents=True, exist_ok=True); sf.write(OUT/'voice_raw.wav', buf[:int(total*SR)], SR)
json.dump({'duration': total, 'lines': tl}, open(OUT/'timeline.json', 'w'), indent=1)
print(V, total)
