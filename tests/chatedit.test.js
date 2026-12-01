const test = require('node:test');
const assert = require('node:assert/strict');
const { applyOps, parseReply } = require('../chatedit');
const { defaultSections, defaultTheme } = require('../defaults');
const mk = () => ({ name: 'T', sections: defaultSections(), theme: defaultTheme() });
const styles = ['modern', 'bold'];

test('parseReply tolerates fences and rejects junk', () => {
  assert.equal(parseReply('```json\n{"reply":"ok","ops":[]}\n```').reply, 'ok');
  assert.equal(parseReply('nope'), null);
  assert.equal(parseReply('{broken'), null);
});
test('only allow-listed fields change', () => {
  const site = mk();
  const r = applyOps(site, [
    { op: 'set', path: 'hero.headline', value: 'New' },
    { op: 'set', path: 'contact.phone', value: '555' },
    { op: 'set', path: 'payments.enabled', value: 'true' },
    { op: 'set', path: 'services.items.0.price', value: '1' },
    { op: 'set', path: 'hero.headline.x', value: 'a' },
    { op: 'set', path: 'constructor.prototype.x', value: 'a' },
    { op: 'set', path: 'hero.ctaText', value: 42 }
  ], { styles });
  assert.equal(r.sections.hero.headline, 'New');
  assert.equal(r.changes.length, 1); assert.equal(r.rejected, 6);
  assert.equal(site.sections.hero.headline, 'Your Business Name', 'original untouched');
});
test('theme values are validated and clients cannot touch style', () => {
  const site = mk();
  const r = applyOps(site, [
    { op: 'set', path: 'theme.primaryColor', value: '#abc123' },
    { op: 'set', path: 'theme.accentColor', value: 'red' },
    { op: 'set', path: 'theme.style', value: 'nonsense' },
    { op: 'set', path: 'theme.corners', value: 'round' },
    { op: 'set', path: 'theme.logoUrl', value: 'http://x' }
  ], { styles });
  assert.equal(r.theme.primaryColor, '#abc123'); assert.equal(r.theme.corners, 'round');
  assert.equal(r.theme.accentColor, site.theme.accentColor); assert.equal(r.rejected, 3);
  const c = applyOps(site, [{ op: 'set', path: 'theme.primaryColor', value: '#111111' }], { scope: 'client', styles });
  assert.equal(c.changes.length, 0); assert.equal(c.rejected, 1);
});
test('list add/remove respect limits and keep at least one item', () => {
  const site = mk();
  const r = applyOps(site, [
    { op: 'add', path: 'faq.items', value: { question: 'Parking?', answer: 'Yes.' } },
    { op: 'add', path: 'faq.items', value: { question: '', answer: 'x' } },
    { op: 'remove', path: 'services.items', index: 99 },
    { op: 'remove', path: 'services.items', index: 0 },
    { op: 'add', path: 'hours.items', value: { day: 'x' } }
  ], { styles });
  assert.equal(r.sections.faq.items.length, 2);
  assert.equal(r.sections.services.items.length, 2);
  assert.equal(r.rejected, 3);
});

test('a special offer turns the announcement bar on; an empty one turns it off', () => {
  const site = mk();
  const r = applyOps(site, [{ op: 'set', path: 'announcement.text', value: 'Winter special: 15% off gutter cleaning' }], { styles });
  assert.equal(r.sections.announcement.enabled, true);
  assert.equal(r.changes[0].label, 'Announcement bar at the top'); assert.equal(r.changes[0].i, 0);
  const off = applyOps({ ...site, sections: r.sections }, [{ op: 'set', path: 'announcement.text', value: '' }], { styles });
  assert.equal(off.sections.announcement.enabled, false);
});
test('changes carry plain labels and the index of their operation', () => {
  const site = mk();
  const r = applyOps(site, [{ op: 'set', path: 'contact.phone', value: '1' }, { op: 'set', path: 'services.items.0.description', value: 'Fresh words' }], { styles });
  assert.equal(r.changes[0].label, 'Service 1: description'); assert.equal(r.changes[0].i, 1);
});
test('honesty: new claims are held back unless the site or the request says them', () => {
  const { honesty } = require('../chatedit');
  const site = mk(); site.name = 'Honest Roofing';
  const r = applyOps(site, [
    { op: 'set', path: 'hero.headline', value: 'Licensed roofers on call 24/7' },
    { op: 'set', path: 'announcement.text', value: 'Winter special: 15% off gutter cleaning' },
    { op: 'set', path: 'hero.subheadline', value: 'Roof repairs explained plainly.' }
  ], { styles });
  const h = honesty(site, r.changes, 'Add a winter special, 15% off gutter cleaning');
  assert.deepEqual(h.ok.map(c => c.i).sort(), [1, 2]);
  assert.equal(h.held.length, 1); assert.equal(h.held[0].i, 0); assert.ok(h.held[0].reasons.length);
  const h2 = honesty(site, r.changes, 'say we are licensed and answer 24/7');
  assert.ok(h2.ok.some(c => c.i === 0), 'the owner saying it in the request counts');
});

// ---- Click a block, then tell the AI (2026-12-01) ----
const { resolveFocus, sameShape, buildPrompt } = require('../chatedit');
const withBlock = () => {
  const site = mk();
  site.sections.blocks = { items: [{ id: 'b1', type: 'steps', heading: 'How it works', body: 'item: Call us | We listen first\nphoto: https://x.test/a.jpg\ncolor: #112233' }] };
  return site;
};
test('focus: a picked block, a section family, or the words in the clicked part', () => {
  const site = withBlock();
  const b = resolveFocus(site, { blk: '0' });
  assert.equal(b.kind, 'block'); assert.equal(b.key, 'blocks.items.0'); assert.equal(b.bid, 'b1'); assert.match(b.label, /How it works/);
  assert.equal(resolveFocus(site, { blk: '7' }), null, 'no such block');
  assert.equal(resolveFocus(site, { fam: 'why' }).key, 'whyChoose');
  site.sections.services.items[0].title = 'Emergency Roof Repairs';
  const t = resolveFocus(site, { text: 'Our Services  Emergency Roof Repairs  ' + site.sections.services.items[0].description });
  assert.equal(t.key, 'services');
  assert.equal(resolveFocus(site, { text: 'zz' }), null);
  assert.equal(resolveFocus(site, 'junk'), null);
});
test('focus: only the picked part changes; colours and the look are refused', () => {
  const site = withBlock();
  const focus = resolveFocus(site, { blk: 0 });
  const r = applyOps(site, [
    { op: 'set', path: 'blocks.items.0.heading', value: 'Three easy steps' },
    { op: 'set', path: 'blocks.items.0.body', value: 'item: Call us | We always listen first\nphoto: https://x.test/a.jpg\ncolor: #112233' },
    { op: 'set', path: 'hero.headline', value: 'Not this' },
    { op: 'set', path: 'theme.primaryColor', value: '#111111' }
  ], { styles, focus });
  assert.equal(r.sections.blocks.items[0].heading, 'Three easy steps');
  assert.match(r.sections.blocks.items[0].body, /always listen/);
  assert.equal(r.sections.hero.headline, site.sections.hero.headline); assert.equal(r.theme.primaryColor, site.theme.primaryColor);
  assert.equal(r.rejected, 2);
  assert.deepEqual(r.changes.map(c => c.label), ['Picked block: heading', 'Picked block: words']);
  // a section pick keeps adding a service inside it, but nothing outside
  const sf = resolveFocus(site, { fam: 'services' });
  const r2 = applyOps(site, [{ op: 'add', path: 'services.items', value: { title: 'Gutters', description: 'Clean gutters.' } }, { op: 'set', path: 'about.body', value: 'x' }], { styles, focus: sf });
  assert.equal(r2.changes.length, 1); assert.equal(r2.rejected, 1);
  // without a pick a block's words are never touched
  assert.equal(applyOps(site, [{ op: 'set', path: 'blocks.items.0.heading', value: 'x' }], { styles }).rejected, 1);
});
test('focus: a block body keeps its lines, keys, pieces, links and colours', () => {
  const before = 'item: Call us | We listen first\nphoto: https://x.test/a.jpg\ncolor: #112233';
  assert.equal(sameShape(before, 'item: Ring us | We listen\nphoto: https://x.test/a.jpg\ncolor: #112233'), true);
  assert.equal(sameShape(before, 'item: Call us | We listen\nphoto: https://evil.test/b.jpg\ncolor: #112233'), false, 'photo address changed');
  assert.equal(sameShape(before, 'item: Call us | We listen\ncolor: #112233'), false, 'a line dropped');
  assert.equal(sameShape(before, 'item: Call us | We | listen\nphoto: https://x.test/a.jpg\ncolor: #112233'), false, 'pieces changed');
  assert.equal(sameShape(before, 'title: Call us | We listen\nphoto: https://x.test/a.jpg\ncolor: #112233'), false, 'key changed');
  assert.equal(sameShape('Plain words here.', 'Better plain words.'), true);
  const site = withBlock();
  const r = applyOps(site, [{ op: 'set', path: 'blocks.items.0.body', value: 'item: Call us\nphoto: https://x.test/a.jpg' }], { styles, focus: resolveFocus(site, { blk: 0 }) });
  assert.equal(r.rejected, 1); assert.equal(r.sections.blocks.items[0].body, site.sections.blocks.items[0].body);
});
test('focus: the AI only sees the picked part', () => {
  const site = withBlock();
  const p = buildPrompt(site, 'shorter', 'owner', '', resolveFocus(site, { blk: 0 }));
  assert.match(p, /clicked one block/); assert.match(p, /How it works/);
  assert.doesNotMatch(p, /primaryColor/); assert.doesNotMatch(p, new RegExp(site.sections.hero.headline));
  const s = buildPrompt(site, 'shorter', 'owner', '', resolveFocus(site, { fam: 'faq' }));
  assert.match(s, /"faq"/); assert.doesNotMatch(s, /"hero"/);
});
