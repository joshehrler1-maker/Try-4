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

Local syntax, collision regressions, three 90-second seeded twelve-bot battles, all eight roof routes/all eight chassis, floor-separated combat, ramp ascents, item geometry and network interpolation are being checked before publication. Browser and live deployment results will be appended after actual completion; test additions are not verification by themselves.

Physical Android performance, public internet/NAT conditions and exhaustive manual play remain unverified. Prior software-rendered CI frame rates were poor; this collision fix is not a smoothness certification.
