// "Video windows" block (Leo's screenshot, 2026-12-20: rows that take turns, a video in an app-style window on one
// side and, on the other, a little sound-wave mark, a shiny name pill and a short heading with a few lines of words;
// "lets build this as a block as well"). Our own version of the layout, no code, pictures or wording from it.
// Each row is one feature or service: a window (three dots and a title in its top bar) that plays the owner's video
// as a silent loop, or shows a photo, framed by a colored "desktop" edge; the words sit beside it. Rows swap sides
// as they go down the page. Visitors can turn a video's sound on (only one plays sound at a time) and pause it.
// Videos rest while off screen, and visitors who turn motion off (or a site set to no motion) get still windows.
// Search engines: every word is real text; the block heading is an h2 and each row's heading an h3; each picture or
// video carries a description (alt), and only the first row's picture loads first.
// Nothing is made up: every word is the owner's. With no rows the site's own services (their titles, words and
// photos) fill the rows; without those, the site's photos alone.
// Markup in views/_blocks.ejs, CSS in public/sg-site.css (.sg-vr-*), play / sound / bars in public/sg-fx.js.
// The editor writes the block's body as lines (the owner never types this):
//   label: How it works                          (optional small line over the heading)
//   text: A sentence or two                      (optional words under the heading, up to 2 paragraphs)
//   frame: meadow                                (the colored edge around the windows: see FRAMES)
//   bars: off                                    (hide the little sound-wave marks; default on)
//   row: /uploads/a.mp4 | Window title | Pill words | Heading | Words | pill color | picture description
// side: which side the first row's window sits on: right | left (then they take turns)
const content = require('./library/content');
const collageBlock = require('./collageblock');
const { videoInfo } = require('./video');

const MAX_ROWS = 12, MAX_TEXT = 2;
const FRAMES = [['meadow', 'Sky and grass'], ['ocean', 'Ocean blue'], ['sunset', 'Sunset'], ['night', 'Night'], ['brand', 'My brand color'], ['plain', 'Plain gray']];
const PILLS = [['', 'Pill color: take turns'], ['blue', 'Pill color: blue'], ['peach', 'Pill color: peach'], ['mint', 'Pill color: mint'], ['lilac', 'Pill color: lilac'], ['lemon', 'Pill color: lemon'], ['brand', 'Pill color: my brand color']];
const TURNS = ['blue', 'peach', 'mint'];
const SIDES = [['right', 'First window on the right, then they take turns'], ['left', 'First window on the left, then they take turns']];
const MEDIA = /^(https?:\/\/|\/)[^\s"'<>|]+$/i;
const HEX = /^#[0-9a-f]{6}$/i;
const flat = (v, n) => String(v || '').replace(/[|\r\n]+/g, ' ').replace(/\s+/g, ' ').trim().slice(0, n);
const media = (v) => { const u = String(v || '').trim(); return u.length <= 500 && MEDIA.test(u) ? u : ''; };
const one = (list, v, dflt) => { const x = String(v || '').trim(); return list.some(o => o[0] === x) ? x : dflt; };

function parse(v) {
  const out = { label: '', text: [], frame: 'meadow', bars: true, rows: [] };
  String(v || '').split('\n').forEach(l => {
    const m = /^(label|text|frame|bars|row):\s?(.*)$/.exec(l.trim());
    if (!m) return;
    const k = m[1], val = m[2];
    if (k === 'label') out.label = flat(val, 60);
    else if (k === 'text') { const t = flat(val, 400); if (t && out.text.length < MAX_TEXT) out.text.push(t); }
    else if (k === 'frame') out.frame = one(FRAMES, val, 'meadow');
    else if (k === 'bars') out.bars = val.trim() !== 'off';
    else if (k === 'row' && out.rows.length < MAX_ROWS) {
      const p = val.split('|');
      const r = { src: media(p[0]), title: flat(p[1], 40), tag: flat(p[2], 30), heading: flat(p[3], 80), text: flat(p[4], 400), pill: one(PILLS, p[5], ''), alt: flat(p[6], 140) };
      if (r.src || r.tag || r.heading || r.text) out.rows.push(r);
    }
  });
  return out;
}

function cleanBody(v) {
  const p = parse(v);
  return [].concat(
    p.label ? [`label: ${p.label}`] : [],
    p.text.map(t => `text: ${t}`),
    p.frame !== 'meadow' ? [`frame: ${p.frame}`] : [],
    p.bars ? [] : ['bars: off'],
    p.rows.map(r => `row: ${r.src} | ${r.title} | ${r.tag} | ${r.heading} | ${r.text} | ${r.pill} | ${r.alt}`)
  ).join('\n');
}
const cleanSide = (v) => one(SIDES, v, 'right');

// a row's picture: a video file plays as a silent loop; YouTube/Vimeo can't sit in a window, so it is left out
function rowMedia(u) {
  if (!u) return null;
  const vi = videoInfo(u);
  if (vi && vi.kind === 'file') return { kind: 'video', src: vi.src + (vi.src.includes('#') ? '' : '#t=0.1') };
  if (vi) return null;
  return { kind: 'img', src: u };
}

function view(site, blk, services) {
  const b = blk || {}, own = parse(b.body), theme = (site && site.theme) || {};
  const name = flat(site && site.name, 40);
  let rows = own.rows, filled = true;
  if (!rows.length) {   // the site's own services, else its photos
    filled = false;
    const svc = (services || []).filter(x => x && x.title).slice(0, 4);
    const photos = collageBlock.sitePhotos(site, svc);
    rows = svc.length
      ? svc.map((s, i) => ({ src: media(s.imageUrl) || photos[i] || '', title: '', tag: '', heading: flat(s.title, 80), text: flat(s.description, 400), pill: '', alt: '' }))
      : photos.slice(0, 3).map(u => ({ src: u, title: '', tag: '', heading: '', text: '', pill: '', alt: '' }));
  }
  const first = cleanSide(b.side);
  const brand = HEX.test(theme.primaryColor || '') ? theme.primaryColor : '';
  return {
    label: own.label, text: own.text,
    headingHtml: content.hlHtml(b.heading || ''),
    frame: own.frame === 'brand' && !brand ? 'meadow' : own.frame,
    bars: own.bars,
    filled,
    button: b.buttonText && b.buttonUrl ? { text: b.buttonText, url: b.buttonUrl } : null,
    rows: rows.map((r, i) => {
      const m = rowMedia(r.src);
      return {
        ...r,
        media: m,
        winRight: (i % 2 === 0) === (first === 'right'),
        pillColor: r.pill || TURNS[i % TURNS.length],
        winTitle: r.title || name,
        // what the picture shows, for Google and screen readers: the owner's words, else the row's, else the business
        altText: r.alt || [r.tag, r.heading].filter(Boolean).join(': ') || (name ? `${name}${i ? ' ' + (i + 1) : ''}` : 'Video ' + (i + 1))
      };
    })
  };
}

module.exports = { parse, cleanBody, cleanSide, view, rowMedia, FRAMES, PILLS, SIDES, MAX_ROWS, MAX_TEXT };
