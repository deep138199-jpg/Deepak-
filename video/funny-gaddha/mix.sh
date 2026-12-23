#!/bin/bash
# mix.sh <work_dir> <sfx_dir> <kit_dir> <music.mp3> <out.mp4> : frames + voice + music + effects
W=$1; X=$2; K=$3; M=$4; O=$5
D=$(python3 -c "import json;print(json.load(open('$W/timeline.json'))['duration'])")
c(){ python3 -c "import json;c=json.load(open('$W/cues.json'));c.update(c['scenes']);print(int((c['$1']+($2))*1000))"; }
IN=(-i "$W/voice_raw.wav" -i "$M"); F=""; N=2; L=""
add(){ IN+=(-i "$1"); F+="[$N:a]aformat=sample_rates=48000:channel_layouts=stereo,volume=$3,adelay=$2:all=1[s$N];"; L+="[s$N]"; N=$((N+1)); }
for s in small pool neta crash medal slip end; do add $K/whoosh.ogg $(c $s -0.18) 0.35; done
add $K/impact.ogg $(c chappal -0.02) 0.7;  add $K/click.ogg $(c cut 0) 0.8; add $K/pop.ogg $(c cut 0.08) 0.7
add $K/pop.ogg $(c neta 0.78) 0.7; add $K/impact.ogg $(c vaada 0) 0.5
add $K/impact.ogg $(c fall 0) 0.7; add $X/1311.mp3 $(c fall 0.24) 0.8; add $X/1180.mp3 $(c fall 0.82) 0.5
add $K/../ding/kenney-interface-confirmation-002.ogg $(c medal 0) 0.7
add $X/1311.mp3 $(c slip 0.46) 1.0; add $K/../ding/kenney-interface-confirmation-001.ogg $(c end 0.1) 0.7; add $K/pop.ogg $(c out 0) 0.8
ffmpeg -v error -y -framerate 30 -i "$W/fr/%05d.jpg" -c:v libx264 -crf 18 -preset fast -pix_fmt yuv420p "$W/v.mp4" &
ffmpeg -v error -y "${IN[@]}" -filter_complex "[0:a]aformat=sample_rates=48000:channel_layouts=stereo,highpass=f=80,acompressor=threshold=-20dB:ratio=3:attack=5:release=80,loudnorm=I=-15:TP=-2:LRA=7,aresample=48000,apad=whole_dur=$D,asplit[v][k];[1:a]aformat=sample_rates=48000:channel_layouts=stereo,atrim=0:$D,volume=0.30[m];[m][k]sidechaincompress=threshold=0.03:ratio=5:attack=20:release=300[md];$F$L amix=inputs=$((N-2)):normalize=0[fx];[v][md][fx]amix=inputs=3:normalize=0:duration=longest,atrim=0:$D,afade=t=out:st=$(python3 -c "print($D-.8)"):d=0.8,alimiter=limit=0.8:level=0[a]" -map "[a]" "$W/a.wav"
wait
ffmpeg -v error -y -i "$W/v.mp4" -i "$W/a.wav" -c:v copy -c:a aac -b:a 192k -shortest -movflags +faststart "$O"
