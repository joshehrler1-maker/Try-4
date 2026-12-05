(() => {
  'use strict';
  const entry = document.currentScript;
  const pages = {
  "index.html": {
    "asset": "home",
    "description": "Whisker and Luna watch over Pawtopia at twilight.",
    "scene": "",
    "placement": "welcome"
  },
  "pawtopia-online.html": {
    "asset": "home",
    "description": "Whisker and Luna watch over Pawtopia at twilight.",
    "scene": "",
    "placement": "welcome"
  },
  "pawtopia-battle-arena.html": {
    "asset": "arena",
    "description": "Luna lunges through a trail of violet energy.",
    "scene": "",
    "placement": "end"
  },
  "pawtopia-battle-art-gallery.html": {
    "asset": "arena",
    "description": "Luna lunges through a trail of violet energy.",
    "scene": "",
    "placement": "end"
  },
  "enemy-3d-prototype.html": {
    "asset": "arena",
    "description": "Luna lunges through a trail of violet energy.",
    "scene": "",
    "placement": "end"
  },
  "enemy-motion-lab.html": {
    "asset": "arena",
    "description": "Luna lunges through a trail of violet energy.",
    "scene": "",
    "placement": "end"
  },
  "3d-games.html": {
    "asset": "arcade",
    "description": "Whisker races toward a glowing crystal in the Games Room.",
    "scene": "",
    "placement": "end"
  },
  "guest-3d-arcade.html": {
    "asset": "arcade",
    "description": "Whisker races toward a glowing crystal in the Games Room.",
    "scene": "",
    "placement": "end"
  },
  "guest-arcade.html": {
    "asset": "arcade",
    "description": "Whisker races toward a glowing crystal in the Games Room.",
    "scene": "",
    "placement": "end"
  },
  "pawcade-classics.html": {
    "asset": "arcade",
    "description": "Whisker races toward a glowing crystal in the Games Room.",
    "scene": "",
    "placement": "end"
  },
  "pawcade-collection.html": {
    "asset": "arcade",
    "description": "Whisker races toward a glowing crystal in the Games Room.",
    "scene": "",
    "placement": "end"
  },
  "pawcade-side-scroll.html": {
    "asset": "arcade",
    "description": "Whisker races toward a glowing crystal in the Games Room.",
    "scene": "",
    "placement": "end"
  },
  "pawtopia-arcade.html": {
    "asset": "arcade",
    "description": "Whisker races toward a glowing crystal in the Games Room.",
    "scene": "",
    "placement": "end"
  },
  "play-n64.html": {
    "asset": "arcade",
    "description": "Whisker races toward a glowing crystal in the Games Room.",
    "scene": "",
    "placement": "end"
  },
  "coloring-book.html": {
    "asset": "books",
    "description": "Whisker and Luna frame the A Christmas Carol coloring book.",
    "scene": "",
    "placement": "welcome"
  },
  "christmas-coloring-books.html": {
    "asset": "books",
    "description": "Whisker and Luna frame the A Christmas Carol coloring book.",
    "scene": "",
    "placement": "welcome"
  },
  "printable-coloring-books.html": {
    "asset": "books",
    "description": "Whisker and Luna frame the A Christmas Carol coloring book.",
    "scene": "",
    "placement": "welcome"
  },
  "pawtopia-companions.html": {
    "asset": "cottage",
    "description": "Whisker and Luna welcome cats to Companion Cottage.",
    "scene": "scenes/cottage.webp",
    "placement": "welcome"
  },
  "pawtopia-cottage-life.html": {
    "asset": "cottage",
    "description": "Whisker and Luna welcome cats to Companion Cottage.",
    "scene": "scenes/cottage.webp",
    "placement": "welcome"
  },
  "pawtopia-items.html": {
    "asset": "market",
    "description": "Whisker discovers a golden Paw Coin in the Item Market.",
    "scene": "scenes/town-market.webp",
    "placement": "welcome"
  },
  "pawtopia-pet-equipment.html": {
    "asset": "equipment",
    "description": "Whisker inspects a spinning piece of Pawtopia gear.",
    "scene": "scenes/town-arena.webp",
    "placement": "welcome"
  },
  "pawtopia-scout-trails.html": {
    "asset": "trail",
    "description": "Whisker follows a compass through Pawtopia’s woodland trails.",
    "scene": "scenes/green-life-groves.webp",
    "placement": "welcome"
  },
  "pawgrove.html": {
    "asset": "trail",
    "description": "Whisker follows a compass through Pawtopia’s woodland trails.",
    "scene": "scenes/green-life-groves.webp",
    "placement": "welcome"
  },
  "pawgrove-forest.html": {
    "asset": "trail",
    "description": "Whisker follows a compass through Pawtopia’s woodland trails.",
    "scene": "scenes/green-life-groves.webp",
    "placement": "welcome"
  },
  "open-world-test.html": {
    "asset": "trail",
    "description": "Whisker follows a compass into the open world.",
    "scene": "scenes/green-life-groves.webp",
    "placement": "disclosure"
  },
  "pawtopia-town.html": {
    "asset": "town",
    "description": "Whisker and Luna watch a spark over the Pawtopia skyline.",
    "scene": "scenes/pawtopia.webp",
    "placement": "welcome"
  },
  "universe-center.html": {
    "asset": "town",
    "description": "Whisker and Luna watch a spark over the Pawtopia skyline.",
    "scene": "scenes/pawtopia.webp",
    "placement": "welcome"
  },
  "pawtopia-progress.html": {
    "asset": "quest",
    "description": "The heroes celebrate progress with a gold trophy.",
    "scene": "scenes/town-gazette.webp",
    "placement": "end"
  },
  "growth-center.html": {
    "asset": "quest",
    "description": "The heroes celebrate progress with a gold trophy.",
    "scene": "scenes/town-gazette.webp",
    "placement": "end"
  },
  "404.html": {
    "asset": "recovery",
    "description": "Luna’s compass points the way back toward Pawtopia.",
    "scene": "scenes/pawtopia.webp",
    "placement": "end"
  },
  "offline.html": {
    "asset": "recovery",
    "description": "Luna’s compass points the way back toward Pawtopia.",
    "scene": "scenes/pawtopia.webp",
    "placement": "end"
  },
  "mobile-guide.html": {
    "asset": "recovery",
    "description": "Luna’s compass lights the way to your next adventure.",
    "scene": "scenes/town-gazette.webp",
    "placement": "end"
  },
  "device-release-lab.html": {
    "asset": "recovery",
    "description": "Luna’s compass lights the way to your next adventure.",
    "scene": "scenes/town-gazette.webp",
    "placement": "end"
  },
  "readiness.html": {
    "asset": "recovery",
    "description": "Luna’s compass lights the way to your next adventure.",
    "scene": "scenes/town-gazette.webp",
    "placement": "end"
  },
  "bolt-toy-workshop.html": {
    "asset": "workshop",
    "description": "Whisker examines a glowing clockwork gear.",
    "scene": "scenes/blue-tech-mines.webp",
    "placement": "end"
  },
  "studio.html": {
    "asset": "workshop",
    "description": "Whisker examines a glowing clockwork gear.",
    "scene": "scenes/blue-tech-mines.webp",
    "placement": "end"
  },
  "pawtopia-timekeepers.html": {
    "asset": "workshop",
    "description": "Whisker examines a glowing clockwork gear.",
    "scene": "scenes/blue-tech-mines.webp",
    "placement": "end"
  },
  "operations-center.html": {
    "asset": "cards",
    "description": "Luna reviews a glowing Pawtopia dispatch.",
    "scene": "scenes/town-gazette.webp",
    "placement": "end"
  },
  "frost-snowball-factory.html": {
    "asset": "cyan",
    "description": "Luna lights a frost crystal in the snowball factory.",
    "scene": "scenes/cyan-frost-caverns.webp",
    "placement": "end"
  },
  "crystal-spring.html": {
    "asset": "purple",
    "description": "Luna draws a violet crystal into the air.",
    "scene": "scenes/catacombs.webp",
    "placement": "end"
  },
  "super-paw-3d.html": {
    "asset": "purple",
    "description": "Luna draws a violet crystal into the air.",
    "scene": "scenes/catacombs.webp",
    "placement": "end"
  },
  "hero-models.html": {
    "asset": "purple",
    "description": "Luna draws a violet crystal into the air.",
    "scene": "scenes/catacombs.webp",
    "placement": "end"
  },
  "surreal-worlds-coloring-book.html": {
    "asset": "surreal",
    "description": "Luna sends a gleaming geometric card into the air.",
    "scene": "scenes/pink-harmony-grotto.webp",
    "placement": "welcome"
  },
  "voice-test.html": {
    "asset": "audio",
    "description": "Luna listens as a little musical note floats past.",
    "scene": "scenes/cottage.webp",
    "placement": "end"
  },
  "whisker-plushie-launch.html": {
    "asset": "plush",
    "description": "A heart floats up beside Whisker in Companion Cottage.",
    "scene": "scenes/cottage.webp",
    "placement": "end"
  },
  "pawtopia-shop-battle-academy.html": {
    "asset": "magic",
    "description": "Luna demonstrates an energy lunge for the Battle Academy.",
    "scene": "scenes/town-shops/battle-academy.jpg",
    "placement": "welcome"
  },
  "pawtopia-shop-chocolate-factory.html": {
    "asset": "food",
    "description": "Whisker discovers a decorated sweet at the Chocolate Factory.",
    "scene": "scenes/town-shops/chocolate-factory.jpg",
    "placement": "welcome"
  },
  "pawtopia-shop-collector-cards.html": {
    "asset": "cards",
    "description": "Luna examines a gleaming collector card.",
    "scene": "scenes/town-shops/collector-cards.jpg",
    "placement": "welcome"
  },
  "pawtopia-shop-companion-supplies.html": {
    "asset": "cottage",
    "description": "Whisker and Luna visit Companion Supplies.",
    "scene": "scenes/town-shops/companion-supplies.jpg",
    "placement": "welcome"
  },
  "pawtopia-shop-defense-gear.html": {
    "asset": "equipment",
    "description": "Whisker inspects a piece of defense gear.",
    "scene": "scenes/town-shops/defense-gear.jpg",
    "placement": "welcome"
  },
  "pawtopia-shop-fine-furniture.html": {
    "asset": "gifts",
    "description": "Whisker and Luna spot a wrapped delivery in the furniture shop.",
    "scene": "scenes/town-shops/fine-furniture.jpg",
    "placement": "welcome"
  },
  "pawtopia-shop-flower-shop.html": {
    "asset": "garden",
    "description": "Luna follows a fluttering leaf into the flower shop.",
    "scene": "scenes/town-shops/flower-shop.jpg",
    "placement": "welcome"
  },
  "pawtopia-shop-fresh-smoothies.html": {
    "asset": "food",
    "description": "Whisker stops for a treat at Fresh Smoothies.",
    "scene": "scenes/town-shops/fresh-smoothies.jpg",
    "placement": "welcome"
  },
  "pawtopia-shop-garden-supplies.html": {
    "asset": "garden",
    "description": "Luna follows a fluttering leaf among the garden supplies.",
    "scene": "scenes/town-shops/garden-supplies.jpg",
    "placement": "welcome"
  },
  "pawtopia-shop-gifts-galore.html": {
    "asset": "gifts",
    "description": "Whisker and Luna discover a wrapped present at Gifts Galore.",
    "scene": "scenes/town-shops/gifts-galore.jpg",
    "placement": "welcome"
  },
  "pawtopia-shop-grooming-cottage.html": {
    "asset": "cottage",
    "description": "Whisker and Luna visit the Grooming Cottage.",
    "scene": "scenes/town-shops/grooming-cottage.jpg",
    "placement": "welcome"
  },
  "pawtopia-shop-health-food.html": {
    "asset": "food",
    "description": "Whisker spots a treat in the Health Food shop.",
    "scene": "scenes/town-shops/health-food.jpg",
    "placement": "welcome"
  },
  "pawtopia-shop-hero-clothing.html": {
    "asset": "clothes",
    "description": "Whisker examines a blue hero shirt.",
    "scene": "scenes/town-shops/hero-clothing.jpg",
    "placement": "welcome"
  },
  "pawtopia-shop-hero-shirts.html": {
    "asset": "clothes",
    "description": "Whisker finds a hero shirt on display.",
    "scene": "scenes/town-shops/hero-shirts.jpg",
    "placement": "welcome"
  },
  "pawtopia-shop-home-goods.html": {
    "asset": "gifts",
    "description": "Whisker and Luna discover a delivery at Home Goods.",
    "scene": "scenes/town-shops/home-goods.jpg",
    "placement": "welcome"
  },
  "pawtopia-shop-main-shops.html": {
    "asset": "market",
    "description": "Whisker finds a Paw Coin among the Main Shops.",
    "scene": "scenes/town-shops/main-shops.jpg",
    "placement": "welcome"
  },
  "pawtopia-shop-market-place.html": {
    "asset": "market",
    "description": "Whisker finds a Paw Coin at the Marketplace.",
    "scene": "scenes/town-shops/market-place.jpg",
    "placement": "welcome"
  },
  "pawtopia-shop-snack-stand.html": {
    "asset": "food",
    "description": "Whisker stops for a treat at the Snack Stand.",
    "scene": "scenes/town-shops/snack-stand.jpg",
    "placement": "welcome"
  },
  "pawtopia-shop-the-bakery.html": {
    "asset": "food",
    "description": "Whisker discovers a pastry at the bakery.",
    "scene": "scenes/town-shops/the-bakery.jpg",
    "placement": "welcome"
  },
  "pawtopia-shop-toy-shop.html": {
    "asset": "gifts",
    "description": "Whisker and Luna discover a wrapped toy.",
    "scene": "scenes/town-shops/toy-shop.jpg",
    "placement": "welcome"
  },
  "pawtopia-shop-wizard-shop.html": {
    "asset": "magic",
    "description": "Luna floats a violet crystal inside the Wizard Shop.",
    "scene": "scenes/town-shops/wizard-shop.jpg",
    "placement": "welcome"
  },
  "crystal-regions/blue-tech-mines.html": {
    "asset": "blue",
    "description": "A blue crystal glows in Blue Tech Mines.",
    "scene": "scenes/blue-tech-mines.webp",
    "placement": "end"
  },
  "crystal-regions/brown-earth-quarries.html": {
    "asset": "brown",
    "description": "A brown crystal glows in Brown Earth Quarries.",
    "scene": "scenes/brown-earth-quarries.webp",
    "placement": "end"
  },
  "crystal-regions/cyan-frost-caverns.html": {
    "asset": "cyan",
    "description": "A cyan crystal glows in Cyan Frost Caverns.",
    "scene": "scenes/cyan-frost-caverns.webp",
    "placement": "end"
  },
  "crystal-regions/green-life-groves.html": {
    "asset": "green",
    "description": "A green crystal glows in Green Life Groves.",
    "scene": "scenes/green-life-groves.webp",
    "placement": "end"
  },
  "crystal-regions/indigo-shadow-tunnels.html": {
    "asset": "indigo",
    "description": "A indigo crystal glows in Indigo Shadow Tunnels.",
    "scene": "scenes/indigo-shadow-tunnels.webp",
    "placement": "end"
  },
  "crystal-regions/orange-volcanic-depths.html": {
    "asset": "orange",
    "description": "A orange crystal glows in Orange Volcanic Depths.",
    "scene": "scenes/orange-volcanic-depths.webp",
    "placement": "end"
  },
  "crystal-regions/pink-harmony-grotto.html": {
    "asset": "pink",
    "description": "A pink crystal glows in Pink Harmony Grotto.",
    "scene": "scenes/pink-harmony-grotto.webp",
    "placement": "end"
  },
  "crystal-regions/purple-mystic-halls.html": {
    "asset": "purple",
    "description": "A purple crystal glows in Purple Mystic Halls.",
    "scene": "scenes/purple-mystic-halls.webp",
    "placement": "end"
  },
  "crystal-regions/red-flame-caves.html": {
    "asset": "red",
    "description": "A red crystal glows in Red Flame Caves.",
    "scene": "scenes/red-flame-caves.webp",
    "placement": "end"
  },
  "crystal-regions/yellow-light-ruins.html": {
    "asset": "yellow",
    "description": "A yellow crystal glows in Yellow Light Ruins.",
    "scene": "scenes/yellow-light-ruins.webp",
    "placement": "end"
  }
};
  const details = pages[entry?.dataset.motionPage];
  if (!details) return;

  const assetRoot = new URL('.', entry.src);
  const poster = new URL('page-motion/' + details.asset + '.webp', assetRoot).href;
  const animation = new URL('page-motion/' + details.asset + '.gif', assetRoot).href;
  const preference = window.matchMedia('(prefers-reduced-motion: reduce)');
  const connection = navigator.connection;
  const card = document.createElement('figure');
  card.className = 'paw-page-motion';
  const visual = document.createElement('div');
  visual.className = 'paw-page-motion__visual';
  const still = document.createElement('img');
  still.width = 320;
  still.height = 180;
  still.alt = details.description;
  still.loading = 'lazy';
  still.decoding = 'async';
  still.src = poster;
  const animated = document.createElement('img');
  animated.width = 320;
  animated.height = 180;
  animated.alt = '';
  animated.setAttribute('aria-hidden', 'true');
  animated.decoding = 'async';
  animated.hidden = true;
  const controls = document.createElement('button');
  controls.type = 'button';
  controls.className = 'paw-page-motion__button';
  controls.textContent = 'Play animation';
  visual.append(still, animated);
  card.append(visual, controls);

  let near = false;
  let requested = false;
  let paused = details.placement === 'disclosure';
  let broken = false;
  let playing = false;
  function update() {
    const automatic = !preference.matches && !connection?.saveData;
    const visible = !document.hidden && (near || requested);
    const play = visible && !paused && !broken && (automatic || requested);
    if (play === playing) return;
    playing = play;
    controls.textContent = play ? 'Pause animation' : 'Play animation';
    if (play) {
      animated.src = animation;
    } else {
      animated.hidden = true;
      still.style.opacity = '';
      animated.removeAttribute('src');
    }
  }

  animated.addEventListener('load', () => {
    if (playing && animated.naturalWidth > 0) {
      still.style.opacity = '0';
      animated.hidden = false;
    }
  });
  animated.addEventListener('error', () => {
    broken = true;
    requested = false;
    update();
  });
  still.addEventListener('error', () => {
    if (!playing) card.hidden = true;
  });
  function showScene() {
    if (!details.scene || visual.style.backgroundImage) return;
    const scene = new URL(details.scene, assetRoot).href;
    visual.style.backgroundImage = `linear-gradient(0deg, #0d1633a8, #15183512), url("${scene}")`;
  }
  controls.addEventListener('click', () => {
    paused = playing;
    requested = !paused;
    broken = false;
    if (requested) {
      near = true;
      showScene();
    }
    update();
  });

  const main = document.querySelector('main, [role="main"]');
  const cover = details.placement === 'welcome' &&
    main?.querySelector(':scope > :is(.home-welcome, .hero, .welcome-heroes, .shop-entry)');
  const disclosureParent = details.placement === 'disclosure' && document.getElementById('info');
  if (disclosureParent) {
    const disclosure = document.createElement('details');
    disclosure.className = 'paw-page-motion__disclosure';
    const summary = document.createElement('summary');
    summary.textContent = 'Trail animation';
    disclosure.append(summary, card);
    disclosureParent.append(disclosure);
    disclosure.addEventListener('toggle', () => {
      if (disclosure.open) return;
      paused = true;
      requested = false;
      update();
    });
  } else if (cover) {
    cover.after(card);
  } else if (main && !main.hasAttribute('data-fullscreen-game')) {
    main.append(card);
  } else {
    document.body.append(card);
  }

  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(([item]) => {
      near = item.isIntersecting;
      if (!near) requested = false;
      if (near) showScene();
      update();
    }, {threshold: 0.12});
    observer.observe(card);
  }
  document.addEventListener('visibilitychange', update);
  preference.addEventListener?.('change', () => {
    if (preference.matches) requested = false;
    update();
  });
  connection?.addEventListener?.('change', () => {
    if (connection.saveData) requested = false;
    update();
  });
})();
