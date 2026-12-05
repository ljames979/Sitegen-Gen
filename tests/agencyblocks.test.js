const test = require('node:test');
const assert = require('node:assert');
const path = require('path');
const ejs = require('ejs');
const ag = require('../agencyblocks');
const ab = require('../aboutblocks');
const catalog = require('../blockcatalog');
const mixPage = require('../mixpage');
const { defaultSections, defaultTheme } = require('../defaults');

const TYPES = Object.keys(ag.SPECS);
const site = () => ({ name: 'Test Agency', slug: 'test-agency', theme: defaultTheme(), sections: { ...defaultSections(), contact: { ...defaultSections().contact, phone: '555-0100' } } });
// a sample row for every field of a spec, so each block draws all of its parts
const sample = (type) => ag.SPECS[type].fields.filter(f => f.k && f.kind !== 'hint').map(f => {
  if (f.kind === 'toggle') return '';
  if (f.kind === 'color') return `${f.k}: #112233`;
  if (f.kind === 'rows') return `${f.k}: ` + f.cols.map((c, i) => c.link ? '~/contact?audit=1' : c.photo ? '' : c.choice ? c.choice[0][0] : `${f.k} ${c.k} ${i}`).join(' | ');
  return `${f.k}: ${f.k} words`;
}).filter(Boolean).join('\n');
const render = (type, body, extra) => {
  const s = site(), blk = { id: 'bagtest1', type, heading: 'Heading [mark]', body: ab.cleanBody(type, body), buttonText: 'Go', buttonUrl: '~/contact', ...extra };
  return ejs.renderFile(path.join(__dirname, '../views/_agency-blocks.ejs'), { ab: ab.view(type, s, blk, []), at: type, blk, site: s, basePath: '/site/test-agency', agencyBlocks: ag, aboutBlocks: ab });
};

test('agency blocks: all 13 are in the SPECS engine, the picker, the mix names and the server list', () => {
  assert.equal(TYPES.length, 13);
  const server = require('fs').readFileSync(path.join(__dirname, '../server.js'), 'utf8');
  TYPES.forEach(t => {
    assert.ok(ab.SPECS[t] && ab.SPECS[t].agency, t);
    assert.ok(catalog.LIST.some(l => l[0] === t), t + ' in LIST'); assert.ok(catalog.PICS[t], t + ' in PICS');
    assert.ok(mixPage.BLOCK_KINDS ? mixPage.BLOCK_KINDS[t] : true, t + ' has a name');
    assert.ok(server.includes(`'${t}'`), t + ' in BLOCK_TYPES');
    ag.SPECS[t].fields.filter(f => f.k).forEach(f => assert.match(f.k, /^[a-z]+$/, `${t}.${f.k}`));
  });
});

test('agency blocks: cleaning a body twice changes nothing, bad links are dropped', () => {
  TYPES.forEach(t => { const once = ab.cleanBody(t, sample(t)); assert.ok(once.length, t); assert.equal(ab.cleanBody(t, once), once, t); });
  const p = ab.parse('agcheck', 'send: javascript:alert(1)\nlink: Hi | https://ok.example.com\nlink: Bad | http://x.example.com');
  assert.equal(p.send.length, 0, 'unsafe form address dropped');
  assert.deepEqual(p.link.map(r => r.link), ['https://ok.example.com', '']);
});

test('agency blocks: initials, scrolling words, website form, FAQ for Google', () => {
  assert.equal(ag.initials('Christine Sanon-Jules'), 'CS');
  assert.equal(ag.initials('  maria  '), 'M'); assert.equal(ag.initials(''), '');
  assert.deepEqual(ag.backRow({ word: ['a', 'b', 'c'] }), ['c', 'b', 'a']);
  assert.deepEqual(ag.backRow({ word: ['a'], back: ['z'] }), ['z']);
  assert.deepEqual(ag.checkForm({ send: [{ link: '~/contact?audit=1&site=x' }] }, '/site/t'), { action: '/site/t/contact', hidden: [['audit', '1']] });
  assert.equal(ag.checkForm({}, '').action, '/contact');
  assert.equal(ag.checkForm({ send: [{ link: 'https://ok.example.com/a' }] }, '/site/t').action, 'https://ok.example.com/a');
  const j = ag.faqJson({ item: [{ q: 'Why </script>?', a: 'Because .' }, { q: 'No answer', a: '' }] });
  assert.ok(!j.includes('</script>') && !j.includes(' '));
  assert.equal(JSON.parse(j).mainEntity.length, 1);
  assert.equal(ag.faqJson({ item: [] }), '');
  assert.equal(ag.pct('140'), 100); assert.equal(ag.pct('x'), 0);
});

test('agency blocks: every block draws, with the owner\'s words and no raw template code', async () => {
  for (const t of TYPES) {
    const h = await render(t, sample(t));
    assert.ok(h.trim().length > 50, t);
    assert.ok(!/undefined|NaN|\[object Object\]|<%/.test(h), t + ': ' + (h.match(/.{40}(undefined|NaN|\[object Object\]|<%).{20}/) || [''])[0]);
  }
  const hero = await render('agcheck', sample('agcheck'));
  assert.equal((hero.match(/<h1/g) || []).length, 1, 'the page top has the one h1');
  assert.match(hero, /action="\/site\/test-agency\/contact"/);
  assert.match(hero, /name="audit" value="1"/);
  for (const t of TYPES.filter(x => x !== 'agcheck')) assert.ok(!/<h1/.test(await render(t, sample(t))), t + ' has no h1');
  const faq = await render('agfaq', sample('agfaq'));
  assert.match(faq, /application\/ld\+json/);
  assert.match(await render('agfounder', 'name: Christine Sanon-Jules'), />CS</);
});
