// "Book a call" contact block (Leo, 2026-12-20, with a screenshot of a contact section: a big light headline, three
// benefit points with small icon tiles and a row of client logos on the left, a white card with a demo-booking form
// split into small titled groups on the right, a black full-width button and a line of small print under it).
// Our own version of the layout: no code, logos, pictures or words from the reference.
//
// The form is the owner's own: each field can be a name, last name, email, phone, the site's services, a short or long
// answer, a dropdown, a date or a number, half or full width, required or not, grouped under small titles. Messages go
// to Leads like every other form on the site (server.js handleContactSubmission, the sg_bc branch): name, email, phone,
// service and message fill the usual columns; every other answer is kept as a labelled list next to the lead.
// Search engines and screen readers: the heading is an h2, each group a fieldset with a legend, every box has a label.
// Nothing is made up: the logos are the owner's uploads; a brand new block shows [square-bracket] placeholders.
// Markup comes from html() below (views/_blocks.ejs calls it), CSS in public/sg-site.css (.sg-bc-*), the editor panel
// in views/sections/_blocks.ejs and views/editor.ejs (writes the body from the boxes).
//
// The block's body, as lines (the owner never types this):
//   label: Talk to us                           (optional small line over the heading)
//   text: A sentence or two                     (under the heading, up to 2)
//   point: icon | Title | A line about it       (up to 4 benefit points)
//   trust: Trusted by                           (the line over the logos)
//   logo: picture link | name                   (up to 16 logos; the name is the picture's alt text)
//   group: Tell us about yourself               (a small title; the fields after it sit under it)
//   field: type | Label | req | options | width (type from TYPES; req = 1 for required; options for a dropdown,
//                                                 comma separated; width = half | full)
//   check: I'd like tips by email now and then  (an optional tick box above the button)
//   button: Book a call
//   note: Small print under the button | link words | link
//   color: #000000   accent: #6b4ce6   bg: #fcfaff   rings: off
const content = require('./library/content');
const contrast = require('./contrast');
const forms = require('./forms');
const icons = require('./icons');

const MAX_POINTS = 4, MAX_LOGOS = 16, MAX_FIELDS = 20, MAX_TEXT = 2;
const HEX = /^#[0-9a-f]{6}$/i;
const LINK = /^(https?:\/\/|\/|#|tel:|mailto:)[^\s"'<>|]*$/i;
const PIC = /^(https?:\/\/|\/)[^\s"'<>|]*$/i;
const flat = (v, n) => String(v || '').replace(/[|\r\n]+/g, ' ').replace(/\s+/g, ' ').trim().slice(0, n);
const hex = (v) => (HEX.test(String(v || '').trim()) ? String(v).trim().toLowerCase() : '');
const link = (v) => { const u = String(v || '').trim(); return u.length <= 500 && LINK.test(u) ? u : ''; };
const pic = (v) => { const u = String(v || '').trim(); return u.length <= 500 && PIC.test(u) ? u : ''; };
const esc = (s) => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);

// the kinds of field the owner can add ([id, name in the editor]); 'last' is stored as a short answer and joined to the name
const TYPES = [
  ['name', 'Name (or first name)'], ['last', 'Last name'], ['email', 'Email'], ['phone', 'Phone'],
  ['service', 'Your services (a dropdown)'], ['message', 'Message (long answer)'], ['text', 'Short answer'],
  ['textarea', 'Long answer'], ['select', 'Dropdown (your own choices)'], ['date', 'Date'], ['number', 'Number']
];
const TYPE_IDS = TYPES.map(t => t[0]);
const AUTOCOMPLETE = { name: 'given-name', last: 'family-name', email: 'email', phone: 'tel' };

// small line icons for the benefit tiles (24 x 24, stroke): our own drawings plus a few from icons.js
const POINT_ICONS = {
  people: '<circle cx="9" cy="8" r="3.2"/><path d="M3 19c0-3.3 2.7-5.5 6-5.5s6 2.2 6 5.5"/><circle cx="17" cy="9" r="2.4"/><path d="M16 13.6c2.8.2 5 2 5 4.9"/>',
  chart: '<path d="M4 20h16"/><path d="M6 16v-3M10 16V9M14 16v-5M18 16V6"/><path d="M5 10l4-4 4 3 6-5"/>',
  star: icons.ICONS.star,
  chat: '<path d="M4 5h16v11H9l-5 4z"/><path d="M8 9h8M8 12h5"/>',
  clock: '<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/>',
  check: '<circle cx="12" cy="12" r="8.5"/><path d="M8 12.2l2.7 2.6L16 9.5"/>',
  shield: icons.ICONS.shield,
  calendar: icons.ICONS.calendar,
  heart: icons.ICONS.heart,
  money: '<rect x="3" y="6" width="18" height="12" rx="2"/><circle cx="12" cy="12" r="2.6"/><path d="M6.5 9.5v5M17.5 9.5v5"/>',
  spark: '<path d="M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.5 2.5M15.5 15.5L18 18M6 18l2.5-2.5M15.5 8.5L18 6"/>',
  home: icons.ICONS.home,
  paw: icons.ICONS.paw,
  wrench: icons.ICONS.wrench
};
const ICON_NAMES = [['people', 'People'], ['chart', 'Chart'], ['star', 'Star'], ['chat', 'Chat bubble'], ['clock', 'Clock'], ['check', 'Tick'],
  ['shield', 'Shield'], ['calendar', 'Calendar'], ['heart', 'Heart'], ['money', 'Money'], ['spark', 'Sparkle'], ['home', 'House'], ['paw', 'Paw'], ['wrench', 'Wrench']];
const ICON_IDS = ICON_NAMES.map(i => i[0]);

const F = (type, label, req, options, width) => ({ type, label, req: !!req, options: options || [], width: width || 'half' });
// the form a new block starts with (the owner changes any of it)
const DEFAULT_FORM = [
  { group: 'Tell us about yourself', fields: [F('name', 'First name', 1), F('last', 'Last name', 1), F('email', 'Email', 1), F('phone', 'Phone')] },
  { group: 'Tell us about your business', fields: [F('text', 'Business name'), F('select', 'Team size', 0, ['Just me', '2 to 10', '11 to 50', 'More than 50'])] },
  { group: 'How can we help?', fields: [F('service', 'What would you like to talk about?', 0, [], 'full'), F('message', 'Anything we should know before the call?', 1, [], 'full')] }
];

function cleanField(p) {
  const type = TYPE_IDS.includes(String(p[0] || '').trim()) ? String(p[0]).trim() : 'text';
  const label = flat(p[1], 80) || (TYPES.find(t => t[0] === type) || [0, 'Question'])[1].replace(/ \(.*\)/, '');
  const options = type === 'select' ? forms.cleanOptions(String(p[3] || '').replace(/\s*;\s*/g, ',')) : [];
  return { type, label, req: String(p[2] || '').trim() === '1', options, width: String(p[4] || '').trim() === 'full' ? 'full' : 'half' };
}

function parse(v) {
  const out = { label: '', text: [], points: [], trust: '', logos: [], groups: [], check: '', button: '', note: '', noteLinkText: '', noteLink: '',
    color: '', accent: '', bg: '', rings: true, hasForm: false };
  let cur = null, nFields = 0;
  String(v || '').split('\n').forEach(l => {
    const m = /^(label|text|point|trust|logo|group|field|check|button|note|color|accent|bg|rings):\s?(.*)$/.exec(l.trim());
    if (!m) return;
    const k = m[1], val = m[2], p = val.split('|');
    if (k === 'label') out.label = flat(val, 60);
    else if (k === 'text') { const t = flat(val, 400); if (t && out.text.length < MAX_TEXT) out.text.push(t); }
    else if (k === 'point') {
      if (out.points.length >= MAX_POINTS) return;
      const pt = { icon: ICON_IDS.includes(String(p[0] || '').trim()) ? String(p[0]).trim() : 'check', title: flat(p[1], 80), words: flat(p.slice(2).join(' '), 240) };
      if (pt.title || pt.words) out.points.push(pt);
    } else if (k === 'trust') out.trust = flat(val, 60);
    else if (k === 'logo') { const lg = { url: pic(p[0]), name: flat(p[1], 60) }; if (lg.url && out.logos.length < MAX_LOGOS) out.logos.push(lg); }
    else if (k === 'group') { out.hasForm = true; cur = { group: flat(val, 80), fields: [] }; out.groups.push(cur); }
    else if (k === 'field') {
      out.hasForm = true;
      if (nFields >= MAX_FIELDS) return;
      const f = cleanField(p);
      if (f.type === 'select' && !f.options.length) return;   // a dropdown with nothing to pick is left out
      if (!cur) { cur = { group: '', fields: [] }; out.groups.push(cur); }
      cur.fields.push(f); nFields++;
    } else if (k === 'check') out.check = flat(val, 200);
    else if (k === 'button') out.button = flat(val, 40);
    else if (k === 'note') { out.note = flat(p[0], 240); out.noteLinkText = flat(p[1], 60); out.noteLink = link(p[2]); }
    else if (k === 'rings') out.rings = val.trim() !== 'off';
    else out[k] = hex(val);
  });
  out.groups = out.groups.filter(g => g.group || g.fields.length);
  return out;
}

function cleanBody(v) {
  const p = parse(v);
  const groups = p.hasForm ? p.groups : DEFAULT_FORM;
  return [].concat(
    p.label ? [`label: ${p.label}`] : [],
    p.text.map(t => `text: ${t}`),
    p.points.map(t => `point: ${t.icon} | ${t.title} | ${t.words}`),
    p.trust ? [`trust: ${p.trust}`] : [],
    p.logos.map(l => `logo: ${l.url} | ${l.name}`),
    p.hasForm && !groups.length ? ['group: '] : [],   // every field removed: an empty form, not the starter one
    ...groups.map(g => [`group: ${g.group}`].concat(g.fields.map(f => `field: ${f.type} | ${f.label} | ${f.req ? '1' : ''} | ${f.options.join(', ')} | ${f.width}`))),
    p.check ? [`check: ${p.check}`] : [],
    p.button ? [`button: ${p.button}`] : [],
    p.note ? [`note: ${p.note} | ${p.noteLinkText} | ${p.noteLink}`] : [],
    ['color', 'accent', 'bg'].filter(k => p[k]).map(k => `${k}: ${p[k]}`),
    p.rings ? [] : ['rings: off']
  ).join('\n');
}

// the form's fields in order, as the Leads form checker wants them (forms.validate); the index of each is its cf_ name
function formFields(blk) {
  const p = parse((blk || {}).body);
  const groups = p.hasForm ? p.groups : DEFAULT_FORM;
  const out = [];
  groups.forEach(g => g.fields.forEach(f => { if (out.length < MAX_FIELDS) out.push(f); }));
  return out;
}

// checks a visitor's answers against the block's form. Returns forms.validate's answer, with a last name joined to the name,
// the tick box (when ticked) and which form it came from added to the answers.
function validate(blk, body, ctx) {
  const list = formFields(blk);
  const res = forms.validate({ mode: 'custom', fields: list.map(f => ({ label: f.label, type: f.type === 'last' ? 'text' : f.type, required: f.req, options: f.options, step: 1 })) }, body, ctx);
  if (!res.ok) return res;
  const values = { ...res.values };
  let answers = res.answers.slice();
  list.forEach((f, i) => {
    if (f.type !== 'last') return;
    const v = String((body || {})['cf_' + i] || '').replace(/[\u0000-\u001f]/g, '').trim().slice(0, 100);
    if (!v) return;
    const at = answers.findIndex(a => a.label === f.label && a.value === v);
    if (values.name && !/\s/.test(values.name) && at > -1) { values.name = (values.name + ' ' + v).slice(0, 100); answers.splice(at, 1); }
  });
  const p = parse((blk || {}).body);
  if (p.check && (body || {}).sg_bc_tick === '1') answers.push({ label: p.check, value: 'Yes' });
  answers.push({ label: 'Sent from', value: plain(blk && blk.heading) || 'Book a call form' });
  return { ok: true, values, answers };
}
const plain = (h) => String(h || '').replace(/[\[\]]/g, '').trim().slice(0, 120);

const PLACEHOLDER_POINTS = [
  { icon: 'people', title: '[What they get from a call]', words: '[A line about it, e.g. who they talk to]' },
  { icon: 'chart', title: '[A second reason to book]', words: '[A line about it]' },
  { icon: 'star', title: '[A third reason to book]', words: '[A line about it]' }
];

function view(site, blk) {
  const b = blk || {}, own = parse(b.body), t = (site && site.theme) || {}, c = ((site && site.sections) || {}).contact || {};
  // until the owner fills in anything on the left, clearly marked stand-ins show where the points and logos go
  const fresh = !own.points.length && !own.logos.length && !own.text.length && !own.label && !own.trust;
  const color = own.color || '#000000';
  const bg = own.bg || '#fcfaff';
  // the accent (focus rings, the small-print link) must read on white and on the background
  const accent = contrast.ensureContrast(own.accent || hex(t.primaryColor) || '#6b4ce6', '#ffffff', 4.5);
  return {
    fresh,
    label: own.label, text: own.text,
    headingHtml: content.hlHtml(b.heading || ''),
    points: own.points.length ? own.points : fresh ? PLACEHOLDER_POINTS : [],
    trust: own.trust || (fresh ? 'Trusted by' : ''),
    logos: own.logos, logoSlots: fresh && !own.logos.length ? 4 : 0,
    groups: own.hasForm ? own.groups : DEFAULT_FORM,
    check: own.check, button: own.button || 'Book a call',
    note: own.note, noteLinkText: own.noteLinkText, noteLink: own.noteLink,
    color, colorOn: contrast.textOn(color), accent, bg, ink: contrast.textOn(bg) === '#ffffff' ? '#ffffff' : '#15131a', rings: own.rings,
    phone: c.phone || '', tel: String(c.phone || '').replace(/[^0-9+]/g, ''), email: c.email || ''
  };
}

const svg = (body) => `<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${body}</svg>`;

// opts: { pv, bg, ec, basePath, staticExport, netlifyForms, services, formId (true: this block answers #form links) }
function html(site, blk, opts) {
  const v = view(site, blk), b = blk || {}, op = opts || {};
  const nl = !!op.netlifyForms;
  const formOn = !!((site && site.sections && site.sections.contact) || {}).acceptSubmissions && (!op.staticExport || nl);
  const uid = 'bc' + esc(b.id || b._i || '0');
  const svcs = (op.services || []).filter(s => s && s.title).map(s => String(s.title));
  const vars = `--bc-bg: ${v.bg}; --bc-ink: ${v.ink}; --bc-btn: ${v.color}; --bc-on: ${v.colorOn}; --bc-a: ${v.accent};`;

  const words = [
    v.label ? `<p class="sg-bc-label">${esc(v.label)}</p>` : '',
    b.heading ? `<h2 class="sg-bc-h">${v.headingHtml}</h2>` : '',
    v.text.map(t => `<p class="sg-bc-text">${esc(t)}</p>`).join(''),
    v.points.length ? `<ul class="sg-bc-points" role="list">${v.points.map(p => `<li class="sg-bc-point"><span class="sg-bc-ic">${svg(POINT_ICONS[p.icon] || POINT_ICONS.check)}</span>`
      + `${p.title ? `<h3 class="sg-bc-pt">${esc(p.title)}</h3>` : ''}${p.words ? `<p class="sg-bc-pw">${esc(p.words)}</p>` : ''}</li>`).join('')}</ul>` : ''
  ].join('');

  let trust = '';
  if (v.logos.length || v.logoSlots) {
    const items = v.logos.length
      ? v.logos.map(l => `<li class="sg-bc-logo"><img src="${esc(l.url)}" alt="${esc(l.name)}" loading="lazy" decoding="async"></li>`)
      : Array.from({ length: v.logoSlots }, () => '<li class="sg-bc-logo sg-bc-logo-ph"><span>[Client logo]</span></li>');
    // four or more logos drift sideways in a loop (a second copy, hidden from screen readers, closes the gap)
    const moving = v.logos.length >= 4;
    trust = `<div class="sg-bc-trust">${v.trust ? `<p class="sg-bc-trust-h">${esc(v.trust)}</p>` : ''}`
      + `<div class="sg-bc-logos${moving ? ' sg-bc-move' : ''}"><ul class="sg-bc-track" role="list">${items.join('')}</ul>`
      + `${moving ? `<ul class="sg-bc-track" aria-hidden="true">${items.join('').replace(/alt="[^"]*"/g, 'alt=""')}</ul>` : ''}</div></div>`;
  }

  let card;
  if (formOn) {
    let i = 0;
    const fieldName = (f, n) => (nl ? (['name', 'email', 'phone', 'message', 'service'].includes(f.type) && !f._dup ? f.type : 'cf_' + n) : 'cf_' + n);
    const seen = {};
    const groups = v.groups.map(g => {
      const rows = g.fields.map(f => {
        const n = i++;
        if (n >= MAX_FIELDS) return '';
        f = { ...f, _dup: !!seen[f.type] }; seen[f.type] = true;
        if (f.type === 'service' && !svcs.length) return '';   // nothing to choose from: forms.validate skips it too
        const id = `${uid}-${n}`, name = fieldName(f, n);
        const req = f.req ? ' required aria-required="true"' : '';
        const lab = `<label for="${id}">${esc(f.label)}${f.req ? '<span class="sg-bc-req" aria-hidden="true"> *</span>' : ''}</label>`;
        let box;
        if (f.type === 'message' || f.type === 'textarea') box = `<textarea id="${id}" name="${name}" rows="4" maxlength="2000"${req}></textarea>`;
        else if (f.type === 'select' || f.type === 'service') {
          const opts2 = f.type === 'service' ? svcs : f.options;
          box = `<select id="${id}" name="${name}"${req}><option value="">Please choose</option>${opts2.map(o => `<option value="${esc(o)}">${esc(o)}</option>`).join('')}</select>`;
        } else {
          const type = f.type === 'email' ? 'email' : f.type === 'phone' ? 'tel' : f.type === 'date' ? 'date' : f.type === 'number' ? 'number' : 'text';
          const ac = AUTOCOMPLETE[f.type] ? ` autocomplete="${AUTOCOMPLETE[f.type]}"` : '';
          box = `<input id="${id}" type="${type}" name="${name}" maxlength="${f.type === 'email' ? 254 : f.type === 'phone' ? 40 : 200}"${ac}${req}>`;
        }
        return `<div class="sg-bc-f${f.width === 'full' || f.type === 'message' || f.type === 'textarea' ? ' sg-bc-full' : ''}">${lab}${box}</div>`;
      }).join('');
      if (!rows && !g.group) return '';
      return `<fieldset class="sg-bc-group">${g.group ? `<legend class="sg-bc-legend">${esc(g.group)}</legend>` : ''}<div class="sg-bc-grid">${rows}</div></fieldset>`;
    }).join('');
    const bp = op.basePath || '';
    card = `<form method="POST" action="${nl ? 'thank-you.html' : esc(bp) + '/contact'}" enctype="multipart/form-data" class="sg-bc-form"${nl ? ' name="book-call" data-netlify="true" netlify-honeypot="website"' : ''}${op.pv ? ' onsubmit="return false;"' : ''}>`
      + (nl ? '<input type="hidden" name="form-name" value="book-call">' : '')
      + `<input type="hidden" name="sg_bc" value="${esc(b.id || '')}">`
      + '<input type="text" name="website" class="hp-field" tabindex="-1" autocomplete="off" aria-hidden="true">'
      + groups
      + (v.check ? `<p class="sg-bc-check"><input id="${uid}-tick" type="checkbox" name="sg_bc_tick" value="1"><label for="${uid}-tick">${esc(v.check)}</label></p>` : '')
      + `<button type="submit" class="sg-bc-btn">${esc(v.button)}${svg('<path d="M9 6l6 6-6 6"/>').replace('width="20" height="20"', 'width="16" height="16"')}</button>`
      + (v.note ? `<p class="sg-bc-note">${esc(v.note)}${v.noteLinkText && v.noteLink ? ` <a href="${esc(v.noteLink)}">${esc(v.noteLinkText)}</a>` : ''}</p>` : '')
      + '</form>';
  } else if (v.phone || v.email) {
    card = `<div class="sg-bc-ways"><p class="sg-bc-legend">Talk to us</p>${v.phone ? `<a class="sg-bc-btn" href="tel:${esc(v.tel)}">Call ${esc(v.phone)}</a>` : ''}`
      + `${v.email ? `<a class="sg-bc-mail" href="mailto:${esc(v.email)}">${esc(v.email)}</a>` : ''}</div>`;
  } else {
    card = op.pv ? '<p class="sg-bc-text"><em>Only you see this: turn on "Take messages" in the Contact section, or add a phone or email, and the form shows here.</em></p>' : '';
  }

  // the page's first contact form block can be reached with a #form link (e.g. a "Book a call" button higher on the page)
  return `<section${op.formId ? ' id="form"' : ''}${b.id ? ` data-sg-bid="${esc(b.id)}"` : ''}${op.pv && b._i != null ? ` data-sg-blk="${esc(b._i)}"` : ''} class="blk blk-bookcall blk-bg-${esc(op.bg || 'none')}${esc(op.ec || '')}" style="${vars}">`
    + `${v.rings ? '<span class="sg-bc-rings" aria-hidden="true"></span>' : ''}`
    + `<div class="blk-inner sg-bc"><div class="sg-bc-words" data-reveal>${words}${trust}</div>`
    + `<div class="sg-bc-card" data-reveal>${card}</div></div></section>`;
}

module.exports = { parse, cleanBody, view, html, formFields, validate, TYPES, ICON_NAMES, DEFAULT_FORM, MAX_POINTS, MAX_LOGOS, MAX_FIELDS };
