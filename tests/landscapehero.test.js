const test = require('node:test');
const assert = require('node:assert');
const ls = require('../landscapehero');
const catalog = require('../blockcatalog');

test('product on a landscape: words, second button, pictures, device, alt and color; bad parts dropped', () => {
  const p = ls.parse([
    'label: New | online', 'text: One', 'text: Two', 'text: Three', 'button2: See how | #services',
    'photo: /uploads/hills.jpg', 'screen: /uploads/app.png', 'device: tablet', 'alt: Booking | calendar', 'bg: #0A1B2C', 'noise'
  ].join('\n'));
  assert.equal(p.label, 'New online');
  assert.deepEqual(p.text, ['One', 'Two']);
  assert.deepEqual(p.button2, { text: 'See how', url: '#services' });
  assert.equal(p.photo, '/uploads/hills.jpg'); assert.equal(p.screen, '/uploads/app.png');
  assert.equal(p.device, 'tablet'); assert.equal(p.alt, 'Booking calendar'); assert.equal(p.bg, '#0a1b2c');
  assert.equal(ls.parse('device: tv').device, 'laptop');
  assert.equal(ls.parse('photo: javascript:alert(1)').photo, '');
  assert.equal(ls.parse('screen: /a b.png').screen, '');
  assert.equal(ls.parse('button2: Go | javascript:alert(1)').button2, null);
  assert.equal(ls.parse('bg: navy').bg, '');
  assert.equal(ls.cleanBody('device: laptop\nscreen: /uploads/a.png\nlabel: Hi'), 'label: Hi\nscreen: /uploads/a.png');
  assert.equal(ls.cleanSide('none'), 'none'); assert.equal(ls.cleanSide('x'), 'menu');
});

test('product on a landscape: view picks h1/h2, contrast, video files, and a laptop for the sample screen', () => {
  const site = { name: 'Paws Spa', theme: {}, sections: { contact: { phone: '(407) 555-0100' } } };
  let v = ls.view(site, { heading: 'Grooming in [Kissimmee]', body: 'screen: /uploads/rec.mp4\ndevice: phone', side: 'menu' }, [{ label: 'Home', href: '/' }], true);
  assert.equal(v.tag, 'h1'); assert.equal(v.bg, ls.DEFAULT_BG); assert.equal(v.ink, '#ffffff'); assert.ok(v.dark);
  assert.deepEqual(v.screen, { kind: 'video', src: '/uploads/rec.mp4#t=0.1' }); assert.ok(v.hasVideo);
  assert.equal(v.frame, 'phone'); assert.equal(v.alt, 'Grooming in Kissimmee', 'no alt: the heading words');
  assert.equal(v.menu.call.href, 'tel:4075550100'); assert.equal(v.photo, null);
  v = ls.view(site, { heading: 'x', body: 'device: none\nbg: #f4f4f4', side: 'none' }, [], false);
  assert.equal(v.tag, 'h2'); assert.equal(v.ink, '#111111'); assert.equal(v.frame, 'laptop', 'no picture: the sample dashboard sits in a laptop');
  assert.equal(v.menu, null); assert.equal(v.hasVideo, false);
  assert.equal(ls.mediaOf('https://www.youtube.com/watch?v=abcdefghijk'), null, 'YouTube cannot fill a screen');
});

test('product on a landscape: in the block picker under Page tops', () => {
  const g = catalog.groups().find(x => x.id === 'tops');
  assert.ok(g.items.some(i => i.type === 'landscape' && i.name === 'Product on a landscape photo'));
});
