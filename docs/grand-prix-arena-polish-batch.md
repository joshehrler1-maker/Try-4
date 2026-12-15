# Skydeck Clash polish batch

Baseline: `94bf92d16083d9b7f16a8e4b45998eee429b096b`. Five-minute battles, approved characters/artwork, deck dimensions, collision and jump physics retained.

| Area | Implemented changes | Verification at preparation |
| --- | --- | --- |
| Wall voices | Wall/cone bump events excluded at voice selection and playback; collision SFX retained; item-hit cheers retained | Voice policy unit checks pass |
| Camera | Roof/ramp/rail/column clearance in WebGL and Canvas; safe immediate shortening and eased WebGL return | Geometry/unit checks pass; live camera review pending |
| Ramps | 24 moving emissive chevrons; quiet-mode static markers; visually eased chassis pitch at ramp exits | Marker bounds/quiet tests pass; browser review pending |
| Landings | Two expanding floor ripples, bounded dust puffs, body suspension compression; existing touchdown sound preserved | Landing envelope tests and 64 chassis/route transfers pass |
| Bots | Item-specific ranges, aim/obstruction checks, defensive shield use and cooldowns; existing obstacle recovery preserved | Decision tests and three seeded difficulty samples pass |
| Combat | Shield-break label and attacker/direction identification; host measures attack connections and blocks | Multi-target cast/blocked attack/accuracy checks pass |
| Stadium | Hit/jump/landing crowd reactions and event-responsive scoreboards, with roof lasers still driven by music | Pulse and scoreboard tests pass |
| Sound | Distinct metal/ramp versus courtyard rolling noise with restrained gains and existing independent controls | Source/logic checked; audible listening pass pending |
| Results | Hits, blocks and bounded attack accuracy per driver, reward/podium preservation and quiet-mode-aware victory glow | Statistics unit checks pass; browser table review pending |
| Performance | Lossless spatial batching/frustum culling of arena geometry; Canvas offscreen-face rejection; cached camera solids | Triangle/attribute conservation tests pass; device FPS unverified |
| Joining | Up to three initial handshake attempts, stable ticket, six-second attempt deadlines and thirty-second overall limit; active recovery keeps twelve-second deadline | Deterministic dropped-handshake browser case added; pending execution |

Local simulation checks passed for a complete five-minute twelve-bot battle, all 64 chassis/rooftop transfers, floor-separated combat and ramp ascents. Existing three-difficulty collision runs still reach all roofs with no tested rail/column penetration and no prolonged low-speed stalls. Results do not establish all possible encounters, real Android smoothness, public NAT reliability or audible sound balance.

Browser, deployment and live observations will be appended only after execution. No paid services or artwork replacement were used.

Additional regression: a ground-level support at x=-102,z=-54 fell between sampled bot aim checks. Added a failing test, then replaced sampled checks with continuous geometry intersection. Camera lens scaling now keeps the kart readable when the chase camera shortens. Rendered camera/report/podium review fixtures were added to CI output. These follow-up changes still require their own browser run.
