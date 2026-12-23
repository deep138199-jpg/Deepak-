"""python3 mix.py <work_dir> <sfx_dir> <music.mp3> <out.mp4> : frames + voice + ducked music + effects from cues.json"""
import json, subprocess, sys
W, X, M, O = sys.argv[1:5]
D = json.load(open(f'{W}/timeline.json'))['duration']; cues = json.load(open(f'{W}/cues.json'))
inp = ['-i', f'{W}/voice_raw.wav', '-stream_loop', '-1', '-i', M]; f = ''; lab = ''
for i, (name, t, vol) in enumerate(cues, 2):
    inp += ['-i', f'{X}/{name}.ogg']
    f += f'[{i}:a]aformat=sample_rates=48000:channel_layouts=stereo,volume={vol},adelay={max(0, int(t*1000))}:all=1[s{i}];'; lab += f'[s{i}]'
st = 'aformat=sample_rates=48000:channel_layouts=stereo'
f = (f'[0:a]{st},highpass=f=80,acompressor=threshold=-20dB:ratio=3:attack=5:release=80,loudnorm=I=-15:TP=-2:LRA=7,aresample=48000,apad=whole_dur={D},asplit[v][k];'
     f'[1:a]{st},atrim=0:{D},loudnorm=I=-26:TP=-6,aresample=48000[m];[m][k]sidechaincompress=threshold=0.03:ratio=4:attack=20:release=300[md];' + f +
     f'{lab}amix=inputs={len(cues)}:normalize=0[fx];[v][md][fx]amix=inputs=3:normalize=0:duration=longest,atrim=0:{D},afade=t=out:st={D-0.8}:d=0.8,alimiter=limit=0.8:level=0[a]')
run = lambda *a: subprocess.run(['ffmpeg', '-v', 'error', '-y', *a], check=True)
run(*inp, '-filter_complex', f, '-map', '[a]', f'{W}/a.wav')
run('-framerate', '30', '-i', f'{W}/fr/%05d.jpg', '-i', f'{W}/a.wav', '-c:v', 'libx264', '-crf', '19', '-preset', 'fast', '-pix_fmt', 'yuv420p', '-c:a', 'aac', '-b:a', '192k', '-shortest', '-movflags', '+faststart', O)
