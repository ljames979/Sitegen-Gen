// "Team in arch photos" block (Leo, 2026-12-20, with a screenshot of a leadership team section: a big heading on
// white, then a grid of headshots in arch frames (round top, flat bottom), each with the name, the title in small
// spaced-out capitals, a LinkedIn mark and a thin line down the right side; a light gray band starts halfway down
// the first row of photos). Our own version of the layout; no code, pictures or words from it.
//
// As many people as needed (cap 40); four across on wide screens (or three), three on tablets, two on phones.
// Search engines: the block heading is an h2, each person's name an h3, the photos carry alt text.
// Nothing is made up: with nobody filled in, four [Name] / [Job title] cards show plain placeholder arches.
// Markup in views/_blocks.ejs, CSS in public/sg-site.css (.sg-at-*), editor in views/sections/_blocks.ejs and
// views/editor.ejs (writes the body from the person boxes).
// The block's body, as lines (the owner never types this):
//   label: Our people                       (optional small line over the heading)
//   text: A sentence or two                 (under the heading, up to 2 paragraphs)
//   band: #f7f7f8                           (the color band behind the photos; "off" = no band)
//   cols: 4                                 (people across on wide screens: 3 or 4)
//   shape: arch                             (photo frame: arch, soft (rounded corners), circle)
//   roles: mono                             (job title font: mono (typewriter capitals), caps (site font capitals), plain)
//   person: photo | Name | Job title | Profile link | What the photo shows
const contrast = require('./contrast');
const content = require('./library/content');

const MAX_PEOPLE = 40, MAX_TEXT = 2;
const SHAPES = [['arch', 'Arch (round top, flat bottom)'], ['soft', 'Soft square (rounded corners)'], ['circle', 'Circle']];
const ROLES = [['mono', 'Typewriter capitals (spaced out)'], ['caps', 'Small capitals in the site font'], ['plain', 'Plain words']];
const COLS = [['4', 'Four across'], ['3', 'Three across']];
const DEFAULT_BAND = '#f7f7f8';
const HEX = /^#[0-9a-f]{6}$/i;
const PHOTO = /^(https?:\/\/|\/)[^\s"'<>|]*$/i;
const LINK = /^(https?:\/\/|mailto:)[^\s"'<>|]*$/i;
const flat = (v, n) => String(v || '').replace(/[|\r\n]+/g, ' ').replace(/\s+/g, ' ').trim().slice(0, n);
const url = (v, re) => { const u = String(v || '').trim(); return u.length <= 500 && re.test(u) ? u : ''; };
const pick = (list, v, d) => (list.some(o => o[0] === String(v || '').trim()) ? String(v).trim() : d);

function parse(v) {
  const out = { label: '', text: [], band: DEFAULT_BAND, cols: '4', shape: 'arch', roles: 'mono', people: [] };
  String(v || '').split('\n').forEach(l => {
    const m = /^(label|text|band|cols|shape|roles|person):\s?(.*)$/.exec(l.trim());
    if (!m) return;
    const k = m[1], val = m[2];
    if (k === 'label') out.label = flat(val, 60);
    else if (k === 'text') { const t = flat(val, 400); if (t && out.text.length < MAX_TEXT) out.text.push(t); }
    else if (k === 'band') { const b = val.trim().toLowerCase(); out.band = b === 'off' ? 'off' : HEX.test(b) ? b : DEFAULT_BAND; }
    else if (k === 'cols') out.cols = pick(COLS, val, '4');
    else if (k === 'shape') out.shape = pick(SHAPES, val, 'arch');
    else if (k === 'roles') out.roles = pick(ROLES, val, 'mono');
    else if (k === 'person') {
      if (out.people.length >= MAX_PEOPLE) return;
      const p = val.split('|');
      const person = { photo: url(p[0], PHOTO), name: flat(p[1], 60), role: flat(p[2], 80), link: url(p[3], LINK), alt: flat(p[4], 140) };
      if (person.photo || person.name || person.role) out.people.push(person);
    }
  });
  return out;
}

function cleanBody(v) {
  const p = parse(v);
  return [].concat(
    p.label ? [`label: ${p.label}`] : [],
    p.text.map(t => `text: ${t}`),
    p.band !== DEFAULT_BAND ? [`band: ${p.band}`] : [],
    p.cols !== '4' ? [`cols: ${p.cols}`] : [],
    p.shape !== 'arch' ? [`shape: ${p.shape}`] : [],
    p.roles !== 'mono' ? [`roles: ${p.roles}`] : [],
    p.people.map(x => `person: ${x.photo} | ${x.name} | ${x.role} | ${x.link} | ${x.alt}`)
  ).join('\n');
}

// the clearly marked stand-ins shown until the owner adds someone
const PLACEHOLDER = () => [0, 1, 2, 3].map(() => ({ photo: '', name: '[Name]', role: '[Job title]', link: '', alt: '' }));

// what the profile link is, so the mark and the words for screen readers fit it
function linkKind(u) {
  if (!u) return '';
  if (/^mailto:/i.test(u)) return 'email';
  if (/^https?:\/\/([a-z0-9-]+\.)*linkedin\.com\//i.test(u)) return 'linkedin';
  return 'web';
}

function view(site, blk) {
  const b = blk || {}, own = parse(b.body), theme = (site && site.theme) || {};
  const placeholder = !own.people.length;
  const accent = HEX.test(theme.primaryColor || '') ? theme.primaryColor : '#2f5bd3';
  // on the band, words are near-black or white (whichever reads best) and the link mark is the brand color,
  // darkened or lightened until it reads on the band
  let band = null;
  if (own.band !== 'off') {
    const ink = contrast.textOn(own.band) === '#ffffff' ? '#ffffff' : '#16171d';
    band = { color: own.band, ink, muted: ink === '#ffffff' ? 'rgba(255,255,255,.78)' : '#5b5e6b', line: ink === '#ffffff' ? 'rgba(255,255,255,.22)' : 'rgba(22,23,29,.14)',
      icon: contrast.ensureContrast(accent, own.band, 4.5) };
  }
  const people = (placeholder ? PLACEHOLDER() : own.people).map(p => {
    const kind = linkKind(p.link);
    const who = p.name || 'this person';
    return { ...p, kind, linkLabel: kind === 'linkedin' ? `${who} on LinkedIn` : kind === 'email' ? `Email ${who}` : kind ? `${who}'s profile` : '',
      external: /^https?:/i.test(p.link), altText: p.alt || (p.name ? `${p.name}${p.role ? ', ' + p.role : ''}` : '') };
  });
  return {
    headingHtml: content.hlHtml(b.heading || ''),
    label: own.label, text: own.text, cols: own.cols, shape: own.shape, roles: own.roles,
    band, accent, people, placeholder, count: people.length
  };
}

module.exports = { parse, cleanBody, view, linkKind, SHAPES, ROLES, COLS, DEFAULT_BAND, MAX_PEOPLE, MAX_TEXT };
