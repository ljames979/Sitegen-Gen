// "Rotating card stack" hero block (Leo's screenshot of a dark crypto-card hero, 2026-12-20: "a block that uses this
// layout ... add my own heading and subheading ... the menu should be at the top ... add as many cards as i need ...
// a picture or video for each card ... lettering on the cards ... a new card moving to the front every second").
// Our own version of the layout, no code, pictures or wording from it: a menu along the top, big words on the left
// (small line, the h1 heading, a subheading, two buttons) and a fanned stack of tilted cards on the right. Every
// second (or the owner's pace) the front card slides away and the next one steps forward. A strip of short points can
// run along the bottom. Each card holds a photo or a silent looping video and optional words on it.
//
// Search engines: the heading is the page's h1 when this block opens a Blocks home page (otherwise an h2, so a page
// never has two h1s); every word (cards included) is real text, each card picture has a description (alt) and the
// first card loads first (the others wait), pictures carry their size so nothing jumps while loading; the menu is a
// real nav of links.
// Visitors who turn motion off (or a site set to no motion) get a still stack; a pause button stops the turning.
// Nothing is made up: every word is the owner's; with no cards the site's own photos fill them, with none of those
// the cards are plain brand-colored cards.
// Markup in views/_blocks.ejs, CSS in public/sg-site.css (.sg-cs-*), the turning in public/sg-fx.js; the menu reuses
// the Photo mosaic hero's menu bar (sg-mh-bar) and its "takes the whole screen when first" behaviour.
// The editor writes the block's body as lines (the owner never types this):
//   label: New in town                       (optional small line over the heading)
//   text: A sentence or two                  (the subheading, up to 2 paragraphs)
//   button2: See prices | #services          (optional second, outlined button)
//   point: Same-day service                  (up to 4 short points along the bottom)
//   speed: 1                                 (seconds between cards: 1, 1.5, 2, 3, 4 or 5)
//   bg: #0d0b1f                              (optional own background color; empty = deep night with a brand glow)
//   glow: off                                (the soft brand-color glow: on | off; empty = on for the deep night only)
//   link: Pricing | #pricing                 (up to 6 extra menu links, after the site's own pages and menu links)
//   card: /uploads/a.jpg | Big words | Small words | spot | picture description
//                                             (spot: bl bottom left, tl top left, c middle, br bottom right)
// side: the menu: menu | none. The block's heading and Button boxes are the heading and first button.
const content = require('./library/content');
const contrast = require('./contrast');
const collageBlock = require('./collageblock');
const { videoInfo } = require('./video');
const siteKit = require('./sitekit');

const MAX_CARDS = 30, MAX_TEXT = 2, MAX_POINTS = 4;
const SPEEDS = ['1', '1.5', '2', '3', '4', '5'];
const MAX_LINKS = 6;
const SPOTS = [['bl', 'Bottom left'], ['tl', 'Top left'], ['c', 'Middle'], ['br', 'Bottom right']];
const MENUS = [['menu', 'Menu along the top of this block'], ['none', 'No menu on this block']];
const HEX = /^#[0-9a-f]{6}$/i;
const MEDIA = /^(https?:\/\/|\/)[^\s"'<>|]+$/i;
const LINK = /^(https?:\/\/|\/|#|tel:|mailto:)[^\s"'<>|]*$/i;
const flat = (v, n) => String(v || '').replace(/[|\r\n]+/g, ' ').replace(/\s+/g, ' ').trim().slice(0, n);
const hex = (v) => (HEX.test(String(v || '').trim()) ? String(v).trim().toLowerCase() : '');
const media = (v) => { const u = String(v || '').trim(); return u.length <= 500 && MEDIA.test(u) ? u : ''; };
const link = (v) => { const u = String(v || '').trim(); return u.length <= 500 && LINK.test(u) ? u : ''; };

function parse(v) {
  const out = { label: '', text: [], button2: null, points: [], speed: '1', bg: '', glow: '', links: [], cards: [] };
  String(v || '').split('\n').forEach(l => {
    const m = /^(label|text|button2|point|speed|bg|glow|link|card):\s?(.*)$/.exec(l.trim());
    if (!m) return;
    const k = m[1], val = m[2];
    if (k === 'label') out.label = flat(val, 60);
    else if (k === 'text') { const t = flat(val, 400); if (t && out.text.length < MAX_TEXT) out.text.push(t); }
    else if (k === 'button2') { const [t, u] = val.split('|'); const tx = flat(t, 40), ur = link(u); out.button2 = tx && ur ? { text: tx, url: ur } : null; }
    else if (k === 'point') { const t = flat(val, 60); if (t && out.points.length < MAX_POINTS) out.points.push(t); }
    else if (k === 'speed') out.speed = SPEEDS.includes(val.trim()) ? val.trim() : '1';
    else if (k === 'bg') out.bg = hex(val);
    else if (k === 'glow') out.glow = ['on', 'off'].includes(val.trim()) ? val.trim() : '';
    else if (k === 'link' && out.links.length < MAX_LINKS) { const [t, u] = val.split('|'); const tx = flat(t, 40), ur = link(u); if (tx && ur) out.links.push({ label: tx, href: ur }); }
    else if (k === 'card' && out.cards.length < MAX_CARDS) {
      const p = val.split('|');
      const c = { src: media(p[0]), big: flat(p[1], 60), small: flat(p[2], 120), spot: SPOTS.some(s => s[0] === String(p[3] || '').trim()) ? String(p[3]).trim() : 'bl', alt: flat(p[4], 140) };
      if (c.src || c.big || c.small) out.cards.push(c);
    }
  });
  return out;
}

function cleanBody(v) {
  const p = parse(v);
  return [].concat(
    p.label ? [`label: ${p.label}`] : [],
    p.text.map(t => `text: ${t}`),
    p.button2 ? [`button2: ${p.button2.text} | ${p.button2.url}`] : [],
    p.points.map(t => `point: ${t}`),
    p.speed !== '1' ? [`speed: ${p.speed}`] : [],
    p.bg ? [`bg: ${p.bg}`] : [],
    p.glow ? [`glow: ${p.glow}`] : [],
    p.links.map(l => `link: ${l.label} | ${l.href}`),
    p.cards.map(c => `card: ${c.src} | ${c.big} | ${c.small} | ${c.spot} | ${c.alt}`)
  ).join('\n');
}
const cleanSide = (v) => (MENUS.some(m => m[0] === v) ? v : 'menu');

// a card's picture: a video file plays as a silent loop; YouTube/Vimeo can't sit in a card, so it is left out
function cardMedia(u) {
  if (!u) return null;
  const vi = videoInfo(u);
  if (vi && vi.kind === 'file') return { kind: 'video', src: vi.src };
  if (vi) return null;
  return { kind: 'img', src: u };
}

// plain cards in the brand colors when there is nothing to show on them
function plainColors(theme) {
  const t = theme || {};
  const p = hex(t.primaryColor) || '#4f46e5', s = hex(t.secondaryColor) || hex(t.accentColor) || '#06b6d4';
  return [p, s, '#64748b', '#22c55e', '#f59e0b', '#ec4899'];
}

function view(site, blk, services, navPages, isFirst) {
  const b = blk || {}, own = parse(b.body), theme = (site && site.theme) || {};
  const name = (site && site.name) || '';
  let cards = own.cards.map(c => ({ ...c, media: cardMedia(c.src) }));
  let filled = true;
  if (!cards.length) {
    const photos = collageBlock.sitePhotos(site, (services || []).filter(x => x && x.title)).slice(0, 5);
    cards = photos.map(u => ({ src: u, big: '', small: '', spot: 'bl', alt: '', media: { kind: 'img', src: u } }));
    filled = false;
  }
  const colors = plainColors(theme);
  if (!cards.length) cards = colors.slice(0, 4).map(c => ({ src: '', big: '', small: '', spot: 'bl', alt: '', media: null, color: c }));
  cards.forEach((c, i) => {
    if (!c.media && !c.color) c.color = colors[i % colors.length];
    if (c.color) c.on = contrast.textOn(c.color);
    // the picture's description for Google and screen readers: the owner's, else the card's words, else the business
    c.altText = c.alt || [c.big, c.small].filter(Boolean).join(': ') || (name ? `${name}${i ? ' ' + (i + 1) : ''}` : '');
    if (c.media && c.media.kind === 'video') c.media.src = c.media.src + (c.media.src.includes('#') ? '' : '#t=0.1');
  });
  const bg = own.bg;
  // a background picked in the block's own Colors and background panel (white, dark, brand, a gradient) wins over the
  // deep night; the words then take that panel's colors
  const blockBg = !bg && !!b.bg && b.bg !== 'none';
  const glow = own.glow ? own.glow === 'on' : !bg && !blockBg;
  // the menu: the site's own pages (unless the menu is hidden), its extra menu-bar links, then this block's links
  const kit = siteKit.of(site || {});
  const seen = new Set(), links = [];
  ((theme.hideMenu ? [] : navPages) || []).map(p => ({ label: p.label, href: p.href }))
    .concat((kit.links || []).map(l => ({ label: l.text, href: l.url, newTab: !!l.newTab })), own.links)
    .forEach(l => { const k = l && String(l.label || '').toLowerCase(); if (l && l.label && l.href && !seen.has(l.href) && !seen.has(k)) { seen.add(l.href); seen.add(k); links.push(l); } });   // no link twice, by address or by name
  const kitBtn = siteKit.navButton(site || {});
  const c = ((site && site.sections) || {}).contact || {};
  const phone = String(c.phone || '').trim();
  return {
    headingHtml: content.hlHtml(b.heading || ''),
    tag: isFirst ? 'h1' : 'h2',
    label: own.label, text: own.text, points: own.points,
    speed: Math.round(parseFloat(own.speed) * 1000),
    bg, blockBg, glow, ink: bg ? contrast.textOn(bg) : blockBg ? '' : '#ffffff',
    cards, filled,
    menu: cleanSide(b.side) === 'menu' ? {
      name, logo: theme.logoUrl || '',
      links,
      call: kitBtn ? { label: kitBtn.text, href: kitBtn.url } : phone ? { label: 'Call Now', href: 'tel:' + phone.replace(/[^0-9+]/g, '') } : null
    } : null,
    button: b.buttonText && b.buttonUrl ? { text: b.buttonText, url: b.buttonUrl } : null,
    button2: own.button2
  };
}

module.exports = { parse, cleanBody, cleanSide, view, cardMedia, MENUS, SPOTS, SPEEDS, MAX_CARDS, MAX_TEXT, MAX_POINTS, MAX_LINKS };
