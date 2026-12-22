// "Centered words over a full photo" hero block (Leo, 2026-12-20: a hero like a law-tech site's, "centered headline
// and green demo button over a full-bleed dusk photo of the Manhattan skyline"; colors #050707, #e2c496, #005032,
// #c69969, #685847). Our own version of the layout, no code, pictures or words from the reference: the photo fills the
// whole block edge to edge, a soft dark veil keeps the words readable, and a small line, a big centered heading, a
// sentence or two and one or two round buttons sit in the middle. The menu can run along the top over the photo.
// With no photo of the owner's, an original dusk city skyline picture shows (public/blocks/skyhero/dusk*.webp, drawn
// by a script, not a photo of a real place); a short silent video (.mp4/.webm) can take the photo's place.
//
// Search engines: the heading is the page's h1 when this block opens a Blocks home page (otherwise an h2, so a page
// never has two h1s); every word is real text; the owner's photo carries its description (alt), its size, and loads
// first when the block is at the top. Readable on any photo: the veil behind the words is never lighter than what keeps
// white text at 4.5:1 over a pure white picture (contrast.js), and the owner can make it darker.
// Visitors who turn motion off (or a site set to no motion) get the video's still frame; a pause button stops it.
// Markup in views/_blocks.ejs, CSS in public/sg-site.css (.sg-dk-*), the video's pause button in public/sg-fx.js; the
// menu reuses the Photo mosaic hero's menu bar (sg-mh-bar) and its "takes the whole screen when first" behaviour.
// The editor writes the block's body as lines (the owner never types this):
//   label: New in Kissimmee                  (optional small line over the heading)
//   text: A sentence or two                  (up to 2 paragraphs)
//   button2: See prices | #services          (optional second, outlined button)
//   shade: medium                            (the veil: light | medium | heavy)
//   btn: #005032                             (optional button color; empty = the site's brand color)
//   accent: #e2c496                          (optional color of the small line and the slanted [word]; empty = warm gold)
//   focus: bottom                            (which part of the photo stays in view: top | center | bottom)
//   alt: Downtown at dusk                    (what the photo shows, for Google and screen readers)
// side: the menu: menu | none. The block's photo box is the photo (or video), its heading and Button boxes the heading
// and first button.
const content = require('./library/content');
const contrast = require('./contrast');
const { videoInfo } = require('./video');

const BASE = '/blocks/skyhero/';
const DUSK = { src: BASE + 'dusk.webp', srcset: `${BASE}dusk-768.webp 768w, ${BASE}dusk-1280.webp 1280w, ${BASE}dusk.webp 1920w`, w: 1920, h: 1080 };
const MAX_TEXT = 2;
const SHADES = [['light', 'Light (just enough to read the words)'], ['medium', 'Medium'], ['heavy', 'Heavy (darker photo, words stand out most)']];
const SHADE_ADD = { light: 0, medium: 0.08, heavy: 0.18 };
const FOCUS = [['center', 'The middle of the photo'], ['top', 'The top of the photo'], ['bottom', 'The bottom of the photo']];
const MENUS = [['menu', 'Menu along the top, over the photo'], ['none', 'No menu on this block']];
const NIGHT = '#050707';   // the veil: a near-black with a hint of green
const GOLD = '#e2c496';    // the small line and the slanted [word] unless the owner picks a color
const HEX = /^#[0-9a-f]{6}$/i;
const LINK = /^(https?:\/\/|\/|#|tel:|mailto:)[^\s"'<>|]*$/i;
const flat = (v, n) => String(v || '').replace(/[|\r\n]+/g, ' ').replace(/\s+/g, ' ').trim().slice(0, n);
const hex = (v) => (HEX.test(String(v || '').trim()) ? String(v).trim().toLowerCase() : '');
const link = (v) => { const u = String(v || '').trim(); return u.length <= 500 && LINK.test(u) ? u : ''; };
const mix = (a, b, t) => { const x = contrast.parseHex(a), y = contrast.parseHex(b); return contrast.toHex(x.map((v, i) => v + (y[i] - v) * t)); };

function parse(v) {
  const out = { label: '', text: [], button2: null, shade: 'medium', btn: '', accent: '', focus: 'center', alt: '' };
  String(v || '').split('\n').forEach(l => {
    const m = /^(label|text|button2|shade|btn|accent|focus|alt):\s?(.*)$/.exec(l.trim());
    if (!m) return;
    const k = m[1], val = m[2];
    if (k === 'label') out.label = flat(val, 60);
    else if (k === 'text') { const t = flat(val, 400); if (t && out.text.length < MAX_TEXT) out.text.push(t); }
    else if (k === 'button2') { const [t, u] = val.split('|'); const tx = flat(t, 40), ur = link(u); out.button2 = tx && ur ? { text: tx, url: ur } : null; }
    else if (k === 'shade') out.shade = SHADES.some(s => s[0] === val.trim()) ? val.trim() : 'medium';
    else if (k === 'btn') out.btn = hex(val);
    else if (k === 'accent') out.accent = hex(val);
    else if (k === 'focus') out.focus = FOCUS.some(s => s[0] === val.trim()) ? val.trim() : 'center';
    else if (k === 'alt') out.alt = flat(val, 140);
  });
  return out;
}

function cleanBody(v) {
  const p = parse(v);
  return [].concat(
    p.label ? [`label: ${p.label}`] : [],
    p.text.map(t => `text: ${t}`),
    p.button2 ? [`button2: ${p.button2.text} | ${p.button2.url}`] : [],
    p.shade !== 'medium' ? [`shade: ${p.shade}`] : [],
    p.btn ? [`btn: ${p.btn}`] : [],
    p.accent ? [`accent: ${p.accent}`] : [],
    p.focus !== 'center' ? [`focus: ${p.focus}`] : [],
    p.alt ? [`alt: ${p.alt}`] : []
  ).join('\n');
}
const cleanSide = (v) => (MENUS.some(m => m[0] === v) ? v : 'menu');

// the photo box: a video file plays as a silent loop; YouTube/Vimeo can't fill a background, so the photo shows instead
function media(u) {
  const s = String(u || '').trim();
  if (!s) return null;
  const vi = videoInfo(s);
  if (vi && vi.kind === 'file') return { kind: 'video', src: vi.src };
  if (vi) return null;
  return { kind: 'img', src: s };
}

// The veil and the colors. The veil behind the words starts at the least that keeps white body text at 4.5:1 even
// over a pure white photo, then the shade adds more. The small line and the slanted [word] are warm gold (or the owner's
// color), lightened where needed to stay readable there too; the button's words go light or dark to suit its color.
function colors(theme, own) {
  const t = theme || {};
  const btn = own.btn || hex(t.primaryColor) || '#005032';
  let floor = 0.3;
  while (floor < 0.95 && contrast.ratio('#ffffff', mix('#ffffff', NIGHT, floor)) < contrast.AA_TEXT) floor += 0.01;
  let alpha = Math.min(0.92, +(floor + (SHADE_ADD[own.shade] ?? SHADE_ADD.medium)).toFixed(2));
  while (alpha < 0.95 && contrast.ratio('#ffffff', mix('#ffffff', NIGHT, alpha)) < contrast.AA_TEXT) alpha = +(alpha + 0.01).toFixed(2);   // rounding can land just under
  const worst = mix('#ffffff', NIGHT, alpha);
  const tint = own.accent || GOLD;
  return {
    veil: NIGHT, alpha, worst, ratio: +contrast.ratio('#ffffff', worst).toFixed(2),
    btn, btnInk: contrast.textOn(btn),
    // the slanted [word] in the big heading (large text, 3:1) and the small line over it (4.5:1)
    accent: contrast.ensureContrast(tint, worst, contrast.AA_LARGE),
    label: contrast.ensureContrast(tint, worst, contrast.AA_TEXT)
  };
}

function view(site, blk, navPages, isFirst) {
  const b = blk || {}, own = parse(b.body), theme = (site && site.theme) || {};
  const name = (site && site.name) || '';
  const m = media(b.imageUrl);
  const col = colors(theme, own);
  const c = ((site && site.sections) || {}).contact || {};
  const phone = String(c.phone || '').trim();
  return {
    headingHtml: content.hlHtml(b.heading || ''),
    tag: isFirst ? 'h1' : 'h2',
    first: !!isFirst,
    label: own.label, text: own.text,
    focus: own.focus, shade: own.shade,
    // the picture: the owner's photo or video, else the built-in dusk skyline (a backdrop, so it has no description)
    media: m ? { ...m, alt: m.kind === 'img' ? own.alt : '', label: own.alt || name } : { kind: 'img', src: DUSK.src, srcset: DUSK.srcset, alt: '', builtin: true },
    size: DUSK,
    colors: col,
    menu: cleanSide(b.side) === 'menu' ? {
      name, logo: theme.logoUrl || '',
      links: (navPages || []).map(p => ({ label: p.label, href: p.href })),
      call: phone ? { label: 'Call Now', href: 'tel:' + phone.replace(/[^0-9+]/g, '') } : null
    } : null,
    button: b.buttonText && b.buttonUrl ? { text: b.buttonText, url: b.buttonUrl } : null,
    button2: own.button2
  };
}

module.exports = { parse, cleanBody, cleanSide, view, media, colors, MENUS, SHADES, FOCUS, MAX_TEXT, DUSK };
