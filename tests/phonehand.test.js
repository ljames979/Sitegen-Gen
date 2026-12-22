const test = require('node:test');
const assert = require('node:assert');
const ph = require('../phonehand');
const catalog = require('../blockcatalog');

test('phone in a hand: words, second button, phone screen, pictures and colors; bad parts dropped', () => {
  const p = ph.parse([
    'label: New', 'text: One', 'text: Two', 'text: Three', 'button2: See prices | #services', 'alt: Dog on a sofa',
    'screen: /uploads/app.png', 'card: Next visit | Sat 10:00 AM',
    'row: Bath | $45', 'row: Nails |', 'row: Teeth | $15', 'row: Ears | $10', 'row: Fifth | $1',
    'hand: javascript:alert(1)', 'skin: 9', 'bg: #ZZZZZZ', 'btn: #1863DB', 'noise'
  ].join('\n'));
  assert.equal(p.label, 'New'); assert.deepEqual(p.text, ['One', 'Two']);
  assert.deepEqual(p.button2, { text: 'See prices', url: '#services' });
  assert.equal(p.alt, 'Dog on a sofa'); assert.equal(p.screen, '/uploads/app.png');
  assert.deepEqual(p.card, { small: 'Next visit', big: 'Sat 10:00 AM' });
  assert.equal(p.rows.length, ph.MAX_ROWS); assert.deepEqual(p.rows[1], { text: 'Nails', value: '' });
  assert.equal(p.hand, '', 'an unsafe link is dropped'); assert.equal(p.skin, '3'); assert.equal(p.bg, ''); assert.equal(p.btn, '#1863db');
  assert.equal(ph.parse('button2: Go | javascript:x').button2, null);
  assert.equal(ph.cleanBody('btn: #112233\nrow: A | 1\nlabel: L\nskin: 3'), 'label: L\nrow: A | 1\nbtn: #112233');
  assert.equal(ph.cleanSide('nope'), 'menu'); assert.equal(ph.cleanSide('none'), 'none');
});

test('phone in a hand: h1 only when it opens the page, colors read well, the photo falls back to the site photo', () => {
  const site = { name: 'Paws Spa', theme: { primaryColor: '#ffd400' }, sections: { hero: { imageUrl: '/uploads/hero.jpg' }, contact: { phone: '(407) 555-0100' } } };
  const blk = { heading: 'Grooming in [Kissimmee]', side: 'menu', buttonText: 'Book', buttonUrl: '#contact', body: 'skin: 5' };
  const v = ph.view(site, blk, [], [{ label: 'Home', href: '/' }], true);
  assert.equal(v.tag, 'h1'); assert.equal(ph.view(site, blk, [], [], false).tag, 'h2');
  assert.equal(v.bg, ph.DEF_BG); assert.equal(v.ink, '#ffffff', 'white words on the deep green');
  assert.equal(v.accent, '#ffd400'); assert.equal(v.accentInk, '#111111', 'dark words on a yellow button');
  assert.equal(v.photo.src, '/uploads/hero.jpg'); assert.equal(v.photoOwn, false); assert.equal(v.photoAlt, 'Paws Spa');
  assert.equal(v.skin, ph.SKINS[4][2]); assert.equal(v.initial, 'P');
  assert.equal(v.menu.call.href, 'tel:4075550100');
  assert.equal(v.card, null); assert.deepEqual(v.rows, [], 'nothing made up on the phone screen');
  const light = ph.view(site, { body: 'bg: #f5f5f0', imageUrl: '/uploads/sofa.mp4', side: 'none' }, [], [], false);
  assert.equal(light.ink, '#111111'); assert.equal(light.menu, null);
  assert.equal(light.photo.kind, 'video'); assert.equal(light.photo.src, '/uploads/sofa.mp4#t=0.1');
  assert.equal(ph.view({ sections: {} }, {}, [], [], false).photo, null, 'no photo anywhere: a soft color band');
  assert.equal(ph.mediaOf('https://youtu.be/dQw4w9WgXcQ'), null);
});

test('phone in a hand: in the catalog as a page top', () => {
  const info = catalog.info('phonehand');
  assert.equal(info.group, 'tops'); assert.match(catalog.pic('phonehand'), /<svg/);
});
