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

Live verification pending. No physical Android FPS or live multi-device multiplayer claim.

CI baseline note: workflow 49604966245 completed with failure in its multiplayer browser step. Logs show a 30-second wait timeout at scripts/gp-browser-check.cjs:167, with a room reporting 12 drivers and seat 11 in its diagnostic output. Earlier graphics and Canvas scope errors were separately corrected and verified live. This baseline is not described as whole-repository CI green.
