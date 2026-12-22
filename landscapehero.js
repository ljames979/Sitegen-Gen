// "Product on a landscape" hero block (Leo, 2026-12-21: a hero "inspired by" a full-bleed mountain photo with a rugged
// laptop on a rock showing the app, nav along the top and one centered headline; colors #062758, #394777, #f8f9f9,
// #d6d7d7, #7788b6). Our own version of that layout, no code, pictures or wording from the reference: a menu along the
// top, a small pill line, the centered heading, a subheading and two buttons, and under them the owner's product:
// a screenshot of their app or site inside a drawn laptop, tablet or phone (or a cut-out product photo on its own)
// standing at the foot of a full-bleed landscape photo.
//
// With no landscape photo the block draws its own placeholder scene (a dusk sky, three ridges of mountains and a rock
// ledge for the device to stand on), all tinted from the block's color, so it looks finished before photos arrive.
// With no screenshot the device shows a simple placeholder dashboard (shapes only, hidden from screen readers).
//
// Search engines: the heading is the page's h1 when this block opens a Blocks home page (else an h2, so a page never
// has two h1s); every word is real text; the screenshot has a description (alt), loads first and carries its size;
// the landscape is decoration (empty alt). The menu is a real nav of links.
// Visitors who turn motion off (or a no-motion site) get still videos and no rise-in; a video gets a pause button.
// Nothing is made up: every word is the owner's.
// Markup in views/_blocks.ejs, CSS in public/sg-site.css (.sg-ls-*), the pause button in public/sg-fx.js; the menu
// reuses the Photo mosaic hero's menu bar (sg-mh-bar) and its "takes the whole screen when first" behaviour.
// The editor writes the block's body as lines (the owner never types this):
//   label: New: online booking               (optional small pill over the heading)
//   text: A sentence or two                  (the subheading, up to 2 paragraphs)
//   button2: See how it works | #services    (optional second, outlined button)
//   photo: /uploads/mountains.jpg            (the full-bleed landscape: a photo or a silent looping .mp4/.webm)
//   screen: /uploads/app.png                 (what the device shows: a screenshot, or a .mp4/.webm screen recording)
//   device: laptop                           (laptop, tablet, phone, or none = the picture on its own, e.g. a cut-out)
//   alt: Booking calendar on a laptop        (what the screen picture shows, for Google and screen readers)
//   bg: #062758                              (optional own block color; empty = deep navy)
// side: the menu: menu | none. The block's heading and Button boxes are the heading and first button.
const content = require('./library/content');
const contrast = require('./contrast');
const { videoInfo } = require('./video');

const MAX_TEXT = 2;
const DEVICES = [['laptop', 'Laptop'], ['tablet', 'Tablet'], ['phone', 'Phone'], ['none', 'No frame (the picture on its own, e.g. a cut-out product photo)']];
const MENUS = [['menu', 'Menu along the top of this block'], ['none', 'No menu on this block']];
const DEFAULT_BG = '#062758';
const HEX = /^#[0-9a-f]{6}$/i;
const MEDIA = /^(https?:\/\/|\/)[^\s"'<>|]+$/i;
const LINK = /^(https?:\/\/|\/|#|tel:|mailto:)[^\s"'<>|]*$/i;
const flat = (v, n) => String(v || '').replace(/[|\r\n]+/g, ' ').replace(/\s+/g, ' ').trim().slice(0, n);
const hex = (v) => (HEX.test(String(v || '').trim()) ? String(v).trim().toLowerCase() : '');
const media = (v) => { const u = String(v || '').trim(); return u.length <= 500 && MEDIA.test(u) ? u : ''; };
const link = (v) => { const u = String(v || '').trim(); return u.length <= 500 && LINK.test(u) ? u : ''; };

function parse(v) {
  const out = { label: '', text: [], button2: null, photo: '', screen: '', device: 'laptop', alt: '', bg: '' };
  String(v || '').split('\n').forEach(l => {
    const m = /^(label|text|button2|photo|screen|device|alt|bg):\s?(.*)$/.exec(l.trim());
    if (!m) return;
    const k = m[1], val = m[2];
    if (k === 'label') out.label = flat(val, 60);
    else if (k === 'text') { const t = flat(val, 400); if (t && out.text.length < MAX_TEXT) out.text.push(t); }
    else if (k === 'button2') { const [t, u] = val.split('|'); const tx = flat(t, 40), ur = link(u); out.button2 = tx && ur ? { text: tx, url: ur } : null; }
    else if (k === 'photo') out.photo = media(val);
    else if (k === 'screen') out.screen = media(val);
    else if (k === 'device') out.device = DEVICES.some(d => d[0] === val.trim()) ? val.trim() : 'laptop';
    else if (k === 'alt') out.alt = flat(val, 140);
    else if (k === 'bg') out.bg = hex(val);
  });
  return out;
}

function cleanBody(v) {
  const p = parse(v);
  return [].concat(
    p.label ? [`label: ${p.label}`] : [],
    p.text.map(t => `text: ${t}`),
    p.button2 ? [`button2: ${p.button2.text} | ${p.button2.url}`] : [],
    p.photo ? [`photo: ${p.photo}`] : [],
    p.screen ? [`screen: ${p.screen}`] : [],
    p.device !== 'laptop' ? [`device: ${p.device}`] : [],
    p.alt ? [`alt: ${p.alt}`] : [],
    p.bg ? [`bg: ${p.bg}`] : []
  ).join('\n');
}
const cleanSide = (v) => (MENUS.some(m => m[0] === v) ? v : 'menu');

// a picture or a video file (a silent loop); YouTube/Vimeo can't fill a background or a screen, so it is left out
function mediaOf(u) {
  if (!u) return null;
  const vi = videoInfo(u);
  if (vi && vi.kind === 'file') return { kind: 'video', src: vi.src + (vi.src.includes('#') ? '' : '#t=0.1') };
  if (vi) return null;
  return { kind: 'img', src: u };
}

function view(site, blk, navPages, isFirst) {
  const b = blk || {}, own = parse(b.body), theme = (site && site.theme) || {};
  const name = (site && site.name) || '';
  const bg = own.bg || DEFAULT_BG;
  const photo = mediaOf(own.photo), screen = mediaOf(own.screen);
  const c = ((site && site.sections) || {}).contact || {};
  const phone = String(c.phone || '').trim();
  return {
    headingHtml: content.hlHtml(b.heading || ''),
    tag: isFirst ? 'h1' : 'h2',
    label: own.label, text: own.text,
    bg, ink: contrast.textOn(bg), dark: contrast.textOn(bg) === '#ffffff',
    photo, screen, device: own.device,
    // the drawn frame: with no screenshot the placeholder dashboard always sits in a laptop
    frame: screen ? own.device : (own.device === 'none' ? 'laptop' : own.device),
    // the screen picture's description: the owner's, else the heading's words, else the business
    alt: own.alt || flat(String(b.heading || '').replace(/[[\]]/g, ''), 140) || name,
    hasVideo: !!((photo && photo.kind === 'video') || (screen && screen.kind === 'video')),
    menu: cleanSide(b.side) === 'menu' ? {
      name, logo: theme.logoUrl || '',
      links: (navPages || []).map(p => ({ label: p.label, href: p.href })),
      call: phone ? { label: 'Call Now', href: 'tel:' + phone.replace(/[^0-9+]/g, '') } : null
    } : null,
    button: b.buttonText && b.buttonUrl ? { text: b.buttonText, url: b.buttonUrl } : null,
    button2: own.button2
  };
}

module.exports = { parse, cleanBody, cleanSide, view, mediaOf, DEVICES, MENUS, DEFAULT_BG, MAX_TEXT };
