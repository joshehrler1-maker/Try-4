# Game Room owner audit · January 1, 2027

[Play](https://joshehrler1-maker.github.io/Try-4/pawcade-side-scroll.html) · [Previous release](game-room-verification-2026-12-30.md) · [Flagged platform locations](route-clearance-2027-01-01.json)

The pre-release public HTML and script matched [1fe68ff](https://github.com/joshehrler1-maker/Try-4/commit/1fe68ff265ff2f17a62c2f65f9ead421630b389a). To roll back gameplay, restore only pawcade-side-scroll.html and assets/pawcade-side-scroll-no-badges-v2.js from a9034a421b4e571564d20acd2f106820146d6a82. This audit records pre-deployment tests.

## Changes and visual evidence

The new 81 ledges cover 26 stages. They replace generic platform groups, including groups extending past short Seed Garden chapters. Their decorations are drawn by the game. High jumps now raise the camera in all six affected adventures. Acceleration, gravity and jump speed stayed unchanged.

| Game | Stages | What changed | Controlled screenshot location | Previous | Revised |
|---|---|---|---|---|---|
| Clocktower Relay | 1, 2, 3, 5 | Long conveyor runs with turning brass gears and shorter bridge landings | 1 near x1440 | [Before](skyways/old01-3-0-1440.jpg) | [After](skyways/new01-3-0-1440.jpg) |
| Seed Garden | 1, 2, 4, 5, 6 | Hanging seed pods, a launch barrel and short vine steps. A beetle that struck the player over the stage 5 barrel at local x919 was moved toward its right edge. | 2 near x1200 | [Before](skyways/old01-4-1-1200.jpg) | [After](skyways/new01-4-1-1200.jpg) |
| Cloud City | 1, 2, 5, 6 and all six walls | Removed a repeated staircase overlapping existing footing. Added faceted landings and a continuous climbing face. Several enemies still cluster near the first wall. | 1 near x743 | [Before](skyways/old01-11-0-743.jpg) | [After](skyways/new01-11-0-743.jpg) |
| Inverted Observatory | 2, 4, 5, 6 | Orbital instruments mark an upper lift route above the tunnel path. | 4 near x1280 | [Before](skyways/old01-14-3-1280.jpg) | [After](skyways/new01-14-3-1280.jpg) |
| Canyon Crossing | 2, 3, 5, 6 | Staggered sandstone arches above lower collapsing decks. | 3 near x1460 | [Before](skyways/old01-18-2-1460.jpg) | [After](skyways/new01-18-2-1460.jpg) |
| Neon Circuit | 1, 2, 3, 5, 6 | Broad speed lanes with arrows that reverse on the timed escape. | 1 near x1480 | [Before](skyways/old01-20-0-1480.jpg) | [After](skyways/new01-20-0-1480.jpg) |
| Moonlit Library | All six walls | Brass bands and a full-height column replace the stretched wall tile. | 1 near x743 | [Before](skyways/old01-1-0-743.jpg) | [After](skyways/new01-1-0-743.jpg) |

The screenshots use fixed camera and player positions. They do not prove traversal. Artist-approved character sprites and the six existing Baron battles were preserved. Nineteen games still have other final objectives.

## Tests and open work

Local Chromium replayed 21 games from start to victory without respawning. The five new passes were Clocktower Relay, Seed Garden, Cloud City, Inverted Observatory and Neon Circuit, including the timed return. Ember Foundry, Crystal Polarity, Quarry Rescue and Canyon Crossing need full clears. The Canyon replay reached stage 4 before losing its last heart. This does not establish an impossible jump.

The suite checks 177 isolated landings and decoration calls, camera transforms at six heights in all games, 168 checkpoint jumps, 34 individual launch approaches, 243 launch surfaces at four patrol times, and 17 shooter landings. Some overlapping launches were removed. The clearance scan measures at least 18 units of shared span and less than 44 units between tops. The count fell from 176 to 119. Some pairs are intentional, including springs above floors.

### Per-game coverage

Widths use game units. The last column records the previous live release’s 95th percentile frame interval and count of gaps above 50 ms over three seconds per opening at 844 × 390. All 25 openings accepted joystick and Jump events on that build. Physical phones and sustained performance remain unverified.

| Game | Stages | Width range | Surfaces | Enemies | Pairs | Ending | Local clear | Dec 30 ms / stalls |
|---|---:|---:|---:|---:|---:|---|---|---:|
| Ember Foundry | 18 | 2390 – 3680 | 282 | 122 | 47 → 47 | guardian | Open | 33 / 2 |
| Moonlit Library | 6 | 1903 – 3750 | 98 | 53 | 21 → 21 | switch | Yes | 17 / 0 |
| Coral Courier | 6 | 2200 – 3300 | 40 | 37 | 6 → 6 | crystals | Yes | 33 / 0 |
| Clocktower Relay | 6 | 1879 – 2571 | 53 | 30 | 9 → 3 | sprint | Yes | 33 / 0 |
| Seed Garden | 6 | 1050 – 2200 | 70 | 39 | 4 → 0 | summit | Yes | 33 / 1 |
| Waterfall Climb | 6 | 2200 – 2200 | 57 | 31 | 1 → 1 | summit | Yes | 17 / 1 |
| Lantern Festival | 6 | 2200 – 2200 | 59 | 43 | 0 → 0 | switch | Yes | 33 / 1 |
| Crystal Polarity | 6 | 2200 – 2200 | 33 | 15 | 1 → 1 | crystals | Open | 17 / 1 |
| Stage Beat | 6 | 2200 – 2200 | 24 | 19 | 1 → 1 | sprint | Yes | 17 / 0 |
| Quarry Rescue | 6 | 2200 – 2200 | 42 | 33 | 0 → 0 | summit | Open | 33 / 1 |
| Sunset Wind Sail | 12 | 2200 – 3050 | 152 | 69 | 10 → 10 | crystals | Yes | 17 / 0 |
| Cloud City | 6 | 2200 – 2200 | 82 | 36 | 20 → 0 | summit | Yes | 33 / 3 |
| Thunder Harbor | 6 | 2200 – 2200 | 62 | 33 | 0 → 0 | guardian | Yes | 33 / 1 |
| Autumn Trail | 6 | 1238 – 2202 | 60 | 48 | 1 → 1 | switch | Yes | 34 / 2 |
| Inverted Observatory | 6 | 2200 – 2200 | 48 | 33 | 7 → 0 | crystals | Yes | 33 / 0 |
| Bamboo Village | 6 | 2200 – 2200 | 69 | 32 | 9 → 9 | summit | Yes | 17 / 0 |
| Steamworks | 6 | 3020 – 3460 | 51 | 45 | 0 → 0 | guardian | Yes | 33 / 0 |
| Snow Village | 6 | 2200 – 2200 | 53 | 32 | 2 → 2 | switch | Yes | 33 / 0 |
| Canyon Crossing | 6 | 2200 – 2200 | 50 | 29 | 5 → 0 | summit | Open | 33 / 0 |
| Submarine Dock | 6 | 2200 – 2200 | 45 | 53 | 0 → 0 | guardian | Yes | 33 / 2 |
| Neon Circuit | 6 | 2200 – 2200 | 46 | 35 | 19 → 4 | sprint | Yes | 33 / 1 |
| Marble Temple | 6 | 2200 – 2200 | 60 | 44 | 3 → 3 | guardian | Yes | 33 / 0 |
| Swamp Ferry | 6 | 2200 – 2200 | 58 | 34 | 10 → 10 | crystals | Yes | 33 / 2 |
| Sunflower Flight | 6 | 2200 – 2200 | 60 | 31 | 0 → 0 | summit | Yes | 50 / 2 |
| Starship Cargo | 6 | 2200 – 2200 | 46 | 51 | 0 → 0 | guardian | Yes | 33 / 2 |

## Counterpart research

These are design comparisons. The local campaigns have different lengths and routes. No external maps or art were imported.

- [Sonic 2](https://www.soniczone0.com/games/sonic2/stagesandstory/) has zones of differing act counts. A [review](https://gamefaqs.gamespot.com/windows-mobile/988380-sonic-the-hedgehog-2/reviews/177652) counts 11 zones and 20 acts. Clocktower Relay uses parallel speed lanes with wider landings.
- [Donkey Kong Country 2](https://en.wikipedia.org/wiki/Donkey_Kong_Country_2) is listed with eight worlds and 52 levels. [Bramble Blast](https://www.mariowiki.com/Bramble_Blast_%28Donkey_Kong_Country_2%29) illustrates barrel timing. Seed Garden uses its own short vertical transfers.
- [Celeste](https://en.wikipedia.org/wiki/Celeste_%28video_game%29) has eight base chapters and a ninth expansion, with additional challenge variants. Cloud City uses a series of short dash targets and refills within longer scrolling rooms.
- [Super Metroid](https://en.01nintendo.com/metroid/metroid-3/area-database/) has six main Zebes regions connected by rooms. Inverted Observatory retains linear chapters. Matching the number of regions does not establish equivalent connectivity.
- [Prince of Persia on DOS](https://www.retrogames.cz/play_102-DOS.php) uses a twelve-level count in this guide. Canyon Crossing adapts ledge catches and timed footing. Counting conventions for the finale still need review.
- [Pizza Tower](https://en.wikipedia.org/wiki/Pizza_Tower) groups its courses across five floors. Neon Circuit currently has one continuous return run through six stages. Individual escape routes and secret-room counts remain open.

Full reference scale, optional branch coverage, enemy-art uniqueness, lighting and long-session performance still need review. Compare with the [December 30 audit](game-room-verification-2026-12-30.md) before extending any already-tested route.
