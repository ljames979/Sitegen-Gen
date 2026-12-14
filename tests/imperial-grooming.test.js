// Imperial Pet Grooming rebuild (2026-12-14): pictures hidden on phones, top bar / hero headline token colors
const test = require('node:test');
const assert = require('node:assert');
const picBoxes = require('../picboxes');
const themeTokens = require('../themetokens');

test('a picture can be left off on phones', () => {
  const base = { id: 'pabcdefg', page: 'home', at: 'b:bxxxxxxx', art: 'paw' };
  const [p] = picBoxes.clean([{ ...base, nophone: true }]);
  assert.equal(p.nophone, true);
  assert.match(picBoxes.html(p), /class="sg-pic sg-pic-fit sg-pic-nophone"/);
  const [q] = picBoxes.clean([{ ...base, nophone: 'yes please' }]);
  assert.ok(!('nophone' in q));
  assert.doesNotMatch(picBoxes.html(q), /nophone/);
});

test('top-bar and hero-heading token colors paint the bar and the hero headline', () => {
  const tokens = JSON.parse(JSON.stringify(themeTokens.IMPERIAL));
  assert.doesNotMatch(themeTokens.css({ tokens: themeTokens.clean(tokens) }) || '', /\.top-bar\{/);
  tokens.colors.push({ key: 'top-bar', hex: '#3E1F40' }, { key: 'hero-heading', hex: '#3E1F40' });
  const css = themeTokens.css({ tokens: themeTokens.clean(tokens) });
  assert.match(css, /\.top-bar\{background:#3E1F40\}/i);
  assert.match(css, /\.sg-pb-h\{color:#3E1F40\}/i);
});
