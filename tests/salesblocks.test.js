const test = require('node:test');
const assert = require('node:assert');
const fs = require('node:fs');
const path = require('node:path');
const sb = require('../salesblocks');
const fsc = require('../firstscreen');
const ab = require('../aboutblocks');
const catalog = require('../blockcatalog');

test('proof and offer blocks: in the SPECS engine, the picker and the block lists', () => {
  ['glance', 'offers', 'jobs', 'guarantee'].forEach(t => { assert.ok(ab.SPECS[t], t); assert.ok(catalog.PICS[t], t); assert.ok(catalog.LIST.some(l => l[0] === t), t); });
  assert.equal(ab.SPECS.jobs.group, 'photos'); assert.equal(ab.SPECS.offers.group, 'words');
  const server = fs.readFileSync(path.join(__dirname, '..', 'server.js'), 'utf8');
  assert.match(server, /'glance', 'offers', 'jobs', 'guarantee'/);
  const p = ab.parse('offers', 'offer: $50 off | Water heater | One per home | 2099-12-31\noffer: a|b|c|d\noffer: e|f|g|h\noffer: dropped|x|y|z');
  assert.equal(p.offer.length, 3); assert.equal(p.offer[0].ends, '2099-12-31');
  const j = ab.parse('jobs', 'job: javascript:alert(1) | /uploads/b.jpg | St. Cloud | Leak');
  assert.equal(j.job[0].photo, '', 'an unsafe photo address is dropped'); assert.equal(j.job[0].before, '/uploads/b.jpg');
});

test('offers: ended offers hide, a bad end date never hides one, and the end date reads in words', () => {
  const list = [{ amount: '$50 off', ends: '2026-12-31' }, { title: 'Old', ends: '2026-11-01' }, { amount: '10%', ends: 'soon' }, { amount: '', title: '' }];
  assert.deepEqual(sb.liveOffers(list, '2026-11-30').map(o => o.amount || o.title), ['$50 off', '10%']);
  assert.equal(sb.liveOffers(list, '2026-12-31').length, 2, 'still shows on its last day');
  assert.equal(sb.endsWords('2026-12-31'), 'Ends Dec 31, 2026');
  assert.equal(sb.endsWords('2026-13-01'), ''); assert.equal(sb.endsWords(''), '');
});

test('offers: Claim goes to the quote form, else the contact form block, else the Contact page', () => {
  const s = (items) => ({ sections: { blocks: { items } } });
  assert.equal(sb.claimHref(s([{ type: 'quotehero' }]), '/site/x'), '#quote');
  assert.equal(sb.claimHref(s([{ type: 'shapeform', page: 'home' }]), '/site/x'), '#form');
  assert.equal(sb.claimHref(s([{ type: 'quotehero', page: 'about' }]), '/site/x'), '/site/x/contact');
  assert.equal(sb.claimHref({}, ''), '/contact');
});

test('jobs: the town links to its own page only when that page has words', () => {
  const areas = [{ name: 'St. Cloud', slug: 'st-cloud', text: 'We serve St. Cloud' }, { name: 'Celebration', slug: 'celebration', text: '' }];
  assert.equal(sb.townLink(areas, 'st. cloud', '/site/x'), '/site/x/areas/st-cloud');
  assert.equal(sb.townLink(areas, 'Celebration', '/site/x'), '');
  assert.equal(sb.townLink(areas, '', '/site/x'), '');
});

test('at a glance: the owner\'s words first, then the site\'s, and nothing made up', () => {
  const site = { sections: { services: { items: [{ title: 'Leaks' }, { title: 'Drains' }, { title: 'Heaters' }, { title: 'Sewers' }] }, contact: { phone: '407-555-0100', address: '' },
    trust: { serviceAreas: ['Kissimmee', 'St. Cloud'] }, hours: { items: [{ day: 'Mon-Fri', time: '8am-6pm' }] } } };
  const g = fsc.glance(site, { price: '', row: [{ what: 'Payment', words: 'Cash and card' }] });
  assert.deepEqual(g.map(l => l.label), ['What we do', 'Where', 'Hours', 'How to book', 'Payment']);
  assert.equal(g[0].words, 'Leaks, Drains, Heaters and more'); assert.equal(g[1].words, 'Serving Kissimmee and St. Cloud');
  assert.equal(g[3].words, 'Call 407-555-0100');
  assert.ok(!g.some(l => l.label === 'Prices'), 'no price unless the owner typed one');
  const off = fsc.glance(site, { auto: false, hours: false, what: 'Plumbing' });
  assert.deepEqual(off.map(l => l.label), ['What we do']);
});
