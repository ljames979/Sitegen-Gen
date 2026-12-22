// "Phone in a hand over a photo" hero block (Leo, 2026-12-21, after a reference of a fintech hero: centered headline
// and a button above a hand holding a phone, standing on a full-bleed photo; dark green, light grey and a blue accent).
// Our own version of the layout; no code, pictures or words from the reference: the hand is our own drawing (5 skin
// tones), the phone screen is built from the owner's words (or their own screenshot), the photo is the owner's.
//
// Layout: optional menu along the top, then everything centered: a small line, the big heading, a subheading and up to
// two buttons; under them a full-bleed photo (or silent looping video) with the hand and phone rising out of its middle,
// the phone's top standing above the photo's top edge.
// Search engines: the heading is the page's h1 when this block opens a Blocks home page (otherwise an h2, so a page never
// has two h1s); the phone screen is real text; the photo has a description (alt) and loads first.
// Accessibility: words take white or near-black, whichever reads best on the chosen background; buttons have a visible
// focus ring; visitors who turn motion off (or a site set to no motion) get no rise-in.
// Nothing is made up: the phone screen shows only the owner's words; with none it shows plain placeholder bars.
// Markup in views/_blocks.ejs, CSS in public/sg-site.css (.sg-ph-*); the menu reuses the Photo mosaic hero's bar.
// The editor writes the block's body as lines (the owner never types this):
//   label: New in Kissimmee                 (optional small line over the heading)
//   text: A sentence or two                 (the subheading, up to 2 paragraphs)
//   button2: See prices | #services         (optional second, outlined button)
//   alt: Family on a green sofa             (what the big photo shows, for Google)
//   screen: /uploads/app.png                (optional: your own screenshot or a video of your app on the phone)
//   card: Next visit | Sat 10:00 AM         (the colored card on the drawn screen: small words | big words)
//   row: Bath and brush | $45               (up to 4 lines on the drawn screen: words | value on the right)
//   hand: /uploads/hand.png                 (optional: your own photo of a hand with a phone, background cut out)
//   skin: 3                                 (the drawn hand's skin tone, 1 light to 5 deep)
//   bg: #092b24                             (background color; empty = deep green)
//   btn: #1863db                            (button and phone accent color; empty = your brand color)
// The block's photo box is the big photo; its heading and Button boxes are the heading and the first button.
const content = require('./library/content');
const contrast = require('./contrast');
const collageBlock = require('./collageblock');
const { videoInfo } = require('./video');

const MAX_TEXT = 2, MAX_ROWS = 4;
const DEF_BG = '#092b24';
// skin tones for the drawn hand: [base, shade]
const SKINS = [['1', 'Light', '#f3cfb3', '#d9a988'], ['2', 'Medium light', '#e3b08a', '#c38a63'], ['3', 'Medium', '#c68a5c', '#a06a40'], ['4', 'Medium deep', '#8d5a3b', '#6d4229'], ['5', 'Deep', '#5e3b26', '#432817']];
const MENUS = [['menu', 'Menu along the top of this block'], ['none', 'No menu on this block']];
const HEX = /^#[0-9a-f]{6}$/i;
const MEDIA = /^(https?:\/\/|\/)[^\s"'<>|]+$/i;
const LINK = /^(https?:\/\/|\/|#|tel:|mailto:)[^\s"'<>|]*$/i;
const flat = (v, n) => String(v || '').replace(/[|\r\n]+/g, ' ').replace(/\s+/g, ' ').trim().slice(0, n);
const hex = (v) => (HEX.test(String(v || '').trim()) ? String(v).trim().toLowerCase() : '');
const media = (v) => { const u = String(v || '').trim(); return u.length <= 500 && MEDIA.test(u) ? u : ''; };
const link = (v) => { const u = String(v || '').trim(); return u.length <= 500 && LINK.test(u) ? u : ''; };

function parse(v) {
  const out = { label: '', text: [], button2: null, alt: '', screen: '', card: null, rows: [], hand: '', skin: '3', bg: '', btn: '' };
  String(v || '').split('\n').forEach(l => {
    const m = /^(label|text|button2|alt|screen|card|row|hand|skin|bg|btn):\s?(.*)$/.exec(l.trim());
    if (!m) return;
    const k = m[1], val = m[2];
    if (k === 'label') out.label = flat(val, 60);
    else if (k === 'text') { const t = flat(val, 400); if (t && out.text.length < MAX_TEXT) out.text.push(t); }
    else if (k === 'button2') { const [t, u] = val.split('|'); const tx = flat(t, 40), ur = link(u); out.button2 = tx && ur ? { text: tx, url: ur } : null; }
    else if (k === 'alt') out.alt = flat(val, 140);
    else if (k === 'screen') out.screen = media(val);
    else if (k === 'hand') out.hand = media(val);
    else if (k === 'card') { const [s, b] = val.split('|'); const sm = flat(s, 40), bg = flat(b, 40); out.card = sm || bg ? { small: sm, big: bg } : null; }
    else if (k === 'row') { const [t, r] = val.split('|'); const tx = flat(t, 40), rv = flat(r, 20); if (tx && out.rows.length < MAX_ROWS) out.rows.push({ text: tx, value: rv }); }
    else if (k === 'skin') out.skin = SKINS.some(s => s[0] === val.trim()) ? val.trim() : '3';
    else if (k === 'bg') out.bg = hex(val);
    else if (k === 'btn') out.btn = hex(val);
  });
  return out;
}

function cleanBody(v) {
  const p = parse(v);
  return [].concat(
    p.label ? [`label: ${p.label}`] : [],
    p.text.map(t => `text: ${t}`),
    p.button2 ? [`button2: ${p.button2.text} | ${p.button2.url}`] : [],
    p.alt ? [`alt: ${p.alt}`] : [],
    p.screen ? [`screen: ${p.screen}`] : [],
    p.card ? [`card: ${p.card.small} | ${p.card.big}`] : [],
    p.rows.map(r => `row: ${r.text} | ${r.value}`),
    p.hand ? [`hand: ${p.hand}`] : [],
    p.skin !== '3' ? [`skin: ${p.skin}`] : [],
    p.bg ? [`bg: ${p.bg}`] : [],
    p.btn ? [`btn: ${p.btn}`] : []
  ).join('\n');
}
const cleanSide = (v) => (MENUS.some(m => m[0] === v) ? v : 'menu');

// a picture box: a video file plays as a silent loop; YouTube/Vimeo can't sit here, so it is left out
function mediaOf(u) {
  if (!u) return null;
  const vi = videoInfo(u);
  if (vi && vi.kind === 'file') return { kind: 'video', src: vi.src + (vi.src.includes('#') ? '' : '#t=0.1') };
  if (vi) return null;
  return { kind: 'img', src: u };
}

// a color a little toward white or black (for the photo's empty stand-in and the sleeve)
function mix(a, b, t) {
  const p = (h) => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16));
  const x = p(a), y = p(b);
  return '#' + x.map((v, i) => Math.round(v + (y[i] - v) * t).toString(16).padStart(2, '0')).join('');
}

function view(site, blk, services, navPages, isFirst) {
  const b = blk || {}, own = parse(b.body), theme = (site && site.theme) || {};
  const name = (site && site.name) || '';
  const bg = own.bg || DEF_BG;
  const ink = contrast.textOn(bg);
  const accent = own.btn || hex(theme.primaryColor) || '#1863db';
  // the big photo: the block's own, else the home page photo, else one of the site's photos, else a soft color band
  const hero = ((site && site.sections) || {}).hero || {};
  let photoUrl = b.imageUrl || '', photoOwn = !!photoUrl;
  if (!photoUrl) photoUrl = hero.imageUrl || collageBlock.sitePhotos(site, (services || []).filter(x => x && x.title))[0] || '';
  const photo = mediaOf(photoUrl);
  const skin = SKINS.find(s => s[0] === own.skin) || SKINS[2];
  const c = ((site && site.sections) || {}).contact || {};
  const phone = String(c.phone || '').trim();
  return {
    headingHtml: content.hlHtml(b.heading || ''),
    tag: isFirst ? 'h1' : 'h2',
    label: own.label, text: own.text,
    bg, ink, muted: ink === '#ffffff' ? 'rgba(255,255,255,.78)' : 'rgba(17,17,17,.72)',
    accent, accentInk: contrast.textOn(accent),
    photo, photoOwn,
    photoAlt: own.alt || name,
    empty: mix(bg, '#ffffff', 0.16),
    sleeve: mix(bg, '#ffffff', 0.78),
    skin: skin[2], skinShade: skin[3],
    hand: mediaOf(own.hand),
    screen: mediaOf(own.screen),
    card: own.card, rows: own.rows,
    appName: name, logo: theme.logoUrl || '', initial: (name.trim()[0] || '').toUpperCase(),
    menu: cleanSide(b.side) === 'menu' ? {
      name, logo: theme.logoUrl || '',
      links: (navPages || []).map(p => ({ label: p.label, href: p.href })),
      call: phone ? { label: 'Call Now', href: 'tel:' + phone.replace(/[^0-9+]/g, '') } : null
    } : null,
    button: b.buttonText && b.buttonUrl ? { text: b.buttonText, url: b.buttonUrl } : null,
    button2: own.button2
  };
}

module.exports = { parse, cleanBody, cleanSide, view, mediaOf, SKINS, MENUS, MAX_ROWS, MAX_TEXT, DEF_BG };
