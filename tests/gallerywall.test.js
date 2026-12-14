const test = require('node:test');
const assert = require('node:assert');
const fs = require('fs');
const path = require('path');
const gw = require('../gallerywall');
const catalog = require('../blockcatalog');

test('gallery wall: label, two paragraphs, a still picture and whole fit; bad parts dropped', () => {
  const p = gw.parse(['label: Now | showing', 'text: One', 'text: Two', 'text: Three', 'poster: /uploads/still.jpg', 'fit: whole', 'noise'].join('\n'));
  assert.deepEqual(p, { label: 'Now showing', text: ['One', 'Two'], poster: '/uploads/still.jpg', fit: 'whole' });
  assert.equal(gw.parse('poster: /uploads/clip.mp4').poster, '', 'a video is not a still picture');
  assert.equal(gw.parse('poster: javascript:alert(1)').poster, '');
  assert.equal(gw.parse('fit: stretch').fit, '');
  assert.equal(gw.cleanBody('fit: whole\ntext: Hi\nlabel: New'), 'label: New\ntext: Hi\nfit: whole');
  assert.equal(gw.cleanSide('right'), 'right'); assert.equal(gw.cleanSide('below'), 'below'); assert.equal(gw.cleanSide('x'), 'left');
});

test('gallery wall: the slot plays a video, shows a photo, or falls back to the room painting', () => {
  const v = gw.view({}, { heading: 'Our [studio]', imageUrl: '/uploads/clip.mp4', body: 'poster: /uploads/still.jpg', buttonText: 'Visit', buttonUrl: '#contact' });
  assert.deepEqual(v.slot, { kind: 'video', src: '/uploads/clip.mp4', poster: '/uploads/still.jpg' });
  assert.deepEqual(v.button, { text: 'Visit', url: '#contact' }); assert.equal(v.side, 'left');
  assert.equal(gw.view({}, { imageUrl: '/uploads/clip.webm' }).slot.src, '/uploads/clip.webm#t=0.1', 'no still: the first frame shows');
  assert.deepEqual(gw.view({}, { imageUrl: '/uploads/a.jpg' }).slot, { kind: 'img', src: '/uploads/a.jpg', poster: '' });
  const empty = gw.view({}, {});
  assert.equal(empty.slot.src, gw.ROOM.painting); assert.equal(empty.own, false); assert.equal(empty.button, null);
  assert.equal(gw.view({}, { imageUrl: 'https://youtu.be/dQw4w9WgXcQ' }).slot.src, gw.ROOM.painting, 'YouTube cannot loop silently');
});

test('gallery wall: the room pictures ship with the app and the block is in the catalog', () => {
  [gw.ROOM.src, gw.ROOM.small, gw.ROOM.painting].forEach(u => assert.ok(fs.existsSync(path.join(__dirname, '..', 'public', u)), u));
  const info = catalog.info('gallerywall');
  assert.equal(info.group, 'tops'); assert.match(catalog.pic('gallerywall'), /<svg/);
});
