# Motion catalog

Choose a motion by name. The sample coordinates fit the supplied plates. When swapping images, adjust the corresponding routine in scripts/water.js in a project copy. IDs in this table locate examples, and changing the shot ID leaves the motion intact.

| motion | Example | Detail to align and inspect |
|---|---|---|
| rain, droplet | 4, 5 | Rain hits the thatch, then a bead releases from the eave. Align the contact sound with detachment. |
| coffee | 13 | Macro jet narrows and stirs ripples. Match the liquid surface and falling stream on the 600-wide reference plane. |
| wave, barrel, shore | 28–30 | Moving crest, curling water and retreating foam. Use the short sample lengths when applying the calibrated displacement. |
| headlights | 34 | Pair both lamps with pavement reflections. atur.flashes gives local on/off frame pairs, for example [[9,17],[22,31],[46,54]]. Match the horn. Reposition the lamps in lights on a 1672-wide plane. |
| coffeePour, curryPour | 35, 36 | Set action to the second PNG basename. Match the kettle or ladle silhouette, liquid origin and impact point between plates. The 960-wide serveFood routine handles tilt, stream narrowing, glints, splashes and sauce coverage. |
| steam | 43 | Use the clean plated noodle image. Steam drifts upward without a fork. Adjust the plume centers in noodleSteam. |
| waterfall | 38 | Place the jet at the cliff lip and mist at the impact zone. Extend rushing water through the full shot. |
| sunset | 40 | Lock the camera. The 960 by 540 reference plane has water at y=472. The disc descends behind the horizon, while the halo and water fade to violet. Adjust the sky crop, sun radius and sea boundary together. |
| moonrise | 41 | Start behind the ridge immediately after sunset. The original moon center is (480,246). The sky mask clears the original disc. Update the ridge clipping path, moon source patch, lake strip and reflection together if reframing. |

## Extra movement

Combine fx values from mist, birds, matahari (sun glow), ripple, glow, sweep, sparkle, steam, bayang (shadow), dust, remah (crumbs), getar (a short vibration) and putar (slight rotation). The atur object accepts mistY, air (waterline), steamX and steamY in normalized coordinates. For a gong, combine getar and sweep with a strike at the cut. For an instrument, match the resonant sound to the actual object. Use sweep with atur.sapu set to [centerX,centerY,radiusX,radiusY] for a glint along a curve.

For distinct objects, prepare a background without the moving object plus an isolated transparent PNG in img/. Add a layers array to any shot. Each sprite follows a path, with optional bob, rotation in degrees, scale and opacity. Centers and width are fractions of the frame. Start and stop are fractions of shot duration. The object holds the first and last pose outside this interval.

```json
{"layers":[{"img":"boat","from":[0.22,0.76],"to":[0.64,0.71],"width":0.19,"bob":0.006,"cycles":2,"turn":[-2,1],"scale":0.84,"alpha":[1,1],"start":0,"stop":1,"linear":true}]}
```

For a boat, match the bow to the travel direction, put a wake behind it and keep the waterline steady. For a cloud, reduce opacity and vary travel speed by depth. For people, animals or complex mechanical movement use appropriate footage or rigged animation. A translated cutout will look rigid. For a new effect, add its identifier to the renderer validation list and its drawing function to the scene compositor. Use local t in seconds for physical motion and normalized p for actions that must finish on the last frame.
