# Grand Prix arena polish — final verification

Scope: Skydeck Clash in Pawtopia Grand Prix. This report does not certify the separate 25 side-scrollers.

## Rollback points and deployment

Baseline: 94bf92d16083d9b7f16a8e4b45998eee429b096b.
Implementation commits: 24614fd1b435c7d3b931ff10660100e09e64cffa, 56af300b144abb67faa76987ce3595c9cb5e6fec, and final 08a24376dfe91ff59ff0c1ae4be822d349f3c573.
Live version: arena-polish-5. Pages run [49709187161](https://github.com/joshehrler1-maker/Try-4/actions/runs/49709187161) succeeded; served runtime matched repository blob e7644c69e3eaffa5d90f145d822b68ed7f098cfb. Live browser loaded this version and completed a normal five-minute battle.

## Implemented and checked

| Area | Change | Evidence |
| --- | --- | --- |
| Collision voices | Suppress bump selection and playback; retain collision SFX and item-hit/overtake cheers | Regression checks cover selection, direct playback guard and retained strike cue; no listening certification |
| Chase camera | Continuous deck/ramp/rail/column intersection; safe shoulder/higher orbit, overhead fallback and last-resort shortening; eased clear transitions | Camera distance/clearance tests and reviewed support-column screenshot |
| Ramps and landings | 24 animated chevrons, smoother chassis pitch, suspension compression, landing rings and bounded dust | Geometry/envelope/quiet-mode checks, route browser checks and live landing review |
| Bots | Item-specific range, aim, defensive choices and cooldowns; continuous obstruction checks | Thin support at x=-102,z=-54 regression, three seeded difficulty runs and roof coverage |
| Combat and stadium | Directional hit/block text, reactive crowd and scoreboards; surface rolling sound; existing roof-to-floor music lighting preserved | Browser render checks, unit checks and live arena observation; subjective audio unverified |
| Results | Host hits/blocks/accuracy, per-cast deduplication, quiet-aware victory glow and existing XP podium | Fixture 4 hits/2 blocks/60%, contrast assertion and full live round |
| Performance | Lossless spatial batches, frustum culling, Canvas offscreen rejection and cached camera solids | Triangle/attribute conservation checks; software-renderer measurements below |
| Joining | Three initial attempts, stable ticket, six-second attempt deadline, 30-second overall limit, cleanup of superseded unacknowledged joins; existing active reconnect remains 12 seconds | Forced dropped first handshake, seat preserved at 1, private/quick-match reconnect tests |

Five-minute duration, approved character/art assets, arena width and deck-jump mechanics remain in place. No paid services or asset replacements were used.

## Test results

Final [workflow 49709189242](https://github.com/joshehrler1-maker/Try-4/actions/runs/49709189242), job 153125232226: arena/browser/source/simulation checks completed successfully, including twelve-client multiplayer suite, private race-to-battle, reconnect, floor-separated combat, ten item renders, wall clearance, eight roof transfer directions and trusted three-touch input.

Local checks additionally covered a complete five-minute twelve-bot simulation, 64 chassis/roof transfers, all ramp ascents, twelve circuits and three seeded 90-second difficulty runs. Every difficulty reached all rooftops; longest observed low-speed intervals were approximately 2.25/2.67/2.07 seconds, with no tested rail/column penetration. These are sampled scenarios, not exhaustive proof.

The overall final workflow is **failed**, because its later Android Gradle configuration could not resolve Kotlin 2.2.0 and other Maven dependencies. Android build is not certified by this run. Earlier full workflows 49671011955 and 49707158268 succeeded; they do not substitute for the final run. No dependency/security settings were weakened to hide this failure.

Final warmed 844×390 software WebGL samples: automatic 6 FPS, p95 350 ms (22 samples); low 8 FPS, p95 167 ms (28 samples). These are poor software-renderer results, not proof of smooth Android performance or a controlled speed improvement.

Live final-version browser: normal solo round ran from 5:00 to completion, displayed twelve result rows, Onyx winning with 20 hits/71%, and idle local Whisker with zero hits and accuracy —. Existing +45 XP reward appeared. Local row was visibly readable, with computed foreground rgb(8,23,52) and background rgb(255,226,154).

## Visual defects caught and corrected

Candidate 56af passed automated checks, but manual review of its captures found camera shortening entered the kart and the local report row lacked its gold color variable. Final 08a changed the camera to prefer safe full-distance orbit/lift and supplied the results gold token. Final screenshots were reviewed: kart is outside the camera, a nearby column still occupies part of the foreground, and the local report row is readable.

Before: [camera](evidence/arena-polish-camera-before.jpg), [report](evidence/arena-polish-report-before.jpg).
After: [camera](evidence/arena-polish-camera-after.jpg), [report](evidence/arena-polish-report-after.jpg), [podium](evidence/arena-polish-podium-after.jpg).

Camera fixture: x=-105.5,z=-54,y=0, heading=-π/2. Report and podium screenshots use synthetic QA statistics (4 hits, 2 blocks, 60%); they are not records of a real player's result.

## Remaining unverified areas

Physical Android frame pacing, thermal behavior and touch ergonomics; audible sound balance/voice listening; exhaustive manual camera routes; and final-version two-device public-internet/NAT joining. Local signaling and twelve browser clients passed, but earlier public-signaling join attempts timed out. Bounded retries do not establish universal network compatibility.

This batch is published and website checks are recorded above. Android dependency resolution and real-device/network validation remain open.
