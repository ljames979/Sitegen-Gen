const test = require('node:test');
const assert = require('node:assert');
const vr = require('../videorows');
const catalog = require('../blockcatalog');

test('video windows: words, frame, bars and rows; bad parts dropped', () => {
  const p = vr.parse([
    'label: How | it works', 'text: One', 'text: Two', 'text: Three', 'frame: sunset', 'bars: off',
    'row: /uploads/a.mp4 | FL Studio | Bath time | Gentle baths | Warm water and soft towels. | peach | Groomer bathing a poodle',
    'row: /uploads/b.jpg |  |  | Nails |  | zz | ', 'row: javascript:alert(1) |  |  |  |  |  | ', 'noise'
  ].join('\n'));
  assert.equal(p.label, 'How it works');
  assert.deepEqual(p.text, ['One', 'Two']);
  assert.equal(p.frame, 'sunset'); assert.equal(p.bars, false);
  assert.equal(p.rows.length, 2, 'a row with nothing safe on it is dropped');
  assert.deepEqual(p.rows[0], { src: '/uploads/a.mp4', title: 'FL Studio', tag: 'Bath time', heading: 'Gentle baths', text: 'Warm water and soft towels.', pill: 'peach', alt: 'Groomer bathing a poodle' });
  assert.equal(p.rows[1].pill, '', 'an unknown pill color takes turns');
  assert.equal(vr.parse('frame: neon').frame, 'meadow'); assert.equal(vr.parse('').bars, true);
  assert.equal(vr.cleanBody('row: /uploads/a.jpg |  | Hi |  |  |  | \nlabel: New\nbars: on'), 'label: New\nrow: /uploads/a.jpg |  | Hi |  |  |  | ');
  assert.equal(vr.cleanSide('left'), 'left'); assert.equal(vr.cleanSide('x'), 'right');
  const many = Array.from({ length: 20 }, (_, i) => `row: /uploads/p${i}.jpg |  |  | Row ${i} |  |  | `).join('\n');
  assert.equal(vr.parse(many).rows.length, vr.MAX_ROWS);
});

test('video windows: rows swap sides, pills take turns, videos loop, alt text is never empty', () => {
  const site = { name: 'Paws Spa', theme: { primaryColor: '#7c3aed' } };
  const v = vr.view(site, { side: 'right', body: 'row: /uploads/a.mp4 |  | Baths |  |  |  | \nrow: /uploads/b.jpg |  |  | Nails |  | mint | \nrow: https://youtu.be/dQw4w9WgXcQ |  |  | Tube |  |  | ' });
  assert.deepEqual(v.rows.map(r => r.winRight), [true, false, true]);
  assert.deepEqual(v.rows.map(r => r.pillColor), ['blue', 'mint', 'mint']);
  assert.equal(v.rows[0].media.kind, 'video'); assert.equal(v.rows[0].media.src, '/uploads/a.mp4#t=0.1');
  assert.equal(v.rows[2].media, null, 'YouTube cannot sit in a window');
  assert.equal(v.rows[0].altText, 'Baths'); assert.equal(v.rows[2].altText, 'Tube'); assert.equal(v.rows[0].winTitle, 'Paws Spa');
  assert.deepEqual(vr.view(site, { side: 'left', body: 'row: /a.jpg |  |  | A |  |  | ' }).rows.map(r => r.winRight), [false]);
  assert.equal(vr.view({}, { body: 'frame: brand' }).frame, 'meadow', 'no brand color: the default edge');
});

test('video windows: empty = the site services, else its photos', () => {
  const svc = [{ title: 'Baths', description: 'Warm and gentle.', imageUrl: '/uploads/bath.jpg' }, { title: 'Nails', description: '' }];
  const v = vr.view({ sections: { hero: { imageUrl: '/uploads/hero.jpg' } } }, {}, svc);
  assert.equal(v.filled, false); assert.equal(v.rows.length, 2);
  assert.equal(v.rows[0].heading, 'Baths'); assert.equal(v.rows[0].text, 'Warm and gentle.'); assert.equal(v.rows[0].src, '/uploads/bath.jpg');
  assert.equal(v.rows[0].tag, '', 'no made-up pill words');
  const photos = vr.view({ sections: { hero: { imageUrl: '/uploads/hero.jpg' } } }, {}, []);
  assert.equal(photos.rows[0].src, '/uploads/hero.jpg'); assert.equal(photos.rows[0].heading, '');
});

test('video windows: in the catalog with photos and video', () => {
  const info = catalog.info('videorows');
  assert.equal(info.group, 'photos'); assert.match(catalog.pic('videorows'), /<svg/);
});
