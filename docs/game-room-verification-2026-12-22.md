# Game Room owner review · 22 December 2026

[Previous all-game audit](game-room-verification-2026-12-21.md) · Last Game Room revision 966e52787d5f394bc686a381a642791690de3b39. Repository parent 8c97dc0402a4e5f00ef3c6b4a005f636dea4b47d. For rollback restore just the page and runtime from that parent. Keep unrelated racing changes intact. No paid services.

## Flight routes

On the previous runtime a repeated lift strategy finished Bamboo Village at x 13902 with zero crystals and only the first checkpoint seen. Sunset reached x 13970 without advancing the first checkpoint. Free lift now recharges on landing and the two airlift games constrain the hero to y ≥ 42. Wind Ring and directional Bash remain available. No changes to approved hero or Baron definitions.

The [Klonoa manual](https://www.gamesdatabase.org/Media/SYSTEM/Sony_Playstation/Manual/formated/Klonoa-_Door_to_Phantomile_-_1998_-_Namco_Limited.pdf#page=8) describes six two-part Visions. Sunset preserves the six original saves and adds six original return stages. This uses the main part count and enemy-assisted aerial movement as references. It does not reproduce paired bosses, maps or depth paths. Exact scale, extra content and finale comparisons remain open. The [Ori walkthrough](https://www.trueachievements.com/game/Ori-and-the-Blind-Forest-Definitive-Edition/Walkthrough/3) and [Bash guide](https://www.soloplayguide.com/games/ori-and-the-blind-forest-definitive-edition/complete-guide/07-ginso-tree-and-bash-skill) inform target-based movement. Bamboo's six linear stages still need interconnected area design.

| Sunset stage | Width in world units | Lower decks | Upper decks | Kite hounds |
|---|---:|---:|---:|---:|
| 7 Saffron Viaduct | 2390 | 6 | 7 | 4 |
| 8 Bell Orchard | 2670 | 8 | 7 | 5 |
| 9 Tideglass Locks | 2480 | 6 | 8 | 5 |
| 10 Crosswind Aqueduct | 2890 | 9 | 9 | 6 |
| 11 The Kiteworks | 2540 | 7 | 8 | 6 |
| 12 The Last Sunwheel | 3050 | 10 | 10 | 7 |

New suspended fabric decks, brass rotors and winged hounds are drawn in the runtime. The upper routes award crystals. The lower route provides landing space. The shared catalog retains six original names and the runtime appends the return journey.

Controlled local renders using site assets at 844 × 390, with player and camera positioned for inspection. These are not live playthroughs.

![Stage 7 near the first crossing](wind-saffron.jpg)
![Stage 12 near the middle of the return route](wind-sunwheel.jpg)

## Local evidence

Run each file with Node from the repository root with Playwright Chromium installed. CHROMIUM_PATH can select the browser.

- tests/side-scroll-flight-replay.cjs uses simulated inputs at 120 steps per second. Sunset passed all 12 stages in 14764 ticks with one heart and 66 crystals. Bamboo passed six in 5452 ticks with one heart and 15 crystals. Coral Courier passed six in 8279 ticks with three hearts and three crystals. Each reached victory and resumed its final stage checkpoint separately. Both airlift games rejected a second lift and allowed relaunch after landing.
- tests/side-scroll-launch-lanes.cjs passed 168 checkpoint jumps across 25 games, 23 local launch checks, 239 launch surfaces at four patrol times and the Stage Beat victory replay.
- tests/side-scroll-route-regression.cjs passed route bounds, palette, beat, mobile animation guard and 21 scoped enemy motion checks.

Four games now have opening-to-victory simulations in these suites. The other 21 still need them. This does not establish that every branch is reachable. Coral can skim the surface for much of the route. Review underwater incentives. Recheck the one-heart finishes with human timing, checkpoint transitions, physical touch controls, performance and live Pages build wind-return-20261222. All-game counterpart scale and topology, individual art and complete mobile play remain open.
