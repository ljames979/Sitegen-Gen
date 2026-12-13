// One-off (Leo, 2026-12-13): the info pages of Till, an indie film streaming site, as a normal, fully editable SiteGen
// site: About, Help, Contact, Terms of Use and Privacy Policy, all linked by a side menu (a dropdown on phones).
//   Look: the "Cinema night" style (deep navy #021826, light blue #5AA2E0 buttons with navy words, amber #FDB813 labels)
//   and the Till logo (blue "Till", a yellow line through it, an amber film reel as the dot of the i).
//   Menu bar: Browse, For filmmakers and Sign in (Design > Pages, languages and header button). Change their links there.
//   About and Help: pages built only from blocks. Help is the FAQ page (address /faq) with three question lists.
//   Contact: the built-in form (name, email, topic, message) plus a Copyright & takedown block under it.
//   Terms and Privacy: Settings > Privacy & Terms pages > Use your own text. "## " starts a section; the headings make
//   the table of contents.
// Every [bracket] is a gap for Leo's own words: the site highlights them in amber (Site kit > Drafts; turn it off
// before launch). No policy wording, reviews or numbers are made up.
//
// Run it once:  node tools/create-till.js
// It makes a NEW site with the address "till" and prints its editor address. Running it again changes nothing
// while a site with that address exists.
const fs = require('fs');
const path = require('path');
const db = require('../db');
const { defaultSections, defaultTheme } = require('../defaults');
const siteKit = require('../sitekit');
const aboutBlocks = require('../aboutblocks');

const SLUG = 'till', NAME = 'Till';
if (db.prepare('SELECT id FROM sites WHERE slug = ?').get(SLUG)) { console.log(`A site with the address "${SLUG}" already exists. Nothing changed.`); process.exit(0); }
const owner = db.prepare('SELECT id AS user_id FROM users ORDER BY id LIMIT 1').get();
if (!owner) { console.error('No SiteGen account found. Sign up in SiteGen first, then run this again.'); process.exit(1); }

const NAVY = '#021826', BLUE = '#5AA2E0', AMBER = '#FDB813';

// ---- the logo: drawn from shapes, so it looks the same on every computer ----
const UP = path.join(__dirname, '..', 'public', 'uploads');
fs.mkdirSync(UP, { recursive: true });
const LOGO = '/uploads/till-logo.svg';
const r = (x, y, w, h) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="1.5"/>`;
fs.writeFileSync(path.join(UP, 'till-logo.svg'),
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 86 56" width="172" height="112" role="img" aria-label="Till">'
  + `<g fill="${BLUE}">${r(0, 10, 31, 9)}${r(11, 10, 9, 40)}${r(37, 24, 9, 26)}${r(53, 8, 9, 42)}${r(69, 8, 9, 42)}</g>`
  + `<rect x="-1" y="33" width="86" height="4" rx="2" fill="${AMBER}"/>`
  + `<g transform="translate(41.5 12.5)"><circle r="7" fill="${AMBER}"/><g fill="${NAVY}"><circle cy="-3.6" r="1.5"/><circle cx="3.4" cy="-1.1" r="1.5"/><circle cx="2.1" cy="2.9" r="1.5"/><circle cx="-2.1" cy="2.9" r="1.5"/><circle cx="-3.4" cy="-1.1" r="1.5"/><circle r=".8"/></g></g>`
  + '</svg>');

const theme = {
  ...defaultTheme(), style: 'cinema', homeLayout: 'basic', primaryColor: BLUE, accentColor: AMBER, bgColor: NAVY,
  logoUrl: LOGO, buttonShape: 'pill', corners: 'round', hideMenu: true, motionStyle: 'subtle', header: ''
};

// ---- blocks ----
const used = new Set();
const bid = () => { let id; do { id = 'b' + Math.random().toString(36).slice(2, 9).padEnd(7, '0'); } while (used.has(id) || !/^b[a-z0-9]{7}$/.test(id)); used.add(id); return id; };
const block = (type, o) => ({ id: bid(), type, heading: '', body: '', imageUrl: '', buttonText: '', buttonUrl: '', side: 'auto', bg: 'none', bgmix: '', bgink: '', gx: '', cardbg: '', cardgx: '', edge: 'none', place: 'top', page: 'home', pin: '', film: '', imgfx: '', height: '', ...o });
const lines = (a) => a.filter(Boolean).join('\n');
const spec = (type, o, body) => block(type, { ...o, body: aboutBlocks.cleanBody(type, lines(body)), side: aboutBlocks.cleanSide(type, o.side) });
const top = (page, label, heading, text) => spec('apphero', { page, heading }, [`label: ${label}`, `text: ${text}`, 'pic: off', `color: ${BLUE}`, `accent: ${AMBER}`, `bg: ${NAVY}`]);

// ABOUT (built only from blocks)
const A = 'about';
const about = [
  top(A, 'About Till', 'About Till', '[About page intro line]'),
  block('split', { page: A, heading: 'Our story', body: '[About page opening paragraph]\n\n[About page text, paragraph 1]\n\n[About page text, paragraph 2]' }),
  block('features', { page: A, heading: 'What we stand for', bg: 'tint', body: lines(['[Point 1 heading] | [Point 1 text]', '[Point 2 heading] | [Point 2 text]', '[Point 3 heading] | [Point 3 text]']) }),
  block('split', { page: A, heading: 'More about Till', body: '[About page text, remaining paragraphs]' }),
  block('cta', { page: A, heading: 'Find your next film', body: '[Closing line]', buttonText: 'Browse films', buttonUrl: '/browse', bg: 'brand' })
];

// HELP (the FAQ page, built only from blocks)
const F = 'faq';
const qs = () => lines([1, 2, 3, 4].map(n => `[Question ${n}] | [Answer ${n}]`));
const help = [
  top(F, 'Help centre', 'How can we help?', '[Help page intro line]'),
  block('accordion', { page: F, heading: 'Getting started', body: qs() }),
  block('accordion', { page: F, heading: 'Devices', body: qs(), bg: 'tint' }),
  block('accordion', { page: F, heading: 'Accessibility', body: qs() }),
  block('cta', { page: F, heading: 'Still need help?', body: '[Line pointing people to the contact page]', buttonText: 'Contact us', buttonUrl: '~/contact', bg: 'brand' })
];

// CONTACT (the built-in contact page; this block sits under the form)
const C = 'contact';
const contact = [
  block('split', {
    page: C, place: 'bottom', heading: 'Copyright & takedown', bg: 'tint',
    body: '[Copyright / takedown text, paragraph 1]\n\n[Copyright / takedown text, paragraph 2]\n\nSend notices to: [Takedown email or postal address]'
  })
];

const all = [...about, ...help, ...contact];
const sections = defaultSections();
sections.blocks.items = all;

sections.about.heading = 'About';
sections.about.body = '';
sections.faq.heading = 'Help';
sections.faq.items = [];
sections.contact.heading = 'Contact';
sections.services.items = [];
sections.whyChoose.items = [];
Object.assign(sections.hero, { headline: '[Home page headline]', subheadline: '[Home page line]', ctaText: 'Browse films', ctaLink: '/browse' });
Object.assign(sections.contact, {
  phone: '', email: '', address: '', footerHours: false, acceptSubmissions: true,
  social: { facebook: '', instagram: '', twitter: '' },
  form: {
    mode: 'custom', title: '[Form heading]', intro: '[Form intro text]', submitText: 'Send message',
    fields: [
      { label: 'Name', type: 'name', required: true },
      { label: 'Email', type: 'email', required: true },
      { label: 'Topic', type: 'select', required: true, options: ['Account and sign-in', 'Watching and playback', 'Billing', 'For filmmakers', 'Copyright or takedown', 'Something else'] },
      { label: 'Message', type: 'message', required: true }
    ]
  }
});
sections.meta = { ...sections.meta, businessType: 'indie film streaming', city: '' };

// Terms and Privacy in Leo's own words: placeholders until the real text is pasted in
const legalText = (kind) => [`[${kind} intro line]`, ...[1, 2, 3, 4, 5, 6].map(n => `## [Section ${n} heading]\n[${kind} text for section ${n}]`)].join('\n\n');
sections.legal = { ...sections.legal, enabled: true, ownerName: 'Till', email: '', address: '', state: '', updated: '[date]', termsOwn: legalText('Terms'), privacyOwn: legalText('Privacy') };

const seoTitle = 'Till · Independent film streaming';
const seoDesc = '[One sentence about Till for Google]';
sections.seo.title = seoTitle; sections.seo.description = seoDesc;
const pg = (title, description) => ({ title, description, shareImage: '', noindex: false });
sections.seo.pages = {
  about: pg('About · Till', '[One sentence about Till for Google]'),
  faq: pg('Help · Till', "[One sentence about Till's help centre for Google]"),
  contact: pg('Contact · Till', '[One sentence about contacting Till for Google]')
};

// Site kit: Browse + For filmmakers + Sign in in the menu bar, the side menu, and the amber [gap] highlight
sections.kit = siteKit.clean({
  button: { text: 'Sign in', url: '/sign-in', newTab: false },
  links: [{ text: 'Browse', url: '/browse' }, { text: 'For filmmakers', url: '/filmmakers' }],
  blockPages: ['about', 'faq'],
  sideMenu: { on: true, title: 'Info', pages: ['about', 'faq', 'contact', 'terms', 'privacy'] },
  phoneMenu: true,
  gaps: true
});

const layout = {
  order: ['hero', 'about', 'faq', 'contact', 'services', 'whyChoose', 'testimonials', 'gallery', 'blog', 'extraPages', 'hours'],
  hidden: ['services', 'whyChoose', 'testimonials', 'gallery', 'blog', 'extraPages', 'hours'],
  items: []
};
layout.items = layout.order.concat(all.map(b => 'blk:' + b.id));

const info = db.prepare('INSERT INTO sites (user_id, slug, name, theme, sections, layout, seo_title, seo_description) VALUES (?, ?, ?, ?, ?, ?, ?, ?)')
  .run(owner.user_id, SLUG, NAME, JSON.stringify(theme), JSON.stringify(sections), JSON.stringify(layout), seoTitle, seoDesc);
db.prepare('INSERT INTO site_versions (site_id, theme, sections, layout, label) VALUES (?, ?, ?, ?, ?)')
  .run(info.lastInsertRowid, JSON.stringify(theme), JSON.stringify(sections), JSON.stringify(layout), 'First build (Till info pages)');
console.log(`Made "${NAME}" (site ${info.lastInsertRowid}). Open http://localhost:3000/sites/${info.lastInsertRowid}/edit`);
