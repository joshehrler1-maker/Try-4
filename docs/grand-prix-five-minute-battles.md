# Five-minute Skydeck Clash battles

Baseline: `24ca507188c6d88431c8c847884c87547617e420`.

Skydeck Clash now uses a shared 300-second limit for solo and multiplayer, a 5:00 HUD/stadium countdown, updated introduction/menu/help text, and the existing final-ten-second warning. Countdown/grid introductions remain separate. Race laps, item roles and arena collision/AI are unchanged. Battle room namespace advances to v4 to avoid mixing 90-second and five-minute clients.

Local verification passed: duration boundaries (including continuing after 90 seconds), countdown formatting, a complete five-minute twelve-bot simulation, all 64 chassis/roof transfers, floor-separated combat, ramp ascents and finite simulation on all twelve race circuits. Existing three-difficulty collision samples remain 90-second samples and explicitly check that those samples no longer finish the match.

Live deployment and new CI results are pending until actually observed. Physical Android play remains unverified.
