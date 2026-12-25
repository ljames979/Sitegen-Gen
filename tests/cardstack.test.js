const test = require('node:test');
const assert = require('node:assert');
const cs = require('../cardstack');
const catalog = require('../blockcatalog');

test('card stack: words, second button, points, pace, color and cards; bad parts dropped', () => {
  const p = cs.parse([
    'label: Open | daily', 'text: One', 'text: Two', 'text: Three', 'button2: See prices | #services',
    'point: A', 'point: B', 'point: C', 'point: D', 'point: E', 'speed: 2', 'bg: #112233',
    'card: /uploads/a.jpg | Big | Small | tl | A groomer', 'card: /uploads/b.mp4 |  |  | zz | ', 'card: javascript:alert(1) |  |  |  | ', 'noise'
  ].join('\n'));
  assert.equal(p.label, 'Open daily');
  assert.deepEqual(p.text, ['One', 'Two']);
  assert.deepEqual(p.button2, { text: 'See prices', url: '#services' });
  assert.deepEqual(p.points, ['A', 'B', 'C', 'D']);
  assert.equal(p.speed, '2'); assert.equal(p.bg, '#112233');
  assert.equal(p.cards.length, 2, 'a card with nothing safe on it is dropped');
  assert.deepEqual(p.cards[0], { src: '/uploads/a.jpg', big: 'Big', small: 'Small', spot: 'tl', alt: 'A groomer' });
  assert.equal(p.cards[1].spot, 'bl');
  assert.equal(cs.parse('speed: 9').speed, '1');
  assert.equal(cs.parse('button2: Go | javascript:alert(1)').button2, null);
  assert.equal(cs.parse('bg: red').bg, '');
  assert.equal(cs.cleanBody('card: /uploads/a.jpg | Hi |  | c | \nlabel: New'), 'label: New\ncard: /uploads/a.jpg | Hi |  | c | ');
  assert.equal(cs.cleanSide('none'), 'none'); assert.equal(cs.cleanSide('x'), 'menu');
});

test('card stack: as many cards as the owner adds (up to the cap)', () => {
  const many = Array.from({ length: 40 }, (_, i) => `card: /uploads/p${i}.jpg | Card ${i} |  | bl | `).join('\n');
  assert.equal(cs.parse(many).cards.length, cs.MAX_CARDS);
});

test('card stack: videos loop, the heading is the h1 only when the block opens the page, alt text is never empty', () => {
  const site = { name: 'Paws Spa', theme: { primaryColor: '#7c3aed' }, sections: { contact: { phone: '(407) 555-0100' } } };
  const blk = { heading: 'Grooming in [Kissimmee]', side: 'menu', buttonText: 'Book', buttonUrl: '#contact', body: 'card: /uploads/a.mp4 |  |  | bl | \ncard: /uploads/b.jpg | Baths |  | bl | ' };
  const v = cs.view(site, blk, [], [{ label: 'Home', href: '/' }], true);
  assert.equal(v.tag, 'h1');
  assert.equal(cs.view(site, blk, [], [], false).tag, 'h2');
  assert.equal(v.cards[0].media.kind, 'video'); assert.equal(v.cards[0].media.src, '/uploads/a.mp4#t=0.1');
  assert.equal(v.cards[0].altText, 'Paws Spa'); assert.equal(v.cards[1].altText, 'Baths');
  assert.equal(v.menu.call.href, 'tel:4075550100'); assert.deepEqual(v.menu.links, [{ label: 'Home', href: '/' }]);
  assert.equal(v.speed, 1000); assert.equal(v.ink, '#ffffff');
  assert.equal(cs.view(site, { side: 'none' }, [], [], true).menu, null);
});

test('card stack: empty = the site photos, else plain brand-colored cards', () => {
  const withPhotos = cs.view({ sections: { hero: { imageUrl: '/uploads/hero.jpg' } } }, {}, [], [], false);
  assert.equal(withPhotos.cards[0].media.src, '/uploads/hero.jpg'); assert.equal(withPhotos.filled, false);
  const plain = cs.view({ theme: { primaryColor: '#ff0000' }, sections: {} }, {}, [], [], false);
  assert.equal(plain.cards.length, 4); assert.equal(plain.cards[0].color, '#ff0000'); assert.ok(plain.cards[0].on);
  assert.equal(cs.cardMedia('https://youtu.be/dQw4w9WgXcQ'), null, 'YouTube cannot sit in a card');
});

test('card stack: in the catalog as a page top', () => {
  const info = catalog.info('cardstack');
  assert.equal(info.group, 'tops'); assert.match(catalog.pic('cardstack'), /<svg/);
});

test('card stack: the brand glow goes away with a picked background; own menu links join the site pages', () => {
  const site = { name: 'TSG', theme: { primaryColor: '#f97316', hideMenu: false }, sections: { contact: { phone: '305-419-0198' } } };
  assert.equal(cs.view(site, { body: '' }, [], [], true).glow, true, 'deep night: glow on');
  const white = cs.view(site, { body: 'bg: #ffffff' }, [], [], true);
  assert.equal(white.glow, false, 'own background: no glow'); assert.equal(white.ink, '#111111');
  assert.equal(cs.view(site, { body: 'bg: #ffffff\nglow: on' }, [], [], true).glow, true, 'unless the owner ticks it');
  const panel = cs.view(site, { bg: 'white', body: '' }, [], [], true);
  assert.equal(panel.blockBg, true); assert.equal(panel.glow, false); assert.equal(panel.ink, '', 'the panel colors the words');
  const m = cs.view(site, { side: 'menu', body: 'link: Services | #services\nlink: contact | #contact\nlink: Bad | javascript:x' }, [], [{ label: 'Contact', href: '/contact' }], true).menu;
  assert.deepEqual(m.links, [{ label: 'Contact', href: '/contact' }, { label: 'Services', href: '#services' }], 'no repeats, no unsafe links');
  assert.equal(cs.view({ ...site, theme: { hideMenu: true } }, { side: 'menu', body: '' }, [], [{ label: 'Contact', href: '/contact' }], true).menu.links.length, 0);
  assert.equal(cs.cleanBody('glow: off\nlink: A | #a\nglow: maybe'), 'link: A | #a');
});
