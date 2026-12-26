# Game Room owner review · December 25, 2026

[Prior coverage](game-room-verification-2026-12-22.md) · [All-game audit](game-room-verification-2026-12-21.md) · [Game Room](https://joshehrler1-maker.github.io/Try-4/pawcade-side-scroll.html)

The previous Game Room release was 51f0d9e776d1be876b66a7f54213953e46c884ad. The parent for this batch is 2ebc4b32c32b577977c05770d891bae2f2e8d53a. To roll back the game, restore only pawcade-side-scroll.html and assets/pawcade-side-scroll-no-badges-v2.js from that parent. The review and tests can remain for diagnosis. No paid resources used.

## Placement and play

Set pieces overlapped existing platforms. In Submarine Dock stage 3, an automatic lift at local x 1381 started six units above an existing deck. Starship Cargo stage 3 had adjacent surfaces only nine units apart at x 1117. A hero stands 44 units tall. The replacement routes keep at least 64 units between vertically stacked platform tops where the new decks overlap other platforms horizontally.

| Game and stage | New upper deck starts, local x | Purpose |
|---|---|---|
| Submarine Dock 3 | 738, 927, 1149, 1360 | Climb over the carrier, then cross a lift |
| Submarine Dock 4 | 780, 983, 1200 | Fire down toward the conveyors |
| Starship Cargo 2 | 687, 886, 1110 | Ride two lifts over the convoy |
| Starship Cargo 3 | 903, 1130, 1374 | Jump over the low firing line |
| Starship Cargo 6 | 562, 765, 972, 1172 | Approach the upper hold in four steps |

Controlled local captures use the same camera position with the player outside the frame. The old render is on the left.

| Location | Before | After |
|---|---|---|
| Submarine Dock 3 | ![Overlapping decks](firing-lanes/old19-2.jpg) | ![Raised sonar decks](firing-lanes/new19-2.jpg) |
| Starship Cargo 3 | ![Merged platforms](firing-lanes/old24-2.jpg) | ![Separate catwalk](firing-lanes/new24-2.jpg) |

All three shooters now repeat Fire at the existing cooldown while held. Submarine Dock adds downward diagonal fire. The games use different shot silhouettes, and Steamworks has new brass catwalk shading. The vertical camera boundary keeps jumps visible. Hero, enemy and Baron designs are unchanged.

## Reference scope

- [Cuphead run and gun list](https://cuphead.wiki.gg/wiki/Run_%27n_Gun) covers six courses in three pairs. Steamworks uses six 3020–3460 unit stages with low corridors and higher firing positions. This comparison excludes the separate boss catalog.
- [Contra III overview](https://en.wikipedia.org/wiki/Contra_III%3A_The_Alien_Wars) describes four side-view stages and two overhead stages. Submarine Dock uses six side-view courses of 2200 units. Multi-directional fire is supported. The alternate perspectives remain a topology difference.
- [Metal Slug review](https://gamefaqs.gamespot.com/xboxone/206597-aca-neogeo-metal-slug/reviews/159309) and [walkthrough](https://www.gamesurge.com/strategies/Arcade/Walkthroughs-M/Metal-slug.shtml) inform the six-mission format, climbing and grenade use. Starship Cargo has six 2200 unit stages. Exact reference dimensions, encounter pacing and alternate routes remain unverified.

## Local tests before release

Node syntax and the four scripts below passed with Playwright Chromium where required. The tests exercise original game physics. No maps or external game assets were imported.

| Replay | Stages visited | Physics ticks through victory | Crystals | Hearts left |
|---|---:|---:|---:|---:|
| Steamworks | 6 | 10043 | 22 | 1 |
| Submarine Dock | 6 | 6852 | 22 | 1 |
| Starship Cargo | 6 | 6080 | 16 | 1 |

- tests/side-scroll-shooter-replay.cjs passed all three runs without respawning, defeated the three guardians and resumed final checkpoints separately. It also tested release, repeat and diagonal aim. Seventeen isolated jumps reached the new decks without damage from selected starting positions. These probes do not prove a single continuous upper route.
- tests/side-scroll-flight-replay.cjs passed Sunset Wind Sail, Bamboo Village and Coral Courier.
- tests/side-scroll-launch-lanes.cjs passed Stage Beat, 168 checkpoint jumps, 23 local launches and 239 launch surfaces at four patrol times.
- tests/side-scroll-route-regression.cjs passed static route and animation checks.

Seven games now have full victory replays. The other 18, alternate paths, exact counterpart scales, enemy art review and physical device tests remain open. All three shooter replays finished with one heart. Review difficulty with human input. Verify the published firing-lanes-20261225 build separately against page blob 8e00dc10967438a18d3cf318bff24da3637b3f6e and runtime blob c336674637ef2d1cecf5d140dfb4e082925d3c0b.
