// "Team cards that scroll" block (Leo, 2026-12-20, with a screenshot of a team section: a big serif heading over a
// row of cream cards, each with a portrait photo, a name and a job title, on a deep teal band; the row scrolls sideways).
// Our own version of the layout; no code, pictures or words from it.
// As many people as the owner likes (up to MAX_PEOPLE). The row scrolls with a finger, a trackpad, the keyboard
// (focus the row, then the arrow keys) or the round back / next buttons beside the heading; cards snap into place.
// Colors: as designed (deep teal band, cream cards, warm clay behind the portraits) or the site's own brand color
// as the band. Words always have strong contrast: cream on the band, dark brown on the cards.
// Search engines: the block heading is an h2, each name an h3, every portrait has a description (alt).
// Nothing is made up: with no people filled in, four cards show [square-bracket] placeholders to replace.
// Markup in views/_blocks.ejs, CSS in public/sg-site.css (.sg-tr-*), back / next buttons in public/sg-fx.js,
// editor in views/sections/_blocks.ejs and views/editor.ejs (writes the body from the person boxes).
// The block's body, as lines (the owner never types this):
//   label: Our people                      (optional small line over the heading)
//   text: A sentence or two                (optional, under the heading, up to 2 paragraphs)
//   look: teal                             (teal = as designed, brand = my brand color as the band)
//   font: serif                            (serif = an elegant serif heading and names, site = the site's own fonts)
//   person: photo url | Name | Job title | what the photo shows
const content = require('./library/content');

const MAX_PEOPLE = 30, MAX_TEXT = 2;
const LOOKS = [['teal', 'Deep teal with cream cards (as designed)'], ['brand', 'My brand color with cream cards']];
const FONTS = [['serif', 'Elegant serif heading and names'], ['site', "My site's own fonts"]];
// the soft colors behind each portrait, in turn (seen while a photo loads, or around a cut-out photo)
const TINTS = ['clay', 'sand', 'cocoa'];
const MEDIA = /^(https?:\/\/|\/)[^\s"'<>|]+$/i;
const HEX = /^#[0-9a-f]{6}$/i;
const flat = (v, n) => String(v || '').replace(/[|\r\n]+/g, ' ').replace(/\s+/g, ' ').trim().slice(0, n);
const media = (v) => { const u = String(v || '').trim(); return u.length <= 500 && MEDIA.test(u) ? u : ''; };
const one = (list, v, dflt) => { const x = String(v || '').trim(); return list.some(o => o[0] === x) ? x : dflt; };

function parse(v) {
  const out = { label: '', text: [], look: 'teal', font: 'serif', people: [] };
  String(v || '').split('\n').forEach(l => {
    const m = /^(label|text|look|font|person):\s?(.*)$/.exec(l.trim());
    if (!m) return;
    const k = m[1], val = m[2];
    if (k === 'label') out.label = flat(val, 60);
    else if (k === 'text') { const t = flat(val, 400); if (t && out.text.length < MAX_TEXT) out.text.push(t); }
    else if (k === 'look') out.look = one(LOOKS, val, 'teal');
    else if (k === 'font') out.font = one(FONTS, val, 'serif');
    else if (k === 'person' && out.people.length < MAX_PEOPLE) {
      const p = val.split('|');
      const r = { src: media(p[0]), name: flat(p[1], 60), role: flat(p[2], 80), alt: flat(p[3], 140) };
      if (r.name || r.role || r.src) out.people.push(r);
    }
  });
  return out;
}

function cleanBody(v) {
  const p = parse(v);
  return [].concat(
    p.label ? [`label: ${p.label}`] : [],
    p.text.map(t => `text: ${t}`),
    p.look !== 'teal' ? [`look: ${p.look}`] : [],
    p.font !== 'serif' ? [`font: ${p.font}`] : [],
    p.people.map(r => `person: ${r.src} | ${r.name} | ${r.role} | ${r.alt}`)
  ).join('\n');
}

// the clearly marked stand-ins shown until the owner adds people
const PLACEHOLDER = () => [0, 1, 2, 3].map(() => ({ src: '', name: '[Name]', role: '[Job title]', alt: '' }));

// does any block on the site want the serif? (the public page then loads its font)
const wantsSerif = (site) => (((site && site.sections && site.sections.blocks) || {}).items || [])
  .some(b => b && b.type === 'teamrow' && !b.hidden && parse(b.body).font === 'serif');

function view(site, blk) {
  const b = blk || {}, own = parse(b.body), theme = (site && site.theme) || {};
  const placeholder = !own.people.length;
  const list = placeholder ? PLACEHOLDER() : own.people;
  const brand = HEX.test(theme.primaryColor || '') ? theme.primaryColor : '';
  const look = own.look === 'brand' && brand ? 'brand' : 'teal';
  return {
    headingHtml: content.hlHtml(b.heading || ''),
    label: own.label, text: own.text, look, font: own.font,
    // the band behind the cards: as designed, or the brand color (cream words on it only when they read; else dark)
    bandStyle: look === 'brand' ? `--tr-bg:${brand};--tr-on:${lum(brand) > 0.18 ? '#1f140b' : '#fff4e7'}` : '',
    button: b.buttonText && b.buttonUrl ? { text: b.buttonText, url: b.buttonUrl } : null,
    placeholder,
    count: list.length,
    people: list.map((r, i) => ({
      ...r,
      tint: TINTS[i % TINTS.length],
      initial: (r.name.replace(/^\[|\]$/g, '').trim().charAt(0) || '').toUpperCase(),
      // what the portrait shows, for Google and screen readers: the owner's words, else the name and job title
      altText: r.alt || [r.name, r.role].filter(Boolean).join(', ') || 'Team member ' + (i + 1)
    }))
  };
}

// relative luminance of a #hex color (0 = black, 1 = white)
function lum(hex) {
  const c = [1, 3, 5].map(i => parseInt(hex.slice(i, i + 2), 16) / 255).map(x => (x <= 0.03928 ? x / 12.92 : Math.pow((x + 0.055) / 1.055, 2.4)));
  return 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2];
}

module.exports = { parse, cleanBody, view, wantsSerif, LOOKS, FONTS, TINTS, MAX_PEOPLE, MAX_TEXT };
