Drop the Track demo assets here, named exactly:

- track-demo.mp4
- track-demo.webm
- track-poster.jpg  (a single still frame, shown before the video loads)

Record a 10-20s screen capture of Track in the iOS Simulator (Simulator menu ▸
Record Screen), then convert:

  ffmpeg -i raw.mov -vf "scale=750:-2" -movflags +faststart -an -crf 28 track-demo.mp4
  ffmpeg -i raw.mov -vf "scale=750:-2" -an -crf 32 -b:v 0 track-demo.webm
  ffmpeg -i raw.mov -vframes 1 track-poster.jpg

This file itself is just a placeholder note — delete it once the real assets are in place.
