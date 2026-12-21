# Rendering and retiming

Use Node.js 22 or later, Chrome or Chromium, FFmpeg with libx264, and FFprobe. Set CHROME to the browser executable if detection fails. Run from the repository root. The installed skill may also be copied to a writable working directory.

```sh
npm ci --ignore-scripts
node -e "require('fs').cpSync('assets/sumatra','projects/my-trip',{recursive:true,force:false,errorOnExist:true})"
node scripts/render.cjs check projects/my-trip
node scripts/render.cjs sheet projects/my-trip out/board.jpg
node scripts/render.cjs sheet projects/my-trip out/sky.jpg 1680,1681,1701,1721,1722,1738,1754,1755
node scripts/render.cjs video projects/my-trip out/sky.mp4 1681 1755
node scripts/render.cjs video projects/my-trip out/master.mp4
ffprobe -v error -show_entries stream=codec_name,width,height,nb_frames,duration -of json out/master.mp4
ffmpeg -i out/master.mp4 -vf scale=1920:1080:flags=lanczos -c:v libx264 -crf 18 -c:a copy -movflags +faststart out/share.mp4
```

Output paths must be fresh. Video ranges include the first frame and exclude the stop frame. A full example render is 1800 frames at 30 fps, 3840 by 2160, Rec.709. Local fonts affect title metrics.

## Automatic reading time

The source a and b in shots.json describe the original cut. The renderer calculates new boundaries in memory without rewriting the file. At 30 fps each hold is the longest of the original duration, 33 frames, optional minFrames, and the reading estimate rounded up to whole frames. The estimate adds 0.18 seconds to the larger of the longest line divided by 19 and both lines together divided by 30. Lengths count visible character clusters including spaces. These are editing defaults. Review actual comprehension at playback speed, especially names, translations and unfamiliar terms. Shorten very long captions or split them across shots.

Set "minFrames": 60 for a two-second minimum. The example has individual editorial holds matching the reviewed cut. The check table lists exclusive stop frames, seconds and added frames. Use these ranges in video and sheet commands. Append --fixed to check, sheet, video and ElevenLabs commands to retain source timing. The short column flags holds below the estimate in fixed mode. The source example is 30 seconds and its default render is 60 seconds.

## Project structure

The array in shots.json runs in playback order. Each object has a unique integer n, contiguous integer a and b frame bounds, img for the PNG basename inside img/, title, sub and an fx array. Use at least two frames. IDs need not be sequential. For example, the noodle scene has ID 43. Use motion to select a primary action and layers for extra objects. Optional zoom is fractional, reverse pulls back, lock freezes the camera, tx and ty shift titles in UHD pixels, and big enlarges the title. The desc field helps create replacement plates. It does not generate them.

```json
{"n":1,"a":0,"b":41,"img":"39","title":"SENJA","sub":"DUSK","lock":true,"motion":"sunset","fx":["ripple"],"atur":{"air":0.88}}
```

Keep the horizon and curved silhouette in the same part of the frame when replacing art. Adjust crop before animating. For a new run time, recalculate each a from the previous b. Keep audio aligned to the source boundaries or supply a new full-length mix. The renderer checks timing and asset references. It cannot detect a misplaced effect by itself.

## Sound

The example contains a stereo music stem score30.wav, effects30.wav and their finished mix30.wav. A mix30.wav matching the final duration takes precedence. For extended edits the renderer repeats the original music at native speed and moves each effects segment to the new shot start when both source stems match. Extra space between effects is left open. Check sustained water and room tone, and supply a custom final mix for seamless ambience. For a source mix alone, FFmpeg adjusts tempo by shot, which can affect music quality. Without audio the video is silent. No ElevenLabs calls are made during rendering. For new destinations replace the stems and mix. Track each cue by shot ID and local frame so the absolute cue is (a + local frame) / 30 seconds. Trim or crossfade ambience at scene boundaries. Prefer separate music and effects tracks.

For an unchanged-duration picture edit, copy the previous encoded soundtrack. Inspect both audio hashes with the second command, changing the input filename for each run.

```sh
ffmpeg -i out/master.mp4 -i previous.mp4 -map 0:v:0 -map 1:a:0 -c copy -movflags +faststart out/locked.mp4
ffmpeg -v error -i out/locked.mp4 -map 0:a:0 -c copy -f hash -
```

The example uses generated illustrations, synthesized music and recorded effects. See [source list](sources.txt) and [Medan recordings](medan.txt). Instrument samples illustrate a mood and are not verified field recordings from North Sumatra. Check asset terms and geographic accuracy before a campaign.
