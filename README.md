# Tourisment Promotion Template

A Codex skill and local 4K renderer for tourism films. The North Sumatra example spans 43 shots in 30 seconds. Curved match cuts connect rooflines, food, musical instruments, sunset and moonrise.

![Animated sunset and moonrise excerpt](references/dusk.gif)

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
