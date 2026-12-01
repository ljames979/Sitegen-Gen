// Chat-to-edit: the owner (or a client) describes a change in plain words, the AI proposes a
// small list of edits, and nothing is saved until the person approves it.
//
// The AI never writes the site directly. It can only return operations on an allow-list of text
// and style fields; every value is validated here, so a bad or hostile reply cannot touch contact
// details, prices, hours, payments, credentials or anything else.

const { isValidHexColor } = require('./validate');

const clip = (v, n) => String(v == null ? '' : v).replace(/\u0000/g, '').trim().slice(0, n);

// Text fields: path pattern -> max length. Index segments are numbers.
const SECTION_HEADINGS = ['about', 'services', 'whyChoose', 'testimonials', 'gallery', 'faq', 'hours', 'contact', 'blog'];
const TEXT_RULES = [
  [/^hero\.(headline)$/, 120], [/^hero\.(subheadline)$/, 240], [/^hero\.(ctaText)$/, 40], [/^hero\.(trustText)$/, 120],
  [new RegExp(`^(${SECTION_HEADINGS.join('|')})\\.(heading|eyebrow)$`), 120],
  [/^about\.body$/, 2000],
  [/^services\.items\.\d+\.title$/, 80], [/^services\.items\.\d+\.description$/, 400], [/^services\.items\.\d+\.detail$/, 1500],
  [/^faq\.items\.\d+\.question$/, 200], [/^faq\.items\.\d+\.answer$/, 600],
  [/^whyChoose\.items\.\d+\.title$/, 80], [/^whyChoose\.items\.\d+\.text$/, 240],
  [/^announcement\.text$/, 160], [/^announcement\.linkText$/, 40],
  [/^seo\.title$/, 70], [/^seo\.description$/, 170],
  // a content block's words: only when the owner picked that block on the page (see focus below)
  [/^blocks\.items\.\d+\.heading$/, 120], [/^blocks\.items\.\d+\.buttonText$/, 40], [/^blocks\.items\.\d+\.body$/, 3000]
];
const STYLE_ENUMS = {
  buttonShape: ['square', 'rounded', 'pill'], corners: ['sharp', 'soft', 'round'], spacing: ['compact', 'airy', ''],
  headingScale: ['large', 'xl', ''], headingCase: ['none', 'uppercase', '']
};
const LISTS = { 'services.items': { max: 12, fields: ['title', 'description'] }, 'faq.items': { max: 15, fields: ['question', 'answer'] } };
const MAX_OPS = 20;

// What the AI is allowed to see and change, in one compact object.
function snapshot(site, scope) {
  const s = site.sections;
  const o = {
    hero: { headline: s.hero.headline, subheadline: s.hero.subheadline, ctaText: s.hero.ctaText },
    about: { heading: s.about.heading, body: s.about.body },
    services: { heading: s.services.heading, items: s.services.items.map(i => ({ title: i.title, description: i.description })) },
    faq: { heading: s.faq.heading, items: s.faq.items.map(i => ({ question: i.question, answer: i.answer })) },
    announcement: { text: s.announcement ? s.announcement.text : '' },
    seo: { title: s.seo.title, description: s.seo.description }
  };
  const why = ((s.whyChoose && s.whyChoose.items) || []);
  if (why.length) o.whyChoose = { heading: s.whyChoose.heading, items: why.map(i => ({ title: (i && i.title) || '', text: (i && i.text) || '' })) };
  if (scope !== 'client') {
    o.theme = { primaryColor: site.theme.primaryColor, accentColor: site.theme.accentColor, buttonShape: site.theme.buttonShape || '', corners: site.theme.corners || '', spacing: site.theme.spacing || '', headingScale: site.theme.headingScale || '', headingCase: site.theme.headingCase || '', bands: !!site.theme.bands, style: site.theme.style };
  }
  return o;
}

// ---- Click a block, then tell the AI (2026-12-01) ----
// The owner picks one part of the page in the editor preview; the AI then sees only that part and may change only it.
// The browser sends what it knows about the click: blk (index of a content block), fam (a section family name) and
// text (the words in the clicked part). The server works out which part that is.
const FOCUS_SECTIONS = { hero: 'Top of the page', about: 'About', services: 'Services', faq: 'FAQ', whyChoose: 'Why choose us', announcement: 'Announcement bar' };
const FAM_KEYS = { hero: 'hero', about: 'about', services: 'services', faq: 'faq', why: 'whyChoose', whyChoose: 'whyChoose', announcement: 'announcement' };
const normText = (t) => String(t || '').replace(/[\[\]{}|*_]/g, ' ').replace(/\s+/g, ' ').trim().toLowerCase();
function strings(v, out = []) {
  if (typeof v === 'string') { if (v.trim()) out.push(v); }
  else if (Array.isArray(v)) v.forEach(x => strings(x, out));
  else if (v && typeof v === 'object') Object.values(v).forEach(x => strings(x, out));
  return out;
}
function blockLabel(b) {
  let kind = '';
  try { kind = (require('./mixpage').BLOCK_KINDS || {})[b.type] || ''; } catch (_) {}
  const h = clip(String(b.heading || '').replace(/[\[\]]/g, ''), 50);
  return h ? `Block: ${h}` : `Block: ${kind || 'content block'}`;
}
function resolveFocus(site, raw) {
  if (!raw || typeof raw !== 'object') return null;
  const s = site.sections || {};
  const items = (s.blocks && s.blocks.items) || [];
  if (raw.blk != null && raw.blk !== '') {
    const i = Number(raw.blk);
    const b = Number.isInteger(i) && i >= 0 && i < items.length ? items[i] : null;
    if (!b || typeof b !== 'object') return null;
    if (!b.heading && !b.buttonText && !b.body) return null;
    return { kind: 'block', index: i, bid: b.id || '', key: `blocks.items.${i}`, label: blockLabel(b) };
  }
  const fam = FAM_KEYS[clip(raw.fam, 30)];
  if (fam && (fam !== 'announcement' || s.announcement)) return { kind: 'section', key: fam, label: FOCUS_SECTIONS[fam] };
  // no marker: the section whose words show up most in the clicked part
  const text = normText(clip(raw.text, 4000));
  if (text.length < 4) return null;
  const snap = snapshot(site, 'client');
  let best = null, bestN = 0;
  for (const key of Object.keys(FOCUS_SECTIONS)) {
    if (!snap[key]) continue;
    const n = strings(snap[key]).map(normText).filter(t => t.length >= 6 && text.includes(t.slice(0, 120))).length;
    if (n > bestN) { best = key; bestN = n; }
  }
  return best ? { kind: 'section', key: best, label: FOCUS_SECTIONS[best] } : null;
}
// is a path inside the picked part?
function inFocus(focus, path) {
  if (!focus) return !/^blocks\./.test(path);   // a block's words only change when that block was picked
  return path === focus.key || path.startsWith(focus.key + '.');
}
// a block body written as "key: value | value" lines must keep its lines, keys and pieces; only words change
const WORD_KEYS = /^(label|text|caption|item|card|pair|title|sub|line|quote|heading|name|note|tag|step|point|question|answer|q|a)$/i;
const isWordPart = (p) => { const t = String(p || '').trim(); return t.length >= 2 && !/^(?:https?:|\/)/i.test(t) && !/^(?:#[0-9a-f]{3,8}|rgba?\(.*\))$/i.test(t) && /[a-z]/i.test(t); };
function sameShape(before, after) {
  const A = String(before || '').split('\n'), B = String(after || '').split('\n');
  if (!A.some(l => /^[a-z]+:\s?/i.test(l))) return !B.some(l => /^(?:https?:|<)/i.test(l.trim()));
  if (A.length !== B.length) return false;
  for (let i = 0; i < A.length; i++) {
    const ma = A[i].match(/^([a-z]+):\s?(.*)$/i), mb = B[i].match(/^([a-z]+):\s?(.*)$/i);
    if (!ma) { if (A[i].trim() !== B[i].trim() && (mb || /^(?:https?:|<)/i.test(B[i].trim()))) return false; continue; }
    if (!mb || ma[1].toLowerCase() !== mb[1].toLowerCase()) return false;
    if (!WORD_KEYS.test(ma[1])) { if (ma[2].trim() !== mb[2].trim()) return false; continue; }
    const pa = ma[2].split(' | '), pb = mb[2].split(' | ');
    if (pa.length !== pb.length) return false;
    for (let j = 0; j < pa.length; j++) if (!isWordPart(pa[j]) && pa[j].trim() !== pb[j].trim()) return false;
  }
  return true;
}
function focusSnapshot(site, scope, focus) {
  if (!focus) return snapshot(site, scope);
  if (focus.kind === 'block') {
    const b = site.sections.blocks.items[focus.index];
    return { [focus.key]: { type: b.type || '', heading: b.heading || '', buttonText: b.buttonText || '', body: b.body || '' } };
  }
  const all = snapshot(site, scope);
  return { [focus.key]: all[focus.key] || {} };
}

const SYSTEM = `You are the editing assistant inside a website builder. The owner of a small business tells you a change to make to their site. You answer with edit operations; nothing is applied until they approve.

Hard rules:
- Use ONLY facts already on the site or stated in the request. Never invent licenses, awards, years in business, prices, discounts, guarantees, reviews, names or statistics.
- You can only edit the fields shown in the current-content JSON (and add or remove services and FAQ items). You cannot change contact details, hours, prices, photos, payments, or anything not listed. If asked for something else, say so briefly in "reply" and return no operations.
- Plain, warm, confident language. No exclamation marks, no hype.
- Keep edits small and exactly what was asked. Do not rewrite things that were not mentioned. A request about the tone of the whole site ("make it warmer", "more professional") may rewrite the headline, the line under it, the About text and the service descriptions, but nothing else.
- A special offer, a seasonal message or news goes in announcement.text (a thin bar at the top of every page), using only the details the owner gave. Setting it to "" removes the bar.
- Output a single JSON object and nothing else:
  {"reply": "one or two plain sentences telling the owner what you changed or why you could not",
   "ops": [ {"op":"set","path":"hero.headline","value":"..."},
            {"op":"add","path":"services.items","value":{"title":"...","description":"..."}},
            {"op":"remove","path":"faq.items","index":2} ]}
- Paths use dots and zero-based numbers, e.g. services.items.0.title, about.body, theme.primaryColor (a #rrggbb colour), theme.bands (true/false).
- If the owner picked one part of the page, change only that part, using the paths shown for it. Colours and the look belong to the whole site, so say so instead of changing them.
- A block's body may be lines like "item: Name | words" or "photo: https://...". Keep every line, every key before the colon and every "|" piece in place, and keep links, photo addresses and colour codes exactly as they are; change only the words.`;

function buildPrompt(site, instruction, scope, brief = '', focus = null) {
  const picked = !focus ? '' : focus.kind === 'block'
    ? `The owner clicked one block on the page (${focus.label}). Change only it. Paths: ${focus.key}.heading, ${focus.key}.buttonText, ${focus.key}.body.\n`
    : `The owner clicked one part of the page (${focus.label}). Change only paths that start with "${focus.key}.".\n`;
  return `Business: ${site.name}\n${brief ? brief + '\n' : ''}${picked}Current content (editable fields only):\n${JSON.stringify(focusSnapshot(site, scope, focus))}\n\nOwner's request: ${clip(instruction, 600)}`;
}

function parseReply(text) {
  if (!text) return null;
  const t = String(text).replace(/```json|```/g, '');
  const a = t.indexOf('{'), b = t.lastIndexOf('}');
  if (a < 0 || b <= a) return null;
  try {
    const o = JSON.parse(t.slice(a, b + 1));
    return { reply: clip(o.reply, 400), ops: Array.isArray(o.ops) ? o.ops.slice(0, MAX_OPS) : [] };
  } catch (_) { return null; }
}

// plain names for what changes, e.g. services.items.2.description -> "Service 3: description"
const NAMES = { about: 'About', services: 'Services', whyChoose: 'Why choose us', testimonials: 'Reviews', gallery: 'Gallery', faq: 'FAQ', hours: 'Hours', contact: 'Contact', blog: 'Blog' };
const FIXED = { 'hero.headline': 'Headline at the top', 'hero.subheadline': 'Line under the headline', 'hero.ctaText': 'Main button', 'hero.trustText': 'Small line under the button',
  'about.body': 'About text', 'seo.title': 'Google: page title', 'seo.description': 'Google: search description', 'announcement.linkText': 'Announcement bar: link words' };
function friendlyLabel(path) {
  if (FIXED[path]) return FIXED[path];
  const bm = path.match(/^blocks\.items\.\d+\.(heading|buttonText|body)$/);
  if (bm) return `Picked block: ${({ heading: 'heading', buttonText: 'button', body: 'words' })[bm[1]]}`;
  let m = path.match(/^(\w+)\.(heading|eyebrow)$/);
  if (m) return `${NAMES[m[1]] || m[1]}: ${m[2] === 'heading' ? 'section heading' : 'small line above the heading'}`;
  m = path.match(/^(services|faq|whyChoose)\.items\.(\d+)\.(\w+)$/);
  if (m) return `${{ services: 'Service', faq: 'Question', whyChoose: 'Why choose us, point' }[m[1]]} ${+m[2] + 1}: ${({ title: m[1] === 'services' ? 'name' : 'title', question: 'the question', answer: 'the answer', description: 'description', detail: 'more detail', text: 'text' })[m[3]] || m[3]}`;
  return path.replace(/\./g, ' ');
}

// Honesty check (the same one Generate a site and Improve with AI use): new wording may only state what the site
// already says or what the owner wrote in the request. Anything else (a license, "24/7", a number, a town...) is
// held back and shown with the reason instead of being offered. Returns { ok: [changes], held: [changes + reasons] }.
function honesty(site, changes, instruction) {
  const grounding = require('./grounding');
  const f = require('./improve').siteFacts(site);
  f.extra = `${f.extra || ''}\n${clip(instruction, 600)}`.slice(0, 14000);
  const corpus = grounding.corpusOf(f);
  const ok = [], held = [];
  for (const c of changes || []) {
    const reasons = c.text && c.after ? grounding.factProblems(c.after, f, corpus) : [];
    if (reasons.length) held.push({ ...c, reasons }); else ok.push(c);
  }
  return { ok, held };
}

function getAt(obj, parts) { let c = obj; for (const p of parts) { if (c == null) return undefined; c = c[p]; } return c; }

// Apply operations to copies of sections/theme. Returns the new objects, a list of human-readable
// changes, and how many operations were refused.
function applyOps(site, ops, { scope = 'owner', styles = [], focus = null } = {}) {
  const sections = JSON.parse(JSON.stringify(site.sections));
  const theme = JSON.parse(JSON.stringify(site.theme));
  const changes = []; let rejected = 0;
  const label = friendlyLabel;

  const list = (ops || []).slice(0, MAX_OPS);
  for (let i = 0; i < list.length; i++) {
    const op = list[i];
    if (!op || typeof op !== 'object') { rejected++; continue; }
    const path = clip(op.path, 80);
    if (!inFocus(focus, path)) { rejected++; continue; }

    if (op.op === 'set' && path.startsWith('theme.')) {
      if (scope === 'client') { rejected++; continue; }
      const key = path.slice(6); let v = op.value, before = theme[key];
      if (key === 'primaryColor' || key === 'accentColor') { if (!isValidHexColor(String(v || '').trim())) { rejected++; continue; } v = String(v).trim(); }
      else if (key === 'bands') { v = v === true || v === 'true'; }
      else if (key === 'style') { if (!styles.includes(v)) { rejected++; continue; } }
      else if (STYLE_ENUMS[key]) { if (!STYLE_ENUMS[key].includes(v)) { rejected++; continue; } }
      else { rejected++; continue; }
      if (String(before == null ? '' : before) === String(v)) continue;
      theme[key] = v;
      changes.push({ i, label: ({ primaryColor: 'Main color', accentColor: 'Accent color', buttonShape: 'Button shape', corners: 'Corners', spacing: 'Spacing', headingScale: 'Heading size', headingCase: 'Heading case', bands: 'Alternating bands', style: 'Look' })[key] || key, before: String(before == null ? '' : before), after: String(v) });
      continue;
    }

    if (op.op === 'set') {
      const rule = TEXT_RULES.find(([re]) => re.test(path));
      const parts = path.split('.');
      if (!rule || parts.some(p => p === '__proto__' || p === 'constructor' || p === 'prototype')) { rejected++; continue; }
      if (typeof op.value !== 'string') { rejected++; continue; }
      const parent = getAt(sections, parts.slice(0, -1));
      if (!parent || typeof parent !== 'object') { rejected++; continue; }
      const isBody = /^blocks\.items\.\d+\.body$/.test(path);
      const v = isBody ? String(op.value).replace(/\u0000/g, '').replace(/\r\n?/g, '\n').trim().slice(0, rule[1]) : clip(op.value, rule[1]);
      if (!v && !/\.(eyebrow|trustText|text|linkText|buttonText)$/.test(path)) { rejected++; continue; }
      const before = String(parent[parts[parts.length - 1]] || '');
      if (isBody && !sameShape(before, v)) { rejected++; continue; }
      if (before === v) continue;
      parent[parts[parts.length - 1]] = v;
      if (path === 'announcement.text') { parent.enabled = !!v; changes.push({ i, label: 'Announcement bar at the top', before, after: v || '(bar removed)', text: true }); continue; }
      changes.push({ i, label: label(path), before, after: v, text: true });
      continue;
    }

    if ((op.op === 'add' || op.op === 'remove') && LISTS[path]) {
      const spec = LISTS[path]; const list = getAt(sections, path.split('.'));
      if (!Array.isArray(list)) { rejected++; continue; }
      if (op.op === 'add') {
        if (list.length >= spec.max || !op.value || typeof op.value !== 'object') { rejected++; continue; }
        const item = {};
        for (const f of spec.fields) item[f] = clip(op.value[f], f === 'title' || f === 'question' ? 120 : 600);
        if (!item[spec.fields[0]]) { rejected++; continue; }
        list.push(item);
        changes.push({ i, label: (path.startsWith('faq') ? 'Add question' : 'Add service'), before: '', after: spec.fields.map(f => item[f]).filter(Boolean).join(' — '), text: true });
      } else {
        const i = Number(op.index);
        if (!Number.isInteger(i) || i < 0 || i >= list.length || list.length <= 1) { rejected++; continue; }
        const [gone] = list.splice(i, 1);
        changes.push({ i, label: (path.startsWith('faq') ? 'Remove question' : 'Remove service'), before: gone[spec.fields[0]] || '', after: '' });
      }
      continue;
    }
    rejected++;
  }
  return { sections, theme, changes, rejected };
}

module.exports = { SYSTEM, buildPrompt, parseReply, applyOps, snapshot, focusSnapshot, resolveFocus, sameShape, honesty, friendlyLabel, MAX_OPS, STYLE_ENUMS, FOCUS_SECTIONS };
