const test = require('node:test');
const assert = require('node:assert');
const fs = require('node:fs');
const path = require('node:path');
const fsc = require('../firstscreen');
const ab = require('../aboutblocks');
const catalog = require('../blockcatalog');
const auto = require('../autosite');
const { TEMPLATES } = require('../templates');

const site = (extra) => ({ sections: { contact: { acceptSubmissions: true, phone: '407-555-0100' }, testimonials: { items: [] }, trust: { stats: [], badges: [], serviceAreas: [] }, ...(extra || {}) } });

test('first screen blocks: in the SPECS engine, the picker and the block lists', () => {
  ['quotehero', 'proofbar'].forEach(t => { assert.ok(ab.SPECS[t]); assert.ok(catalog.PICS[t]); assert.ok(catalog.LIST.some(l => l[0] === t)); });
  assert.equal(ab.SPECS.quotehero.group, 'tops'); assert.equal(ab.SPECS.proofbar.group, 'words');
  const server = fs.readFileSync(path.join(__dirname, '..', 'server.js'), 'utf8');
  assert.match(server, /'quotehero', 'proofbar'/);
  const p = ab.parse('quotehero', 'check: Free estimates\ncheck: Same-day service\ncheck: Licensed\ncheck: dropped\nrating: off\nsend: Get my quote\nshade: #112233');
  assert.equal(p.check.length, 3); assert.equal(p.rating, false); assert.equal(p.send, 'Get my quote'); assert.equal(p.shade, '#112233');
});

test('rating: Google first, else 3 or more of the site\'s own rated reviews, never made up', () => {
  assert.equal(fsc.rating(site(), null), null);
  const two = site({ testimonials: { items: [{ rating: 5 }, { rating: 4 }] } });
  assert.equal(fsc.rating(two, null), null, 'two reviews are not enough');
  const three = site({ testimonials: { items: [{ rating: 5 }, { rating: 4 }, { rating: 5 }, { text: 'no stars' }] } });
  assert.deepEqual(fsc.rating(three, null), { value: 4.7, count: 3, source: 'site', url: '' });
  assert.equal(fsc.ratingWords(fsc.rating(three, null)), '4.7 from 3 reviews');
  const g = fsc.rating(three, { rating: 4.86, count: 120, url: 'https://maps.google.com/x' });
  assert.equal(g.source, 'google'); assert.equal(g.value, 4.9);
  assert.equal(fsc.ratingWords(g), '4.9 from 120 Google reviews');
  assert.equal(fsc.rating(site(), { rating: 9 }), null, 'a broken Google number is ignored');
});

test('proof: own facts first, then Trust numbers, badges and towns; no repeats; switch off = own facts only', () => {
  const s = site({ trust: { stats: [{ value: '15+', label: 'Years in business' }], badges: ['Licensed & Insured', 'Family owned'], serviceAreas: ['Kissimmee', 'St. Cloud', 'Celebration', 'Poinciana', 'Orlando'] } });
  assert.equal(fsc.areaLine(s), 'Serving Kissimmee, St. Cloud, Celebration and 2 more');
  assert.equal(fsc.areaLine(site({ trust: { serviceAreas: ['A', 'B'] } })), 'Serving A and B');
  const p = fsc.proof(s, { auto: true, fact: [{ words: 'Family owned' }, { words: 'Free estimates' }] }, null);
  assert.deepEqual(p.items, ['Family owned', 'Free estimates', '15+ years in business', 'Licensed & Insured', 'Serving Kissimmee, St. Cloud, Celebration and 2 more']);
  assert.equal(p.rating, null);
  assert.deepEqual(fsc.proof(s, { auto: false, fact: [{ words: 'Free estimates' }] }, { rating: 5, count: 3 }), { rating: null, ratingText: '', items: ['Free estimates'] });
  const many = fsc.proof(site({ trust: { badges: ['a', 'b', 'c', 'd', 'e', 'f', 'g'] } }), { auto: true, fact: [] }, { rating: 4.5, count: 10 });
  assert.equal(many.items.length + 1, fsc.MAX_FACTS);
});

test('form shows only with "Take messages", and in a static copy only on Netlify', () => {
  assert.equal(fsc.formOn(site(), false, false), true);
  assert.equal(fsc.formOn(site(), true, false), false);
  assert.equal(fsc.formOn(site(), true, true), true);
  assert.equal(fsc.formOn(site({ contact: { acceptSubmissions: false } }), false, false), false);
});

function gen(id, extra) {
  const tpl = TEMPLATES.find(x => x.id === id);
  const s = { name: 'Test Co', theme: { primaryColor: '#0369a1', accentColor: '#0c2a43', homeLayout: 'full' }, sections: {
    hero: { ctaText: 'Get a Quote', subheadline: 'A short, compelling tagline goes here.' }, about: { body: 'We started in our garage. We care about doing it right.' },
    services: { items: tpl.services.slice() }, contact: { phone: '407-555-0100', acceptSubmissions: true, social: {} },
    trust: { stats: [{ value: '12', label: 'Years in business' }], badges: ['Licensed & Insured'], serviceAreas: ['Orlando', 'Kissimmee'] },
    meta: { city: 'Orlando' }, gallery: { images: [] }, blocks: { items: [] }, ...(extra || {}) } };
  return { s, p: auto.plan(s, { industryId: id, label: tpl.label, gallery: ['https://img.example/1.jpg', 'https://img.example/2.jpg'] }) };
}

test('generator: trades open with the quote-form top and the proof bar, in the trade\'s order', () => {
  const { s, p } = gen('plumbing');
  const top = s.sections.blocks.items.find(b => b.type === 'quotehero'), bar = s.sections.blocks.items.find(b => b.type === 'proofbar');
  assert.equal(p.mix[0].v, top.id); assert.equal(p.mix[1].v, bar.id);
  assert.match(top.heading, /^Plumbing in \[Orlando\]$/);
  assert.doesNotMatch(top.body, /compelling tagline/, 'the placeholder tagline is never used');
  assert.match(top.body, /check: Licensed & Insured/);
  assert.equal(ab.cleanBody('quotehero', top.body), top.body);
  const contrast = require('../contrast');
  const v = ab.parse('quotehero', top.body);
  assert.ok(contrast.ratio(v.color, v.shade) >= 3, 'the send button stands out on the shade');
  // services come before reviews, the contact block closes the page
  const fams = p.mix.map(m => m.f);
  if (fams.includes('testimonials')) assert.ok(fams.indexOf('services') < fams.indexOf('testimonials'));
  assert.equal(p.mix[p.mix.length - 1].v, s.sections.blocks.items.find(b => b.type === 'shapeform').id);
});

test('generator: no facts -> no proof bar; restaurants keep their hero; order helper keeps blocks with their section', () => {
  const { s } = gen('plumbing', { trust: { stats: [], badges: [], serviceAreas: [] } });
  assert.ok(!s.sections.blocks.items.some(b => b.type === 'proofbar'));
  const r = gen('restaurant');
  assert.ok(!r.s.sections.blocks.items.some(b => b.type === 'quotehero'));
  assert.equal(r.p.mix[0].f, 'hero');
  const out = auto.arrange([{ k: 'lib', f: 'hero' }, { k: 'lib', f: 'faq' }, { k: 'blk', f: 'own', v: 'x' }, { k: 'lib', f: 'services' }, { k: 'lib', f: 'banner' }], 'trades');
  assert.deepEqual(out.map(m => m.f), ['hero', 'services', 'banner', 'faq', 'own']);
});
