const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { chromium, devices } = require('playwright');
const root = path.resolve(__dirname, '..');
const site = 'https://pawtopia.test/Try-4/';
const read = file => fs.readFileSync(path.join(root, file), 'utf8');
const script = read('assets/page-motion.js');
const routes = JSON.parse(script.match(/const pages = (\{[\s\S]*?\});\n  const details/)[1]);
const types = {'.html':'text/html','.js':'text/javascript','.css':'text/css','.gif':'image/gif','.webp':'image/webp','.jpg':'image/jpeg','.png':'image/png','.svg':'image/svg+xml'};

test('all published HTML pages have one animation and one still below the size limit', () => {
  const pages = fs.readdirSync(root).filter(name => name.endsWith('.html'));
  const regions = fs.readdirSync(path.join(root,'crystal-regions')).filter(name => name.endsWith('.html'));
  pages.push(...regions.map(region => 'crystal-regions/'+region));
  assert.deepEqual(Object.keys(routes).sort(), pages.sort());
  for (const page of pages) {
    const entry = routes[page];
    assert.equal(read(page).split('data-motion-page="'+page+'"').length, 2, page);
    const gif = path.join(root,'assets/page-motion',entry.asset+'.gif');
    const poster = path.join(root,'assets/page-motion',entry.asset+'.webp');
    const animation = fs.readFileSync(gif);
    const image = fs.readFileSync(poster);
    assert.equal(animation.subarray(0,6).toString(), 'GIF89a', page);
    assert.equal(animation.at(-1), 0x3b, page);
    assert.ok(animation.length < 300000, page);
    assert.equal(image.subarray(0,4).toString(), 'RIFF', page);
    assert.equal(image.readUInt32LE(4)+8, image.length, page);
    if (entry.scene) assert.ok(fs.statSync(path.join(root,'assets',entry.scene)).size > 0, page);
  }
});

async function mobile(t, options = {}) {
  const browser = await chromium.launch({channel:'chrome',headless:true});
  t.after(() => browser.close());
  const context = await browser.newContext({...devices['Pixel 7'], serviceWorkers:'block', ...options});
  const images=[];
  await context.route('**/*', async route => {
    const url = new URL(route.request().url());
    if (url.origin !== new URL(site).origin) return route.fulfill({status:503, body:'External request omitted from the local site test'});
    const requested=url.pathname.replace(/^\/Try-4\//,'')||'index.html';
    const file=path.resolve(root,requested);
    if (!file.startsWith(root + path.sep)) return route.fulfill({status:403});
    if (requested.startsWith('assets/page-motion/')) images.push(requested);
    if (fs.existsSync(file) && fs.statSync(file).isFile())
      return route.fulfill({status:200, path:file, contentType:types[path.extname(file)] || 'application/octet-stream'});
    if (requested==='missing/path/test') {
      const body=read('404.html').replace('https://joshehrler1-maker.github.io/Try-4/',site);
      return route.fulfill({status:404, body,contentType:'text/html'});
    }
    return route.fulfill({status:404,body:'Missing test resource'});
  });
  const page=await context.newPage();
  return {page,images};
}

function card(page) {return page.locator('.paw-page-motion');}
function animation(page) {return card(page).locator('img[aria-hidden=true]');}
async function waitImage(locator) {
  await locator.waitFor({state:'visible'});
  await locator.evaluate(img => img.decode());
}

test('Pawtopia’s default welcome plays approved art and keeps sign-in usable', async t => {
  const {page}=await mobile(t);
  await page.goto(site);
  await page.waitForURL('**/pawtopia-online.html?entry=home');
  await page.getByRole('link',{name:'Play Pawtopia',exact:true}).waitFor();
  const feature=card(page);
  assert.equal(await feature.count(),1);
  await feature.scrollIntoViewIfNeeded();
  await waitImage(animation(page));
  assert.match(await animation(page).getAttribute('src'),/\/home\.gif$/);
  assert.ok(await page.getByRole('link',{name:'Play Pawtopia',exact:true}).isEnabled());
  await feature.getByRole('button',{name:'Pause animation'}).tap();
  assert.equal(await animation(page).getAttribute('src'),null);
  await waitImage(feature.locator('img[alt]:not([aria-hidden])'));
});

test('reduced motion and data saver skip GIF requests until manually played', async t => {
  for (const settings of [{reducedMotion:'reduce'}, {}]) {
    const {page,images}=await mobile(t,settings);
    if (!settings.reducedMotion)
      await page.addInitScript(() => Object.defineProperty(navigator,'connection',{value:{saveData:true,addEventListener(){}}}));
    await page.goto(site+'pawtopia-shop-the-bakery.html');
    await card(page).scrollIntoViewIfNeeded();
    await waitImage(card(page).locator('img[alt]:not([aria-hidden])'));
    assert.equal(await animation(page).getAttribute('src'),null);
    assert.ok(!images.some(s=>s.endsWith('.gif')));
    assert.match(await card(page).locator('.paw-page-motion__visual').evaluate(v=>v.style.backgroundImage), /the-bakery\.jpg/);
    await card(page).getByRole('button',{name:'Play animation'}).tap();
    await waitImage(animation(page));
    assert.match(await animation(page).getAttribute('src'), /food\.gif$/);
    await card(page).getByRole('button',{name:'Pause animation'}).tap();
    assert.equal(await animation(page).getAttribute('src'),null);
  }
});

test('the Arena, a region, a deep error URL and the open-world controls keep their layouts', async t => {
  const {page}=await mobile(t,{reducedMotion:'reduce'});
  for (const [file,name] of [
    ['pawtopia-battle-arena.html','arena'], ['crystal-regions/blue-tech-mines.html','blue'],
    ['missing/path/test','recovery'], ['pawcade-side-scroll.html?game=0','arcade']
  ]) {
    await page.goto(site+file);
    await card(page).scrollIntoViewIfNeeded();
    await waitImage(card(page).locator('img[alt]:not([aria-hidden])'));
    assert.match(await card(page).locator('img[alt]:not([aria-hidden])').getAttribute('src'), new RegExp(name+'\\.webp$'));
    assert.equal(await card(page).evaluate(element=>Boolean(element.closest('[data-fullscreen-game]'))),false);
    assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth <= innerWidth+1));
  }
  await page.goto(site+'open-world-test.html');
  assert.ok(await page.locator('#act').isVisible());
  assert.ok(!await card(page).isVisible());
  await page.getByText('Trail animation',{exact:true}).tap();
  await card(page).getByRole('button',{name:'Play animation'}).tap();
  await waitImage(animation(page));
  assert.ok(await page.locator('#act').isVisible());
});
