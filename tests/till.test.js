// Till (2026-12-13): own Privacy / Terms text, the site kit's extra links, side menu and [gap] highlight, Cinema night
const test = require('node:test');
const assert = require('node:assert');
const legal = require('../legal');
const siteKit = require('../sitekit');
const themes = require('../themes');

test('own policy text: ## sections, paragraphs and lists', () => {
  const s = legal.parseOwn('Intro [gap]\n\n## First\nLine a\nline b\n\n- one\n- two\n\n### Second\nMore');
  assert.deepEqual(s[0], { h: '', parts: [{ p: 'Intro [gap]' }] });
  assert.equal(s[1].h, 'First'); assert.equal(s[1].id, 'sec-1');
  assert.deepEqual(s[1].parts, [{ p: 'Line a line b' }, { ul: ['one', 'two'] }]);
  assert.equal(s[2].h, 'Second'); assert.equal(s[2].id, 'sec-2');
});

test('own text replaces the written-for-you pages only when filled in', () => {
  const site = { name: 'X', sections: { legal: { enabled: true, termsOwn: '## A\nb' }, contact: {} }, layout: {} };
  const d = legal.build(site);
  assert.equal(d.terms.own, true); assert.equal(d.terms.sections[0].h, 'A');
  assert.ok(!d.privacy.own);
  assert.equal(legal.clean({ privacyOwn: 'x'.repeat(70000) }).privacyOwn.length, legal.OWN_MAX);
});

test('site kit: extra links, side menu and gaps are cleaned', () => {
  const k = siteKit.clean({ links: [{ text: 'Browse', url: '/browse' }, { text: 'Bad', url: 'javascript:alert(1)' }, { text: '', url: '/x' }], sideMenu: { on: 1, title: 'Info', pages: ['about', 'terms', 'nope', 'about'] }, gaps: 1 });
  assert.deepEqual(k.links, [{ text: 'Browse', url: '/browse', newTab: false }]);
  assert.deepEqual(k.sideMenu, { on: true, title: 'Info', pages: ['about', 'terms'] });
  assert.equal(k.gaps, true);
  assert.deepEqual(siteKit.clean({}).links, []);
  assert.equal(siteKit.clean({}).sideMenu.on, false);
});

test('side menu lists only pages the site has, and only on those pages', () => {
  const site = { sections: { kit: { sideMenu: { on: true, title: 'Info', pages: ['about', 'faq', 'terms', 'privacy'] } } } };
  const nav = [{ key: 'about', label: 'About', href: '/s/about' }, { key: 'faq', label: 'Help', href: '/s/faq' }];
  const m = siteKit.sideMenu(site, 'faq', nav, '/s', '/s', true);
  assert.deepEqual(m.items.map(x => x.label), ['About', 'Help', 'Terms of Use', 'Privacy Policy']);
  assert.equal(siteKit.sideMenu(site, 'contact', nav, '/s', '/s', true), null);
  assert.deepEqual(siteKit.sideMenu(site, 'about', nav, '/s', '/s', false).items.map(x => x.key), ['about', 'faq']);
});

test('Cinema night is a dark style with a hint', () => {
  assert.equal(themes.byId.cinema.dark, true);
  assert.ok(themes.STYLE_HINTS.cinema);
});
