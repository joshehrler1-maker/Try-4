# Game Room owner review · December 30, 2026

[Play](https://joshehrler1-maker.github.io/Try-4/pawcade-side-scroll.html) · [Previous audit](game-room-verification-2026-12-29.md) · [Coordinates for every flagged pair](route-clearance-2026-12-30.json)

Before editing, both public files matched [dd626c6](https://github.com/joshehrler1-maker/Try-4/commit/dd626c68a52ff570a02bef37e7e2028c8841b18b). Roll back only pawcade-side-scroll.html and assets/pawcade-side-scroll-no-badges-v2.js from 1c0ffa29bfa27067d59b834d933ae0654f1172d9. This document records pre-deployment testing.

## Route and artwork changes

Four games received 60 elevated platforms in 19 stages. Each has six chapters measuring 2,200 game units apiece. Jump constants and checkpoints stayed intact. High jumps now move the camera in Waterfall Climb, Lantern Festival and Sunflower Flight. Thunder Harbor already used that camera.

| Game | Stage numbers | New decks | Gameplay and detail | Example before / after |
|---|---|---:|---|---|
| Waterfall Climb | 1–6 | 19 | Glide across long gaps between fern ledges with falling water. Release Jump to descend, then hold again on the lift. | Stage 1 near x1170 [before](crossings/old30-5-0-1170.jpg) / [after](crossings/new30-5-0-1170.jpg) |
| Lantern Festival | 1, 2, 3, 5 | 12 | Use Float to reach the festival rails. Swaying paper lights mark upper paths above the belts. | Stage 2 near x1250 [before](crossings/old30-6-1-1250.jpg) / [after](crossings/new30-6-1-1250.jpg) |
| Thunder Harbor | 2, 3, 4, 6 | 13 | Copper trusses and ceramic insulators mark the high route. Chain pogo jumps in stages 3 and 6. | Stage 2 near x1200 [before](crossings/old30-12-1-1200.jpg) / [after](crossings/new30-12-1-1200.jpg) |
| Sunflower Flight | 1, 3, 4, 5, 6 | 16 | Glide between stitched landings with sunflower buttons. Stage 4 adds a lift and stage 5 has ice. | Stage 1 near x1250 [before](crossings/old30-23-0-1250.jpg) / [after](crossings/new30-23-0-1250.jpg) |

The previous build returned from the ordinary floor renderer before it drew some custom decorations. The render check now positions the camera at each of the 96 ledges and verifies that the decoration routine runs. See [Moonlit Library 2](crossings/new30-1-1-1080.jpg), [Autumn Trail 5](crossings/new30-13-4-496.jpg), [Snow Village 6](crossings/new30-17-5-1150.jpg) and [Marble Temple 5](crossings/new30-21-4-1080.jpg). Screenshots are controlled local comparisons with fixed camera and player positions.

## Evidence and remaining scope

All four new scripted runs cleared every chapter without respawning. Thunder Harbor finished the five-hit fight with one heart. Waterfall Climb and Sunflower Flight finished with two hearts each, Lantern Festival with one. Other finale types still exist in the source. Preserving existing endings does not establish a Baron battle in every game.

The local suite passed 25 camera checks at six heights, 96 isolated landing and render checks, 168 checkpoint jumps, 29 local launches, 247 launch surfaces at four patrol offsets and 17 shooter landing probes. The launch test now releases the glide while descending and holds Jump again before lift contact. The scan dropped from 216 to 176 pairs sharing at least 18 horizontal units with less than 44 vertical units between tops. Waterfall Climb stage 6 at x370 contains a spring 43 units above the floor. It passed the launch checks. Treat these pairs as review candidates.

### Coverage across 25 games

The last column shows the previous public build’s three-second opening sample in Chromium at 844 × 390. It reports median and 95th percentile animation-frame intervals in milliseconds. Every opening received simultaneous joystick and jump events. These measurements cannot establish physical phone performance or sustained play. Victory refers to one local scripted route in this build.

| Game | Stages | Surfaces | Enemy entries | Flagged pairs | Victory | Dec 29 ms |
|---|---:|---:|---:|---:|---|---:|
| Ember Foundry | 18 | 282 | 122 | 47 | Open | 17 / 17 |
| Moonlit Library | 6 | 98 | 53 | 21 | Yes | 17 / 17 |
| Coral Courier | 6 | 40 | 37 | 6 | Yes | 17 / 17 |
| Clocktower Relay | 6 | 49 | 30 | 9 | Open | 17 / 17 |
| Seed Garden | 6 | 65 | 38 | 4 | Open | 17 / 17 |
| Waterfall Climb | 6 | 57 | 31 | 1 | Yes | 17 / 17 |
| Lantern Festival | 6 | 59 | 43 | 0 | Yes | 17 / 17 |
| Crystal Polarity | 6 | 33 | 15 | 1 | Open | 17 / 17 |
| Stage Beat | 6 | 24 | 19 | 1 | Yes | 17 / 17 |
| Quarry Rescue | 6 | 42 | 33 | 0 | Open | 17 / 17 |
| Sunset Wind Sail | 12 | 152 | 69 | 10 | Yes | 17 / 17 |
| Cloud City | 6 | 96 | 36 | 20 | Open | 17 / 17 |
| Thunder Harbor | 6 | 62 | 33 | 0 | Yes | 17 / 17 |
| Autumn Trail | 6 | 60 | 48 | 1 | Yes | 17 / 17 |
| Inverted Observatory | 6 | 46 | 33 | 7 | Open | 17 / 17 |
| Bamboo Village | 6 | 69 | 32 | 9 | Yes | 17 / 33 |
| Steamworks | 6 | 51 | 45 | 0 | Yes | 17 / 17 |
| Snow Village | 6 | 53 | 32 | 2 | Yes | 17 / 17 |
| Canyon Crossing | 6 | 48 | 29 | 5 | Open | 17 / 17 |
| Submarine Dock | 6 | 45 | 53 | 0 | Yes | 17 / 17 |
| Neon Circuit | 6 | 43 | 35 | 19 | Open | 17 / 17 |
| Marble Temple | 6 | 60 | 44 | 3 | Yes | 17 / 17 |
| Swamp Ferry | 6 | 58 | 34 | 10 | Yes | 17 / 17 |
| Sunflower Flight | 6 | 60 | 31 | 0 | Yes | 17 / 17 |
| Starship Cargo | 6 | 46 | 51 | 0 | Yes | 17 / 17 |

### Reference checks and limits

- [Rayman Legends](https://www.raymanlegends.wiki/en/guide/rayman-legends-walkthrough) groups stages into five regular worlds and a bonus world. [Back to Origins](https://www.raymanpc.com/wiki/en/Back_to_Origins) adds 40 returning levels. The exact total with invaded variants remains open.
- Kirby Super Star uses separate adventures. [Great Cave Offensive](https://wikirby.com/wiki/The_Great_Cave_Offensive) links four areas with an optional tower and a return loop. [Milky Way Wishes](https://wikirby.com/wiki/Milky_Way_Wishes) allows flexible planet order. Lantern Festival still advances linearly.
- [Shovel of Hope](https://gamerwalkthroughs.com/shovel-knight/) has an opening, eight knight areas and three tower stages besides optional routes. [Its manual](https://www.yachtclubgames.com/blog/shovel-knight-shovel-of-hope-instruction-manual/) describes the downward aerial attack.
- Kirby’s Epic Yarn has [50 music collectible stages](https://wikirby.com/wiki/Jukebox). [Dream Land](https://wikirby.com/wiki/Dream_Land_%28Kirby%27s_Epic_Yarn%29) has seven including a boss and two extras.

Exact counterpart distances and branch coverage remain open. Next checks include the nine games without victory replays, all optional paths, individual scenery and enemy artwork, finale coverage, and physical touch testing. Heroes, enemy sprites and existing bosses were unchanged.
