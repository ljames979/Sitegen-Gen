// First-screen blocks (Leo, 2026-11-29, after the competitor layout research: local-business templates and agencies put a
// short quote form, real proof and the area served on the first screen). Our own layouts. They run on the About Us field
// engine (aboutblocks.js merges these SPECS), so the editor fields, saving, the picker and the checks are shared.
//   quotehero  a page top: the area served, the big heading (the page's one h1: the service and the town), a sentence,
//              up to 3 checks, the star rating, the block's own button and a Call button, beside a card with a short
//              quote form (name, phone, what you need) that goes to the Leads inbox; photo behind with a color laid over it
//   proofbar   a slim band of facts: the star rating and review count, years in business, licences, badges, the towns
//   glance     "At a glance": one card with what you do, where, today's hours with Open now, price range and how to
//              book, so a visitor (and an AI search engine) gets the short answer in one place
// Nothing is made up: the rating only comes from Google reviews or from the site's own rated reviews (3 or more), and
// every other fact is one the owner typed (here or in the Trust section). Markup in views/_blocks.ejs (the SPECS
// branch), CSS in public/sg-site.css (.sg-qh-*, .sg-pb-*).
const MAX_FACTS = 6;
const flat = (v, n) => String(v == null ? '' : v).replace(/[|\r\n]+/g, ' ').replace(/\s+/g, ' ').trim().slice(0, n);

const SPECS = {
  quotehero: {
    group: 'tops', name: 'Page top with a quote form',
    desc: 'Your service and town as the big heading, the area you serve, a few checks and your star rating, beside a short quote form and a Call button',
    pic: 'p 0 0 60 40; shade 0 0 60 40; W 4 9 14; W 4 14 24; W 4 19 20; W 4 24 16; b 4 30 11; k 34 5 22 30; T 37 9 12; t 37 15 16; t 37 20 16; t 37 25 16; b 37 30 16',
    photoLabel: 'Photo behind the words (your team, van or work; empty = one of your site\'s photos)',
    sides: [['right', 'Form on the right'], ['left', 'Form on the left']],
    hint: 'Type the big heading above: your service and your town, e.g. Plumbing repair in Kissimmee. It is the page\'s main title, so put this block first. The form sends messages to your Leads inbox (Contact section: "Take messages" on); the Call button uses the phone number from the Contact section. The block\'s own button (below) is optional. On phones the form goes under the words.',
    fields: [
      { k: 'label', kind: 'line', max: 80, ph: 'Line over the heading: where you work (empty = Serving + the towns in the Trust section)' },
      { k: 'text', kind: 'paras', max: 1, ph: 'A sentence under the heading' },
      { k: 'check', kind: 'rows', max: 3, label: 'Check', cols: [{ k: 'words', max: 60, ph: 'A short promise you really keep, e.g. Free estimates' }] },
      { k: 'rating', kind: 'toggle', label: 'Show your star rating (only when you have Google reviews, or 3 or more reviews with stars on the site)' },
      { k: 'formhead', kind: 'line', max: 60, ph: 'Heading on the form card (empty = Request a quote)' },
      { k: 'formnote', kind: 'line', max: 120, ph: 'Small line under the form, only if true, e.g. We reply within one business day' },
      { k: 'send', kind: 'line', max: 30, ph: 'Words on the send button (empty = Request a quote)' },
      { k: 'pic', kind: 'toggle', label: 'Show the photo behind the words (untick for plain color)' },
      { k: 'color', kind: 'color', def: '#f59e0b', label: 'Own color for the send button and the checks (unticked = amber)' },
      { k: 'shade', kind: 'color', def: '#10243a', label: 'Own color laid over the photo (unticked = deep navy)' },
      { k: 'card', kind: 'color', def: '#ffffff', label: 'Own color for the form card (unticked = white)' }
    ]
  },
  proofbar: {
    group: 'words', name: 'Proof bar',
    desc: 'A slim band of real facts: your star rating, years in business, licences and badges, and the towns you serve',
    pic: 'n 0 13 60 14; o 6 20 2; t 10 19 9; o 23 20 2; t 27 19 9; o 40 20 2; t 44 19 11',
    hint: 'Put it right under the page top. With the switch on, the facts come from your site: your Google rating (Reviews section) or your own reviews with stars (3 or more), the numbers and badges in the Trust section, and your towns. Add your own facts below. Nothing shows that you did not enter.',
    fields: [
      { k: 'fact', kind: 'rows', grow: true, max: MAX_FACTS, label: 'Your own fact', cols: [{ k: 'words', max: 60, ph: 'e.g. Family owned since 2009' }] },
      { k: 'auto', kind: 'toggle', label: 'Also show facts from your site (rating, Trust numbers and badges, towns served)' },
      { k: 'band', kind: 'color', def: '#10243a', label: 'Own color for the band (unticked = deep navy)' },
      { k: 'accent', kind: 'color', def: '#f5b301', label: 'Own color for the stars and dots (unticked = gold)' }
    ]
  },
  glance: {
    group: 'words', name: 'At a glance',
    desc: 'One card with the short answers: what you do, where, today\'s hours with Open now, your price range and how to book',
    pic: 'k 8 4 44 32; T 12 8 18; t 12 15 8; t 24 15 22; t 12 21 8; t 24 21 18; t 12 27 8; t 24 27 20; b 24 31 12',
    hint: 'Type a heading above (optional), e.g. At a glance. Empty lines are filled from your site when the switch is on: your first services, your address or towns, today\'s hours from the Hours section (with Open now when the hours can be read), and your phone. Only type a price range you really charge.',
    fields: [
      { k: 'label', kind: 'line', max: 60, ph: 'Small line over the heading (optional)' },
      { k: 'what', kind: 'line', max: 160, ph: 'What we do (empty = your first three services)' },
      { k: 'where', kind: 'line', max: 160, ph: 'Where (empty = your address, or Serving + your towns)' },
      { k: 'hours', kind: 'toggle', label: 'Show today\'s hours from the Hours section, with Open now' },
      { k: 'price', kind: 'line', max: 120, ph: 'Price range (optional, only if true), e.g. Most repairs $150 to $400' },
      { k: 'book', kind: 'line', max: 160, ph: 'How to book (empty = Call + your phone number)' },
      { k: 'row', kind: 'rows', grow: true, max: 4, label: 'Extra line', cols: [{ k: 'what', max: 30, ph: 'Label, e.g. Payment' }, { k: 'words', max: 160, ph: 'e.g. Cash, card and Zelle' }] },
      { k: 'auto', kind: 'toggle', label: 'Fill empty lines from your site' },
      { k: 'color', kind: 'color', def: '#0f766e', label: 'Own color for the labels and the button (unticked = teal)' },
      { k: 'card', kind: 'color', def: '#ffffff', label: 'Own color for the card (unticked = white)' },
      { k: 'bg', kind: 'color', def: '#f1f5f4', label: 'Own background color for the block (unticked = pale grey-green)' }
    ]
  }
};
Object.values(SPECS).forEach(s => { s.sides = s.sides || [['center', 'Centered']]; });

// The star rating a page may show: Google's (when the Reviews section is linked to Google), else the average of the
// site's own reviews that have stars, but only with 3 or more of them. null when there is nothing real to show.
function rating(site, google) {
  if (google && Number(google.rating) >= 1 && Number(google.rating) <= 5) {
    return { value: Math.round(Number(google.rating) * 10) / 10, count: Math.max(0, parseInt(google.count, 10) || 0), source: 'google', url: google.url || '' };
  }
  const items = (((site && site.sections && site.sections.testimonials) || {}).items || [])
    .map(r => parseInt(r && r.rating, 10)).filter(n => n >= 1 && n <= 5);
  if (items.length < 3) return null;
  return { value: Math.round(items.reduce((a, n) => a + n, 0) / items.length * 10) / 10, count: items.length, source: 'site', url: '' };
}
const ratingWords = (r) => !r ? '' : `${r.value.toFixed(1)} from ${r.count} ${r.source === 'google' ? 'Google ' : ''}review${r.count === 1 ? '' : 's'}`;

// "Serving Kissimmee, St. Cloud and Celebration" from the Trust section's towns (more than 3 -> "and 2 more")
function areaLine(site) {
  const t = (((site && site.sections && site.sections.trust) || {}).serviceAreas || []).map(a => flat(a, 40)).filter(Boolean);
  if (!t.length) return '';
  if (t.length === 1) return `Serving ${t[0]}`;
  if (t.length <= 3) return `Serving ${t.slice(0, -1).join(', ')} and ${t[t.length - 1]}`;
  return `Serving ${t.slice(0, 3).join(', ')} and ${t.length - 3} more`;
}

// The facts the site already holds, in the order a visitor checks them: Trust numbers, badges, towns
function siteFacts(site) {
  const t = (site && site.sections && site.sections.trust) || {};
  const out = [];
  (t.stats || []).forEach(s => { const v = flat(s && s.value, 20), l = flat(s && s.label, 40); if (v && l) out.push(`${v} ${l.toLowerCase()}`); });
  (t.badges || []).forEach(b => { const v = flat(b, 60); if (v) out.push(v); });
  const area = areaLine(site);
  if (area) out.push(area);
  return out;
}

// What the proof bar shows: { rating, items: [words] }, the owner's own facts first, no repeats, at most MAX_FACTS
function proof(site, own, google) {
  const o = own || {};
  const r = o.auto === false ? null : rating(site, google);
  const seen = new Set(), items = [];
  const add = (w) => { const k = w.toLowerCase(); if (w && !seen.has(k) && items.length < MAX_FACTS - (r ? 1 : 0)) { seen.add(k); items.push(w); } };
  (o.fact || []).forEach(f => add(flat(f && f.words, 60)));
  if (o.auto !== false) siteFacts(site).forEach(add);
  return { rating: r, ratingText: ratingWords(r), items };
}

// The lines of the "At a glance" card: [{ k, label, words }], the owner's words first, then (switch on) the site's
function glance(site, own) {
  const o = own || {}, sec = (site && site.sections) || {}, auto = o.auto !== false, c = sec.contact || {};
  const svc = ((sec.services && sec.services.items) || []).map(x => flat(x && x.title, 40)).filter(Boolean);
  const out = [];
  const add = (k, label, words) => { if (words) out.push({ k, label, words }); };
  add('what', 'What we do', o.what || (auto && svc.length ? svc.slice(0, 3).join(', ') + (svc.length > 3 ? ' and more' : '') : ''));
  add('where', 'Where', o.where || (auto ? flat(c.address, 160) || areaLine(site) : ''));
  if (o.hours !== false) {
    const rows = ((sec.hours && sec.hours.items) || []).filter(r => r && (r.day || r.time));
    if (rows.length) out.push({ k: 'hours', label: 'Hours', words: rows.slice(0, 3).map(r => `${flat(r.day, 30)} ${flat(r.time, 40)}`.trim()).join(' · ') + (rows.length > 3 ? ' …' : '') });
  }
  add('price', 'Prices', o.price);
  add('book', 'How to book', o.book || (auto && c.phone ? `Call ${flat(c.phone, 40)}` : ''));
  (o.row || []).forEach(r => add('row', flat(r.what, 30), flat(r.words, 160)));
  return out.filter(l => l.label);
}

// The short form needs the Contact section's "Take messages"; a static copy only has a form on Netlify
function formOn(site, staticExport, netlify) {
  return !!((site && site.sections && site.sections.contact) || {}).acceptSubmissions && (!staticExport || !!netlify);
}

module.exports = { SPECS, MAX_FACTS, glance, rating, ratingWords, areaLine, siteFacts, proof, formOn };
