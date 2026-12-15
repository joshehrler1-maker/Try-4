# Double-decker architectural polish

Rollback baseline: `811d6e840e8cac139266f11e3da4dd25aec35ef9`.
Scope: Grand Prix Skydeck Clash only. Approved wider layout, deck heights, hero/vehicle art, collision and jump physics preserved; original modeled decoration and sign art, $0 spent.

Changes:
- Sloped chamfer highlight strips, recessed-looking color-keyed fascia panels and column connection collars within the existing column footprint.
- Built-up underside beams, cable trays and restrained warm service-light inserts. Shared architectural face normals are computed from geometry for better directional shading.
- Continuous matte rubber ramp lanes with thin brass borders and slope-correct directional arrows; existing gold ramp surrounds retained.
- Eight launch pads gain sculpted side flanges, flush enamel rims and pulsing energy strips. Tall housings stay outside a central lane at least 14.4 world units wide; collision is unchanged.
- Four original paw emblems: Tidal wave, Twilight crescent, Sunburst rays and Roselight petals, paired with numbered signs and explicit lower/rooftop labels.
- Existing panel wear, turn/approach scuffs, roof landing rings, music-responsive downward lasers, stadium and courtyard finish retained.

Local verification:
- Syntax and geometry checks: ramps, rails, underpasses, falls, all eight directed jump transfers, finite/unit architectural normals, launch housing clearance and 256 bounded animated presentation faces. Reduced motion freezes pulse geometry.
- Full physics: twelve-bot 90-second battle, all twelve reached roofs; 64 rooftop transfers across eight chassis; all four hubs' ramp ascents; height-separated pickups, blasts and bullets; twelve race circuit smoke runs.
- Stadium analyser, beam intersections, aisle clearance, shared Canvas scoreboard scope, matched shader precision and network interpolation regression tests.
- Existing broad gp-check simulation suite.

Live verification, December 15, 2026:
- Published runtime commit `215624319ba545787cb8645d5c67680989cdc7f0`. Pages deployment run 49608363508 succeeded.
- Live `assets/gp.js?v=deck-finish-1` exactly matches Git blob `1489ad574c095fcabfb71f71b8d22979cda9a795`; live browser HTML references that query version.
- Cloud Chrome: started Solo Skydeck Clash, inspected the continuous dark grip lane and brass/gold surround, drove to the lower deck, and observed reinforced column bands and underside detail. Renderer status remained `webgl`; no deck-finish-1 error/warning entries were returned. Paused at a lower-deck guardrail for review.
- All four hubs and eight launch routes are covered by the geometry/physics tests. This live drive did not individually inspect every rooftop casing or all four emblem signs; those visual areas remain unverified in live play.
- No physical Android FPS or live multi-device multiplayer claim. Full repository CI is not claimed green.

CI baseline note: workflow 49604966245 completed with failure in its multiplayer browser step. Logs show a 30-second wait timeout at scripts/gp-browser-check.cjs:167, with a room reporting 12 drivers and seat 11 in its diagnostic output. Earlier graphics and Canvas scope errors were separately corrected and verified live. This baseline is not described as whole-repository CI green.
