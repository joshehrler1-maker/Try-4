# Skydeck Clash: 50% wider arena

Scope: Grand Prix battle event only. Original twin-deck layout, approved racers, vehicles and art retained. No paid services used.

## Dimensions

| Horizontal measurement | Before | After |
| --- | ---: | ---: |
| Playable boundary span | 184 | 276 |
| Main deck width / length | 48 | 72 |
| Hub centers | ±48 | ±72 |
| Deck heights | 14 / 28 | 14 / 28 |

X/Z geometry, ramps, aprons, rails, collision, pads, pickups, spawn positions and floor raycasts use the same 1.5 factor. Heights and racer dimensions remain unchanged. The stadium, canopy, roof projectors and scoreboard positions move outward with the arena. Seating expands from 640 to 960 fan positions, with spectator sprites retaining their original size. Mini-map and event preview fit the expanded layout.

Roof launch minimum speed increases from 55 to 82.5, with battle boost cap 84 and matching acceleration. Gravity and launch height stay unchanged. Bot acceleration and route speeds scale to maintain their traversal timing; human normal handling and all race circuits keep existing speed tuning. Battle room namespace changes to `skydeck-wide-v2` to prevent old arena clients joining new geometry; ordinary race rooms retain v7.

## Tests completed before publication

- Geometry: all four hubs and ramp gradients, eight directed rooftop landings, reverse pad rejection, underpasses, rails, ground falls and finite render mesh.
- Full step simulation: repeated 90-second twelve-bot battles, all twelve bots reached rooftops; successful launches, finite poses and arena bounds checked.
- Full physics: 64 rooftop transfers across eight chassis, all landed on a different roof; eight ramp ascents; height-separated pickups, area attacks and projectiles.
- All twelve race circuits initialize and simulate with finite poses.
- Expanded seating, canopy and roof fixtures; 12 downward music-responsive beams intersect the actual floor; reduced-motion/silence behavior and analyser wiring.
- Canvas laser occlusion and network interpolation regression tests.
- Existing `scripts/gp-check.cjs` simulation suite passed.

Live inspection caught exterior city buildings inside the newly expanded arena. Their exclusion envelope now clears the full expanded stadium canopy plus a 32-unit footprint margin; the battle integration suite checks this envelope.

## Deployment evidence

Pending live deployment checks. Physical Android performance and a live multi-device multiplayer session have not been verified in this batch. Repository-wide CI status is tracked separately; local checks above do not imply all site checks passed.

Rollback baseline: `c7d45a7e61cca54e4525bf4291e55fd0659177bd` (runtime blob `e6c42bbf5fabebf95c108ff51379defc74c4b4d4`).
