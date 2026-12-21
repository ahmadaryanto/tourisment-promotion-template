---
name: tourisment-promotion-template
description: Create or revise a cinematic tourism promo with curved match cuts, locally specific objects, animated skies, water, food, transport, timed sound effects and bilingual titles. Use for destination videos or edits in the North Sumatra style.
---

# Tourisment Promotion Template

Start with the requested destination and any existing edit. Retain explicit audio, duration, aspect ratio, footage and language choices. The bundled North Sumatra project is an editable example. For a new destination, replace its geography, captions, dishes, sound cues and any jokes. Use the example's shot order only where it fits.

1. Work on a project copy outside the skill folder. See [rendering](references/rendering.md) for commands and the shot schema. Use absolute paths to the installed scripts if the current directory differs.
2. Choose an arc to match across cuts. A roofline can lead into a bowl rim, a gong, the sun and a moon above an island. Align the apex and horizon by inspecting adjacent frames. Keep the two-line title stable with enough dark space behind it. A hard cut between aligned shapes makes the transition.
3. Identify what can move in each frame. Give the main subject one readable action, then add its consequence, such as reflected light, foam or drifting steam. Leave still architecture rigid. See the [motion catalog](references/motion.md) for control points, layer examples, sound cues and asset requirements. If real footage is requested, use verified clips and an appropriate video editor for those shots. This renderer animates PNG artwork.
4. Run `node scripts/render.cjs check PROJECT` after every caption or timing edit. [Automatic reading time](references/rendering.md#automatic-reading-time) extends short scenes and moves downstream cuts. Use the reported starts and stops for audio and previews. Review both lines at playback speed, shorten crowded copy or raise minFrames, then check again. Treat a suggested runtime as flexible. If the user explicitly locks the duration, fit the text by simplifying or combining scenes and use --fixed consistently. Report remaining conflicts. Keep sunset immediately before moonrise.
5. Place audible events on visible contact. Preserve the music stem when retiming effects. When sound is locked, copy the existing audio stream into the finished cut and verify it.
   - For optional ElevenLabs effects see [the sound guide](README.md#optional-elevenlabs-sound-effects). Use the offline plan first. Generate only for an authorized request to spend credits. Keep keys in the environment. Mix to a new filename, preserve originals, and never send video to the sound endpoint.
6. Run the shot check, inspect the sheet and render a short motion test. View the first, middle and last frame of each changed shot plus the adjacent cuts. Look for duplicated celestial bodies, floating streams, unintended faces, misaligned highlights and readable titles. Render the master and check duration, frame count and audio. Deliver the files and identify composited or generated material.

Do not publish another project or reuse private assets externally unless requested.
