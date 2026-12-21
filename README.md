# Tourisment Promotion Template

**English** · [Bahasa Indonesia](README.id.md)

A Codex skill and local 4K renderer for tourism films. The North Sumatra example spans 43 shots in 60 seconds. Curved match cuts connect rooflines, food, musical instruments, sunset and moonrise.

[Optional ElevenLabs sound effects](#optional-elevenlabs-sound-effects)

**Automatic reading time.** Each shot gets at least 1.1 seconds. Longer captions extend the film and shift later cuts automatically. Run `node scripts/render.cjs check` for the current timeline. Set a higher `minFrames` on any shot for extra time. Append `--fixed` to both renderer and ElevenLabs commands only for a locked source timeline. [How timing works](references/rendering.md#automatic-reading-time).

![Animated sunset and moonrise excerpt](references/dusk.gif)

## Make your video without Codex

**Quick prompt for chats that can open GitHub**

```text
Use https://github.com/ahmadaryanto/tourisment-promotion-template#make-your-video-without-codex as your creative brief. Ask me for a destination, then use your media tools to make and attach my tourism video. Extend the runtime so viewers can read both lines of every title. No Codex or terminal.
```

**Full prompt that also works without GitHub access**

Open [Muse](https://muse.ai/) or [Grok](https://grok.com/), copy the entire block below and send it in a new chat. The GitHub link is already included. Reply with a destination such as **Labuan Bajo, Indonesia**. No installation or prompt editing required.

```text
Make me an original tourism video. Treat the 30-second plan below as a starting point. Hold every scene for at least 1.1 seconds, longer for dense captions. Extend the film and move later cues as needed. If I haven't named a destination, ask me only “Which city or region should we feature?” Wait for my reply, then start creating the video.

Use this GitHub project as a visual reference:
https://github.com/ahmadaryanto/tourisment-promotion-template

If you can open it, look at references/storyboard.jpg and references/dusk.gif for composition and motion. If you can't, use the brief below. Work with your own image and video tools. Don't ask me to install Codex, clone the repository or run commands.

Follow any preferences I give you. Otherwise use landscape 16:9, 1080p, 30 fps. Choose accurate local landmarks, food and traditions for my destination. Create fresh scenes. Keep the camera steady and match curved shapes across cuts, like a roofline, a bowl rim and the sun.

0–5s: Open on the destination at dawn. Let the light change.
5–12s: Show two distinctive local sights with natural movement.
12–19s: Show a local dish and a craft or instrument close up. Animate the details, like rising steam or a vibrating string.
19–25s: Show a journey through the landscape. Let a boat, vehicle or clouds move through the frame.
25–30s: Show the sun setting, then a single moon rising behind the horizon. Fade its reflection in. Hold the destination name for the final two seconds.

Add short, readable titles in English or my preferred language. Use original or cleared music and sync local sounds to visible actions. Use my music if supplied. Describe generated scenes as AI illustrations in the delivery note.

Generate and attach the finished MP4 if you can. If you can't assemble it, provide the numbered clips or stills you can create, plus exact edit timings. If you can only respond in text, give me one ready-to-paste image prompt and one animation prompt per shot, with titles and sound cues. Tell me what you actually produced.
```

A finished MP4 depends on the tools available in your chat. For separate images or clips, see the [Muse and Grok Bot walkthrough](#create-images-and-video-with-muse-or-grok-bot).

## Use with Codex

Clone into your Codex skills directory and install the renderer dependencies. Restart Codex to discover the skill. On Windows use the same folder under your user profile.

```sh
git clone https://github.com/ahmadaryanto/tourisment-promotion-template.git ~/.codex/skills/tourisment-promotion-template
cd ~/.codex/skills/tourisment-promotion-template
npm ci --ignore-scripts
```

> Use $tourisment-promotion-template to create a tourism film with automatic reading time for West Sumatra. Match the curved roofs to a bowl rim, animate steam, and close with a sunset followed by moonrise. Keep my music unchanged.

## Run the example

Use Node.js 22+, Chrome or Chromium, FFmpeg and FFprobe. The included assets work offline after dependency installation. No generation service or API key is needed.

```sh
node scripts/render.cjs check
node scripts/render.cjs sheet assets/sumatra out/board.jpg
node scripts/render.cjs video assets/sumatra out/preview.mp4 1681 1755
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
node scripts/render.cjs video projects/medan out/noodles.mp4 1501 1542
```

**MP4 path** — The renderer reads PNGs. For generated clips, open the rendered film in a 30 fps video editor. Lock its audio, mute the generated clips and overlay them on the frame ranges below. Add the two-line title above each clip. Trim or retime the action to finish inside the range. Align the centers of the arcs across cuts. Avoid adding a second steam or moon effect.

| Shot | First frame | Last frame included | Length |
|---|---:|---:|---:|
| MIE GOMAK | 1501 | 1541 | 41 frames |
| SENJA | 1681 | 1721 | 41 frames |
| INILAH | 1722 | 1754 | 33 frames |

Check the result once with sound and once frame by frame. If you changed the timeline, use start through stop minus one from the check command. The example runs for 1,800 frames. AI-generated scenes are illustrations. Check local details before publishing.

## Optional ElevenLabs sound effects

The example already includes music and effects. Skip this section to keep that mix. To request an alternate soundtrack from Muse or Grok Bot, add this to your prompt.

> Keep the original film and music. Make a separate version with ElevenLabs sound effects. Show me the cue list and wait for my approval before spending credits. If you cannot access ElevenLabs, give me the sound prompts, start times and lengths so I can generate them myself.

### Without Codex or an API key

1. Open [ElevenLabs Sound Effects](https://elevenlabs.io/sound-effects). Generate one effect at a time and save your favorite take. The example times below are for the full North Sumatra film.
2. In a video editor, lock the original music, add the effect on another audio track and align the first audible impact with the action. Lower any overlapping effect. For a clip with a quiet lead-in, trim the silence first.
3. Fade the tail, check the next cut and export under a new name. Generated sounds are illustrative, not field recordings.

| Shot ID | Start | Length | Sound prompt |
|---|---:|---:|---|
| 35 · Warkop | 46.90 s | 1.37 s | Close pour of black coffee into a glass, bubbles and a delicate clink, no music. |
| 38 · Sipiso-Piso | 53.20 s | 1.47 s | Powerful waterfall striking rocks, steady low roar and fine spray, no voices. |
| 41 · Inilah | 57.40 s | 1.10 s | Soft lakeside ripples and distant crickets, no music. |

### Optional command line

Run from the repository root. The first command previews the cue offline. For the second, save the downloaded effect as `out/falls.mp3` and use the complete `out/film.mp4` from the example. The mixer layers one cue over the existing audio at reduced gain, trims it to the shot, and copies the picture into a new file. It does not remove existing effects. For a replacement mix use the [separate stems](references/rendering.md#sound).

```sh
node scripts/elevenlabs.cjs plan assets/sumatra 38
node scripts/elevenlabs.cjs mix assets/sumatra 38 out/falls.mp3 out/film.mp4 out/film-elevenlabs.mp4
```

To generate the MP3 through the [ElevenLabs API](https://elevenlabs.io/docs/api-reference/text-to-sound-effects/convert) instead of downloading it manually, run the following **before mixing**. This makes one paid generation request. Set `ELEVENLABS_API_KEY` in your private environment. Never paste it into chat or commit it. Set `SFX_PROMPT` to customize the prompt. Only the prompt and generation settings go to ElevenLabs. Use a fresh filename for each take.

```sh
node scripts/elevenlabs.cjs generate assets/sumatra 38 out/falls.mp3 --spend-credits
```
