// Agency blocks (Leo, 2026-12-05, built for The SEO Group's home page; our own layouts, no template code).
// Thirteen blocks for marketing, web and service agencies. They run on the About Us field engine (aboutblocks.js
// merges these SPECS), so the editor fields, saving, the picker and the checks are shared. Every word, link, list row
// and photo is the owner's and editable; rows marked grow can be added and removed. Colors come from the site's theme
// (Design > Theme colors and fonts): the blue, green and orange named there, the primary and outline buttons, the
// heading and body text colors and the tint. Nothing is made up: empty fields stay empty, empty photo slots show a soft
// labeled stand-in.
//   agcheck    page top: label, the big heading (the page's one h1, [words] get a highlighter mark), a website box
//              that sends visitors to your contact page with what they typed, a note, links and an example search card
//   agstats    a bordered row of big numbers, each with a title and a short line
//   agwords    two rows of very big words scrolling slowly in opposite directions, solid and outlined
//   agjourney  numbered step cards, each with a title, words and a small services line
//   agservices service cards with a line icon, a title, words, a Learn more link and a Get a quote link
//   agfounder  a slogan panel beside a founder card with a signature
//   agstudio   three overlapping photo slots beside words, a two-column checklist, a price line and two buttons
//   agseal     a round seal (drawn, or your own picture) beside words, a check list, a price, a badge and a button
//   agquotes   client quote cards ([bracketed] quotes show as dashed placeholders until the real ones arrive)
//   agportal   an app screen (drawn from your rows, or your own screenshot) beside words and a checklist
//   agteam     team cards with initials in round colored avatars
//   agfaq      questions that open and close beside a heading (also tells Google about the questions)
//   agcta      a centered white card with a colored stripe, two buttons
// Markup in views/_agency-blocks.ejs, CSS in public/sg-site.css (.sg-ag-*).
const MAX = 12;
const TONE = [['blue', 'Blue'], ['green', 'Green'], ['orange', 'Orange']];
const ICONS = [['search', 'Magnifier'], ['browser', 'Browser window'], ['billboard', 'Billboard'], ['megaphone', 'Megaphone'], ['camera', 'Camera'], ['heart', 'Heart'],
  ['star', 'Star'], ['chart', 'Chart'], ['pin', 'Map pin'], ['mail', 'Envelope'], ['phone', 'Phone'], ['spark', 'Sparkle']];
const LINK_ROW = (label, ph) => ({ k: 'words', max: 40, ph: ph || `${label} words` });
const C = [['center', 'Centered']];
const LR = [['left', 'Photo or picture on the left'], ['right', 'Photo or picture on the right']];

const SPECS = {
  agcheck: {
    group: 'tops', name: 'Website check page top',
    desc: 'A centered big heading, a website box with a button, a note, two links and an example search results card with floating tags',
    pic: 't 22 3 16; H 12 7 36; t 14 13 32; k 14 17 32 4; b 38 17.5 7 3; k 10 24 40 15; t 13 27 18; t 13 31 16; n 36 26 11 11',
    sides: C,
    hint: 'Type the big heading above: it is the page\'s main title, and words in [square brackets] get a highlighter mark in your orange. Put this block first on the page. The box sends visitors to the link below with what they typed added as ?site=..., so your contact form knows their website.',
    fields: [
      { k: 'label', kind: 'line', max: 60, ph: 'Small line over the heading, e.g. Free visibility check' },
      { k: 'text', kind: 'paras', max: 2, ph: 'A sentence or two under the heading' },
      { k: 'field', kind: 'line', max: 60, ph: 'Words inside the box, e.g. yourbusiness.com' },
      { k: 'go', kind: 'line', max: 40, ph: 'Button words, e.g. Check my visibility →' },
      { k: 'send', kind: 'rows', max: 1, label: 'Where the box sends visitors', cols: [{ k: 'link', link: true, ph: 'Link, e.g. ~/contact?audit=1 (your contact page)' }] },
      { k: 'note', kind: 'line', max: 140, ph: 'Small note under the box, e.g. No cost, no pressure.' },
      { k: 'link', kind: 'rows', grow: true, max: 3, label: 'Text link', cols: [LINK_ROW('Link', 'Link words, e.g. Explore services'), { k: 'link', link: true, ph: 'Its link' }] },
      { k: 'demo', kind: 'toggle', label: 'Show the example search results card' },
      { k: 'search', kind: 'line', max: 60, ph: 'Example search words, e.g. best bakery near me' },
      { k: 'result', kind: 'rows', grow: true, max: 4, label: 'Example result (the first one is highlighted as yours)', cols: [{ k: 'site', max: 40, ph: 'Web address, e.g. yourbusiness.com' }, { k: 'title', max: 80, ph: 'Title, e.g. Your Business · Fresh bakes daily' }, { k: 'line', max: 120, ph: 'Line under it, e.g. ★★★★★ 4.9 · Open now' }] },
      { k: 'map', kind: 'rows', max: 1, nofill: true, label: 'Map picture beside the results (optional; empty = a drawn map)', cols: [{ k: 'photo', photo: true, ph: 'Map picture: https://... or upload' }] },
      { k: 'chip', kind: 'rows', grow: true, max: 3, label: 'Floating tag around the card', cols: [{ k: 'words', max: 40, ph: 'Tag words, e.g. Found on Google' }, { k: 'tone', choice: TONE, ph: 'Dot color' }] }
    ]
  },
  agstats: {
    group: 'words', name: 'Numbers strip with notes',
    desc: 'A bordered row of big numbers in your colors, each with a short title and a line under it (two by two on phones)',
    pic: 'k 3 12 54 18; T 6 15 8; t 6 21 10; t 6 25 10; T 20 15 8; t 20 21 10; T 34 15 8; t 34 21 10; T 47 15 8; t 47 21 8',
    sides: C,
    hint: 'Only use numbers you can stand behind. Add up to 6; four fit best.',
    fields: [
      { k: 'label', kind: 'line', max: 60, ph: 'Small line over the heading (optional)' },
      { k: 'item', kind: 'rows', grow: true, max: 6, label: 'Number', cols: [{ k: 'num', max: 12, ph: 'Number, e.g. 15y' }, { k: 'title', max: 60, ph: 'Title, e.g. Website and SEO experience' }, { k: 'words', max: 200, ph: 'A short line' }, { k: 'tone', choice: TONE, ph: 'Number color' }] }
    ]
  },
  agwords: {
    group: 'moving', name: 'Two rows of scrolling words',
    desc: 'Two rows of very big words scrolling slowly in opposite directions, solid and outlined in your colors',
    pic: 'T 2 12 14; t 18 12 12; T 32 12 14; t 48 12 10; t 4 24 12; T 18 24 16; t 36 24 12; T 50 24 8',
    sides: C,
    hint: 'One word or short phrase per line. Words take turns between solid and outlined, in your blue, green and orange. They stand still for visitors who turn motion off.',
    fields: [
      { k: 'word', kind: 'paras', max: 14, ph: 'A word for the first row, e.g. SEO', label: 'First row (one per line)' },
      { k: 'back', kind: 'paras', max: 14, ph: 'A word for the second row (empty = the first row reversed)', label: 'Second row (one per line)' }
    ]
  },
  agjourney: {
    group: 'words', name: 'Numbered journey cards',
    desc: 'A label, heading and words, then numbered cards in a row, each with a title, a short line and a small services line',
    pic: 't 4 4 10; T 4 8 26; k 3 16 12 20; T 5 18 5; t 5 25 8; k 17 16 12 20; T 19 18 5; t 19 25 8; k 31 16 12 20; T 33 18 5; t 33 25 8; k 45 16 12 20; T 47 18 5; t 47 25 8',
    sides: C,
    hint: 'Four cards fit in a row on computers, two on tablets and one on phones.',
    fields: [
      { k: 'label', kind: 'line', max: 60, ph: 'Small line over the heading, e.g. How we work' },
      { k: 'text', kind: 'paras', max: 2, ph: 'A sentence under the heading' },
      { k: 'item', kind: 'rows', grow: true, max: 8, label: 'Card', cols: [{ k: 'num', max: 6, ph: 'Number, e.g. 01' }, { k: 'title', max: 60, ph: 'Title, e.g. Get found.' }, { k: 'words', max: 260, ph: 'A short line' }, { k: 'tags', max: 120, ph: 'Services line, e.g. SEO · Paid ads' }] }
    ]
  },
  agservices: {
    group: 'words', name: 'Service cards with icons',
    desc: 'A heading with a link on the right, then cards with a line icon in a soft circle, a title, words and two small links',
    pic: 't 4 4 10; T 4 8 24; t 46 9 10; k 3 15 17 21; o 7 19 2.5; T 5 24 8; t 5 28 12; k 22 15 17 21; o 26 19 2.5; T 24 24 8; t 24 28 12; k 41 15 17 21; o 45 19 2.5; T 43 24 8; t 43 28 12',
    sides: C,
    hint: 'Three cards fit in a row on computers, two on tablets and one on phones. Leave a card\'s links empty to hide them.',
    fields: [
      { k: 'label', kind: 'line', max: 60, ph: 'Small line over the heading, e.g. What we do' },
      { k: 'text', kind: 'paras', max: 1, ph: 'A sentence under the heading (optional)' },
      { k: 'all', kind: 'rows', max: 1, label: 'Link beside the heading', cols: [LINK_ROW('Link', 'Words, e.g. All services →'), { k: 'link', link: true, ph: 'Its link' }] },
      { k: 'learn', kind: 'line', max: 30, ph: 'Words on each card\'s first link (empty = Learn more)' },
      { k: 'quote', kind: 'line', max: 30, ph: 'Words on each card\'s second link (empty = Get a quote →)' },
      { k: 'item', kind: 'rows', grow: true, max: MAX, label: 'Card', cols: [{ k: 'icon', choice: ICONS, ph: 'Icon' }, { k: 'title', max: 60, ph: 'Title, e.g. SEO' }, { k: 'words', max: 240, ph: 'A short line' }, { k: 'more', link: true, ph: 'First link, e.g. ~/services#seo' }, { k: 'ask', link: true, ph: 'Second link, e.g. ~/contact?service=seo' }] }
    ]
  },
  agfounder: {
    group: 'about', name: 'Slogan beside a founder card',
    desc: 'A soft panel with a big quote mark and your slogan, beside a card with a label, heading, your words and a signature',
    pic: 'n 3 6 26 28; T 7 12 4; T 7 18 18; T 7 23 14; k 32 4 25 32; t 35 7 10; T 35 11 18; t 35 18 18; t 35 22 18; o 37 30 2.5; t 41 29 10',
    sides: [['left', 'Slogan on the left'], ['right', 'Slogan on the right']],
    hint: 'Type the card\'s heading above. No photo needed: the signature shows round initials made from the name.',
    fields: [
      { k: 'slogan', kind: 'line', max: 120, ph: 'Slogan, e.g. Because you deserve to be seen.' },
      { k: 'bold', kind: 'line', max: 40, ph: 'Last words in your blue (optional), e.g. Period.' },
      { k: 'label', kind: 'line', max: 60, ph: 'Small line over the heading, e.g. Meet the founder' },
      { k: 'text', kind: 'paras', max: 3, ph: 'A paragraph about the founder' },
      { k: 'name', kind: 'line', max: 80, ph: 'Name, e.g. Christine Sanon-Jules' },
      { k: 'role', kind: 'line', max: 80, ph: 'Role, e.g. Founder & CEO' }
    ]
  },
  agstudio: {
    group: 'about', name: 'Three photos with a price',
    desc: 'Three overlapping photos beside a label, heading, words, a two-column checklist, a price line and two buttons',
    pic: 'p 3 4 16 20; p 13 12 13 13; p 8 24 14 12; t 32 6 10; T 32 10 22; t 32 16 20; t 32 21 9; t 44 21 9; T 32 27 8; b 32 32 9 3; b 43 32 9 3',
    sides: LR,
    hint: 'Type the heading above. The block\'s own button (below) is the main one; the second button is here. Empty photo slots show a soft labeled stand-in until you add your photos.',
    fields: [
      { k: 'photo', kind: 'rows', max: 3, nofill: true, label: 'Photo slot', cols: [{ k: 'photo', photo: true, ph: 'Photo: https://... or upload' }, { k: 'caption', max: 80, ph: 'What this photo shows (also its description for screen readers)' }] },
      { k: 'label', kind: 'line', max: 60, ph: 'Small line over the heading, e.g. Our studio' },
      { k: 'text', kind: 'paras', max: 2, ph: 'A sentence or two' },
      { k: 'check', kind: 'paras', max: 8, ph: 'One item per line, e.g. Product photography', label: 'Checklist (one per line)' },
      { k: 'price', kind: 'line', max: 20, ph: 'Price, e.g. $150' },
      { k: 'unit', kind: 'line', max: 120, ph: 'Words after the price, e.g. per 3-hour session · North Miami area' },
      { k: 'second', kind: 'rows', max: 1, label: 'Second button', cols: [LINK_ROW('Second button', 'Second button words'), { k: 'link', link: true, ph: 'Its link' }] }
    ]
  },
  agseal: {
    group: 'words', name: 'Round seal with perks',
    desc: 'A big round seal ringed in your three colors (or your own seal picture) beside words, a check list, a price, a badge and a button',
    pic: 'o 15 20 13; o 15 20 9; T 10 20 10; t 34 6 10; T 34 10 20; t 34 16 20; t 34 21 18; t 34 25 18; T 34 31 6; b 44 31 10 3',
    sides: LR,
    hint: 'Type the heading above. The block\'s own button sits beside the price. Add your real seal picture to use it instead of the drawn one.',
    fields: [
      { k: 'seal', kind: 'rows', max: 1, nofill: true, label: 'Your seal picture (optional; empty = the drawn seal)', cols: [{ k: 'photo', photo: true, ph: 'Seal picture: https://... or upload (a round PNG looks best)' }] },
      { k: 'top', kind: 'line', max: 30, ph: 'Big words on the drawn seal, e.g. Featured Local' },
      { k: 'small', kind: 'line', max: 30, ph: 'Small words on the drawn seal, e.g. The SEO Group' },
      { k: 'ring', kind: 'line', max: 70, ph: 'Words around the drawn seal (optional)' },
      { k: 'label', kind: 'line', max: 60, ph: 'Small line over the heading' },
      { k: 'text', kind: 'paras', max: 2, ph: 'A sentence or two' },
      { k: 'check', kind: 'paras', max: 8, ph: 'One perk per line', label: 'Perks (one per line)' },
      { k: 'price', kind: 'line', max: 20, ph: 'Price, e.g. $199' },
      { k: 'badge', kind: 'line', max: 60, ph: 'Badge beside the price, e.g. Founding rate · limited spots' }
    ]
  },
  agquotes: {
    group: 'words', name: 'Client quote cards',
    desc: 'A heading over quote cards with a quote mark, the words, a name and a business; [bracketed] quotes show as dashed placeholders',
    pic: 't 4 4 10; T 4 8 26; k 3 15 26 20; T 6 18 4; t 6 24 20; t 6 28 16; k 31 15 26 20; T 34 18 4; t 34 24 20; t 34 28 16',
    sides: C,
    hint: 'Only real quotes from real clients. A quote in [square brackets] shows as a dashed placeholder card so you remember to replace it before launch.',
    fields: [
      { k: 'label', kind: 'line', max: 60, ph: 'Small line over the heading, e.g. Results' },
      { k: 'item', kind: 'rows', grow: true, max: 6, label: 'Quote', cols: [{ k: 'quote', max: 400, ph: 'The client\'s words' }, { k: 'name', max: 60, ph: 'Client name' }, { k: 'biz', max: 80, ph: 'Business' }] },
      { k: 'more', kind: 'rows', max: 1, label: 'Link under the cards', cols: [LINK_ROW('Link', 'Words, e.g. See case studies →'), { k: 'link', link: true, ph: 'Its link' }] }
    ]
  },
  agportal: {
    group: 'words', name: 'App screen with a checklist',
    desc: 'A label, heading, words and a checklist beside a drawn app screen with status pills and a progress bar (or your own screenshot)',
    pic: 't 4 8 10; T 4 12 22; t 4 18 20; t 4 23 14; t 4 27 14; t 4 31 14; k 32 5 25 30; t 35 9 8; k 35 13 19 4; n 35 19 15 1; k 35 23 19 4; k 35 29 19 4',
    sides: [['right', 'Screen on the right'], ['left', 'Screen on the left']],
    hint: 'Type the heading above. The screen is drawn from the rows below; add a screenshot to show that instead.',
    fields: [
      { k: 'label', kind: 'line', max: 60, ph: 'Small line over the heading' },
      { k: 'text', kind: 'paras', max: 2, ph: 'A sentence or two' },
      { k: 'check', kind: 'paras', max: 8, ph: 'One item per line', label: 'Checklist (one per line)' },
      { k: 'shot', kind: 'rows', max: 1, nofill: true, label: 'Screenshot (optional; empty = the drawn screen)', cols: [{ k: 'photo', photo: true, ph: 'Screenshot: https://... or upload' }] },
      { k: 'app', kind: 'line', max: 40, ph: 'Small line at the top of the screen, e.g. My TSG' },
      { k: 'hello', kind: 'line', max: 60, ph: 'Big line on the screen, e.g. Welcome back' },
      { k: 'row', kind: 'rows', grow: true, max: 6, label: 'Screen row', cols: [{ k: 'words', max: 60, ph: 'e.g. Website redesign' }, { k: 'status', max: 30, ph: 'Pill, e.g. On track' }, { k: 'tone', choice: TONE, ph: 'Pill color' }] },
      { k: 'bar', kind: 'rows', max: 1, label: 'Progress bar (shown after the first row)', cols: [{ k: 'words', max: 30, ph: 'e.g. Progress' }, { k: 'pct', max: 3, ph: 'Percent, e.g. 72' }] }
    ]
  },
  agteam: {
    group: 'about', name: 'Team with initials',
    desc: 'A heading over cards with round initials in your colors, a name and a role: no headshots needed',
    pic: 't 4 4 10; T 4 8 24; k 3 15 12 20; o 9 21 3.5; t 5 28 8; k 17 15 12 20; o 23 21 3.5; t 19 28 8; k 31 15 12 20; o 37 21 3.5; t 33 28 8; k 45 15 12 20; o 51 21 3.5; t 47 28 8',
    sides: C,
    hint: 'Initials are made from each name. Four fit in a row on computers, two on tablets and one on phones.',
    fields: [
      { k: 'label', kind: 'line', max: 60, ph: 'Small line over the heading, e.g. The team' },
      { k: 'text', kind: 'paras', max: 1, ph: 'A sentence under the heading (optional)' },
      { k: 'item', kind: 'rows', grow: true, max: MAX, label: 'Person', cols: [{ k: 'name', max: 60, ph: 'Name' }, { k: 'role', max: 100, ph: 'Role' }] }
    ]
  },
  agfaq: {
    group: 'words', name: 'Questions beside a heading',
    desc: 'A label, heading and a line with your phone number beside questions that open and close (Google is told about them too)',
    pic: 't 4 8 10; T 4 12 18; t 4 18 16; n 28 6 29 0.5; T 28 9 20; t 28 14 26; n 28 18 29 0.5; T 28 21 22; n 28 25 29 0.5; T 28 28 18; n 28 32 29 0.5',
    sides: C,
    hint: 'Type the heading above. The first question starts open. Answers are plain words.',
    fields: [
      { k: 'label', kind: 'line', max: 60, ph: 'Small line over the heading, e.g. Questions' },
      { k: 'text', kind: 'paras', max: 1, ph: 'A line under the heading (optional; your phone number is added after it)' },
      { k: 'item', kind: 'rows', grow: true, max: MAX, label: 'Question', cols: [{ k: 'q', max: 160, ph: 'The question' }, { k: 'a', max: 700, ph: 'The answer' }] }
    ]
  },
  agcta: {
    group: 'words', name: 'Centered card with a stripe',
    desc: 'A centered white card with a three-color stripe on top: label, heading, words and two buttons',
    pic: 'k 8 4 44 32; n 8 4 44 1.5; t 22 10 16; T 14 15 32; t 16 21 28; b 18 28 11 3; b 31 28 11 3',
    sides: C,
    hint: 'Type the heading above. The block\'s own button (below) is the main one; the second button is here.',
    fields: [
      { k: 'label', kind: 'line', max: 70, ph: 'Small line over the heading' },
      { k: 'text', kind: 'paras', max: 2, ph: 'A sentence or two' },
      { k: 'second', kind: 'rows', max: 1, label: 'Second button', cols: [LINK_ROW('Second button', 'Second button words'), { k: 'link', link: true, ph: 'Its link' }] }
    ]
  }
};
Object.values(SPECS).forEach(s => { s.agency = true; });

// round initials from a name: first letters of the first and last words
const initials = (name) => {
  const w = String(name || '').replace(/[^\p{L}\s-]/gu, ' ').split(/\s+/).filter(Boolean);
  if (!w.length) return '';
  return (w[0][0] + (w.length > 1 ? w[w.length - 1][0] : '')).toUpperCase();
};
// the second row of scrolling words: the owner's own, or the first row reversed
const backRow = (ab) => ((ab.back || []).length ? ab.back : (ab.word || []).slice().reverse());
// the website box's form: its address and the hidden fields carried over from the link's ?query
function checkForm(ab, basePath) {
  const l = String(((ab.send || [])[0] || {}).link || '~/contact');
  const [p, q] = l.split('?');
  const action = p.startsWith('~/') ? String(basePath || '') + (p.slice(1) === '/' ? '' : p.slice(1)) || '/' : p;
  const hidden = [];
  new URLSearchParams(q || '').forEach((v, k) => { if (/^[a-z][a-z0-9_-]{0,30}$/i.test(k) && k !== 'site') hidden.push([k, v.slice(0, 80)]); });
  return { action: action || '/', hidden };
}
// FAQ for Google, as a JSON string safe inside a script tag
function faqJson(ab) {
  const qs = (ab.item || []).filter(r => r.q && r.a);
  if (!qs.length) return '';
  return JSON.stringify({ '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: qs.map(r => ({ '@type': 'Question', name: r.q, acceptedAnswer: { '@type': 'Answer', text: r.a } })) })
    .replace(/</g, '\\u003c').replace(/\u2028/g, '\\u2028').replace(/\u2029/g, '\\u2029');
}
const pct = (v) => Math.max(0, Math.min(100, parseInt(v, 10) || 0));

// line icons (24px box, drawn with the current color)
const ICON_PATHS = {
  search: '<circle cx="11" cy="11" r="7"/><path d="M20 20l-3.6-3.6"/>',
  browser: '<rect x="3" y="4" width="18" height="16" rx="2.5"/><path d="M3 9h18M6.5 6.5h.01M9.5 6.5h.01"/>',
  billboard: '<rect x="3" y="4" width="18" height="10" rx="1.5"/><path d="M8 14v6M16 14v6M5 20h14M7 8h6M7 11h10"/>',
  megaphone: '<path d="M3 10.5v3a1 1 0 0 0 1 1h2.5L15 19V5L6.5 9.5H4a1 1 0 0 0-1 1z"/><path d="M6.5 14.5l1.2 4.5h2.6l-1-3.6"/><path d="M18.5 9.5a3.5 3.5 0 0 1 0 5"/>',
  camera: '<path d="M4 8h3l2-3h6l2 3h3v11H4z"/><circle cx="12" cy="13" r="3.5"/>',
  heart: '<path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z"/>',
  star: '<path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z"/>',
  chart: '<path d="M4 20V10M10 20V4M16 20v-7M21 20H3"/>',
  pin: '<path d="M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/>',
  mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3.5 6.5l8.5 6.5 8.5-6.5"/>',
  phone: '<path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z"/>',
  spark: '<path d="M12 3v4M12 17v4M3 12h4M17 12h4M5.6 5.6l2.8 2.8M15.6 15.6l2.8 2.8M18.4 5.6l-2.8 2.8M8.4 15.6l-2.8 2.8"/>'
};
const icon = (k) => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICON_PATHS[k] || ICON_PATHS.spark}</svg>`;

module.exports = { SPECS, MAX, TONE, ICONS, initials, backRow, checkForm, faqJson, pct, icon };
