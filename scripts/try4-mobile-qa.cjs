const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs/promises');
const path = require('node:path');
const { chromium, devices } = require('playwright');
const root = path.resolve(__dirname, '..');
const site = 'https://pawtopia.test/Try-4/';
const gameRuntime = 'assets/pawcade-side-scroll-no-badges-v2.js';
const placeholder = Buffer.from('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAACklEQVQIHWP4DwABAQEAG7buVgAAAABJRU5ErkJggg==', 'base64');
const types = {'.html':'text/html','.css':'text/css','.js':'text/javascript','.png':'image/png','.webp':'image/webp','.svg':'image/svg+xml'};
async function withAndroid(check, instrument = false) {
  const browser = await chromium.launch({channel:'chrome', headless:true});
  try {
    const context = await browser.newContext({...devices['Pixel 7'], serviceWorkers:'block', reducedMotion:'reduce'});
    await context.route('**/*', async route => {
      const url = new URL(route.request().url());
      if (url.origin !== new URL(site).origin) return route.fulfill({status:503, body:'External site omitted from local test'});
      const relative = url.pathname.replace(/^\/Try-4\//, '') || 'index.html';
      const file = path.join(root, relative);
      const contentType = types[path.extname(file)] || 'application/octet-stream';
      try {
        let body = await fs.readFile(file);
        if (instrument && relative === gameRuntime) {
          const source = body.toString();
          const marker = '  function loop(now) {';
          assert.ok(source.includes(marker));
          body = source.replace(marker, `  window.testFoundry = {showFoundryStory, foundryStoryImage, readCheckpoint, stageFor: stage => foundryScenesByStage[stage],
            jump: () => player.vy, phase: () => phase};
          ${marker}`);
        }
        await route.fulfill({status:200, body, contentType});
      } catch (error) {
        if (error.code !== 'ENOENT') throw error;
        const image = contentType.startsWith('image/');
        await route.fulfill({status:image?200:404, body:image?placeholder:'Missing local fixture', contentType:image?'image/png':contentType});
      }
    });
    const page = await context.newPage();
    const errors = [];
    page.on('pageerror', error => errors.push(error.message));
    await check(page);
    assert.deepEqual(errors, []);
  } finally {
    await browser.close();
  }
}

test('Android-sized entry, adoption, first battle, reload and equipment', async () => withAndroid(async page => {
  await page.goto(site);
  await page.waitForURL('**/pawtopia-online.html?entry=home');
  const entry = page.getByRole('link', {name:'Play Pawtopia', exact:true});
  await entry.tap();
  await page.waitForURL('**/pawtopia-companions.html#starter-guide');
  await page.locator('#starter-next').tap();
  await page.locator('#cat-name').fill('Juniper');
  await page.getByRole('button',{name:'Adopt a cat',exact:true}).tap();
  await page.getByRole('link',{name:'Go to the Solo Arena',exact:true}).tap();
  await page.waitForURL('**/pawtopia-battle-arena.html#arena-play-area');
  await page.locator('#battle-start').tap();
  await page.locator('#battle-moves [data-move=swipe]:enabled').waitFor();
  for(let round=0;round<12;round++){
    await page.waitForFunction(() => {
      const outcome = document.getElementById('battle-outcome')?.textContent;
      return Boolean(outcome || document.querySelector('#battle-moves [data-move=swipe]:enabled'));
    }, null, {timeout:12000});
    const outcome = await page.locator('#battle-outcome').innerText();
    if (outcome) {
      assert.match(outcome, /Victory/i, 'The starter cat should defeat the first challenger');
      break;
    }
    await page.locator('#battle-moves [data-move=swipe]:enabled').tap();
  }
  await page.locator('#arena-victory-card').waitFor();
  assert.match(await page.locator('#arena-victory-rewards').innerText(),/Paw Spring Bracer/);
  await page.reload();
  await page.locator('#arena-victory-card').waitFor();
  await page.locator('#arena-victory-equipment').tap();
  await page.waitForURL('**/pawtopia-pet-equipment.html?pet=0&item=paw-spring#equipment-compare');
  await page.getByRole('button',{name:'Equip Paw Spring Bracer',exact:true}).tap();
  await page.waitForFunction(() => document.getElementById('equipment-status')?.textContent?.trim());
  assert.equal(await page.locator('#equipment-status').innerText(), 'Equipped Paw Spring Bracer.');
  const gear = await page.evaluate(() => {
    const progress = window.PawtopiaSave.read();
    return window.PawtopiaItems.worn(progress,progress.companion,'weapon')?.id;
  });
  assert.equal(gear,'paw-spring');
  await page.goto(site+'index.html#main-content');
  await page.getByRole('link',{name:'Continue Playing',exact:true}).waitFor();
}));

test('Book cover to correct matching preview and Payhip listing', async () => withAndroid(async page => {
  await page.goto(site);
  await page.waitForURL('**/pawtopia-online.html?entry=home');
  await page.getByRole('link',{name:'Shop Coloring Books',exact:true}).tap();
  await page.waitForURL('**/christmas-coloring-books.html#featured-book');
  const feature = page.locator('#featured-book');
  assert.match(await feature.innerText(),/Evergreen Lodge.*US Letter/s);
  assert.equal(await feature.getByRole('link',{name:'Preview the inside pages'}).getAttribute('href'),'https://payhip.com/preview/c4TdY');
  const order = page.waitForRequest('https://payhip.com/b/c4TdY');
  await feature.getByRole('link',{name:'See price & buy on Payhip'}).tap();
  assert.equal((await order).url(),'https://payhip.com/b/c4TdY');
}));

test('Foundry opens both story scenes with touch and reduced motion', async () => withAndroid(async page => {
  await page.goto(site+'pawcade-side-scroll.html?game=0');
  await page.locator('#side-start').tap();
  await page.getByRole('dialog').waitFor();
  await page.getByRole('button',{name:'Continue',exact:true}).tap();
  await page.getByRole('dialog').waitFor({state:'hidden'});
  await page.locator('.side-controls [data-control=jump]').tap();
  await page.setViewportSize({width:844,height:390});
  await page.locator('.side-controls [data-control=jump]').waitFor();
  await page.evaluate(() => {
    const draw = CanvasRenderingContext2D.prototype.drawImage;
    window.foundryPaints = [];
    CanvasRenderingContext2D.prototype.drawImage = function(image, ...args) {
      if (image?.src?.includes('/ember-foundry/0')) window.foundryPaints.push(image.src);
      return draw.call(this,image,...args);
    };
  });
  for (const [stage,name,file] of [[9,'Signal over the aqueduct','08-slag-aqueduct.webp'],[13,'Through the ashfall','09-ashfall-galleries.webp']]) {
    await page.evaluate(stage => window.testFoundry.showFoundryStory(window.testFoundry.stageFor(stage)), stage);
    await page.getByRole('heading',{name,exact:true}).waitFor();
    await page.waitForFunction(file => window.foundryPaints.some(src => src.endsWith(file)),file);
    await page.getByRole('button',{name:'Continue',exact:true}).tap();
    await page.getByRole('dialog').waitFor({state:'hidden'});
  }
}, true));

