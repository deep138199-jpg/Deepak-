// Take 2 — "YouTube subscribers kaise badhayein" (Deepak on camera).
// Timings come from faster-whisper large-v3 word timestamps on the raw take.
// Caption text is Roman Hinglish, as spoken. *word* = accent keyword.
//
// public/footage/take2.mp4 is not in git. Rebuild it from raw-footage/take2.mp4:
//   ffmpeg -i raw-footage/take2.mp4 -vf "scale=1080:1920:flags=lanczos,fps=30" \
//     -af "highpass=f=80,afftdn=nf=-30,loudnorm=I=-14:TP=-1.5:LRA=7" -ar 48000 \
//     -c:v libx264 -crf 16 -pix_fmt yuv420p -c:a aac -b:a 192k video/public/footage/take2.mp4

export const TAKE2 = {
  id: 'take2-yt-subscribers',
  footage: 'footage/take2.mp4',
  duration: 33.7,

  captions: [
    [0.0, 'Aaj ki video mein'],
    [0.84, 'main aapko bataunga'],
    [1.54, 'kaise aap apne'],
    [2.34, '*YouTube* channel ke'],
    [3.22, '*subscribers* badha sakte hain'],
    [4.66, 'Agar aap'],
    [5.4, '*YouTube* channel ke'],
    [6.08, 'subscribers *badhana* chahte hain'],
    [7.24, 'to aap *humse*'],
    [7.62, '*contact* kar sakte hain'],
    [8.62, 'Hum aapke'],
    [8.94, 'jo *subscribers* hain'],
    [9.98, 'through *Google Ads*'],
    [11.16, 'badha ke denge'],
    [12.3, 'Agar aap *1000*'],
    [13.18, 'subscribers badhana chahte'],
    [14.58, 'to uski *cost*'],
    [15.34, 'padegi *₹5,000*'],
    [16.6, 'Agar aap apne'],
    [17.64, 'subscribers *1 lakh*'],
    [18.74, 'karna chahte'],
    [19.3, 'to uski cost'],
    [20.0, 'aapko *kam* padegi'],
    [21.02, 'Wo aapko padenge'],
    [22.08, '*₹35,000* mein'],
    [25.82, 'Aur ye saare'],
    [27.88, '*subscribers* honge'],
    [28.6, '*totally organic*'],
    [29.88, 'Agar aap bhi'],
    [30.78, 'subscribers *badhana* chahte hain'],
    [31.96, 'To humein ek baar'],
    [32.58, '*contact* karein'],
  ],

  // Punch-in zoom targets (time, scale). Origin sits on the face.
  zooms: [
    [0, 1.0],
    [4.66, 1.06],
    [8.62, 1.0],
    [12.3, 1.1],
    [16.6, 1.04],
    [22.08, 1.12],
    [25.82, 1.03],
    [27.88, 1.08],
    [29.88, 1.0],
    [31.96, 1.1],
  ],
  zoomOrigin: '46% 36%',
};
