// "Gradient pricing cards" block (Leo, 2026-12-20, with a screenshot of a pricing page: two tall cards in bold
// gradients, each with a title and a line on the gradient and a frosted panel holding the price, a list of what is
// included and a button. "lets create this as well ... add as many cards as needed ... the color patterns should be
// editable using the gradients we already have"). Our own version of the layout; no code, pictures or words from it.
//
// Each card picks its gradient from the same gallery every block uses (your colors, the presets and the 284-gradient
// library, gradients.js) and the block picks how the gradients are drawn (soft mesh, straight, circle glow, cone).
// Words on the gradient take whichever of white or near-black reads best on its colors; the frosted panel is light,
// so its words are always dark.
// Search engines: the block heading is an h2, each plan name an h3, prices and lists are real text.
// Nothing is made up: with no cards filled in, two cards show [square-bracket] placeholders to replace.
// Markup in views/_blocks.ejs, CSS in public/sg-site.css (.sg-pc-*), editor in views/sections/_blocks.ejs and
// views/editor.ejs (writes the body from the card boxes).
// The block's body, as lines (the owner never types this):
//   label: Pricing                          (optional small line over the heading)
//   text: A sentence or two                 (under the heading, up to 2 paragraphs)
//   style: mesh                             (how the gradients are drawn: mesh, line, circle, cone)
//   panel: glass                            (the price panel: glass (frosted), white, none (words on the gradient))
//   card: gradient id | Name | Who it's for | Starting at | $599 | per month | Button words | Button link | Badge
//   feat: What is included                  (one per line; belongs to the card above it)
const gradients = require('./gradients');
const content = require('./library/content');

const MAX_CARDS = 24, MAX_FEATS = 14, MAX_TEXT = 2;
const STYLES = [['mesh', 'Soft mesh (blended blobs)'], ['line', 'Straight'], ['circle', 'Circle glow'], ['cone', 'Cone (sweeps around)']];
const PANELS = [['glass', 'Frosted glass panel (the gradient shows through)'], ['white', 'Solid white panel'], ['none', 'No panel: words straight on the gradient']];
// cards left on "automatic" take these in turn (all worked out from the site's own colors)
const AUTO = ['brand-glow', 'brand-dark', 'brand-bold', 'brand-soft'];
const LINK = /^(https?:\/\/|\/|#|tel:|mailto:)[^\s"'<>|]*$/i;
const flat = (v, n) => String(v || '').replace(/[|\r\n]+/g, ' ').replace(/\s+/g, ' ').trim().slice(0, n);
const link = (v) => { const u = String(v || '').trim(); return u.length <= 500 && LINK.test(u) ? u : ''; };
const cleanGrad = (v) => gradients.cleanCardBg(String(v || '').trim());

function parse(v) {
  const out = { label: '', text: [], style: 'mesh', panel: 'glass', cards: [] };
  let cur = null;
  String(v || '').split('\n').forEach(l => {
    const m = /^(label|text|style|panel|card|feat):\s?(.*)$/.exec(l.trim());
    if (!m) return;
    const k = m[1], val = m[2];
    if (k === 'label') out.label = flat(val, 60);
    else if (k === 'text') { const t = flat(val, 400); if (t && out.text.length < MAX_TEXT) out.text.push(t); }
    else if (k === 'style') out.style = STYLES.some(s => s[0] === val.trim()) ? val.trim() : 'mesh';
    else if (k === 'panel') out.panel = PANELS.some(s => s[0] === val.trim()) ? val.trim() : 'glass';
    else if (k === 'card') {
      cur = null;
      if (out.cards.length >= MAX_CARDS) return;
      const p = val.split('|');
      const c = { grad: cleanGrad(p[0]), title: flat(p[1], 60), sub: flat(p[2], 160), plabel: flat(p[3], 40), price: flat(p[4], 24), per: flat(p[5], 60),
        btnText: flat(p[6], 40), btnUrl: link(p[7]), badge: flat(p[8], 30), feats: [] };
      out.cards.push(c); cur = c;
    } else if (k === 'feat' && cur) { const t = flat(val, 120); if (t && cur.feats.length < MAX_FEATS) cur.feats.push(t); }
  });
  // a card with nothing to show is dropped (its gradient alone is not a card)
  out.cards = out.cards.filter(c => c.title || c.sub || c.price || c.feats.length);
  return out;
}

function cleanBody(v) {
  const p = parse(v);
  return [].concat(
    p.label ? [`label: ${p.label}`] : [],
    p.text.map(t => `text: ${t}`),
    p.style !== 'mesh' ? [`style: ${p.style}`] : [],
    p.panel !== 'glass' ? [`panel: ${p.panel}`] : [],
    ...p.cards.map(c => [`card: ${c.grad} | ${c.title} | ${c.sub} | ${c.plabel} | ${c.price} | ${c.per} | ${c.btnText} | ${c.btnUrl} | ${c.badge}`].concat(c.feats.map(f => `feat: ${f}`)))
  ).join('\n');
}

// the clearly marked stand-ins shown until the owner fills a card in
const PLACEHOLDER = () => [0, 1].map(() => ({ grad: '', title: '[Plan name]', sub: "[Who it's for, in a line]", plabel: '[Starting at]', price: '[Price]', per: '[per month]',
  btnText: '', btnUrl: '', badge: '', feats: ['[What is included]', '[What is included]', '[What is included]'] }));

function view(site, blk) {
  const b = blk || {}, own = parse(b.body), theme = (site && site.theme) || {};
  const placeholder = !own.cards.length;
  const list = placeholder ? PLACEHOLDER() : own.cards;
  let auto = 0;
  const cards = list.map(c => {
    const id = c.grad || AUTO[auto++ % AUTO.length];
    const g = gradients.background(id, theme, own.style, 150) || gradients.background('brand-bold', theme, own.style, 150);
    const ink = g.onbrand;
    // the card's own button, else the block's Button boxes
    const button = c.btnText && c.btnUrl ? { text: c.btnText, url: c.btnUrl } : b.buttonText && b.buttonUrl ? { text: b.buttonText, url: b.buttonUrl } : null;
    // a button straight on the gradient (no panel) is drawn in the words' color, its words in the other one
    return { ...c, gradId: id, img: g.img, color: g.brand, ink, btnInk: ink === '#ffffff' ? '#0f172a' : '#ffffff', button };
  });
  return {
    headingHtml: content.hlHtml(b.heading || ''),
    label: own.label, text: own.text, style: own.style, panel: own.panel,
    cards, placeholder, count: cards.length
  };
}

module.exports = { parse, cleanBody, view, STYLES, PANELS, AUTO, MAX_CARDS, MAX_FEATS, MAX_TEXT };
