# Five-minute Skydeck Clash battles

Baseline: `24ca507188c6d88431c8c847884c87547617e420`.

Skydeck Clash now uses a shared 300-second limit for solo and multiplayer, a 5:00 HUD/stadium countdown, updated introduction/menu/help text, and the existing final-ten-second warning. Countdown/grid introductions remain separate. Race laps, item roles and arena collision/AI are unchanged. Battle room namespace advances to v4 and race rooms to v8 to avoid mixing old/new clients, including race-to-battle transitions.

Local verification passed: duration boundaries (including continuing after 90 seconds), countdown formatting, a complete five-minute twelve-bot simulation, all 64 chassis/roof transfers, floor-separated combat, ramp ascents and finite simulation on all twelve race circuits. Existing three-difficulty collision samples remain 90-second samples and explicitly check that those samples no longer finish the match.

Live deployment and focused browser results are recorded below. Physical Android play remains unverified.

## Observed publication and test results

Runtime commits: `23d738c24367843c389eea7d1bc8a015e79cd2cb` and `435b412eeb9d365feec8f61706b57a4ff6843ed0`. Pages run 49667087709 completed successfully. Live runtime blob hash `afbac88a1ffb3fa78e380d401363b6d7ccda5c80` matched local source. The live event card says 5 MINUTES and a started solo battle displayed 5:00; verified in the browser on `arena-five-minutes-2`.

Local tests passed: five-minute boundary/format/label tests, full 300-second twelve-bot simulation, 64 chassis/roof transfers, floor-separated combat, ramp ascents, twelve circuit finite-state checks and network interpolation.

CI run 49667089693 passed duration and three-difficulty collision tests but timed out during Quick Match join on attempt 1, then during private join on attempt 2. Additional join-state diagnostics were added in `abe14be12c81a66eef5838a41d98f73845860acc`. Run 49668095389, job 152984530871, passed the focused arena review (including private/Quick Match connections and recovery) and moved on to its broader multiplayer suite. Its complete workflow result is still pending in this record; do not describe it as a full pass.

A separate live public-signaling check created a private room, but a second cloud-browser tab failed to join with 'Room unavailable or disconnected. Retry or play solo.' Both test sessions were closed. This does not establish the cause or real-phone behavior. Multiplayer joining remains intermittent in observed checks, and a full five-minute two-device internet match has not been verified.
