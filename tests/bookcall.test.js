const test = require('node:test');
const assert = require('node:assert');
const bc = require('../bookcall');
const gradients = require('../gradients');
const catalog = require('../blockcatalog');

const site = (extra) => ({ name: 'Paws Spa', theme: { primaryColor: '#2255aa' }, sections: { contact: { acceptSubmissions: true, phone: '407-555-0100', email: 'hi@paws.test', ...(extra || {}) } } });

test('book a call: words, reasons, logos and a form in groups; bad parts dropped; cleanBody keeps it', () => {
  const body = [
    'label: Free call', 'text: One', 'text: Two', 'text: Three',
    'point: people | Real experts | You talk to the groomer', 'point: bogus | Second | ', 'point: chart |  | ',
    'trust: Trusted by', 'logo: https://example.com/a.png | Acme', 'logo: javascript:alert(1) | Bad',
    'group: About you', 'field: name | First name | 1 |  | half', 'field: last | Last name |  |  | half', 'field: select | Size |  |  | half',
    'field: select | Dog size | 1 | Small, Big | full', 'field: weird | Odd |  |  | wide',
    'check: Tips by email', 'button: Book now', 'note: By sending you agree to our | privacy policy | /privacy',
    'color: #112233', 'accent: nope', 'rings: off', 'noise'
  ].join('\n');
  const p = bc.parse(body);
  assert.equal(p.label, 'Free call'); assert.deepEqual(p.text, ['One', 'Two']);
  assert.deepEqual(p.points, [{ icon: 'people', title: 'Real experts', words: 'You talk to the groomer' }, { icon: 'check', title: 'Second', words: '' }]);
  assert.deepEqual(p.logos, [{ url: 'https://example.com/a.png', name: 'Acme' }]);
  assert.equal(p.groups.length, 1);
  assert.deepEqual(p.groups[0].fields.map(f => [f.type, f.label, f.req, f.width]), [['name', 'First name', true, 'half'], ['last', 'Last name', false, 'half'], ['select', 'Dog size', true, 'full'], ['text', 'Odd', false, 'half']], 'a dropdown without choices is left out, an unknown kind becomes a short answer');
  assert.deepEqual(p.groups[0].fields[2].options, ['Small', 'Big']);
  assert.equal(p.color, '#112233'); assert.equal(p.accent, ''); assert.equal(p.rings, false);
  assert.equal(p.noteLink, '/privacy');
  assert.deepEqual(bc.parse(bc.cleanBody(body)), p, 'cleanBody round-trips');
  // an empty body starts with the starter form; a form whose fields were all removed stays empty
  assert.match(bc.cleanBody(''), /^group: Tell us about yourself\nfield: name \| First name \| 1/);
  assert.equal(bc.formFields({ body: 'group: ' }).length, 0);
  assert.equal(bc.cleanBody('group: '), 'group: ');
});

test('book a call: markup has labelled fields in fieldsets, the block id, honeypot and placeholders when new', () => {
  const html = bc.html(site(), { id: 'bcall001', type: 'bookcall', heading: 'Book a call with [our team]', body: '' }, { services: [{ title: 'Full groom' }], basePath: '/site/paws', formId: true });
  assert.match(html, /^<section id="form" data-sg-bid="bcall001" class="blk blk-bookcall blk-bg-none" style="--bc-bg: #fcfaff; --bc-ink: #15131a; --bc-btn: #000000; --bc-on: #ffffff; --bc-a: #2255aa;">/);
  assert.match(html, /<h2 class="sg-bc-h">Book a call with <em class="sg-hl">our team<\/em><\/h2>/);
  assert.match(html, /<h3 class="sg-bc-pt">\[What they get from a call\]<\/h3>/, 'a new block shows marked stand-ins');
  assert.match(html, /<li class="sg-bc-logo sg-bc-logo-ph"><span>\[Client logo\]<\/span><\/li>/);
  assert.match(html, /<form method="POST" action="\/site\/paws\/contact" enctype="multipart\/form-data" class="sg-bc-form"><input type="hidden" name="sg_bc" value="bcall001">/);
  assert.match(html, /<fieldset class="sg-bc-group"><legend class="sg-bc-legend">Tell us about yourself<\/legend>/);
  assert.match(html, /<label for="bcbcall001-0">First name<span class="sg-bc-req" aria-hidden="true"> \*<\/span><\/label><input id="bcbcall001-0" type="text" name="cf_0" maxlength="200" autocomplete="given-name" required aria-required="true">/);
  assert.match(html, /<input id="bcbcall001-2" type="email" name="cf_2" maxlength="254" autocomplete="email" required/);
  assert.match(html, /<input id="bcbcall001-3" type="tel" name="cf_3"/);
  assert.match(html, /<select id="bcbcall001-6" name="cf_6"><option value="">Please choose<\/option><option value="Full groom">Full groom<\/option><\/select>/);
  assert.match(html, /<div class="sg-bc-f sg-bc-full"><label for="bcbcall001-7">/);
  assert.match(html, /class="hp-field"/);
  assert.match(html, /<button type="submit" class="sg-bc-btn">Book a call<svg/);
  // no services: the services question is left out, the field numbers stay the same
  const ns = bc.html(site(), { id: 'b2', body: '' }, { services: [] });
  assert.doesNotMatch(ns, /name="cf_6"/); assert.match(ns, /name="cf_7"/);
  // four or more logos drift, with a copy hidden from screen readers
  const logos = ['a', 'b', 'c', 'd'].map(n => `logo: https://example.com/${n}.png | ${n.toUpperCase()} Co`).join('\n');
  const lh = bc.html(site(), { id: 'b3', body: 'trust: Trusted by\n' + logos }, {});
  assert.match(lh, /<div class="sg-bc-logos sg-bc-move"><ul class="sg-bc-track" role="list">/);
  assert.match(lh, /<img src="https:\/\/example.com\/a.png" alt="A Co"/);
  assert.match(lh, /<ul class="sg-bc-track" aria-hidden="true">.*alt=""/);
  assert.doesNotMatch(lh, /\[What they get/, 'stand-ins go once anything on the left is filled in');
  // the site does not take messages: phone and email instead; a static export without Netlify forms too
  const off = bc.html(site({ acceptSubmissions: false }), { id: 'b4', body: '' }, {});
  assert.match(off, /<a class="sg-bc-btn" href="tel:4075550100">Call 407-555-0100<\/a>/); assert.doesNotMatch(off, /<form/);
  assert.doesNotMatch(bc.html(site(), { id: 'b5', body: '' }, { staticExport: true }), /<form/);
  const nl = bc.html(site(), { id: 'b6', body: '' }, { staticExport: true, netlifyForms: true, services: [{ title: 'Bath' }] });
  assert.match(nl, /action="thank-you.html"[^>]*name="book-call" data-netlify="true"/); assert.match(nl, /name="email"/); assert.match(nl, /name="cf_1"/);
});

test('book a call: answers checked against the block; last name joined; tick box and where it came from kept', () => {
  const blk = { heading: 'Book a [call]', body: bc.cleanBody('check: Tips by email') };
  const ok = bc.validate(blk, { cf_0: 'Ann', cf_1: 'Lee', cf_2: 'ann@example.com', cf_5: '2 to 10', cf_5x: 'x', cf_6: 'Full groom', cf_7: 'Hello', sg_bc_tick: '1' },
    { services: ['Full groom'], isValidEmail: (e) => /@/.test(e) });
  assert.equal(ok.ok, true);
  assert.deepEqual(ok.values, { name: 'Ann Lee', email: 'ann@example.com', phone: '', message: 'Hello', service: 'Full groom' });
  assert.deepEqual(ok.answers, [{ label: 'Team size', value: '2 to 10' }, { label: 'Tips by email', value: 'Yes' }, { label: 'Sent from', value: 'Book a call' }]);
  assert.equal(bc.validate(blk, { cf_0: 'Ann', cf_7: 'Hi' }, { services: [], isValidEmail: () => false }).ok, false, 'a required email is enforced');
  assert.equal(bc.validate(blk, { cf_0: 'Ann', cf_1: 'Lee', cf_2: 'a@b.co', cf_5: 'Bogus', cf_7: 'Hi' }, { services: [], isValidEmail: () => true }).answers[0].label, 'Sent from', 'a choice not on the list is dropped');
});

test('book a call: in the block catalog with a picture, no card gradients', () => {
  const it = catalog.groups().find(x => x.id === 'tops').items.find(x => x.type === 'bookcall');
  assert.ok(it, 'listed under Page tops'); assert.equal(it.name, 'Book a call form'); assert.match(it.pic, /<svg/);
  assert.equal(gradients.hasCards('bookcall'), false);
});
