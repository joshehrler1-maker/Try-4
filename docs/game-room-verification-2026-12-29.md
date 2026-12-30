# Game Room owner review · December 29, 2026

[Game Room](https://joshehrler1-maker.github.io/Try-4/pawcade-side-scroll.html) · [Dec 25 results](game-room-verification-2026-12-25.md) · [Stage coordinates for inspection](route-clearance-2026-12-29.json)

The last live Game Room files matched 2d5435a98ca3ed767ad21f7be312491870553b1f. Restore only pawcade-side-scroll.html and assets/pawcade-side-scroll-no-badges-v2.js from 86fbb59ae7242ed00529be3b8d80a89a32a7459a for rollback. Deployment of this batch is pending at writing.

## What changed

The camera now keeps attached art in the hero’s coordinate system in all 25 games. Six games ease upward on high jumps, including Thunder Harbor and Swamp Ferry. Autumn Trail stage 3 applied horizontal scrolling twice to the boulder. Stage 5 had a bridge extending into the next chapter. Both were corrected. Jump physics, hero designs, regular enemy art and Baron remain unchanged.

The 36 new ledges have individual landing tests from selected nearby positions. Overlapping decks were checked for 64 units of vertical separation against each new ledge. A victory replay may bypass optional platforms.

| Game | Stages and local x starts | Surface design |
|---|---|---|
| Moonlit Library | 2 (910,1120,1365) · 5 (995,1230,1450) · 6 (966,1213) | Book spines on ice, conveyor and current routes |
| Autumn Trail | 1 (815,1024,1201) · 3 (995,1168,1428) · 5 (256,465,691) · 6 (780,1038,1239,1440) | Maple garlands, short rising steps and a high crossing |
| Snow Village | 1 (807,1021,1270) · 3 (925,1184,1389) · 6 (926,1130,1344) | Frost eaves and a slippery final crossing |
| Marble Temple | 1 (785,1104,1339) · 5 (853,1080,1376) | Garnet corbels and staggered stone landings |

### Controlled local screenshots

These views use fixed player and camera positions to isolate rendering changes. They are separate from gameplay replays.

| Scene | Before | After |
|---|---|---|
| Autumn Trail 3, jump above frame | [Previous](high-routes/old29-13-2-540.jpg) | [Revised](high-routes/new29-13-2-540.jpg) |
| Autumn Trail 3, missing boulder | [Previous](high-routes/old29-13-2-541.jpg) | [Revised](high-routes/new29-13-2-541.jpg) |
| Autumn Trail 5, bridge | [Previous](high-routes/old29-13-4-496.jpg) | [Revised](high-routes/new29-13-4-496.jpg) |
| Moonlit Library 2 | [Previous](high-routes/old29-1-1-1080.jpg) | [Revised](high-routes/new29-1-1-1080.jpg) |
| Snow Village 6 | [Previous](high-routes/old29-17-5-1150.jpg) | [Revised](high-routes/new29-17-5-1150.jpg) |
| Marble Temple 5 | [Previous](high-routes/old29-21-4-1080.jpg) | [Revised](high-routes/new29-21-4-1080.jpg) |

## Local coverage

Playwright Chromium checked 25 camera transforms at six heights, 168 checkpoint jumps, 239 launch surfaces at four patrol times, 23 local launches and 17 shooter landings. Tests also covered animation resume guards and game-specific motion cues. Victory means a scripted start-to-win run without respawn. Open means no passing full replay in this suite. Thunder Harbor needs an additional timing test in stage 4.

The scanner counts platform pairs with at least 18 units of shared horizontal span and less than 44 units between tops. It excludes rails, ceilings, ceiling spikes, hazards and starts beyond the finish. Counts include possible seams and intentional passes. They do not measure confirmed bugs. The JSON records stage, local x, each kind and y, then overlap width. Widths below are in game units.

Candidate pairs fell from 245 to 216

| Game | Assigned reference | Stages | Width range | Surfaces | Enemy entries | Pairs before → after | Victory |
|---|---|---:|---:|---:|---:|---:|---|
| Ember Foundry | Super Mario World | 18 | 2390 – 3680 | 282 | 122 | 47 → 47 | Open |
| Moonlit Library | Mega Man X | 6 | 1903 – 3750 | 98 | 53 | 31 → 21 | Yes |
| Coral Courier | Ecco the Dolphin | 6 | 2200 – 3300 | 40 | 37 | 6 → 6 | Yes |
| Clocktower Relay | Sonic the Hedgehog 2 | 6 | 1879 – 2571 | 49 | 30 | 9 → 9 | Open |
| Seed Garden | Donkey Kong Country 2 | 6 | 1050 – 2200 | 65 | 38 | 4 → 4 | Open |
| Waterfall Climb | Rayman Legends | 6 | 2200 – 2200 | 53 | 31 | 15 → 15 | Open |
| Lantern Festival | Kirby Super Star | 6 | 2200 – 2200 | 57 | 43 | 10 → 10 | Open |
| Crystal Polarity | VVVVVV | 6 | 2200 – 2200 | 33 | 15 | 1 → 1 | Open |
| Stage Beat | Geometry Dash | 6 | 2200 – 2200 | 24 | 19 | 1 → 1 | Yes |
| Quarry Rescue | Bionic Commando | 6 | 2200 – 2200 | 42 | 33 | 0 → 0 | Open |
| Sunset Wind Sail | Klonoa: Door to Phantomile | 12 | 2200 – 3050 | 152 | 69 | 10 → 10 | Yes |
| Cloud City | Celeste | 6 | 2200 – 2200 | 96 | 36 | 20 → 20 | Open |
| Thunder Harbor | Shovel Knight | 6 | 2200 – 2200 | 59 | 33 | 5 → 5 | Open |
| Autumn Trail | Yoshi’s Island | 6 | 1238 – 2202 | 60 | 48 | 6 → 1 | Yes |
| Inverted Observatory | Super Metroid | 6 | 2200 – 2200 | 46 | 33 | 7 → 7 | Open |
| Bamboo Village | Ori and the Blind Forest | 6 | 2200 – 2200 | 69 | 32 | 9 → 9 | Yes |
| Steamworks | Cuphead | 6 | 3020 – 3460 | 51 | 45 | 0 → 0 | Yes |
| Snow Village | Disney’s Aladdin | 6 | 2200 – 2200 | 53 | 32 | 12 → 2 | Yes |
| Canyon Crossing | Prince of Persia | 6 | 2200 – 2200 | 48 | 29 | 5 → 5 | Open |
| Submarine Dock | Contra III: The Alien Wars | 6 | 2200 – 2200 | 45 | 53 | 0 → 0 | Yes |
| Neon Circuit | Pizza Tower | 6 | 2200 – 2200 | 43 | 35 | 19 → 19 | Open |
| Marble Temple | Castlevania: Rondo of Blood | 6 | 2200 – 2200 | 60 | 44 | 7 → 3 | Yes |
| Swamp Ferry | Disney’s DuckTales | 6 | 2200 – 2200 | 58 | 34 | 10 → 10 | Yes |
| Sunflower Flight | Kirby’s Epic Yarn | 6 | 2200 – 2200 | 55 | 31 | 11 → 11 | Open |
| Starship Cargo | Metal Slug | 6 | 2200 – 2200 | 46 | 51 | 0 → 0 | Yes |

## Reference checks for this batch

These are design references. The six local chapters in each of these games still differ in extent and structure from the originals.

- Moonlit Library draws on the [Mega Man X manual](https://www.nintendo.com/es-es/games/oms/snes-classic/manuals/mega-man-x/manual.pdf#page=4) and [walkthrough](https://gamefaqs.gamespot.com/snes/588479-mega-man-x/faqs/12768). Opening route, eight selectable areas and fortress progression. Short elevated lines provide alternate firing positions.
- Autumn Trail uses the high recovery routes of [Yoshi’s Island](https://www.videogamemanual.com/snes/Super%20Mario%20World%202%20-%20Yoshi%27s%20Island%20%28USA%29.pdf#page=11). Six worlds of eight main courses give 48 before extras.
- Snow Village takes its staggered ascents from [Aladdin on Genesis](https://www.speedrun.com/aladdin_genesis/guides/im7or), ten stages with platforming and escape sequences.
- Marble Temple uses optional upper paths inspired by the nine numbered stages and alternate branches of [Rondo of Blood](https://castlevaniadungeon.net/games/rondomanual.html).
- Swamp Ferry uses bounce timing inspired by [DuckTales on NES](https://gamefaqs.gamespot.com/nes/587253-disneys-ducktales/faqs/27751), five selectable regions with a return to Transylvania.
- Thunder Harbor references [Shovel of Hope](https://gamerwalkthroughs.com/shovel-knight/) and its [manual](https://www.yachtclubgames.com/blog/shovel-knight-shovel-of-hope-instruction-manual/). The main path includes the Plains, eight knight areas and three Tower stages, with optional areas separate.

## Remaining work

Prioritize the open replays, review flagged pairs in motion and measure counterpart scale and branch structure before extending routes. Further individual scenery, enemy art and encounter reviews remain. Physical phone controls, sustained frame pacing, all optional routes, every character combination and live victories remain unverified. Run node tests/side-scroll-clearance.cjs to regenerate the geometry data and node tests/side-scroll-camera-replay.cjs for this batch’s replays.
