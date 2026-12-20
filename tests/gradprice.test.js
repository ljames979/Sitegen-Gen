const test = require('node:test');
const assert = require('node:assert');
const gp = require('../gradprice');
const gradients = require('../gradients');
const catalog = require('../blockcatalog');

test('gradient pricing cards: words, style, panel and cards with their lists; bad parts dropped', () => {
  const p = gp.parse([
    'label: Pricing', 'text: One', 'text: Two', 'text: Three', 'style: line', 'panel: white',
    'card: c-pixel-meadow | Full groom | For every dog | Starting at | $70 | per visit | Book | #contact | Most popular',
    'feat: Bath', 'feat: Haircut',
    'card: not-a-gradient | Bath |  |  | $40 |  | Go | javascript:alert(1) | ',
    'card: midnight |  |  |  |  |  |  |  | ',
    'feat: orphan list line goes with the empty card, which is dropped', 'noise'
  ].join('\n'));
  assert.equal(p.label, 'Pricing'); assert.deepEqual(p.text, ['One', 'Two']);
  assert.equal(p.style, 'line'); assert.equal(p.panel, 'white');
  assert.equal(p.cards.length, 3, 'a card with only a list line still shows');
  assert.deepEqual(p.cards[0], { grad: 'c-pixel-meadow', title: 'Full groom', sub: 'For every dog', plabel: 'Starting at', price: '$70', per: 'per visit', btnText: 'Book', btnUrl: '#contact', badge: 'Most popular', feats: ['Bath', 'Haircut'] });
  assert.equal(p.cards[1].grad, '', 'an unknown gradient becomes automatic');
  assert.equal(p.cards[1].btnUrl, '', 'an unsafe link is dropped');
  assert.equal(gp.parse('style: wobble').style, 'mesh'); assert.equal(gp.parse('panel: x').panel, 'glass');
  assert.equal(gp.parse('card: ocean |  |  |  |  |  |  |  | ').cards.length, 0, 'a gradient alone is not a card');
  assert.equal(gp.cleanBody('card: ocean | A |  |  | $1 |  |  |  | \nfeat: x\nlabel: L'), 'label: L\ncard: ocean | A |  |  | $1 |  |  |  | \nfeat: x');
});

test('gradient pricing cards: as many cards as the owner adds (up to the cap), every gradient in the gallery works', () => {
  const many = Array.from({ length: 40 }, (_, i) => `card: | Plan ${i} |  |  | $${i} |  |  |  | `).join('\n');
  assert.equal(gp.parse(many).cards.length, gp.MAX_CARDS);
  ['brand-bold', 'sunset', 'night', gradients.LIB_IDS[5]].forEach(id => assert.equal(gp.parse(`card: ${id} | A |  |  |  |  |  |  | `).cards[0].grad, id));
  assert.equal(gp.parse('card: txp-paws | A |  |  |  |  |  |  | ').cards[0].grad, '', 'textures and pet patterns are not card gradients');
});

test('gradient pricing cards view: placeholders when empty, readable words, block button as a fallback, auto gradients from the brand', () => {
  const site = { theme: { primaryColor: '#1d4ed8', accentColor: '#a3e635' } };
  const empty = gp.view(site, { heading: 'Prices' });
  assert.equal(empty.placeholder, true); assert.equal(empty.cards.length, 2);
  assert.match(empty.cards[0].title, /^\[.+\]$/); assert.match(empty.cards[0].price, /^\[.+\]$/);
  assert.deepEqual(empty.cards.map(c => c.gradId), ['brand-glow', 'brand-dark']);
  const v = gp.view(site, { heading: 'Simple [prices]', buttonText: 'Call', buttonUrl: 'tel:4075550100', body: 'card: night | Night | | | $9 | | | | \ncard: cloud | Day | | | $5 | | Pick | #x | ' });
  assert.equal(v.headingHtml, 'Simple <em class="sg-hl">prices</em>');
  assert.equal(v.cards[0].ink, '#ffffff', 'white words on a dark gradient'); assert.equal(v.cards[1].ink, '#111111', 'dark words on a light one');
  assert.equal(v.cards[0].btnInk, '#0f172a');
  assert.deepEqual(v.cards[0].button, { text: 'Call', url: 'tel:4075550100' }); assert.deepEqual(v.cards[1].button, { text: 'Pick', url: '#x' });
  assert.match(v.cards[0].img, /radial-gradient/, 'soft mesh by default');
  assert.match(gp.view(site, { body: 'style: line\ncard: night | N | | | | | | | ' }).cards[0].img, /^linear-gradient\(150deg/);
});

test('gradient pricing cards is in the block picker with a picture, and hides the shared Cards gradient row', () => {
  const g = catalog.groups().find(x => x.id === 'words');
  const it = g.items.find(x => x.type === 'gradprice');
  assert.ok(it, 'listed under Words and lists'); assert.equal(it.name, 'Gradient pricing cards'); assert.match(it.pic, /linearGradient/);
  assert.equal(gradients.hasCards('gradprice'), false);
});
