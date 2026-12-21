const test = require('node:test');
const assert = require('node:assert');
const vb = require('../valuebento');
const catalog = require('../blockcatalog');
const gradients = require('../gradients');
const { ratio } = require('../contrast');

test('bento grid: words, panel and tiles; bad parts dropped', () => {
  const p = vb.parse([
    'label: Cust|omers', 'text: One', 'text: Two', 'text: Three', 'panel: none',
    'tile: logo |  | /uploads/logo.png |  | Paws Spa |  | 3 shops | Paws Spa logo | https://paws.example',
    'tile: photo | mint | javascript:alert(1) |  |  |  |  |  | ',
    'tile: photo |  | /uploads/a.jpg |  |  |  |  | Groomer drying a poodle | ',
    'tile: stat | zz |  | Repeat visits up by | 40% | More dogs come back | Since we started reminders |  | javascript:x',
    'tile: stat | mint |  |  |  |  |  |  | #x', 'noise'
  ].join('\n'));
  assert.equal(p.label, 'Cust omers'); assert.deepEqual(p.text, ['One', 'Two']); assert.equal(p.panel, 'none');
  assert.equal(p.tiles.length, 3, 'a photo with no safe picture and an empty stat are dropped');
  assert.deepEqual(p.tiles.map(t => t.kind), ['logo', 'photo', 'stat']);
  assert.equal(p.tiles[0].link, 'https://paws.example'); assert.equal(p.tiles[2].link, '', 'unsafe links go');
  assert.equal(p.tiles[2].color, '', 'an unknown color is automatic');
  assert.equal(vb.parse('panel: neon').panel, 'dark');
  assert.equal(vb.cleanBody('tile: stat |  |  |  | 2x |  |  |  | \nlabel: Hi\npanel: dark'), 'label: Hi\ntile: stat |  |  |  | 2x |  |  |  | ');
  const many = Array.from({ length: 30 }, (_, i) => `tile: stat |  |  |  | ${i} |  |  |  | `).join('\n');
  assert.equal(vb.parse(many).tiles.length, vb.MAX_TILES);
});

test('bento grid: automatic stat colors take turns, words always readable, no invented numbers', () => {
  const site = { name: 'Paws Spa', theme: { primaryColor: '#ffd400' } };
  const v = vb.view(site, { body: ['tile: stat |  |  |  | 1 |  |  |  | ', 'tile: logo |  |  |  | Acme |  |  |  | ', 'tile: stat |  |  |  | 2 |  |  |  | ', 'tile: stat |  |  |  | 3 |  |  |  | ', 'tile: stat | brand |  |  | 4 |  |  |  | '].join('\n') });
  assert.deepEqual(v.tiles.map(t => t.color), ['dark', 'dark', 'blue', 'mint', 'brand']);
  assert.equal(v.tiles[4].ink, '#111111', 'dark words on a yellow brand');
  assert.equal(v.tiles[1].altText, 'Acme');
  Object.values(vb.INKS).forEach(([bg, ink, big, muted]) => {
    assert.ok(ratio(bg, ink) >= 4.5); assert.ok(ratio(bg, muted) >= 4.5); assert.ok(ratio(bg, big) >= 3);
  });
  assert.equal(vb.view({}, { body: 'tile: stat | brand |  |  | 4 |  |  |  | ' }).tiles[0].color, 'blue', 'no brand color: blue');
  const empty = vb.view({ name: 'X', sections: { hero: { imageUrl: '/uploads/hero.jpg' } } }, {});
  assert.equal(empty.placeholder, true); assert.equal(empty.tiles.length, 9);
  empty.tiles.filter(t => t.kind === 'stat').forEach(t => assert.equal(t.big, '[Number]'));
  assert.equal(empty.tiles.find(t => t.kind === 'photo').src, '/uploads/hero.jpg', 'stand-in photos are the site\'s own');
  assert.ok(empty.tiles.every(t => t.kind === 'photo' || /^\[/.test(t.big)), 'every stand-in word is in [brackets]');
});

test('bento grid: in the picker under Words and lists, no card gradient', () => {
  const g = catalog.groups().find(x => x.id === 'words');
  const it = g.items.find(x => x.type === 'bentovp');
  assert.ok(it); assert.equal(it.name, 'Bento grid of numbers, logos and photos'); assert.match(it.pic, /#3896f6/);
  assert.equal(gradients.hasCards('bentovp'), false);
});
