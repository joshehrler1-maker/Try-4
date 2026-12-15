# Skydeck Clash stadium art and downward music show

Original Grand Prix battle-arena visual upgrade. Approved racers and vehicle artwork, platform topology, boost-jump routes and multiplayer authority remain.

## Assets and construction

- `assets/gp-stadium/audience-v1.webp`: original eight-pose spectator atlas, four friendly cat designs with seated clapping and standing cheering poses. 1774×887, genuine RGBA transparency, 324,772 bytes.
- `assets/gp-stadium/materials-v1.webp`: original four-material atlas for titanium decks, golden ramp treads, navy upholstered seats, and pearl/indigo architectural panels. 1254×1254, 442,376 bytes.
- `assets/gp-stadium.js`: original stadium geometry, poses, downward light-ray plan and audio-meter logic. Also bundled into the runtime to avoid cached-page dependency mismatches.
- Four stadium stands with five seating tiers each, 640 spectator positions, lit aisles, support columns, concourse fascia, scoreboards, an open-roof canopy and twelve roof projector fixtures.
- Shared spectator atlas is batched in one WebGL crowd draw with animated pose selection and gentle body motion. Canvas uses simpler chair cards and lower crowd density for performance.
- New deck/ramp materials share a four-tile atlas. Existing non-arena hall/hero textures retain their source resolution in a larger packed atlas. Racing floor repeat wrapping is restored when leaving battle mode.

## Lighting behavior

All twelve fixtures hang at the roof and point down. Exact ray intersections stop each beam at the first actual deck, ramp or courtyard floor along its path. Floor glow is height-aware. The show reads the playing music element through one Web Audio source and FFT analyser; bass affects strength, midrange affects spread, and treble adds accent intensity. Animation uses the music playback position. Muting/stopping music leaves ambient static lighting. Reduced motion freezes the crowd and beams and lowers show intensity. Unsupported audio analysis also uses ambient lighting rather than claiming reactive playback.

Music remains on its existing audio element and volume controls. The meter does not create duplicate sources when resumed. It adds no network messages or physics state.

## Tests before publication

Passed JavaScript syntax checks; 640-seat/four-side distribution, generated geometry and material-call checks; audience pose changes and reduced-motion behavior; roof origins above all endpoints; exact downward first-floor intersections across time and spectral levels; silence/static behavior; deterministic FFT band tests, pause/mute/zero-volume behavior and single-source lifecycle checks.

The existing broad `scripts/gp-check.cjs` suite passed locally during this work. Skydeck integration and multiplayer blend tests also passed: 90-second twelve-bot battle, 64 rooftop transfers across eight chassis, all ramp ascents, height-separated weapons and pickups, twelve race-circuit smoke checks, standalone/stale-module recovery and packet-timing continuity.

These are simulation/API tests, not proof of rendered phone FPS or a complete live multiplayer battle. Live art, audio-reactive status and scene inspection remain to be recorded after deployment. Full repository CI is separate and must not be claimed green until observed.

## Art provenance and prompts

Created with the built-in image tool, with no paid API, service or hosting purchase. The crowd prompt specified an original 4-column × 2-row atlas, four distinct friendly feline civilians, clap/cheer pose pairs, feature-film-stylized fur and clothing, and transparent gutters. A cleanup edit preserved all cats and removed backdrop haze to genuine alpha zero. The material prompt specified a 2×2 orthographic atlas of original blue-gray titanium/teal panels, champagne-gold ramp tread, navy/teal upholstery and pearl-white/indigo architectural panels with purple insets. No third-party game maps, logos or assets were copied. The generated source PNGs remain in the working generated-images folder; the validated WebP production copies are committed at the paths above.

Audio implementation reference: https://developer.mozilla.org/en-US/docs/Web/API/AnalyserNode/getByteFrequencyData and https://developer.mozilla.org/en-US/docs/Web/API/AudioContext/createMediaElementSource .

Rollback parent: `3a40b1759086643ba9d297d23e348915a6ad6089`. Page cache version: `stadium-show-1`. Cost: $0.

## Live check and final polish

Initial feature commit `8630e624daf3a18cf99238c1c8135ea2d4328bdb` deployed successfully through GitHub Pages. Cloud Chrome opened the running battle with new golden ramp texture, stadium stands, upholstered seats, generated feline audience and roof beams. The live music-state marker read `reactive`; turning music off changed it to `ambient`, and turning it back on restored `reactive`. No game-origin error/warning was returned in the inspected log. The cloud browser used Canvas fallback, so this does not verify detailed WebGL appearance or physical-phone FPS.

A final Canvas pass segments beams for deck occlusion and hides floor glows behind opaque platforms. Its current-source mock-render test confirms no beam strokes or floor spots are painted through a fully occluding deck and visible lights still draw. Four original branded stadium display panels now complete the previously blank scoreboard faces. The shared packed art texture retains existing hall/hero resolution and uses no additional texture units. Final page version is `stadium-show-2`. Physics, FFT, crowd/motion and snapshot tests passed again; full CI and live multiplayer remain separately unverified.

## Final published evidence

Final visual/runtime commit: `9d350d4413b64c2a37f2eb8cb44070d20cf2da18`. Live page `?arena=stadium-show-2` referenced the expected runtime. Downloaded runtime Git blob: `e6c42bbf5fabebf95c108ff51379defc74c4b4d4`; audience: `4df67fb0bdd2ecea9062ff62312832fd96096bfc`; materials: `15ca3f29e36f12be47c0424143662eaef9f38766`. All matched the tested files. Both live WebP files decoded successfully with expected dimensions; the crowd file retains RGBA transparency. Stadium behavior/occlusion tests passed against the live runtime download.

The final live Canvas scene showed the new material textures, stands, crowd, roof lights and branded displays. Its music marker again read `reactive` and the inspected log contained no game-origin warning/error. Match paused for review. Physical-phone performance and a full live multiplayer battle were not verified.

CI for initial feature commit `8630e624daf3a18cf99238c1c8135ea2d4328bdb` passed its existing Multiplayer browser test and Grand Prix simulation checks, then failed a separate offline Pawcade assertion caused by an older missing versioned cache key. Correction `8c644e8279720a8bc7e767bb29a30bc44615419c` adds the current side-scroller touch-guide runtime key and bumps its public cache version. The actual service-worker handlers were exercised locally and served all twelve current versioned Pawcade asset URLs offline. Full CI after that correction remained pending at this checkpoint; do not describe the complete repository workflow as green.
