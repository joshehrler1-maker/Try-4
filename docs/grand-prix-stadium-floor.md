# Stadium and arena floor finish

Rollback baseline: `95165a05246f5e21c7c054f3fbd21ff641f79290`.
Grand Prix Skydeck Clash only; approved arena dimensions, heights, collision, heroes, vehicles, jumps and combat preserved. Original modeled details and cached procedural materials; $0 spent.

Implemented:
- Independent matte charcoal-blue courtyard panel material, thin brass seams and subtle microtexture. Large original brass paw inlay and concentric trim at the center.
- Perimeter drainage grates and recessed light inserts, restrained ramp/landing tire scuffs, column foot collars and underside cross ribs. Decorative surfaces retain collision clearances.
- Separate dark soffit material with service panels and fasteners, explicit downward-facing underside surfaces and fascia returns. Deck-top brushed metal, rubber lanes and hub colors retained.
- Warm audience luminaires, cooler arena grading and architectural ambient shading. Existing vehicle contact shadow treatment extended onto the courtyard; laser floor spots and music-driven roof beams retained. Floor stays matte, without a wet mirror effect.
- Six aisles per stand now align with actual vacant audience slots. Added handrails, deeper tunnel surrounds and four concourse section signs. Audience row groups have staggered reaction speeds; reduced motion freezes poses.
- Scoreboard animation freezes for reduced motion while the score and timer continue to update.

Verification before deployment:
- Syntax checks and existing broad Grand Prix simulation suite.
- Geometry, surface/ramp continuity, rails, falls, eight directional roof transfers and all 64 full-step chassis/jump combinations.
- Twelve-bot 90-second round: all twelve reached roofs. Height-separated pickups, attacks and projectiles; all twelve race circuits smoke simulated.
- Explicit courtyard/soffit material assignments and finite decorative geometry; 240 bounded roof presentation faces remain on rooftops.
- Stadium: 960 fan positions, six true aisle gaps per side, four section identities, 12 downward roof beams plus 20 warm fixtures; reduced-motion and analyser behavior; Canvas light occlusion.
- Network interpolation regression suite.

Live verification, December 15, 2026:
- Final runtime commit `b6902d78866d80644c1eaaf34eeb48829ed29d00`; Pages deployment 49604963725 succeeded.
- Live `assets/gp.js?v=stadium-floor-4` matches Git blob `1af00af84ce3cefe1794a2e4d492b08af87007f4`.
- Cloud Chrome: started Solo Skydeck Clash, observed the new courtyard panel seams, drains, illuminated inserts and aligned seating rails. Drove Up onto the lower deck; dark panelized soffits and support ribs rendered. Renderer health reported `webgl`. No new game-origin errors or warnings for version stadium-floor-4; one old warning from stadium-floor-3 remained in the session log.
- Canvas fallback was observed rendering courtyard, section signs, scoreboards, spectators and dark undersides in stadium-floor-3. Its simplified stadium geometry omits some WebGL handrails and luminaires.
- The central paw inlay was checked as finite shared geometry, but was not individually viewed in this live drive. No physical Android FPS, live multi-device multiplayer or subjective audio review claim.
- Repository workflow 49604966245 was still in its browser step at this evidence checkpoint; no whole-workflow pass is claimed. Local final-source geometry/integration/network/stadium and broad gp-check suites passed.

Broader CI review exposed a prior-polish regression: Canvas called `updateStadiumBoard` while the function lived inside the WebGL closure. Moved the shared painter and its frame state to global renderer scope. A VM regression invokes it without any WebGL globals and verifies reduced-motion timer updates. The earlier polish workflow 49600878108 failed its browser step; that earlier run must not be described as green.


Live rendering correction: sharing `arenaMode` between vertex and fragment stages initially used mismatched default float precision. Intermediate builds left WebGL drawing with error 1282. Both declarations now explicitly use mediump; the live 3D scene renders again. Added a first-draw graphics error guard with a working Canvas fallback and clearer shader link diagnostics. A regression checks matching declarations. Intermediate failed builds are not verified releases.
