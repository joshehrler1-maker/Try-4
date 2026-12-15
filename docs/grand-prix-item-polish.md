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

Live checks pending. No claim of physical-phone FPS, live multi-device multiplayer, all ten effects visually reviewed, or subjective audio audition. Broader CI was previously failing a multiplayer wait timeout and is not presumed green.
