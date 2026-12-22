const test = require('node:test');
const assert = require('node:assert');
const at = require('../archteam');
const catalog = require('../blockcatalog');

test('team in arch photos: words, looks and people; bad parts dropped', () => {
  const p = at.parse([
    'label: Our | people', 'text: One', 'text: Two', 'text: Three', 'band: #EEF2F7', 'cols: 3', 'shape: circle', 'roles: plain',
    'person: /uploads/a.jpg | Dana Ortiz | Lead hygienist | https://www.linkedin.com/in/dana | Dana at the clinic',
    'person: javascript:alert(1) | Sam |  | javascript:alert(2) | ', 'person:  |  |  | https://x.com | ', 'noise'
  ].join('\n'));
  assert.equal(p.label, 'Our people');
  assert.deepEqual(p.text, ['One', 'Two']);
  assert.equal(p.band, '#eef2f7'); assert.equal(p.cols, '3'); assert.equal(p.shape, 'circle'); assert.equal(p.roles, 'plain');
  assert.equal(p.people.length, 2, 'a person with no photo, name or title is dropped');
  assert.deepEqual(p.people[0], { photo: '/uploads/a.jpg', name: 'Dana Ortiz', role: 'Lead hygienist', link: 'https://www.linkedin.com/in/dana', alt: 'Dana at the clinic' });
  assert.deepEqual(p.people[1], { photo: '', name: 'Sam', role: '', link: '', alt: '' });
  assert.equal(at.parse('band: off').band, 'off'); assert.equal(at.parse('band: red').band, at.DEFAULT_BAND);
  assert.equal(at.parse('cols: 7').cols, '4'); assert.equal(at.parse('shape: star').shape, 'arch');
  assert.equal(at.cleanBody('person: /a.jpg | A |  |  | \nlabel: New\nband: #f7f7f8\nroles: mono'), 'label: New\nperson: /a.jpg | A |  |  | ');
  const many = Array.from({ length: 50 }, (_, i) => `person:  | P${i} |  |  | `).join('\n');
  assert.equal(at.parse(many).people.length, at.MAX_PEOPLE);
});

test('team in arch photos: readable words on the band, link kinds, alt text', () => {
  const v = at.view({ theme: { primaryColor: '#9bd1ff' } }, { body: 'person: /a.jpg | Dana | Owner | https://linkedin.com/in/d | \nperson:  | Sam |  | https://sam.dev | ' });
  assert.equal(v.band.ink, '#16171d', 'dark words on the light default band');
  assert.notEqual(v.band.icon, '#9bd1ff', 'a pale brand color is darkened until it reads on the band');
  assert.deepEqual(v.people.map(p => p.kind), ['linkedin', 'web']);
  assert.equal(v.people[0].linkLabel, 'Dana on LinkedIn'); assert.equal(v.people[1].linkLabel, "Sam's profile");
  assert.equal(v.people[0].altText, 'Dana, Owner');
  const dark = at.view({}, { body: 'band: #111318\nperson:  | A |  |  | ' });
  assert.equal(dark.band.ink, '#ffffff');
  assert.equal(at.view({}, { body: 'band: off\nperson:  | A |  |  | ' }).band, null);
  assert.equal(at.linkKind('https://evil.com/linkedin.com/'), 'web');
});

test('team in arch photos: empty = [bracket] placeholders, never made-up people', () => {
  const v = at.view({}, {});
  assert.equal(v.placeholder, true); assert.equal(v.count, 4);
  assert.ok(v.people.every(p => p.name === '[Name]' && p.role === '[Job title]' && !p.photo && !p.link));
});

test('team in arch photos: in the catalog with words and lists', () => {
  const info = catalog.info('archteam');
  assert.equal(info.group, 'words'); assert.match(catalog.pic('archteam'), /<svg/);
});
