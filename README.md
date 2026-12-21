# Tourisment Promotion Template

**English** · [Bahasa Indonesia](README.id.md)

A Codex skill and local 4K renderer for tourism films. The North Sumatra example spans 43 shots in 30 seconds. Curved match cuts connect rooflines, food, musical instruments, sunset and moonrise.

![Animated sunset and moonrise excerpt](references/dusk.gif)

[Create images and video with Muse or Grok Bot](#create-images-and-video-with-muse-or-grok-bot) or run the included example offline.

## Use with Codex

Clone into your Codex skills directory and install the renderer dependencies. Restart Codex to discover the skill. On Windows use the same folder under your user profile.

```sh
git clone https://github.com/ahmadaryanto/tourisment-promotion-template.git ~/.codex/skills/tourisment-promotion-template
cd ~/.codex/skills/tourisment-promotion-template
npm ci --ignore-scripts
```

> Use $tourisment-promotion-template to create a 30-second tourism film for West Sumatra. Match the curved roofs to a bowl rim, animate steam, and close with a sunset followed by moonrise. Keep my music unchanged.

## Run the example

Use Node.js 22+, Chrome or Chromium, FFmpeg and FFprobe. The included assets work offline after dependency installation. No generation service or API key is needed.

```sh
node scripts/render.cjs check
node scripts/render.cjs sheet assets/sumatra out/board.jpg
node scripts/render.cjs video assets/sumatra out/preview.mp4 781 855
node scripts/render.cjs video assets/sumatra out/film.mp4
```

See [project setup and sound](references/rendering.md), [motion settings](references/motion.md) and [the Codex workflow](SKILL.md). Most effects are calibrated to the example artwork. Reposition masks and contact points when changing images. The illustrated Medan gag is optional. The public renderer is a standalone adaptation of the North Sumatra workflow, with its own typography and compositing. It uses generated stills and animation.

![North Sumatra storyboard](references/storyboard.jpg)

## Create images and video with Muse or Grok Bot

You can follow this walkthrough in a browser without Codex. Start with a single Mie Gomak shot. Save the still before animating it so you can try both workflows below.

### Meta Muse

1. Open [Muse](https://muse.ai/) and request a still image using the food prompt below. If you already have a plate, attach it and ask Muse to keep the composition.
2. Save your preferred image. In a new request, attach that exact image and ask Muse to animate it with the steam prompt. Choose image-to-video if offered. See [Meta's image and video overview](https://dev.meta.ai/resources/blog/build-with-muse-image-2-and-muse-video-2).
3. Check that the plate stays still. Save the clip if the steam looks natural. If video generation is unavailable, use the PNG workflow below.

### Grok Bot and Grok Imagine

1. Open [Grok](https://grok.com/). In Grok Bot, ask for a single landscape still using the food prompt. If your bot replies with text or lacks media tools, paste the prompt into [Grok Imagine](https://grok.com/imagine).
2. Save the image you like, attach it as the starting frame in Imagine, and request a video using the steam prompt. Download the result. [xAI describes image-to-video here](https://x.ai/news/grok-imagine-api).
3. If the model adds a fork, moves the camera or changes the dish, retry from the saved still. Access and limits depend on the [account and plan](https://x.ai/pricing).

### Prompts to copy

**Food photograph**

> Create one 16:9 cinematic photograph of Mie Gomak on a shallow floral plate in a North Sumatran coffee stall. Thick orange noodles, fried shallots, warm side light, dark teal shutters. Center the curved rim in the lower half. Keep the upper third dark and open for titles. No people, fork, steam, text or logo.

**Steam animation**

> Use the attached picture as frame one. Lock the camera. Two fine wisps of steam curl upward from the hot noodles, drift left and dissolve. Keep the plate, noodles, shadows and background still. No utensils, lettering, cuts or music.

**Sunset into moonrise**

Make two separate clips. Attach [the sunset image](assets/sumatra/img/39.png) for the first. For the second, start from [the lake](assets/sumatra/img/37.png) and first request a still with the moon and its reflection removed.

> Sunset. In one locked shot, the orange sun slips entirely below the ocean horizon. Its reflection fades. End on a violet sky with a thin amber glow. No camera movement or captions.

> Moonrise. From behind the central ridge, one small full moon rises into the indigo sky. Its reflection gradually appears on the lake. Keep the island fixed and leave the upper quarter clear. No second moon, text or camera movement.

### Bring the result into the project

**PNG path** — After installation, run the commands below from the repository root. They create a working copy and a preview of the original noodle shot. Save your still as a true 16:9 PNG at `projects/medan/img/gomakact.png`, replacing only the copy. Run the last command again with a fresh output name such as `out/my-noodles.mp4`. The renderer adds steam and titles. To render the whole film, omit the two frame numbers.

```sh
node -e "require('fs').cpSync('assets/sumatra','projects/medan',{recursive:true,force:false,errorOnExist:true})"
node scripts/render.cjs check projects/medan
node scripts/render.cjs video projects/medan out/noodles.mp4 601 642
```

**MP4 path** — The renderer reads PNGs. For generated clips, open the rendered film in a 30 fps video editor. Lock its audio, mute the generated clips and overlay them on the frame ranges below. Add the two-line title above each clip. Trim or retime the action to finish inside the range. Align the centers of the arcs across cuts. Avoid adding a second steam or moon effect.

| Shot | First frame | Last frame included | Length |
|---|---:|---:|---:|
| MIE GOMAK | 601 | 641 | 41 frames |
| SENJA | 781 | 821 | 41 frames |
| INILAH | 822 | 854 | 33 frames |

Check the result once with sound and once frame by frame. If you changed the timeline, use `a` through `b - 1` from your own `shots.json`. The example runs for 900 frames. AI-generated scenes are illustrations. Check local details before publishing.
