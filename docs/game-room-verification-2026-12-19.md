# Game Room owner review · December 19, 2026

## Confirmed faults and corrections

In Thunder Harbor, Plains Approach, entering fullscreen at 844 × 390 left the joystick and jump button centered at y=493 and y=511. Both were outside the viewport. The revised landscape layout reserves a row for controls and keeps the HUD, canvas and status visible. Exit fullscreen to read the complete instructions. The change applies to landscape viewports up to 600 CSS pixels tall.

![Thunder Harbor before, controls offscreen](harbor-20261219-before.jpg)
![Thunder Harbor candidate with simultaneous joystick and jump](harbor-20261219-after.jpg)

Launch pads overlapped the authored route. At Thunder Harbor stage 1, a center drop intended for the pogo at y=280 landed on the plain deck at y=253. The revised pad at y=185 bounced the character at −590 units/s. The table below records this and the other changes. Base routes, boss logic, art and movement constants are unchanged.

## Coverage by game

World width is measured in game units before the finale. Geometry includes hazards, walls, ceilings and finale structures. Starts passed if the character settled with three hearts and moved upward on jump input. Touch means both joystick and jump pointer events arrived in the opening scene in fullscreen Chromium emulation at 844 × 390 using candidate JS and CSS over the public page. It does not measure the distance traveled.

|Game|Assigned reference|Starts passed|Width|Geometry records|Launches retested|Touch|
|---|---|---:|---:|---:|---:|---|
|Ember Foundry|Super Mario World|18|56650|284|2|Pass|
|Moonlit Library|Mega Man X|6|14517|100|1|Pass|
|Coral Courier|Ecco the Dolphin|6|16364|45|0|Pass|
|Clocktower Relay|Sonic the Hedgehog 2|6|13423|53|1|Pass|
|Seed Garden|Donkey Kong Country 2|6|9985|74|0|Pass|
|Waterfall Climb|Rayman Legends|6|13200|60|0|Pass|
|Lantern Festival|Kirby Super Star|6|13200|58|0|Pass|
|Crystal Polarity|VVVVVV|6|13200|58|0|Pass|
|Stage Beat|Geometry Dash|6|13200|49|0|Pass|
|Quarry Rescue|Bionic Commando|6|13200|83|1|Pass|
|Sunset Wind Sail|Klonoa: Door to Phantomile|6|13200|58|1|Pass|
|Cloud City|Celeste|6|13200|104|2|Pass|
|Thunder Harbor|Shovel Knight|6|13200|63|3|Pass|
|Autumn Trail|Yoshi’s Island|6|11968|60|0|Pass|
|Inverted Observatory|Super Metroid|6|13200|51|0|Pass|
|Bamboo Village|Ori and the Blind Forest|6|13200|74|1|Pass|
|Steamworks|Cuphead|6|19010|52|0|Pass|
|Snow Village|Disney’s Aladdin|6|13200|58|0|Pass|
|Canyon Crossing|Prince of Persia|6|13200|60|0|Pass|
|Submarine Dock|Contra III: The Alien Wars|6|13200|45|0|Pass|
|Neon Circuit|Pizza Tower|6|13200|44|2|Pass|
|Marble Temple|Castlevania: Rondo of Blood|6|13200|64|0|Pass|
|Swamp Ferry|Disney’s DuckTales|6|13200|59|2|Pass|
|Sunflower Flight|Kirby’s Epic Yarn|6|13200|60|0|Pass|
|Starship Cargo|Metal Slug|6|13200|44|0|Pass|

## Placement and reachability

The isolated browser test starts on a nearby surface, holds jump and searches a limited set of horizontal inputs. It requires contact inside the new pad and upward launch velocity. These are local jumps only. Each row uses stage-local coordinates, with stages numbered from 1.

|Game|Stage|Pad|Old x,y|New x,y|Test start x,y|Landing x|
|---|---:|---|---|---|---|---:|
|Ember Foundry|6|lift|1368,215|1368,147|1182.6,254|1379.0|
|Ember Foundry|9|spring|1307,239|1307,162|1141.3,181|1311.2|
|Moonlit Library|3|lift|1280,206|1280,135|1108,142|1307.1|
|Clocktower Relay|4|spring|1054,280|966,263|1112.5,326|1012.1|
|Quarry Rescue|4|lift|1293,206|1293,124|1372.5,189|1372.5|
|Sunset Wind Sail|4|lift|1381,203|1381,119|1285,181|1390.4|
|Cloud City|1|lift|1407,215|1407,138|1174,180|1419.0|
|Cloud City|4|spring|1346,239|1346,152|1153.8,179|1358.2|
|Thunder Harbor|1|pogo|1067,280|1067,185|1002,253|1084.5|
|Thunder Harbor|3|pogo|1054,304|1054,207|846.5,249|1072.4|
|Thunder Harbor|3|pogo|1294,239|1294,161|1122,276|1311.5|
|Bamboo Village|6|lift|1368,213|1368,119|1292.5,185|1399.8|
|Neon Circuit|4|spring|1067,304|975,164|852,231|994.1|
|Neon Circuit|4|spring|1307,239|1307,207|1100,326|1312.0|
|Swamp Ferry|1|pogo|1067,292|992,203|831.5,250|1015.3|
|Swamp Ferry|5|pogo|1346,239|1346,144|1144.3,168|1362.2|

## Evidence and outstanding work

- Replay with Playwright Chromium from the repository root using `node tests/side-scroll-launch-lanes.cjs` and `node tests/side-scroll-route-regression.cjs`. The physics test uses a 120 Hz fixed step, skips visual assets and injects test access into a local response only.
- [Shovel Knight walkthrough index](https://steamcommunity.com/sharedfiles/filedetails/?id=286168678) supports a count of 12 principal stages under the opening + eight Order stages + three tower sections convention. Four map regions include optional encounters. Thunder Harbor currently has six linear chapters. Room scale and full route correspondence remain open. No map coordinates were imported.
- 18 of the 25 games measure 13,200 units. Length alone cannot demonstrate distinct progression. Review the remaining reference counts, branch topology, per-room scale and platform sequences before expansion.
- Physical Android, sustained frame rate, full stage traversal, saves, enemy and artwork uniqueness, visual review of every room, and finale playthroughs remain unverified. Waterfall Climb needs a separate glide-aware landing test. A held jump slows descent and a short drop probe can time out.
- Rollback base 294c651b99a854e505b773eb315cc7037c3b6972. Candidate runtime bffd9218953b4411a6bb25b03e91038855f6f9b5. This review records prepublication tests. Check the deployment run for this commit and compare live bytes separately.
