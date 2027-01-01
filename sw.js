/* Static public content only. Never cache accounts, money, or private operations. */
'use strict';
const CACHE = 'try4-public-crossings-20261231';
const FILES = ['crystal-professional.js','crystal-professional.css','face-review.js','assets/super-paw-rig.js','assets/whisker-luna-master.webp','assets/heroes-master.json','hero-models.html','approved-voices.js','voice-test.html','index.html','studio.html','studio.css','studio.js?v=creative-workspace-1','core.js','3d-games.html','super-paw-3d.html','cross-platform.css','cross-platform.js','app.js','manifest.webmanifest','app-icon.svg','offline.html','readiness.html','readiness.js','release-policy.json','super-paw-heroes.png','super-paw-wallpaper.png'];
FILES.push("pawtopia-battle-art-gallery.html","assets/pawtopia-battle-art-gallery.css","assets/pawtopia-battle-art-gallery.css?v=fighter-designs-1",
  "assets/pawtopia-battle-art-gallery.js","assets/pawtopia-fighter-showcase.js?v=1");
FILES.push("assets/pawtopia-cat-flow.css");
FILES.push("assets/pawtopia-upgrade-points.js","assets/pawtopia-save.js");
FILES.push("pawtopia-battle-arena.html","assets/pawtopia-battle-arena.css","assets/pawtopia-battle-data.js","assets/pawtopia-battle-engine.js","assets/pawtopia-battle-character-art.js","assets/pawtopia-battle-foe-art.js","assets/pawtopia-battle-watch.js","assets/pawtopia-battle-cinematics.js","assets/pawtopia-battle-arena.js");
FILES.push("pawtopia-scout-trails.html","assets/pawtopia-scout-trails.css","assets/pawtopia-scout.js","assets/pawtopia-scout-trails.js");
FILES.push("pawtopia-companions.html","pawtopia-arcade.html","crystal-regions/blue-tech-mines.html","crystal-regions/brown-earth-quarries.html","crystal-regions/cyan-frost-caverns.html","crystal-regions/green-life-groves.html","crystal-regions/indigo-shadow-tunnels.html","crystal-regions/orange-volcanic-depths.html","crystal-regions/pink-harmony-grotto.html","crystal-regions/purple-mystic-halls.html","crystal-regions/red-flame-caves.html","crystal-regions/yellow-light-ruins.html","assets/pawtopia-scenes.css","assets/scenes/pawtopia.webp","assets/scenes/cottage.webp","assets/scenes/arcade.webp","assets/scenes/catacombs.webp","assets/scenes/red-flame-caves.webp","assets/scenes/purple-mystic-halls.webp","assets/scenes/blue-tech-mines.webp","assets/scenes/green-life-groves.webp","assets/scenes/orange-volcanic-depths.webp","assets/scenes/cyan-frost-caverns.webp","assets/scenes/indigo-shadow-tunnels.webp","assets/scenes/yellow-light-ruins.webp","assets/scenes/pink-harmony-grotto.webp","assets/scenes/brown-earth-quarries.webp","assets/whisker-luna-master.png","assets/pawtopia-atlas.css","assets/crystal-regions.css","assets/pawtopia-save.js","assets/pawtopia-pet-bond.js","assets/companion-cottage.css","assets/companion-cottage.js");
FILES.push('enemy-3d-prototype.html','assets/animation/enemy-3d-prototype-v1.js?v=3d-ten-polished-12b6180','enemy-motion-lab.html');
FILES.push("pawtopia-town.html","assets/pawtopia-town.js","assets/pawtopia-town.css","assets/pawtopia-town.css?v=20261201");
FILES.push("assets/scenes/town-market.webp","assets/scenes/town-bank.webp","assets/scenes/town-well.webp","assets/scenes/town-trading.webp","assets/scenes/town-arena.webp","assets/scenes/town-gazette.webp");
FILES.push("assets/pawcade-visuals.css","assets/scenes/pawcade-flame.webp","assets/scenes/pawcade-mystic.webp");
FILES.push("assets/scenes/town-shop-map.webp");
FILES.push("assets/pawtopia-explore.css","assets/scenes/games-world-map.webp","assets/scenes/cottage-world-map.webp","assets/scenes/crystal-world-map.webp");
FILES.push(...['maine-coon','siamese','bengal','british-shorthair','ragdoll','sphynx'].map(breed => 'assets/scenes/adopt-' + breed + '.webp'));
FILES.push("assets/scenes/adopt-catalog-1.webp","assets/scenes/adopt-catalog-2.webp");
FILES.push("assets/pawtopia-home.css","assets/pawtopia-home.css?v=20261201","assets/pawtopia-hub.css","assets/pawtopia-hub.js","assets/pawtopia-storybook.css","assets/pawtopia-adventure-map.svg","assets/pawtopia-world-shell.css");
FILES.push("guest-arcade.html","assets/guest-arcade.js","assets/guest-arcade-catalog.json");
FILES.push("guest-3d-arcade.html","assets/guest-3d-arcade.js","assets/guest-3d-catalog.json");
FILES.push("pawcade-collection.html","assets/pawcade-collection.js","assets/pawcade-collection.css");
FILES.push("assets/pawcade-directory.css");
FILES.push("pawcade-side-scroll.html","assets/pawcade-side-scroll.js","assets/pawcade-side-scroll.js?v=landing-edges","assets/pawcade-side-scroll.css","assets/pawcade-side-directory.css","assets/scenes/side-scroll-worlds.webp");
FILES.push(
  'assets/platform-worlds.js?v=harbor-finale-e803531',
  'assets/animation/late-world-enemy-rigs-v1.js?v=material-late-hit-caf0ee32',
  'assets/animation/mid-world-enemy-rigs-v1.js?v=material-mid-3af5a101',
  'assets/animation/cloud-trail-enemy-rigs-v1.js?v=material-cloud-44c92967',
  'assets/animation/five-world-enemy-rigs-v1.js?v=material-five-9cc2586d',
  'assets/animation/origin-world-enemy-rigs-v1.js?v=material-origin-017babeb',
  'assets/pawcade-side-scroll-no-badges-v2.js?v=approved-opening-art-batch1',
  'assets/pawcade-side-scroll-no-badges-v2.js?v=steamworks-parry-range',
  'assets/pawcade-side-scroll-no-badges-v2.js?v=swept-hostile-rounds-20261120',
  'assets/pawcade-side-scroll-no-badges-v2.js?v=walljump-grace-20261130',
  'assets/pawcade-side-scroll.css?v=landscape-controls-68386cd',
  'assets/platform-worlds.js', 'assets/game-fullscreen.css', 'assets/game-fullscreen.js',
  'assets/touch-joystick.css', 'assets/touch-joystick.js', 'assets/touch-joystick.js?v=pointer-stability-v1', 'assets/whisker-luna-master.webp',
  'assets/touch-joystick.js?v=visibility-reset-20261129',
  ...['levels','sprites','enemies','heroes','terrain','stage-props','combat','landmarks','guardians']
    .map(name => 'assets/scenes/platform-' + name + '.webp')
);
// Game-specific Stage 1 illustrated landmarks. Keep each path separate so
// a player returning offline sees the same scene instead of a missing asset.
FILES.push(
  'assets/scenes/ember-foundry/cold-intake-beacon.svg',
  'assets/scenes/moonlit-library/atlas-lectern.svg',
  'assets/scenes/coral-courier/pearl-vent.svg',
  'assets/scenes/clocktower-relay/sunrise-gear.svg',
  'assets/scenes/seed-garden/seed-lantern.svg',
  'assets/scenes/waterfall-climb/spray-bridge-icefall.svg',
  'assets/scenes/lantern-festival/parade-gate-lantern.svg',
  'assets/scenes/crystal-polarity/inverted-intake-core.svg',
  'assets/scenes/stage-beat/sound-check-resonator.svg',
  'assets/scenes/quarry-rescue/lift-house-winch.svg',
  'assets/scenes/sunset-wind-sail/sunset-pier-wind-sock.svg',
  'assets/scenes/cloud-city/cloud-ferry-beacon.svg',
  'assets/scenes/thunder-harbor/breakwater-lightning-rod.svg',
  'assets/scenes/autumn-trail/feather-trail-marker.svg',
  'assets/scenes/inverted-observatory/lower-dome-star-lens.svg',
  'assets/scenes/bamboo-village/bamboo-gate-lantern.svg',
  'assets/scenes/steamworks/intake-valve-pressure-console.svg',
  'assets/scenes/snow-village/hearth-trail-ember-marker.svg',
  'assets/scenes/canyon-crossing/rope-bridge-winch.svg',
  'assets/scenes/submarine-dock/street-insertion-comms-post.svg',
  'assets/scenes/neon-circuit/lobby-sprint-photofinish-gate.svg',
  'assets/scenes/marble-temple/ruined-village-moon-seal.svg',
  'assets/scenes/swamp-ferry/jungle-relics-firefly-ferry-post.svg',
  'assets/scenes/sunflower-flight/grass-patch-pollen-vane.svg',
  'assets/scenes/starship-cargo/outpost-landing-rescue-pod-panel.svg',
  'assets/scenes/neon-circuit/dungeon-heat-overdrive-coil.svg',
  'assets/scenes/marble-temple/moon-gate-key-relief.svg',
  'assets/scenes/swamp-ferry/haunted-manor-ghost-ferry-lamp.svg',
  'assets/scenes/sunflower-flight/stitched-desert-thread-spool.svg',
  'assets/scenes/starship-cargo/mountain-convoy-supply-uplink.svg',
  'assets/scenes/neon-circuit/western-run-turbo-road-sign.svg',
  'assets/scenes/marble-temple/marble-chapel-moon-window.svg',
  'assets/scenes/swamp-ferry/gem-mines-crystal-winch.svg',
  'assets/scenes/sunflower-flight/threaded-treats-ribbon-wheel.svg',
  'assets/scenes/starship-cargo/river-crossing-coolant-valve.svg',
  'assets/scenes/neon-circuit/haunted-circuit-ghost-mirror.svg',
  'assets/scenes/marble-temple/inner-halls-balance-pendulum.svg',
  'assets/scenes/swamp-ferry/snowbound-pass-ice-ferry-marker.svg',
  'assets/scenes/sunflower-flight/felt-ocean-petal-buoy.svg',
  'assets/scenes/starship-cargo/city-siege-defense-repeater.svg',
  'assets/scenes/neon-circuit/factory-dash-power-lane-meter.svg',
  'assets/scenes/marble-temple/phantom-ship-moon-lantern.svg',
  'assets/scenes/swamp-ferry/moon-outpost-firefly-signal.svg',
  'assets/scenes/sunflower-flight/snowy-seams-warmth-stitch.svg',
  'assets/scenes/starship-cargo/factory-assault-safety-keypad.svg',
  'assets/scenes/neon-circuit/tower-reset-finish-clock.svg',
  'assets/scenes/marble-temple/silver-gallery-moon-key-throne.svg',
  'assets/scenes/swamp-ferry/return-to-manor-ferry-lighthouse.svg',
  'assets/scenes/sunflower-flight/patchwork-orbit-final-bloom.svg',
  'assets/scenes/starship-cargo/cargo-stronghold-rescue-pod-launch.svg'
);
// Film-style dimensional stage props; every source path is unique to its game and stage.
FILES.push(
  'assets/scenes/ember-foundry/stage-03-cinder-hills-spring.svg',
  'assets/scenes/ember-foundry/stage-04-suspended-bridges-bridge.svg',
  'assets/scenes/moonlit-library/stage-03-airship-platforms-lifts.svg',
  'assets/scenes/moonlit-library/stage-04-generator-blackout-dodge.svg',
  'assets/scenes/coral-courier/stage-03-undercaves-kelp.svg',
  'assets/scenes/coral-courier/stage-04-thermal-vents-dodge.svg',
  'assets/scenes/clocktower-relay/stage-03-sunken-ruins-bridge.svg',
  'assets/scenes/clocktower-relay/stage-04-pinball-hall-spring.svg',
  'assets/scenes/seed-garden/stage-03-sunset-galley-barrels.svg',
  'assets/scenes/seed-garden/stage-04-flooded-locker-current.svg'
);
// Stages 2/3 of adventures 6–10, each separate original local SVG art.
FILES.push(
  'assets/scenes/waterfall-climb/stage-02-castle-banquet-lifts.svg',
  'assets/scenes/waterfall-climb/stage-03-ocean-laboratory-current.svg',
  'assets/scenes/lantern-festival/stage-02-footrace-ridge-speed.svg',
  'assets/scenes/lantern-festival/stage-03-cavern-treasure-blocks.svg',
  'assets/scenes/crystal-polarity/stage-02-laboratory-shaft-ceiling.svg',
  'assets/scenes/crystal-polarity/stage-03-warp-grid-bridge.svg',
  'assets/scenes/stage-beat/stage-02-backbeat-blocks-steps.svg',
  'assets/scenes/stage-beat/stage-03-polarity-pulse-spikes.svg',
  'assets/scenes/quarry-rescue/stage-02-industrial-base-turrets.svg',
  'assets/scenes/quarry-rescue/stage-03-canopy-wires-cable.svg'
);
// Original 2.5D stage environment art — only one game owns each path.
FILES.push(
  'assets/scenes/sunset-wind-sail/stage-02-tree-village-glide.svg',
  'assets/scenes/sunset-wind-sail/stage-03-sunken-palace-ring.svg',
  'assets/scenes/cloud-city/stage-02-dream-passage-dash.svg',
  'assets/scenes/cloud-city/stage-03-storm-lodge-traps.svg',
  'assets/scenes/thunder-harbor/stage-02-sunken-treasure-bridge.svg',
  'assets/scenes/thunder-harbor/stage-03-lava-yard-pogo.svg',
  'assets/scenes/autumn-trail/stage-02-falling-rock-ravine-traps.svg',
  'assets/scenes/autumn-trail/stage-03-roundstone-cave-steps.svg',
  'assets/scenes/inverted-observatory/stage-02-burrow-network-crawl.svg',
  'assets/scenes/inverted-observatory/stage-03-thermal-galleries-traps.svg'
);
// Ten original, small, stage-only assets for adventures 16–20.
FILES.push(
  'assets/scenes/bamboo-village/stage-02-water-vein-bash.svg',
  'assets/scenes/bamboo-village/stage-03-flood-escape-tower.svg',
  'assets/scenes/steamworks/stage-02-boiler-frogs-dodge.svg',
  'assets/scenes/steamworks/stage-03-garden-machinery-dodge.svg',
  'assets/scenes/snow-village/stage-02-palace-dungeon-traps.svg',
  'assets/scenes/snow-village/stage-03-cave-approach-bridge.svg',
  'assets/scenes/canyon-crossing/stage-02-guard-corridor-steps.svg',
  'assets/scenes/canyon-crossing/stage-03-collapsing-hall-bridge.svg',
  'assets/scenes/submarine-dock/stage-02-perimeter-sweep-dodge.svg',
  'assets/scenes/submarine-dock/stage-03-carrier-climb-tower.svg'
);
// Ten original independently placed stage-4/5 film-look props (games 6–10).
FILES.push(
  'assets/scenes/waterfall-climb/stage-04-warrior-ridge-tower.svg',
  'assets/scenes/waterfall-climb/stage-05-dark-summit-ice.svg',
  'assets/scenes/lantern-festival/stage-04-airship-revenge-turrets.svg',
  'assets/scenes/lantern-festival/stage-05-starlight-world-glide.svg',
  'assets/scenes/crystal-polarity/stage-04-intermission-rails-ceiling.svg',
  'assets/scenes/crystal-polarity/stage-05-tower-interior-tower.svg',
  'assets/scenes/stage-beat/stage-04-dry-circuit-spring.svg',
  'assets/scenes/stage-beat/stage-05-bassline-flight-steps.svg',
  'assets/scenes/quarry-rescue/stage-04-lift-shaft-lifts.svg',
  'assets/scenes/quarry-rescue/stage-05-quarry-defenses-cable.svg'
);
FILES.push('assets/pawtopia-battle-3d.js?v=painted-1','assets/pawtopia-battle-3d.css?v=dogs-painted',
  'assets/pawtopia-battle-sound.js?v=1','assets/pawtopia-battle-arena.js?v=balance-1','assets/pawtopia-battle-character-art.js?v=motion-1','assets/pawtopia-battle-puppet.js?v=dogs-painted',
  'assets/pawtopia-battle-foe-art.js?v=dogs-painted',
  'assets/pawtopia-battle-data.js?v=balance-1','assets/pawtopia-battle-engine.js?v=balance-1',
  'assets/pawtopia-battle-cinematics.js?v=dogs-all');
FILES.push('assets/pawtopia-item-art.css?v=painted-1','assets/pawtopia-item-art.js?v=painted-1','assets/pawtopia-items-ui.js?v=item-art-1');
FILES.push('pawtopia-pet-equipment.html','assets/pawtopia-pet-equipment.css?v=1','assets/pawtopia-pet-equipment.js?v=1','assets/pawtopia-items.js?v=balance-1','assets/pawtopia-upgrade-points.js?v=balance-1');
FILES.push('assets/super-paw-world-art.css?v=1','assets/scenes/world-art/scene-15.png');
// Include the exact URLs used by the Pawtopia starter and backup pages.
FILES.push(
  './',
  'pawtopia-items.html',
  'pawtopia-progress.html',
  'assets/pawtopia-illustrated.css',
  'assets/baron-brasswhirl-master.webp',
  'assets/pawtopia-shop-stock.js?v=town-shops-1',
  'assets/pawtopia-town.js?v=town-shops-1',
  'assets/scenes/pawcade-frost.webp',
  'assets/scenes/world-art/scene-05.png',
  'assets/animation/super-paw-effects-v1.svg',
  'assets/scenes/platform-levels.webp',
  'assets/scenes/platform-terrain.webp',
  'assets/pawtopia-save.js?v=catalog-2569',
  'assets/pawtopia-item-tiers.js?v=shop-prices-3',
  'assets/companion-cottage.js?v=catalog-2569',
  'assets/pawtopia-adventure-book.js',
  'assets/pawtopia-adventure-book.css',
  'assets/scenes/pawtopia-items/sheet-07-13.png',
  'assets/scenes/pawtopia-items/sheet-05-08.png',
  'assets/scenes/pawtopia-items/sheet-09-01.png',
  'assets/scenes/platform-combat.webp',
  'assets/pawtopia-items.css?v=town-shops-1',
  'assets/scenes/world-art/scene-01.png',
  'assets/pawtopia-progress-center.css',
  'assets/pawtopia-progress-center.js',
  'assets/scenes/world-art/scene-02.png'
);
FILES.push("pawtopia-cottage-life.html", "assets/pawtopia-cottage-life.css", "assets/pawtopia-cottage-life.js", "assets/pawtopia-cottage-life-ui.js", "assets/scenes/town-trading.webp", "assets/scenes/town-market.webp", "assets/scenes/cottage.webp", "assets/scenes/games-world-map.webp", "assets/scenes/cottage-world-map.webp", "assets/scenes/town-shop-map.webp", "assets/scenes/pawtopia.webp");
FILES.push('assets/pawtopia-upgrade-points.js?v=arena-rewards-1','assets/pawtopia-battle-engine.js?v=arena-rewards-1',
  'assets/pawtopia-battle-arena.js?v=arena-rewards-1','assets/pawtopia-pet-equipment.js?v=arena-roster-1');
FILES.push('assets/pawtopia-battle-arena.css?v=grounded-1','assets/pawtopia-battle-puppet.js?v=grounded-1',
  'assets/pawtopia-battle-foe-art.js?v=grounded-1','assets/pawtopia-battle-motion.js?v=grounded-1','assets/pawtopia-battle-arena.js?v=grounded-1');
FILES.push(
  'assets/pawtopia-battle-arena.css?v=duel-flow-1',
  'assets/pawtopia-battle-engine.js?v=duel-flow-1',
  'assets/pawtopia-battle-cinematics.js?v=duel-flow-1',
  'assets/pawtopia-battle-motion.js?v=duel-flow-1',
  'assets/pawtopia-battle-arena.js?v=duel-flow-1'
);
FILES.push('assets/pawtopia-battle-effects.js?v=arena-fx-1','assets/pawtopia-battle-engine.js?v=arena-fx-1','assets/pawtopia-battle-arena.css?v=arena-fx-1','assets/pawtopia-arena-duels.css?v=arena-fx-1','assets/pawtopia-arena-duels.js?v=arena-fx-1','assets/pawtopia-battle-arena.js?v=arena-fx-1','assets/pawtopia-pet-equipment.js?v=arena-play-1','assets/game-fullscreen.js?v=arena-focus-1','assets/pawtopia-battle-arena.css?v=fullscreen-1',
  'assets/pawtopia-battle-arena.js?v=fullscreen-1');
FILES.push('assets/pawtopia-arena-tournament.css?v=arena-tournament-1','assets/pawtopia-arena-tournament.js?v=arena-tournament-1',
  'assets/pawtopia-battle-engine.js?v=arena-tournament-1','assets/pawtopia-battle-arena.js?v=arena-tournament-1','assets/pawtopia-arena-duels.js?v=arena-tournament-1',
  'assets/scenes/cottage.webp','assets/scenes/purple-mystic-halls.webp','assets/scenes/blue-tech-mines.webp');
FILES.push('assets/pawtopia-battle-character-art.js?v=arena-polish-1','assets/pawtopia-battle-3d.js?v=fighter-designs-1','assets/pawtopia-battle-3d.js?v=fighter-sculpting-1',
  'assets/game-fullscreen.js?v=arena-polish-1','assets/pawtopia-real-time.js?v=fighter-sculpting-1',
  'assets/pawtopia-real-time.css?v=fighter-sculpting-1','assets/scenes/crystal-temple-arena.jpg');
FILES.push('assets/pawtopia-real-time.js?v=match-polish-1','assets/pawtopia-real-time.css?v=match-polish-1',
  'assets/pawtopia-battle-engine.js?v=combat-depth-1');
FILES.push('assets/pawtopia-battle-3d.js?v=crystal-combat-fx-1',
  'assets/pawtopia-real-time.css?v=crystal-combat-fx-1',
  'assets/pawtopia-real-time.js?v=crystal-combat-fx-1',
  'assets/pawtopia-battle-sound.js?v=crystal-combat-fx-1',
  'assets/pawtopia-battle-arena.js?v=crystal-combat-fx-1',
  'assets/pawtopia-battle-arena.css?v=crystal-combat-fx-1',
  'assets/pawtopia-arena-duels.css?v=crystal-combat-fx-1');
const gamePage = new URL('pawcade-side-scroll.html', self.registration.scope);
FILES.push('assets/pawtopia-save.js?v=pet-links-1','assets/pawtopia-battle-arena.js?v=pet-links-1','assets/pawtopia-pet-equipment.js?v=pet-links-1','assets/pawtopia-items.js?v=pet-links-1','assets/pawtopia-items-ui.js?v=pet-links-1');
FILES.push('assets/pawtopia-entry.js','assets/companion-cottage.js?v=first-adventure-1',
  'assets/pawtopia-items.js?v=first-adventure-1','assets/pawtopia-battle-engine.js?v=first-adventure-1',
  'assets/pawtopia-battle-arena.js?v=first-adventure-1','assets/pawtopia-pet-equipment.js?v=first-adventure-1',
  'assets/pawcade-side-scroll-no-badges-v2.js?v=foundry-story-1',
  'assets/scenes/ember-foundry/08-slag-aqueduct.webp','assets/scenes/ember-foundry/09-ashfall-galleries.webp');
FILES.push('assets/page-motion.css?v=1','assets/page-motion.js?v=1','assets/page-motion/recovery.webp');
FILES.push('assets/pawtopia-real-time.js?v=arena-footwork-1','assets/pawtopia-real-time.css?v=arena-footwork-1',
  'assets/pawtopia-battle-3d.js?v=fighter-sculpt-1');
FILES.push('assets/pawtopia-battle-arena.js?v=solo-counter-1','assets/pawtopia-battle-engine.js?v=solo-counter-1',
  'assets/pawtopia-battle-arena.css?v=solo-counter-1','assets/pawtopia-battle-watch.js?v=solo-counter-1');
FILES.push('assets/pawcade-side-scroll-no-badges-v2.js?v=thunder-rebound-20261213', 'assets/pawcade-side-scroll-no-badges-v2.js?v=thunder-touch-guide-20261214');
FILES.push('assets/pawcade-side-scroll.css?v=landscape-grid-20261219', 'assets/pawcade-side-scroll-no-badges-v2.js?v=crossings-20261230');
const allowed = new Set(FILES.map(file => new URL(file, self.registration.scope).href));
self.addEventListener('install', event => {
  event.waitUntil(caches.open(CACHE).then(cache => cache.addAll([...allowed])));
});
// Activate on the next visit, so an active game is never reloaded mid-session.
self.addEventListener('activate', event => {
  event.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(key => key.startsWith('try4-public-') && key !== CACHE).map(key => caches.delete(key)))));
});
self.addEventListener('fetch', event => {
  if (event.request.method !== 'GET') return;
  const url = new URL(event.request.url);
  const game = url.searchParams.get('game');
  const isGame = event.request.mode === 'navigate' &&
    url.origin === gamePage.origin && url.pathname === gamePage.pathname &&
    /^(?:[0-9]|1[0-9]|2[0-4])$/.test(game);
  const cacheKey = isGame ? gamePage.href : event.request.url;
  if (!allowed.has(cacheKey)) return;
  event.respondWith(fetch(event.request).catch(async () => {
    const cache = await caches.open(CACHE);
    const saved = await cache.match(cacheKey);
    if (saved) return saved;
    if (event.request.mode === 'navigate') return cache.match('offline.html');
    return Response.error();
  }));
});

