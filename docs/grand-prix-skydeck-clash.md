# Skydeck Clash battle arena

This is Grand Prix battle mode, separate from the Pawtopia pet Battle Arena.

## Design

Original Super Paw Heroes arena inspired by stacked-platform battle play, rather than a reproduction of Nintendo's map or assets. Four color-coded hubs sit around a shared courtyard. Each hub has a lower deck at 14 m, a rooftop at 28 m, two access ramps, and turning aprons for heavy chassis. Eight directional rooftop pads connect neighboring hubs. Launches use actual kart velocity and gravity, not a teleport or guided path. Players can steer during flight and can miss if they turn away. The jump tests exercise straight approaches.

Built original mesh artwork: tiled metal decks, contrasting golden ramps, illuminated rails, column supports, paw crests and launch chevrons. Existing approved racers, vehicles, audio and surrounding stadium artwork remain. A simpler Canvas renderer includes deck faces, supports and rails. Shared geometry drives floor sampling, jump landings, ramp access, cover and pickup heights. Combat and kart separation distinguish floors. Bots navigate the ramps and periodically transfer between rooftops.

Battle networking uses a separate Skydeck room namespace to avoid mixing old flat-arena clients with the new height-aware simulation. Racing rooms keep their previous namespace. Full multiplayer connection/play was not verified for this arena.

## Verified tests

Run from repository root:

- `node --check assets/gp.js`
- `node --check assets/gp-battle-decks.js`
- `node tests/gp-skydeck-geometry.cjs`
- `node tests/gp-skydeck-integration.cjs`
- `node tests/gp-network-blend.cjs assets/gp.js`

Results before initial publish and after Canvas improvements: all passed. The current-source integration harness evaluates the real pre-DOM simulation code. It covers a full 90-second twelve-bot battle, all 64 straight rooftop transfer combinations (eight directions × eight chassis), height-specific pickups, blasts and projectiles, all eight ramp ascents, and short initialization/simulation checks for twelve race circuits. The simulation is not a rendered twelve-player load test or a phone FPS measurement. Random item outcomes can vary; assertions cover safe bounds, rooftop access and successful transfers rather than fixed scores.

## Live evidence and limits

Initial arena commit: `86c67ce15e730a2384985bdd56381d6fac0a1db5`. Rollback parent: `a833d905b6a17eefc19cd2d3f98277dc06d8f458`. All dependent files were published atomically with an expected-head lease.

GitHub Pages deployment workflow for the initial commit completed successfully. Downloaded versioned runtime/module byte hashes matched the local tested files. Cloud Chrome showed the new event card, four-hub map, instructions and running Skydeck Clash battle HUD. Gas pedal interaction changed displayed speed. Browser DOM showed the detailed WebGL canvas hidden, so the observed live scene used Canvas fallback. No game-origin error was returned by the inspected warning/error log. The fallback observation revealed missing supports/rails; these were then added and the physics tests re-run.

Detailed WebGL appearance, a physical phone, simultaneous touch controls, a completed live multiplayer match, sustained frame rate, and human traversal of every rooftop were not verified. No claim of film-quality or universal smoothness is made. The preceding session's second-client connection timeout remains unresolved.

Reference reviewed: Nintendo Mario Kart 64 instruction booklet https://www.nintendo.com/eu/media/downloads/games_8/emanuals/nintendo_8/Manual_Nintendo64_MarioKart64_EN.pdf . The arena uses original dimensions, hub topology, launch routes and artwork. No proprietary map or asset was copied. Cost: $0.

## Follow-up verification

The broad existing `scripts/gp-check.cjs` simulation suite also passed locally after loading the shared battle module. Initial CI found its browser test server did not serve the new module, producing `GPBattleDecks is not defined`; the fixture allowlist and Node simulation setup were corrected. The new geometry, integration and snapshot tests are now included in the public CI workflow. A green full workflow is not yet claimed.

Published polish `6ecece8169c6f1ac6e39dfe00a4cd4d088410545` added visible Canvas support columns/rails. Live version `skydeck-2` runtime/module hashes matched the tested local files and the event was reopened in cloud Chrome. A later small correction uses face normals to distinguish ramp tops from undersides, and staggers spawn rows so another kart does not obscure the starting ramp. All Skydeck physics and snapshot tests passed again after those changes. The final cache version is `skydeck-3`; verify its live bytes and scene before treating that final visual polish as deployed.

## Cache compatibility

A live check briefly received Skydeck-3 HTML with the preceding cached asset bytes. Geometry checks correctly rejected the older helper's missing face-normal API. The runtime now bundles a version-checked copy of the arena helper and recovers when cached HTML omits the helper or provides an older version. Standalone-runtime and stale-module regression cases pass. The page now needs only the runtime script; the separate module remains as the pure simulation/test source. Final page cache version: `skydeck-4`. Do not treat a successful check of an older cached response as final deployment verification.

## Final live verification

Final runtime commit: `7666c08001051a818ef10f51426cd37d55708020`. GitHub Pages deployment completed successfully. Live `gp.js?v=skydeck-4` matched Git blob `3bc6881ad8fa85b8d5cbe59d2ec04ed604253586`; HTML referenced that version and required no separate helper script. The standalone/stale-module, 90-second battle, 64 transfers, weapon/pickup height, eight ramp ascent, twelve-circuit smoke, and snapshot smoothing tests all passed against the downloaded live runtime. The broad existing `scripts/gp-check.cjs` suite passed again against the final local runtime.

Cloud Chrome opened the final event and live playfield, showing the golden starting ramp, support columns, rails, staggered starting karts, new map, battle name and controls. The inspected log returned no game-origin warning/error; extension messages were excluded. The test match was paused for review. These observations verify the Canvas fallback launch scene, not detailed WebGL appearance, a physical phone, or a full live multiplayer match. Full source/Android CI was still pending at this checkpoint; no green workflow claim is made.
