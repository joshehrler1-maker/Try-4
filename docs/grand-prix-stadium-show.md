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
