# Grand Prix item presentation polish

Rollback baseline: `76f2f18a9177465ed096c75b9dd3a788f32070b7`.
Original modeled/vector Super Paw Heroes art; $0 spent. No driver/vehicle art, item balance, collision, award timing or networking changes.

Implemented:
- Larger floating paw capsules with dark silhouette, segmented metal/light rings, contrasting paw faces and a bright crown. Rotation and bobbing stop for reduced motion.
- Ten distinct original item models and matching vector icons. Pulse rings, Seeker sensors, Rocket nozzle/flame, triple cores, slick pool, shield panels, magnet horseshoe, Nova spikes and Frost crystal provide different silhouettes.
- Short colored projectile trails with decreasing segment sizes. Up to eight nearby shots and six segments per shot; no trails for slicks, low detail or reduced motion. Battle trail height follows the shot's floor.
- Segmented shield frame with an open view of the driver; layered dual boost exhaust, with distinct Turbo/Rocket colors. Existing magnet arcs retained.
- Larger bounded impact crowns and short spark bursts, retaining expanding rings, existing item-specific SFX and no pickup voice. Reduced-motion effects retain the existing subdued path.
- Cached, labeled held-item icons on the action button, color-keyed border and readiness pulse; no per-frame DOM rebuild. Focus outline, accessible labels and smaller-screen/reduced-motion styles.
- Matching capsule/vector projectile rendering in Canvas fallback.

Local checks passed:
- Syntax; ten distinct finite model geometries/icons; bounded directional trails; quiet/detail behavior; all ten item activation roles and combat/reward events.
- Skydeck integration: 12-bot 90-second round, all twelve reached roofs, 64 chassis/jump transfers, ramps, height-separated combat/pickups and twelve racing circuit smoke simulations.
- Stadium/light/FFT/Canvas scoreboard regressions and network interpolation tests.
- Existing broad gp-check simulation suite.
- New item geometry test runs as an early CI step, before the longer multiplayer browser test.

Live verification, December 15, 2026:
- Final runtime commit `cf1e1da18e9c4f2aae2941fdfc0e3e0957ec3be4`; Pages run 49611034798 succeeded.
- Live `assets/gp.js?v=item-polish-2` matches Git blob `266ae2dd1fe915263784bfd55805f0cf7dbbcb78`. Live HTML references that version.
- Cloud Chrome: started Solo Skydeck Clash; the pink Seeker icon/label and ready border rendered without overlapping adjacent driving controls. Drove to the lower deck, clicked Use Seeker, observed 'Seeker activated', the outlined ring/spark effect and an empty held-item button. Renderer stayed WebGL; no item-polish-2 error/warning entries returned.
- New CI item geometry/activation step in run 49611036812 passed. Full workflow was still running its multiplayer browser step at this checkpoint and is not claimed green.
- No physical-phone FPS, live multi-device multiplayer or subjective audio audition. All ten models/roles were tested programmatically; all ten effects, shields/boosts, distant capsule readability and projectile trails were not individually reviewed in live play. A photo-mode look at the current platform did not establish capsule visibility, so capsule live readability remains unverified.
