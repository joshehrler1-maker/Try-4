# Grand Prix arena wall and bot repair

Baseline: `9d2401473a3b723009b70b52c167bcb6094bca09`. Scope: Skydeck Clash arena; approved art, human steering, track routes, jump physics and item roles retained.

## Confirmed problems

- An end-position-only rail check allowed a boosted kart to cross a thin rail between simulation steps. Reproduced before the fix in `tests/gp-arena-collision.cjs`.
- Kart separation ran after arena collision, allowing one kart to push another into a rail.
- Stadium limits clamped the kart center, leaving body/wheels across the wall.
- Bots could aim through columns, continue aiming for a rooftop launch after falling to the lower deck, or become trapped at barriers as low-speed steering faded. An early test run observed more than 15 seconds of low-speed stalling.
- Straight render interpolation around a barrier corner can pass through its interior despite clear authoritative endpoints.

## Changes

Swept, expanded-rectangle collision checks cover rails and columns, retain tangent sliding, repair embedded starts, and keep a 1.8 m kart footprint inside stadium limits. Collision is rerun after kart separation, and interpolated arena poses are constrained without changing authoritative snapshots. Airborne karts clear rails when above their height.

Bots choose clear obstacle detours, return to the upper-ramp route after a lower-deck landing, align with launch lanes, and use a bounded low-speed escape turn when blocked. Recovery changes only bots. Static floor obstacle lists are cached. Battle protocol namespace advances to `skydeck-wide-v3-` so old/new collision versions do not share a battle room.

## Verification status

Local syntax, collision regressions, three 90-second seeded twelve-bot battles, all eight roof routes/all eight chassis, floor-separated combat, ramp ascents, item geometry and network interpolation passed. The focused browser review, broad twelve-client browser suite and complete workflow also passed; detailed results follow.

Physical Android performance, public internet/NAT conditions and exhaustive manual play remain unverified. Prior software-rendered CI frame rates were poor; this collision fix is not a smoothness certification.

## Verified publication

- Runtime/geometry commit: `96a1232f7f53d72ffbef5dd33b7f2fcde61bbc67`. Browser-fixture correction: `67153a971adeea8ed0f65a107bb29627d9f0af42`.
- Complete workflow [49663793655](https://github.com/joshehrler1-maker/Try-4/actions/runs/49663793655), job 152969265249: **success**, including wall/bot tests, arena browser review, twelve-client multiplayer suite, twelve-circuit cup coverage, simulations, repository checks and Android source compilation. Compilation is not physical-device play testing.
- Browser boosted contact: 30 ticks on the supported northwest rooftop; stopped at x=-105.44985, z=-88.5, y=28 beside rail x=-108, with 1.80015 m clearance. The first fixture incorrectly started outside the roof and fell below the rail; it was corrected to require a supported start and continuous roof height, without changing production collision code.
- Seeded easy/normal/hard battles: all twelve bots reached roofs in every 90-second run; no rail or column penetration detected. Longest continuous speed below 1.5 m/s: 1.90 / 2.57 / 2.02 seconds. These are tested cases, not a guarantee over every possible encounter.
- All 64 chassis/roof transfers still pass; browser verified all eight directed rooftop routes. Ten item views, simultaneous emulated touch controls and private/Quick Match reconnect passed without page errors.
- Pages deployment [49663791507](https://github.com/joshehrler1-maker/Try-4/actions/runs/49663791507): success. Served runtime blob hash `d344be5c8c8e54d464f2afcaac2b16ac084ca9e3` exactly matched local source. Live browser loaded `arena-wall-bots-1` with WebGL healthy.
- Manual live check: Whisker in Glacier climbed to the lower deck, remained behind its outer rail under sustained acceleration, and reversed away. Bots continued scoring during this check. This is one observed route, not exhaustive manual coverage.
- Software WebGL CI samples at 844×390: automatic adaptive 6 fps (p95 350 ms), low 8 fps (p95 250 ms). Still poor and not proof of phone smoothness; comparisons across shared CI runs are not controlled benchmarks.

Rollback baseline remains available in Git history. No paid tools/services or artwork replacements were introduced.
