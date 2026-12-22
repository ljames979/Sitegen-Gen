const test = require('node:test');
const assert = require('node:assert');
const tr = require('../teamrow');
const catalog = require('../blockcatalog');
const gradients = require('../gradients');

test('team cards that scroll: words, colors, letters and people; bad parts dropped', () => {
  const p = tr.parse([
    'label: Our | team', 'text: One', 'text: Two', 'text: Three', 'look: brand', 'font: site',
    'person: /uploads/a.jpg | Maria Lopez | Head groomer | Maria smiling with a poodle',
    'person: javascript:alert(1) | Sam |  | ', 'person:  |  |  | only alt', 'noise'
  ].join('\n'));
  assert.equal(p.label, 'Our team'); assert.deepEqual(p.text, ['One', 'Two']);
  assert.equal(p.look, 'brand'); assert.equal(p.font, 'site');
  assert.equal(p.people.length, 2, 'a person with no photo, name or job title is dropped');
  assert.deepEqual(p.people[0], { src: '/uploads/a.jpg', name: 'Maria Lopez', role: 'Head groomer', alt: 'Maria smiling with a poodle' });
  assert.equal(p.people[1].src, '', 'an unsafe photo link is dropped');
  assert.equal(tr.parse('look: neon\nfont: comic').look, 'teal'); assert.equal(tr.parse('font: comic').font, 'serif');
  assert.equal(tr.cleanBody('person: /a.jpg | Ann | Owner | \nlabel: New\nlook: teal\nfont: serif'), 'label: New\nperson: /a.jpg | Ann | Owner | ');
  const many = Array.from({ length: 40 }, (_, i) => `person:  | P${i} |  | `).join('\n');
  assert.equal(tr.parse(many).people.length, tr.MAX_PEOPLE);
});

test('team cards that scroll: placeholders when empty, alt never empty, tints take turns, brand band keeps contrast', () => {
  const v = tr.view({ name: 'Paws Spa', theme: {} }, { heading: 'Meet [us]', body: '' });
  assert.equal(v.placeholder, true); assert.equal(v.count, 4); assert.equal(v.people[0].name, '[Name]'); assert.equal(v.people[0].initial, 'N');
  const w = tr.view({ theme: { primaryColor: '#fde047' } }, { body: 'look: brand\nperson: /a.jpg | Ann | Owner | \nperson: /b.jpg |  | Groomer | Brushing a cat\nperson:  | Bo |  | ' });
  assert.deepEqual(w.people.map(p => p.altText), ['Ann, Owner', 'Brushing a cat', 'Bo']);
  assert.deepEqual(w.people.map(p => p.tint), ['clay', 'sand', 'cocoa']);
  assert.equal(w.look, 'brand'); assert.match(w.bandStyle, /--tr-bg:#fde047;--tr-on:#1f140b/, 'dark words on a light brand color');
  assert.match(tr.view({ theme: { primaryColor: '#1e3a8a' } }, { body: 'look: brand' }).bandStyle, /--tr-on:#fff4e7/);
  assert.equal(tr.view({ theme: {} }, { body: 'look: brand' }).look, 'teal', 'no brand color: the teal band');
  assert.equal(tr.wantsSerif({ sections: { blocks: { items: [{ type: 'teamrow', body: '' }] } } }), true);
  assert.equal(tr.wantsSerif({ sections: { blocks: { items: [{ type: 'teamrow', body: 'font: site' }] } } }), false);
});

test('team cards that scroll: in the About group of the picker, with a picture; no card gradient', () => {
  const info = catalog.info('teamrow');
  assert.equal(info.group, 'about'); assert.match(catalog.pic('teamrow'), /<svg/);
  assert.equal(gradients.hasCards('teamrow'), false);
});
