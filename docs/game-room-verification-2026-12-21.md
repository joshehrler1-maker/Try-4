# Game Room launch and route review · December 21, 2026

Build parent 608fd66f4f9b00d2d54f56c5360058711289575c. Last Game Room rollback db691c55d5c3674a4533547d05dc48ff885569a2. Runtime blob c025f1186677d4028b7ff587d616e39a21fa8811. Compare the [December 19 audit](game-room-verification-2026-12-19.md). No hero or finale definitions changed.

## What changed

- Golden Cloud Ridge had a long spring running through a wall and two steps. The new launch sits above the approach and ends before the wall. Dry Circuit had two springs separated vertically by only 30 pixels. Each now has a separate landing tier.
- Seed Garden guards now patrol beside the center of the launch lane. One narrow branch guard moved to the neighboring floor. Waterfall Climb's final dive shifted past the spring. Lifts in Ember Foundry, Bamboo Village, Marble Temple and Thunder Harbor now clear the lower path.
- Eight adventures have individual canvas inlays for their launch surfaces. These accents use the existing platforms and do not change collision. Screenshots below are instrumented browser views of the specified rooms at 844 × 390, with camera and checkpoint assigned for inspection.

|Scene|Previous|Candidate|
|---|---|---|
|Cloud City 4|![before](cloud-before-1221.jpg)|![after](cloud-after-1221.jpg)|
|Stage Beat 4|![before](beat-before-1221.jpg)|![after](beat-after-1221.jpg)|

## Controlled replay

A fixed jump sequence with Pulse every 31 simulation ticks respawned at world x 12203 in Final Beat on the old build. Two bonus hazards had left a 64-unit landing pocket. Grouping them with neighboring hazards restored space to land and jump again. The new replay reached victory with three hearts, 19 jumps, six stages and no respawns. This proves one route through Stage Beat. Other routes and human timing tolerance need more testing.

## Local browser test coverage

Run node tests/side-scroll-launch-lanes.cjs with Playwright Chromium and node tests/side-scroll-route-regression.cjs. The physics fixture uses the 120 Hz game step, synthetic input and isolated responses without remote artwork or save services. Each launch surface was approached from directly above at four different patrol times with the relevant input. These checks establish activation at the center, not a complete path to every pad. Local jumps start from assigned nearby surfaces. Starts test checkpoint settling, health and jump response.

|Game|Starts|Launch surfaces|Drop checks|Local jumps|
|---|---:|---:|---:|---:|
|Ember Foundry|18|33|132|3|
|Moonlit Library|6|9|36|1|
|Coral Courier|6|0|0|0|
|Clocktower Relay|6|11|44|1|
|Seed Garden|6|27|108|1|
|Waterfall Climb|6|17|68|0|
|Lantern Festival|6|11|44|0|
|Crystal Polarity|6|1|4|0|
|Stage Beat|6|7|28|1|
|Quarry Rescue|6|10|40|1|
|Sunset Wind Sail|6|5|20|1|
|Cloud City|6|21|84|3|
|Thunder Harbor|6|18|72|4|
|Autumn Trail|6|0|0|0|
|Inverted Observatory|6|3|12|0|
|Bamboo Village|6|19|76|2|
|Steamworks|6|0|0|0|
|Snow Village|6|6|24|0|
|Canyon Crossing|6|5|20|0|
|Submarine Dock|6|1|4|0|
|Neon Circuit|6|4|16|2|
|Marble Temple|6|2|8|1|
|Swamp Ferry|6|15|60|2|
|Sunflower Flight|6|10|40|0|
|Starship Cargo|6|4|16|0|

## Reference and remaining scope

[Celeste chapter breakdown](https://teemo.dev/game-design/celeste/systems/chapters-and-collectibles-reference/) distinguishes eight numbered chapters with three route variants each, Farewell and two narrative interludes. Golden Ridge has four checkpoint groups, with wind and guided traversal. [Player guide](https://www.trueachievements.com/a246711/strawberry-medal-achievement) also documents timed cloud jumps. Cloud City still has six linear stages. The new spring corrects local geometry only. The topology, room scale, wind behavior and alternate progression are open. No external maps or assets were imported.

Outstanding work includes the other full playthroughs, all remaining counterpart research, game-specific environment and enemy artwork, end-to-end saves, sustained frame-time measurements and physical phone testing. This report covers prepublication evidence. Check the Pages workflow and compare the public assets with the commit before marking deployment verified.
