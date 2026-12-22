const test = require('node:test');
const assert = require('node:assert');
const path = require('path');
const fs = require('fs');
const ejs = require('ejs');
const ts = require('../teamstory');
const ab = require('../aboutblocks');
const catalog = require('../blockcatalog');
const mixPage = require('../mixpage');
const { defaultSections, defaultTheme } = require('../defaults');

const site = () => ({ name: 'Test Shop', slug: 'test-shop', theme: defaultTheme(), sections: defaultSections() });
const render = (body, extra) => {
  const s = site(), blk = { id: 'btmtest1', type: 'aboutteam', heading: 'Made for [makers] by makers', body: ab.cleanBody('aboutteam', body), buttonText: 'Meet us', buttonUrl: '#contact', imageUrl: '/uploads/team.jpg', ...extra };
  return ejs.renderFile(path.join(__dirname, '../views/_story-blocks.ejs'), { ab: ab.view('aboutteam', s, blk, []), at: 'aboutteam', blk, site: s, teamStory: ts, aboutBlocks: ab });
};
const BODY = ['sub: A decade at the workbench', 'mark: /uploads/logo.png', 'text: We started in a garage.', 'text: Then we grew.',
  'alt: Our nine makers in the shop', 'chip: Family run', 'chip: Two shops', 'why: Why us?', 'whytext: Every job is checked twice.'].join('\n');

test('team story: in the SPECS engine, the picker, the mix names, the server list and the page markup', () => {
  const server = fs.readFileSync(path.join(__dirname, '../server.js'), 'utf8');
  const blocks = fs.readFileSync(path.join(__dirname, '../views/_blocks.ejs'), 'utf8');
  assert.ok(ab.SPECS.aboutteam && ab.SPECS.aboutteam.story);
  assert.equal(ab.SPECS.aboutteam.group, 'about');
  assert.ok(catalog.LIST.some(l => l[0] === 'aboutteam')); assert.ok(catalog.PICS.aboutteam);
  assert.equal(mixPage.BLOCK_KINDS.aboutteam, 'Team story with a why row');
  assert.ok(server.includes("'aboutteam'"));
  assert.match(blocks, /SPECS\[at\]\.story[\s\S]{0,80}_story-blocks/);
  ts.SPECS.aboutteam.fields.forEach(f => assert.match(f.k, /^[a-z]+$/));
});

test('team story: cleaning twice changes nothing; six tags at most', () => {
  const once = ab.cleanBody('aboutteam', BODY + '\n' + Array.from({ length: 9 }, (_, i) => `chip: Tag ${i}`).join('\n'));
  assert.equal(ab.cleanBody('aboutteam', once), once);
  assert.equal((once.match(/^chip:/gm) || []).length, 6);
});

test('team story: draws the serif heading, story, photo with alt and tags, and the why row', async () => {
  const html = await render(BODY);
  assert.match(html, /<h2 class="sg-tm-h">Made for <em class="sg-hl">makers<\/em> by makers<\/h2>/);
  assert.match(html, /class="sg-tm-sub">A decade at the workbench/);
  assert.match(html, /sg-tm-mark-tile"><img src="\/uploads\/logo.png"/);
  assert.equal((html.match(/class="sg-tm-p"/g) || []).length, 2);
  assert.match(html, /<img src="\/uploads\/team.jpg" alt="Our nine makers in the shop"/);
  assert.equal((html.match(/<li>/g) || []).length, 2);
  assert.match(html, /<h3 class="sg-tm-why-h">Why us\?<\/h3>/);
  assert.match(html, /class="sg-tm-btn" href="#contact">Meet us/);
  assert.match(html, /--tm-ink: #070604/);
});

test('team story: nothing made up when empty; the logo tile can be turned off', async () => {
  const empty = await render('', { imageUrl: '', heading: '', buttonText: '' });
  assert.doesNotMatch(empty, /sg-tm-chips|sg-tm-why|sg-tm-mark|sg-tm-head|sg-tm-p"/);
  const off = await render(BODY + '\nlogo: off');
  assert.doesNotMatch(off, /sg-tm-mark/);
});

test('team story: words stay readable when the owner picks a dark background but keeps the dark ink', () => {
  const v = ab.view('aboutteam', site(), { type: 'aboutteam', body: 'bg: #101010' }, []);
  assert.equal(ts.ink(v), '#ffffff');
  const own = ab.view('aboutteam', site(), { type: 'aboutteam', body: 'bg: #101010\nink: #f3e9dc' }, []);
  assert.equal(ts.ink(own), '#f3e9dc');
});
