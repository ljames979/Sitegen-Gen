const test = require('node:test');
const assert = require('node:assert');
const sh = require('../skyhero');
const catalog = require('../blockcatalog');
const contrast = require('../contrast');

test('centered words over a photo: words, second button, veil, button color, photo spot, description; bad parts dropped', () => {
  const p = sh.parse(['label: New | here', 'text: One', 'text: Two', 'text: Three', 'button2: See prices | #services', 'shade: heavy',
    'btn: #005032', 'accent: #c69969', 'focus: bottom', 'alt: Downtown at dusk', 'noise: x'].join('\n'));
  assert.equal(p.label, 'New here'); assert.deepEqual(p.text, ['One', 'Two']);
  assert.deepEqual(p.button2, { text: 'See prices', url: '#services' });
  assert.equal(p.shade, 'heavy'); assert.equal(p.btn, '#005032'); assert.equal(p.accent, '#c69969'); assert.equal(p.focus, 'bottom'); assert.equal(p.alt, 'Downtown at dusk');
  const bad = sh.parse('shade: pitch\nbtn: green\nfocus: left\nbutton2: Go | javascript:alert(1)');
  assert.equal(bad.shade, 'medium'); assert.equal(bad.btn, ''); assert.equal(bad.focus, 'center'); assert.equal(bad.button2, null);
  assert.equal(sh.cleanBody('text: Hi\nshade: medium\nfocus: center\nshade: light'), 'text: Hi\nshade: light', 'defaults are not written');
  assert.equal(sh.cleanSide('bogus'), 'menu'); assert.equal(sh.cleanSide('none'), 'none');
});

test('centered words over a photo: the veil keeps white words readable on a white photo, darker with more shade', () => {
  const light = sh.colors({}, sh.parse('shade: light')), heavy = sh.colors({}, sh.parse('shade: heavy'));
  assert.ok(light.ratio >= contrast.AA_TEXT, 'white text at 4.5:1 even over a pure white photo');
  assert.ok(heavy.alpha > light.alpha);
  const c = sh.colors({ primaryColor: '#f5d76e' }, sh.parse(''));
  assert.equal(c.btn, '#f5d76e'); assert.equal(c.btnInk, contrast.textOn('#f5d76e'), 'the button words suit its color');
  assert.ok(contrast.ratio(c.label, c.worst) >= contrast.AA_TEXT, 'the small line stays readable');
  assert.ok(contrast.ratio(c.accent, c.worst) >= contrast.AA_LARGE, 'the slanted word in the big heading stays readable');
  assert.equal(sh.colors({ primaryColor: '#f5d76e' }, sh.parse('btn: #005032')).btn, '#005032', 'own button color wins');
});

test('centered words over a photo: built-in dusk picture, own photo or video, h1 only when first; in the catalog', () => {
  let v = sh.view({ name: 'Acme', theme: {} }, { heading: 'Law, [simpler]', body: '' }, [], true);
  assert.equal(v.tag, 'h1'); assert.ok(v.media.builtin); assert.match(v.media.srcset, /dusk-768\.webp 768w/); assert.equal(v.media.alt, '');
  assert.ok(v.menu, 'menu on by default');
  v = sh.view({ name: 'Acme', theme: {} }, { heading: 'x', body: 'alt: Our office', imageUrl: '/uploads/a.jpg', side: 'none' }, [], false);
  assert.equal(v.tag, 'h2'); assert.deepEqual([v.media.kind, v.media.src, v.media.alt], ['img', '/uploads/a.jpg', 'Our office']); assert.equal(v.menu, null);
  v = sh.view({ name: 'Acme', theme: {} }, { heading: 'x', imageUrl: '/uploads/a.webm' }, [], false);
  assert.equal(v.media.kind, 'video'); assert.equal(v.media.label, 'Acme');
  v = sh.view({ name: 'Acme', theme: {} }, { heading: 'x', imageUrl: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ' }, [], false);
  assert.ok(v.media.builtin, 'YouTube cannot fill the block, so the dusk picture shows');
  const info = catalog.info('skyhero');
  assert.equal(info.group, 'tops'); assert.match(catalog.pic('skyhero'), /<svg/);
});
