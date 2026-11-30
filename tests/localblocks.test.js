const test = require('node:test');
const assert = require('node:assert');
const lb = require('../localblocks');
const ab = require('../aboutblocks');
const catalog = require('../blockcatalog');

test('menu, price list, area map and email list blocks: in the SPECS engine and the picker', () => {
  ['menutabs', 'pricelist', 'areamap', 'emailband'].forEach(t => { assert.ok(ab.SPECS[t], t); assert.ok(catalog.PICS[t], t); assert.ok(catalog.LIST.some(l => l[0] === t), t); });
  const p = ab.parse('menutabs', 'order: https://order.example.com\nreserve: javascript:alert(1)\ndish: Mains | Snapper | Mango salsa | $24 | Local');
  assert.equal(p.order, 'https://order.example.com'); assert.equal(p.reserve, '', 'only https links');
  assert.deepEqual(p.dish[0], { tab: 'Mains', name: 'Snapper', words: 'Mango salsa', price: '$24', tag: 'Local' });
  assert.equal(ab.parse('emailband', '').short, true, 'email only by default');
});

test('menu tabs: dishes share a tab by name, in the order they first appear', () => {
  const t = lb.menuTabs([{ tab: 'Mains', name: 'A' }, { tab: 'Starters', name: 'B' }, { tab: 'mains', name: 'C' }, { tab: '', name: 'D' }, { tab: 'Drinks', name: '' }]);
  assert.deepEqual(t.map(x => [x.name, x.dishes.map(d => d.name).join('')]), [['Mains', 'AC'], ['Starters', 'B'], ['Menu', 'D']]);
  assert.equal(new Set(t.map(x => x.id)).size, 3);
});

test('price list: Book opens booking with the service chosen, else the quote form, else no button', () => {
  const site = { sections: { booking: { enabled: true, services: [{ name: 'Full groom' }] }, services: { items: [{ title: 'Nail trim' }] } } };
  const r = lb.priceRows(site, [{ name: 'full groom', price: '$65' }, { name: 'Nail Trim' }, { name: 'Teeth' }, { name: '' }], '/site/x');
  assert.deepEqual(r.map(x => x.href), ['/site/x/book?service=Full%20groom', '/site/x/contact?service=Nail%20trim#contact', '']);
  const off = lb.priceRows({ sections: { booking: { enabled: false, services: [{ name: 'Full groom' }] }, services: { items: [] } } }, [{ name: 'Full groom' }], '');
  assert.equal(off[0].href, '', 'booking switched off: no Book button');
});

test('area map: home town in the middle, the others round it, links only to towns with their own page', () => {
  const site = { sections: { trust: { serviceAreas: ['Kissimmee', 'St. Cloud', 'Celebration'] } } };
  const areas = [{ name: 'St. Cloud', slug: 'st-cloud', text: 'Words' }, { name: 'Celebration', slug: 'celebration', text: '' }];
  const m = lb.areaMap(site, { town: [{ name: 'Poinciana' }, { name: 'st. cloud' }] }, '/site/x', areas);
  assert.equal(m.base.name, 'Poinciana', 'the first town the owner typed goes in the middle');
  assert.deepEqual(m.towns.map(t => t.name), ['st. cloud', 'Kissimmee', 'Celebration']);
  assert.equal(m.towns[0].href, '/site/x/areas/st-cloud'); assert.equal(m.towns[2].href, '');
  m.towns.forEach(t => { assert.ok(t.x >= 0 && t.x <= m.w && t.y >= 0 && t.y <= m.h); });
  assert.equal(lb.areaMap(site, { base: 'Orlando', auto: false }, '', []).base.name, 'Orlando');
  assert.equal(lb.areaMap({ sections: {} }, {}, '', []).base, null);
  const many = lb.areaMap({ sections: { trust: { serviceAreas: Array.from({ length: 20 }, (_, i) => 'Town ' + i) } } }, {}, '', []);
  assert.equal(many.towns.length, lb.MAX_TOWNS);
});
