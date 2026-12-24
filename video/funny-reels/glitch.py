"""python3 glitch.py <video> : list single frames that differ from both neighbours while the neighbours match (render glitches)."""
import subprocess, sys, numpy as np
for f in sys.argv[1:]:
    raw = subprocess.run(['ffmpeg', '-v', 'error', '-i', f, '-vf', 'scale=108:192,format=gray', '-f', 'rawvideo', '-'], capture_output=True).stdout
    a = np.frombuffer(raw, np.uint8).reshape(-1, 192, 108).astype(np.int16)
    out = []
    for gap in (1, 2, 3):
        for i in range(1, len(a) - gap):
            p, n = a[i-1], a[i+gap]; same = np.abs(p - n) < 8
            m = same & (np.abs(a[i] - p) > 12) & (np.abs(a[i] - n) > 12)
            if m.sum() < 60: continue
            c = np.pad(m, ((1, 0), (1, 0))).cumsum(0).cumsum(1); k = 7  # solid 7x7 windows: slabs yes, confetti no
            b = int((c[k:, k:] - c[:-k, k:] - c[k:, :-k] + c[:-k, :-k] == k*k).sum())
            if b >= 12: out.append((i, gap, b))
    print(f.split('/')[-1], len(a), out[:40])
