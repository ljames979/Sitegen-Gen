// "Bento value proposition" block (Leo, 2026-12-20, with a reference of a dark section: a centered small label and a
// big two-line heading over a bento grid of customer logos, kitchen photos and stat tiles; colors #010101 (panel),
// #3896f6, #a7f1b4, #296eb7 and #fefefe). Our own version of the layout; no code, pictures, logos or words from it.
//
// Three kinds of tile, as many as the owner wants (up to 24), in the order they are listed:
//   logo  a customer's logo (an uploaded picture, or their name set in big type) with a small line under it
//   photo a square photo
//   stat  a wide tile: a small line on top, a big number, a short title and a line under it
// On wide screens the grid has 4 columns (logos and photos take 1, stats take 2); on phones 2 columns (a stat fills
// the row). Gaps left by a wide tile are filled by the next small one, so any order still packs neatly.
// Tile colors come from Leo's palette (near-black, bright blue, deep blue, mint, white) or the site's own brand color;
// each color has words picked to pass contrast checks (dark words on bright blue and mint, white on the rest).
// Search engines: the block heading is an h2, each stat title an h3; numbers and words are real text.
// Nothing is made up: an empty block shows the layout with [square-bracket] placeholders ([Number], [Client name]),
// never invented numbers or customers. Its photo tiles take the site's own photos when it has some.
// Markup in views/_blocks.ejs, CSS in public/sg-site.css (.sg-bt-*), editor in views/sections/_blocks.ejs and
// views/editor.ejs (writes the body from the tile boxes).
// The block's body, as lines (the owner never types this):
//   label: Customers                         (optional small line over the heading)
//   text: A sentence or two                  (under the heading, up to 2 paragraphs)
//   panel: dark                              (dark = the black rounded panel; none = tiles on the block's own background)
//   tile: kind | color | picture | top line | big | title | line under | alt | link
const content = require('./library/content');
const collageBlock = require('./collageblock');
const { textOn } = require('./contrast');

const MAX_TILES = 24, MAX_TEXT = 2;
const KINDS = [['logo', 'Customer logo or name'], ['photo', 'Photo'], ['stat', 'Number (wide tile)']];
const COLORS = [['', 'Automatic'], ['dark', 'Near-black'], ['blue', 'Bright blue'], ['deepblue', 'Deep blue'], ['mint', 'Mint green'], ['white', 'White'], ['brand', 'Your brand color']];
const PANELS = [['dark', 'Black rounded panel (dark mode)'], ['none', 'No panel: tiles on the block background']];
// words for each tile color: [background, words, big number, small lines]; all pass 4.5:1 (big numbers 3:1 or more)
const INKS = {
  dark: ['#141414', '#fefefe', '#fefefe', '#a3a3a3'],
  blue: ['#3896f6', '#010101', '#0b2e57', '#06203f'],
  deepblue: ['#296eb7', '#fefefe', '#cfe4fd', '#f0f6fe'],
  mint: ['#a7f1b4', '#010101', '#1d6a31', '#24452b'],
  white: ['#fefefe', '#010101', '#010101', '#4b5563']
};
// stats left on "automatic" take these in turn, like the reference (dark, blue, mint)
const AUTO_STAT = ['dark', 'blue', 'mint'];
const HEX = /^#[0-9a-f]{6}$/i;
const PIC = /^(https?:\/\/|\/)[^\s"'<>|]+$/i;
const LINK = /^(https?:\/\/|\/|#|tel:|mailto:)[^\s"'<>|]*$/i;
const flat = (v, n) => String(v || '').replace(/[|\r\n]+/g, ' ').replace(/\s+/g, ' ').trim().slice(0, n);
const pic = (v) => { const u = String(v || '').trim(); return u.length <= 500 && PIC.test(u) ? u : ''; };
const link = (v) => { const u = String(v || '').trim(); return u.length <= 500 && LINK.test(u) ? u : ''; };
const one = (list, v, dflt) => { const x = String(v || '').trim(); return list.some(o => o[0] === x) ? x : dflt; };

function parse(v) {
  const out = { label: '', text: [], panel: 'dark', tiles: [] };
  String(v || '').split('\n').forEach(l => {
    const m = /^(label|text|panel|tile):\s?(.*)$/.exec(l.trim());
    if (!m) return;
    const k = m[1], val = m[2];
    if (k === 'label') out.label = flat(val, 60);
    else if (k === 'text') { const t = flat(val, 400); if (t && out.text.length < MAX_TEXT) out.text.push(t); }
    else if (k === 'panel') out.panel = one(PANELS, val, 'dark');
    else if (k === 'tile' && out.tiles.length < MAX_TILES) {
      const p = val.split('|');
      const t = { kind: one(KINDS, p[0], 'stat'), color: one(COLORS, p[1], ''), src: pic(p[2]), top: flat(p[3], 80), big: flat(p[4], 24),
        title: flat(p[5], 120), sub: flat(p[6], 200), alt: flat(p[7], 140), link: link(p[8]) };
      // a tile with nothing to show is dropped
      const keep = t.kind === 'photo' ? !!(t.src || t.alt) : t.kind === 'logo' ? !!(t.src || t.big || t.sub) : !!(t.big || t.title || t.top || t.sub);
      if (keep) out.tiles.push(t);
    }
  });
  return out;
}

function cleanBody(v) {
  const p = parse(v);
  return [].concat(
    p.label ? [`label: ${p.label}`] : [],
    p.text.map(t => `text: ${t}`),
    p.panel !== 'dark' ? [`panel: ${p.panel}`] : [],
    p.tiles.map(t => `tile: ${t.kind} | ${t.color} | ${t.src} | ${t.top} | ${t.big} | ${t.title} | ${t.sub} | ${t.alt} | ${t.link}`)
  ).join('\n');
}

// the clearly marked stand-ins shown until the owner adds tiles: the reference's 3 rows, every word in [brackets]
const T = (kind, extra) => ({ kind, color: '', src: '', top: '', big: '', title: '', sub: '', alt: '', link: '', ...extra });
const PLACEHOLDER = () => [
  T('logo', { big: '[Client name]', sub: '[Where they are, e.g. 4 locations]' }), T('photo'),
  T('stat', { top: '[What changed]', big: '[Number]', title: '[The result, in a line]', sub: '[A sentence about how you got there]' }),
  T('stat', { top: '[What changed]', big: '[Number]', title: '[Which client, and what they saw]' }),
  T('logo', { big: '[Client name]', sub: '[Where they are]' }), T('photo'),
  T('logo', { big: '[Client name]', sub: '[Where they are]' }), T('photo'),
  T('stat', { top: '[What changed]', big: '[Number]', title: '[Which client, and what they saw]' })
];

function view(site, blk, services) {
  const b = blk || {}, own = parse(b.body), theme = (site && site.theme) || {};
  const name = flat(site && site.name, 60);
  const placeholder = !own.tiles.length;
  const list = placeholder ? PLACEHOLDER() : own.tiles;
  const brand = HEX.test(theme.primaryColor || '') ? theme.primaryColor : '';
  const photos = collageBlock.sitePhotos(site, (services || []).filter(Boolean));
  let auto = 0, ph = 0, pn = 0;
  const tiles = list.map(t => {
    let color = t.color;
    if (!color) color = t.kind === 'stat' ? AUTO_STAT[auto++ % AUTO_STAT.length] : 'dark';
    if (color === 'brand' && !brand) color = 'blue';
    let ink;
    if (color === 'brand') { const on = textOn(brand); ink = [brand, on, on, on]; } else ink = INKS[color];
    const src = t.src || (t.kind === 'photo' && placeholder ? photos[ph++ % Math.max(photos.length, 1)] || '' : '');
    pn += t.kind === 'photo' ? 1 : 0;
    return { ...t, color, src, bg: ink[0], ink: ink[1], bigInk: ink[2], muted: ink[3],
      // what a picture shows, for Google and screen readers: the owner's words, else the client's name, else the business
      altText: t.alt || (t.kind === 'logo' ? (t.big || 'Client logo') : (name ? `${name} photo ${pn}` : `Photo ${pn}`)) };
  });
  return {
    headingHtml: content.hlHtml(b.heading || ''),
    label: own.label, text: own.text, panel: own.panel, tiles, placeholder,
    button: b.buttonText && b.buttonUrl ? { text: b.buttonText, url: b.buttonUrl } : null
  };
}

module.exports = { parse, cleanBody, view, KINDS, COLORS, PANELS, INKS, MAX_TILES, MAX_TEXT };
