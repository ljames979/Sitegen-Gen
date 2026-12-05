// "Ask first" for Generate a site (Leo, 2026-12-05): before building, the AI asks 3 or 4 short questions about what the
// details leave unclear (which services to lead with, what visitors should do first, the towns served, what sets the
// business apart...). The answers go into the build as the owner's own facts:
//   questions()     the 3 or 4 questions. With AI they are written for this business; without AI (or if the call fails)
//                   a fixed set picked by what the form is missing.
//   parseAnswers()  the answers sent back with the form (JSON), checked and capped.
//   applyAnswers()  fills the form's blanks from the answers (services, towns, what sets them apart) and returns the
//                   notes for the AI prompt and the honesty check, plus the main action for the hero button.
// An answer is only ever the owner's words: nothing is invented from a question that was skipped.
const flat = (v, max) => String(v == null ? '' : v).replace(/\s+/g, ' ').trim().slice(0, max);
const blank = (v) => !String(v == null ? '' : v).trim();

// what a question is about decides where its answer goes
const ABOUTS = ['services', 'action', 'areas', 'apart', 'customers', 'hours', 'other'];

// the main action: the hero button's words and link
const ACTIONS = {
  'Call': { cta: 'Call us', link: '#contact' },   // the contact section shows the number (the editor only keeps web links here)
  'Book online': { cta: 'Book a time', link: '#contact' },
  'Get a quote': { cta: 'Get a quote', link: '#contact' },
  'Visit in person': { cta: 'Plan your visit', link: '#contact' },
  'Order online': { cta: 'Order now', link: '#contact' }
};
const ACTION_CHOICES = Object.keys(ACTIONS);

// the fixed questions, most useful first; each is asked only when the form doesn't answer it already
function localQuestions(b) {
  const pasted = !blank(b.paste);
  const out = [];
  const add = (about, q, hint, choices) => out.push({ about, q, hint: hint || '', choices: choices || [] });
  if (blank(b.services_list)) add('services', 'Which services should the site lead with?', 'One per line. Add a price only if they want it shown, like: Full groom | $85');
  if (blank(b.main_action)) add('action', 'What should a visitor do first?', 'This becomes the main button at the top of the page.', ACTION_CHOICES);
  if (blank(b.service_areas) && blank(b.city) && blank(b.address)) add('areas', 'Which city or towns do they serve?', 'Comma-separated, like: Kissimmee, St. Cloud, Celebration');
  if (blank(b.specialties) && !pasted) add('apart', 'What makes them different from others nearby?', 'Family-run, a specialty, brands they use, how they work… Only what is true.');
  if (blank(b.weekday_hours) && !pasted) add('hours', 'When are they open?', 'Like: Mon–Fri 8–5, Sat 9–1, closed Sunday');
  add('customers', 'Who are their usual customers?', 'Families, busy pet owners, local businesses, older homes…');
  add('other', 'Anything the site must mention, or must not say?', 'A special offer they really run, a word they dislike, a service to leave out…');
  return out.slice(0, 4);
}

// ---- AI-written questions ----

const SYSTEM_ASK = `You are about to build a homepage for ONE small local business. Before building, you ask the owner 3 or 4 short questions about what the details leave unclear, so the page fits them.

Rules:
- Ask only about things that would change the page: which services to lead with, what visitors should do first, the towns they serve, what truly sets them apart, who their customers are, opening hours, or anything else that is genuinely unclear.
- Never ask about something the details already answer.
- Never ask about photos, logos, colors or fonts, and never ask them to make up reviews, ratings or numbers.
- One plain question each, at most 110 characters, in everyday words. A short hint with an example may follow.
- Output a single JSON object and nothing else.`;

function knownText(b) {
  const L = (label, v) => (blank(v) ? '' : `${label}: ${flat(v, 600)}`);
  return [
    L('Type of business', b.business_type), L('Business name', b.business_name), L('Phone', b.phone), L('Email', b.email),
    L('Address', b.address), L('Main city', b.city), L('Towns served', b.service_areas), L('Weekday hours', b.weekday_hours),
    L('Saturday hours', b.saturday_hours), L('Sunday hours', b.sunday_hours), L('Years in business', b.years_in_business),
    L('Credentials', b.badges), L('What sets them apart', b.specialties), L('Services', String(b.services_list || '').replace(/\r?\n/g, '; ')),
    blank(b.reviews_list) ? '' : 'Reviews: some were given',
    blank(b.paste) ? '' : `Pasted notes:\n"""\n${String(b.paste).slice(0, 4000)}\n"""`
  ].filter(Boolean).join('\n') || 'Almost nothing is known yet.';
}

function buildAskPrompt(b) {
  return `What we know so far:
${knownText(b)}

Return JSON with exactly this shape:
{ "questions": [ { "about": "one of: ${ABOUTS.join(', ')}", "q": "the question", "hint": "a short example answer or tip, or empty", "choices": ["only for about=action: up to 5 short options"] } ] }
Ask 3 or 4 questions, the most useful first.`;
}

// keeps the AI's questions that are usable; one per topic except "other"
function checkQuestions(raw) {
  const list = raw && Array.isArray(raw.questions) ? raw.questions : [];
  const seen = new Set(), out = [];
  for (const x of list) {
    if (!x || typeof x !== 'object') continue;
    const about = ABOUTS.includes(x.about) ? x.about : 'other';
    const q = flat(x.q, 140);
    if (q.length < 8 || /\b(photo|logo|colou?r|font|review|rating)s?\b/i.test(q)) continue;
    if (about !== 'other' && seen.has(about)) continue;
    seen.add(about);
    let choices = about === 'action' ? (Array.isArray(x.choices) ? x.choices : []).map(c => flat(c, 30)).filter(Boolean).slice(0, 5) : [];
    if (about === 'action' && choices.length < 2) choices = ACTION_CHOICES;
    out.push({ about, q, hint: flat(x.hint, 160), choices });
    if (out.length === 4) break;
  }
  return out;
}

function parseJson(text) {
  if (typeof text !== 'string') return null;
  const a = text.indexOf('{'), z = text.lastIndexOf('}');
  if (a < 0 || z <= a) return null;
  try { const o = JSON.parse(text.slice(a, z + 1)); return o && typeof o === 'object' ? o : null; } catch { return null; }
}

// { questions: [{ id, about, q, hint, choices }], how: 'ai' | 'basic' }; always 3 or 4 questions
async function questions(body, { complete } = {}) {
  const b = body || {};
  let qs = [], how = 'basic';
  if (typeof complete === 'function') {
    try { qs = checkQuestions(parseJson(await complete({ system: SYSTEM_ASK, prompt: buildAskPrompt(b), maxTokens: 900 }))); } catch { qs = []; }
    if (qs.length >= 2) how = 'ai'; else qs = [];
  }
  if (qs.length < 3) { // top up (or replace) with the fixed questions on topics not asked yet
    const have = new Set(qs.map(x => x.about));
    const want = how === 'ai' ? 3 : 4;   // the AI's own questions come first; the fixed ones only fill up to 3
    for (const x of localQuestions(b)) {
      if (qs.length >= want) break;
      if (!have.has(x.about)) { qs.push(x); have.add(x.about); }
    }
  }
  return { questions: qs.slice(0, 4).map((x, i) => ({ id: 'q' + (i + 1), ...x })), how };
}

// ---- the answers ----

// the form's hidden "answers" field: JSON [{ about, q, a }]; empty answers are dropped
function parseAnswers(text) {
  let raw;
  try { raw = JSON.parse(String(text || '')); } catch { return []; }
  if (!Array.isArray(raw)) return [];
  return raw.slice(0, 4).map(x => ({
    about: x && ABOUTS.includes(x.about) ? x.about : 'other',
    q: flat(x && x.q, 140),
    a: String((x && x.a) || '').replace(/\r/g, '').replace(/[ \t]+/g, ' ').trim().slice(0, 800)
  })).filter(x => x.a);
}

// "Kissimmee, St. Cloud and Celebration, FL" -> ['Kissimmee', 'St. Cloud', 'Celebration']
function splitAreas(text) {
  return String(text || '').split(/\s*(?:,|;|\n|\band\b|&)\s*/i).map(s => flat(s, 50)).filter(s => s && !/^[A-Z]{2}$/.test(s)).slice(0, 30);
}

// fills the blanks of a generate form body from the answers (what was typed always wins) and returns
// { notes: text for the AI and the honesty check, action: one of ACTION_CHOICES or '' }
function applyAnswers(body, answers) {
  const b = body || {}, list = Array.isArray(answers) ? answers : [];
  let action = '';
  for (const x of list) {
    if (x.about === 'services' && blank(b.services_list)) {
      const lines = /\n/.test(x.a) ? x.a.split('\n') : x.a.split(/\s*[,;]\s*/);
      b.services_list = lines.map(l => l.trim()).filter(Boolean).slice(0, 12).join('\n');
    } else if (x.about === 'areas') {
      const areas = splitAreas(x.a);
      if (areas.length && blank(b.service_areas)) b.service_areas = areas.join(', ');
      if (areas.length && blank(b.city)) { const st = (x.a.match(/,\s*([A-Z]{2})\b/) || [])[1]; b.city = flat(areas[0] + (st ? ', ' + st : ''), 80); }
    } else if (x.about === 'apart') {
      b.specialties = flat([b.specialties, x.a].filter(s => !blank(s)).join(' '), 1500);
    } else if (x.about === 'action') {
      action = ACTION_CHOICES.find(c => c.toLowerCase() === x.a.toLowerCase()) || '';
    }
  }
  if (action) b.main_action = action;
  const notes = list.length ? 'The owner answered these questions before the site was built (their own words, facts that may be used):\n' +
    list.map(x => `Q: ${x.q || x.about}\nA: ${x.a}`).join('\n') : '';
  return { notes, action };
}

// the hero button for the main action
function actionButton(action) {
  const a = ACTIONS[action];
  return a ? { ctaText: a.cta, ctaLink: a.link } : null;
}

module.exports = { ABOUTS, ACTIONS, ACTION_CHOICES, SYSTEM_ASK, localQuestions, buildAskPrompt, checkQuestions, questions, parseAnswers, applyAnswers, splitAreas, actionButton };
