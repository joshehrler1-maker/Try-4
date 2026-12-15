# Skydeck stadium finish pass

Rollback: `31e38f1d66498f13c1d8345a4051802991d66432`.

Grand Prix battle only. Keeps the approved 50% wider layout, heights, collision, racers and vehicles. No paid services or borrowed game assets.

Changes:
- Authored cached panel textures: inset brushed metal, fasteners, subtle wear, gold ramp frames and rubber tread. Seats and wall artwork retained.
- Highlighted fascia returns, recessed-looking grip strips and color-coded roof lanes; decorative geometry does not alter collision.
- Four numbered named hub signs, shared between WebGL and Canvas.
- Eight pulsing arrow sets and eight segmented landing rings on actual neighboring roofs, with bounded geometry and static reduced-motion behavior.
- Soft architectural ambient shading beneath the decks in WebGL; existing vehicle contact shadows and landing VFX retained.
- Entrance pennants, existing lit tunnel portals, animated crowd and live leader/hits/timer scoreboards. Scoreboard updates throttled to two seconds, static when motion is reduced.
- Filtered crowd ambience varies over time and swells briefly on hits/jumps/landings; uses the existing sound bus. Roof-to-floor music analysis and lights retained.

Local verification:
- Syntax check; geometry/ramp/rail/fall tests; 240 presentation faces on roof surfaces, animation/static behavior checked.
- Twelve-bot 90-second simulation, all twelve reached roofs; 64 full-physics jump transfers across eight chassis; ramp ascents, height-separated combat and pickups.
- Twelve racing circuit smoke simulations and existing broad gp-check simulation suite.
- Stadium/crowd/canopy geometry, downcast light raycasts, FFT wiring, silence/reduced motion, Canvas laser occlusion and network interpolation regression tests.

Live verification, December 15, 2026:
- Published commit `7637b503e36b8dd4bcca32f2db46a3b69d5f56ae`; Pages run 49600875804 succeeded.
- Live runtime `assets/gp.js?v=arena-polish-1` matches Git blob `b289483688abe5cae0e95197711dea789abb0d6b`; browser HTML references that version.
- Cloud Chrome: started Solo Skydeck Clash, viewed new gold/rubber ramp and numbered hub sign during startup, then drove Up to the lower deck. WebGL displayed new panel materials, trim, stadium audience and canopy. Inspected a second angle in photo mode. No game-origin errors in the last 100 error entries; extension metadata errors excluded.
- Physics and presentation geometry passed the tests listed above. Roof cue animation, scoreboard text readability at racing distance and the new crowd mix were not individually visually/audibly reviewed in this live drive. Downward music light functionality remains covered by the module regression suite.
- No physical-phone FPS or live multi-device multiplayer verification. New sound mix has not been subjectively auditioned. Repository source/Android workflow 49600878108 was still in progress at this checkpoint; this report does not claim that whole workflow passed.
