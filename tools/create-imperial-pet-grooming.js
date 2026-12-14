// One-off (Leo, 2026-12-14): rebuild the Imperial Pet Grooming home page from Leo's SiteGen prompt, one block per
// section in his order (top bar, header, hero, welcome card, why choose us, dog split, cat split, Royal Menu, Royal
// Extras, Happy Tails, Royal Court, FAQ, final call to action, footer). A normal, fully editable SiteGen site: every
// block can be edited, moved or deleted in the editor and on the Blocks page; the bubbles, paws, corner peeks and
// crowned pets are + Add picture / + Shape pieces you can move, resize or delete.
//
// Run it once:  node tools/create-imperial-pet-grooming.js [folder with the photos]
// The photo folder is the `img` folder from Leo's prompt (hero-dog.png, dogs.jpg, cats.jpg, review-dog.jpg, yorkie.jpg,
// cat.jpg, shiba.jpg, crown-a.png, crown-b.png). Without a folder it looks in sitegen\imperial\img, then sitegen\img. A photo it cannot find
// becomes a labeled stand-in picture you replace in the editor.
// It makes a NEW site with the address imperial-pet-grooming (the older Imperial sites are not touched) and prints its
// editor address. Running it again makes nothing new while a site with that address exists.
// Nothing is made up: every [BRACKET] stays a visible placeholder (prices, hours, phone, address, names, reviews,
// FAQ answers) for the client to fill in before launch.
const fs = require('fs');
const path = require('path');
const db = require('../db');
const { defaultSections, defaultTheme } = require('../defaults');
const themeTokens = require('../themetokens');
const decoCard = require('../decocard');
const mixPage = require('../mixpage');
const watermark = require('../watermark');
const picBoxes = require('../picboxes');
const textBoxes = require('../textboxes');

const SLUG = 'imperial-pet-grooming', NAME = 'Imperial Pet Grooming';
if (db.prepare('SELECT id FROM sites WHERE slug = ?').get(SLUG)) { console.log(`A site with the address "${SLUG}" already exists. Nothing changed.`); process.exit(0); }
const owner = db.prepare("SELECT user_id FROM sites WHERE slug IN ('imperial-pet-group', 'imperial-dog-grooming') ORDER BY id").get() || db.prepare('SELECT id AS user_id FROM users ORDER BY id LIMIT 1').get();
if (!owner) { console.error('No SiteGen account found. Sign up in SiteGen first, then run this again.'); process.exit(1); }

// ---- photos: Leo's img folder, copied into public/uploads; a labeled stand-in for any that is missing ----
const UP = path.join(__dirname, '..', 'public', 'uploads');
fs.mkdirSync(UP, { recursive: true });
const IMG_DIR = [process.argv[2], path.join(__dirname, '..', 'imperial', 'img'), path.join(__dirname, '..', 'img'), path.join(__dirname, '..', 'public', 'img')].find(d => d && fs.existsSync(d) && fs.statSync(d).isDirectory()) || '';
const esc = (s) => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
function slot(file, label, hint, w = 900, h = 900, bg = '#ebf4fc', ink = '#2e5b7a') {
  const lines = [label].concat(hint ? [hint] : []);
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}"><rect width="${w}" height="${h}" fill="${bg}"/>`
    + `<rect x="18" y="18" width="${w - 36}" height="${h - 36}" fill="none" stroke="${ink}" stroke-width="4" stroke-dasharray="18 14" rx="24"/>`
    + `<g fill="${ink}" font-family="Arial, sans-serif" text-anchor="middle">`
    + `<path transform="translate(${w / 2 - 48} ${h / 2 - 120}) scale(4)" d="M3 18h18v2H3zM3 16l2-9 5 4 2-6 2 6 5-4 2 9z"/>`
    + lines.map((l, i) => `<text x="${w / 2}" y="${h / 2 + 30 + i * 46}" font-size="${i ? 26 : 36}" font-weight="${i ? 400 : 700}">${esc(l)}</text>`).join('')
    + '</g></svg>';
  fs.writeFileSync(path.join(UP, `ipgr-slot-${file}.svg`), svg);
  return `/uploads/ipgr-slot-${file}.svg`;
}
const missing = [];
function photo(file, label, hint, w, h, bg, ink) {
  const src = IMG_DIR && fs.readdirSync(IMG_DIR).find(f => f.toLowerCase() === file.toLowerCase());
  if (!src) { missing.push(file); return slot(file.replace(/\.\w+$/, ''), label, hint, w, h, bg, ink); }
  const ext = path.extname(src).toLowerCase(), name = 'ipgr-' + path.basename(src, path.extname(src)).toLowerCase().replace(/[^a-z0-9]+/g, '-') + ext;
  fs.copyFileSync(path.join(IMG_DIR, src), path.join(UP, name));
  return `/uploads/${name}`;
}
const PINK_SLOT = ['#fdeef4', '#b8326a'];
const IMG = {
  hero: photo('hero-dog.png', '[HERO IMAGE]', 'Golden retriever, pink towel, cut-out', 900, 900),
  dogsWall: photo('dogs.jpg', '[DOGS PHOTO]', 'Dogs peeking over a stone wall', 1000, 800),
  catsPhoto: photo('cats.jpg', '[CATS PHOTO]', 'Three cats on a blue wall', 1000, 800),
  reviewDog: photo('review-dog.jpg', '[REVIEW DOG PHOTO]', 'Brown dog on a blue backdrop', 800, 1000, ...PINK_SLOT),
  av1: photo('yorkie.jpg', '[PET 1]', '', 300, 300), av2: photo('cat.jpg', '[PET 2]', '', 300, 300), av3: photo('shiba.jpg', '[PET 3]', '', 300, 300),
  crownDog: photo('crown-a.png', '[DOG WITH TIARA]', 'Cut-out', 600, 700, ...PINK_SLOT),
  crownCat: photo('crown-b.png', '[CAT WITH TIARA]', 'Cut-out', 700, 420, ...PINK_SLOT),
  // no photos yet for these: dashed placeholders, as the prompt asks
  puppies: slot('puppies', '[PUPPIES IMAGE]', 'Puppies peeking, cut-out', 700, 420, ...PINK_SLOT),
  cats3: slot('cats-trio', '[CATS IMAGE]', 'Cats trio peeking, cut-out', 700, 420, ...PINK_SLOT),
  g1: slot('groomer-1', '[GROOMER 1]', '', 440, 440), g2: slot('groomer-2', '[GROOMER 2]', '', 440, 440), g3: slot('groomer-3', '[GROOMER 3]', '', 440, 440)
};
// the hero dog is already a see-through cut-out: register it as the block's cut-out so the editor does not ask to cut it
let heroCut = '';
if (/\.png$/.test(IMG.hero) && !IMG.hero.includes('slot')) {
  heroCut = '/uploads/cut-ipgrherodog.png';
  fs.copyFileSync(path.join(UP, path.basename(IMG.hero)), path.join(UP, path.basename(heroCut)));
}

// ---- theme: the Imperial tokens with the colors from Leo's prompt ----
const tokens = themeTokens.clean(JSON.parse(JSON.stringify({
  ...themeTokens.IMPERIAL,
  name: 'Imperial Pet Grooming',
  colors: [
    ['blush', '#FDEEF4'], ['soft-pink', '#F2A8C6'], ['pink-frame', '#D9578F'], ['pink', '#B8326A'], ['pink-hover', '#A8285E'], ['pink-dark-label', '#8E2350'],
    ['glass-blue', '#D6EBF8'], ['light-blue-card', '#EBF4FC'], ['glass-blue-deep', '#A9D0EA'], ['blue-text', '#2E5B7A'],
    ['plum', '#3E1F40'], ['top-bar', '#3E1F40'], ['hero-heading', '#3E1F40'], ['heading', '#150B17'], ['body', '#4A3F50'], ['footer-bg', '#2A1C30'], ['white', '#FFFFFF']
  ].map(([key, hex]) => ({ key, hex })),
  text: { ...themeTokens.IMPERIAL.text, heading: '#150B17', brandColor: 'pink' },
  buttons: { ...themeTokens.IMPERIAL.buttons, primary: { ...themeTokens.IMPERIAL.buttons.primary, bg: '#B8326A', hover: '#A8285E' } },
  cards: { ...themeTokens.IMPERIAL.cards, glass: { fill: '#EBF4FC', border: '#C9E1F3', radius: 24, shadow: 'none' } }
})));
const theme = {
  ...defaultTheme(), style: 'modern', homeLayout: 'mix', tokens,
  emoji: '👑 🐾', header: '', glassNav: true, softShadows: true, hoverLift: true, motionStyle: 'lively', corners: 'round',
  smoothScroll: 'links', smoothFeel: 'normal'
};
Object.assign(theme, themeTokens.linked(theme));

// ---- blocks, one per section of the prompt ----
const used = new Set();
const bid = () => { let id; do { id = 'b' + Math.random().toString(36).slice(2, 9).padEnd(7, '0'); } while (used.has(id) || !/^b[a-z0-9]{7}$/.test(id)); used.add(id); return id; };
const block = (type, o) => ({ id: bid(), type, heading: '', body: '', imageUrl: '', buttonText: '', buttonUrl: '', side: 'auto', bg: 'none', bgmix: '', bgink: '', gx: '', cardbg: '', cardgx: '', edge: 'none', place: 'bottom', page: 'home', pin: '', film: '', imgfx: '', height: '', ...o });
const BOOK = '#book';   // every Book button: the final call to action for now; point them at the booking page once it is set

// 3. hero: words left, the cut-out dog right on blush, a big glass blue circle behind its head
const hero = block('photoblend', {
  heading: 'Grooming Fit for Royalty.',
  body: ['top: DOG & CAT GROOMING', 'badge: NOW BOOKING · DOGS & CATS WELCOME', 'note: Expert dog and cat grooming with the patience, care, and attention to detail your pet deserves.',
    `photos: ${IMG.hero}`, ...(heroCut ? [`cutouts: ${IMG.hero}|${heroCut}`] : []), 'color: #fdeef4', 'disc: #e3f1fb #d6ebf8 62 46 40'].join('\n'),
  buttonText: 'Book an Appointment', buttonUrl: BOOK, side: 'right:cut'
});
// 4. welcome: the royal invitation card on a faint pink crown pattern over a pale blue glow, a pink band under it
const welcome = block('decocard', {
  heading: 'Welcome to Imperial Pet Grooming',
  body: decoCard.cleanBody([
    'style: royal', 'icon: crown', 'eyebrow: By Royal Appointment', 'tagline: Purveyors of Fine Dog & Cat Grooming',
    'text: At Imperial Pet Group, every dog and cat who walks through our doors gets the royal treatment. Our experienced groomers combine gentle handling with professional skill, so your pet leaves looking great and feeling even better.',
    "quote: Because to you, they're not just a pet. They're family.",
    'detail: [ADDRESS]', 'detail: [PHONE]', 'detail: [HOURS]',
    'border: #d9578f', 'card: #ffffff', 'headc: #150b17', 'bodyc: #4a3f50', 'accc: #b8326a', 'btnc: #b8326a',
    'sec: glow', 'sec1: #ffffff', 'sec2: #d6ebf8',
    'pat: crowns', 'patc: #f2a8c6', 'patop: 45', 'ledge: #f2a8c6'
  ].join('\n')),
  buttonText: 'Book Your Visit', buttonUrl: BOOK
});
// 5. why choose us: six light blue cards (paw icon first, shield-with-check for the rest)
const why = block('features', {
  heading: 'Why Pet Parents Choose Imperial',
  body: [
    'Dogs and cats, both welcome | Trained for the unique needs of each, including cat grooming many salons skip.',
    'Gentle, patient handling | We never rush. Breaks, treats, and calm voices are part of every visit.',
    'Clean, safe salon | Sanitized tools and stations between every pet. Safety comes first.',
    'Breed-specific styling | From doodle teddy-bear cuts to classic breed trims, we know the look.',
    'Premium products | Gentle, pet-safe shampoos suited to every coat and skin type.',
    'Easy booking | Online scheduling, reminders, and a friendly team ready to help.'
  ].join('\n')
});
// 6 and 7. dog and cat splits: photo on a dotted shape, overlapping a white card; soft pink over glass blue, then mirrored
const dogs = block('overlapcard', {
  heading: 'Tails Wagging, Coats Gleaming',
  body: ['Your dog already rules the house, so their coat should look the part. Every pup gets a calm bath, a cut made for their breed and plenty of praise along the way.',
    '✓ Bath, blow-dry and brush-out', '✓ Breed-specific cuts and styling', '✓ Nail trims and ear cleaning'].join('\n'),
  imageUrl: IMG.dogsWall, buttonText: 'See Dog Services', buttonUrl: '#services',
  side: 'dots:#f2a8c6:left:white:flat:#d6ebf8:#b8326a:#fbd9e7:flat'
});
const cats = block('overlapcard', {
  heading: 'Purr-fectly Pampered',
  body: ["Cats don't ask for much: a sunny window, a soft throne and a groomer who respects their schedule. We work calmly, quietly and at your cat's pace.",
    '✓ Calm, cat-only handling at their pace', '✓ Lion cuts and mat removal', '✓ Gentle nail trims and ear cleaning'].join('\n'),
  imageUrl: IMG.catsPhoto, buttonText: 'See Cat Services', buttonUrl: '#services',
  side: 'dots:#d6ebf8:right:white:flat:#fdeef4:#7fb3d8:#ebf4fc:flat'
});
// 8. the Royal Menu (glass blue): two white cards, every price a [XX] placeholder
const menu = block('pricing', {
  heading: 'The Royal Menu', bg: 'tint',
  body: [
    'Dog Grooming | From $[XX] | The Royal Spa (full groom: bath; cut; nails; ears; finishing spritz) · From $[XX], The Noble Bath (bath; blow-dry; brush-out; nails; light tidy) · From $[XX], Puppy\'s First Coronation (gentle sessions for puppies under 6 months) · From $[XX], De-Shedding Treatment (deep brush-out for double coats) · From $[XX]',
    'Cat Grooming | From $[XX] | The Royal Feline Groom (bath; blow-dry; brush-out; nails; ears; at your cat\'s pace) · From $[XX], Lion Cut (full-body shave with mane; boots and tail tuft) · From $[XX], Mat Removal (careful comb-out to restore comfort) · From $[XX], Nail Trim (quick; gentle; low-stress) · From $[XX]'
  ].join('\n'),
  buttonText: 'Book an Appointment', buttonUrl: BOOK
});
// 9. Royal Extras (same blue, right under the menu)
const extras = block('chips', {
  heading: 'Royal Extras', bg: 'tint',
  body: ['Blueberry facial · $[XX]', 'Teeth brushing · $[XX]', 'Paw balm · $[XX]', 'Flea & tick bath · $[XX]', 'Nail polish · $[XX]', 'Bows & bandanas · $[XX]', 'De-shedding · $[XX]'].join('\n'),
  buttonText: 'Book an Appointment', buttonUrl: BOOK
});
// 10. Happy Tails: review placeholders only (never made-up reviews)
const review = (img) => `review: ${img} | [Client review here, in your pet's voice] | [PET NAME] · AS TOLD TO [OWNER NAME]`;
const reviews = block('reviewcard', {
  heading: 'Happy Tails',
  body: ['bg: #f2a8c6', 'card: #ffffff', review(IMG.av1), review(IMG.av2), review(IMG.av3)].join('\n'),
  imageUrl: IMG.reviewDog, buttonText: 'Read more reviews on Google →', buttonUrl: '#', side: 'left'
});
// 11. Meet the Royal Court
const team = block('team', {
  heading: 'Meet the Royal Court',
  body: [
    `[Groomer name] | Owner & Head Groomer | [Years] years of experience. Specialty: doodles, show cuts and nervous first-timers. | ${IMG.g1}`,
    `[Groomer name] | Feline Specialist | Calm hands for cats of every temperament. Loves a good lion cut. | ${IMG.g2}`,
    `[Groomer name] | Groomer & Bather | Bubble-bath expert and treat dispenser. Senior pets are her favorite. | ${IMG.g3}`
  ].join('\n')
});
// 12. FAQ: only the first answer is written; the rest wait for the client
const faq = block('accordion', {
  heading: 'Questions From the Court', bg: 'tint',
  body: [
    'How often should my pet be groomed? | Most dogs do best every 4–8 weeks, depending on coat type. Long-haired cats benefit from grooming every 6–8 weeks. We can recommend a schedule for your pet.',
    'How long does an appointment take? | [answer to be added]',
    'Do I need proof of vaccinations? | [answer to be added]',
    'My pet is anxious or older. Can you help? | [answer to be added]',
    'What if my pet is matted? | [answer to be added]',
    'What is your cancellation policy? | [answer to be added]'
  ].join('\n'),
  buttonText: 'Call [PHONE]', buttonUrl: '#contact'
});
// 13. final call to action: aqua to hot pink to peach, anchored as #book (every Book button lands here for now)
const cta = block('cta', {
  heading: 'Ready for the Royal Treatment?', body: "Book your pet's appointment today. Dogs and cats welcome.",
  bg: 'g-c-pop-breeze', buttonText: 'Book Now', buttonUrl: BOOK
});

const order = [hero, welcome, why, dogs, cats, menu, extras, reviews, team, faq, cta];
const sections = defaultSections();
sections.blocks.items = order;
const anchors = new Map([[welcome, 'about'], [menu, 'services'], [faq, 'faq'], [cta, 'book']]);
theme.mix = mixPage.clean(order.map((b) => ({ k: 'blk', f: 'own', v: b.id, ...(anchors.has(b) ? { a: anchors.get(b) } : {}) })));

// 1, 2 and 14: top bar ("Call us: [PHONE]" comes from the phone), header (logo, links, Call Now), footer
Object.assign(sections.hero, { headline: 'Grooming Fit for Royalty.', subheadline: 'Expert dog and cat grooming with the patience, care, and attention to detail your pet deserves.', ctaText: 'Book Now', ctaLink: BOOK, eyebrow: 'DOG & CAT GROOMING' });
Object.assign(sections.contact, { phone: '[PHONE]', email: '', address: '[ADDRESS], [CITY], FL [ZIP]', footerHours: true, acceptSubmissions: true, social: { facebook: '', instagram: '', twitter: '' } });
sections.hours.items = [{ day: 'Mon–Fri', time: '[HOURS]' }, { day: 'Saturday', time: '[HOURS]' }, { day: 'Sunday', time: '[HOURS]' }];
sections.services.items = [
  { title: 'Dog Grooming', description: 'Baths, breed-specific cuts, nails and ears.' },
  { title: 'Cat Grooming', description: "Calm, cat-only grooming at your cat's pace." },
  { title: 'Royal Extras', description: 'Facials, teeth brushing, paw balm and more.' }
];
sections.services.heading = 'Services'; sections.about.heading = 'About'; sections.faq.heading = 'FAQ'; sections.contact.heading = 'Contact';
sections.about.body = "At Imperial Pet Group, every dog and cat who walks through our doors gets the royal treatment. Because to you, they're not just a pet. They're family.";
sections.faq.items = faq.body.split('\n').map(l => { const i = l.indexOf('|'); return { question: l.slice(0, i).trim(), answer: l.slice(i + 1).trim() }; });
sections.meta = { ...sections.meta, businessType: 'pet grooming', city: '[CITY]' };
const seoTitle = 'Imperial Pet Grooming · Dog & Cat Grooming in [CITY], FL';
const seoDesc = 'Expert dog and cat grooming in [CITY] with the patience, care, and attention to detail your pet deserves.';
sections.seo.title = seoTitle; sections.seo.description = seoDesc;

// ---- decorations: editable pieces ----
let pn = 0;
const pid = () => 'p' + String(++pn).padStart(2, '0') + Math.random().toString(36).slice(2, 7).padEnd(5, '0');
const at = (b) => 'b:' + b.id;
const pics = [
  // hero: seven glass blue bubbles of different sizes around the dog
  ...[[54, 14, 4.5], [86, 7, 3], [95, 40, 5.5], [57, 64, 2.6], [90, 74, 3.8], [50, 38, 2.2], [72, 4, 2]].map(([x, y, w]) => ({ id: pid(), page: 'home', at: at(hero), x, y, w, h: w * 1.6, art: 'shape-dot', color: '#d6ebf8' })),
  // welcome card: dashed placeholders at its bottom corners (later: cut-outs peeking over the card edge); off on phones
  { id: pid(), page: 'home', at: at(welcome), x: 15, y: 76, w: 17, h: 17, art: '', photos: [IMG.puppies], fit: 'fit', nophone: true },
  { id: pid(), page: 'home', at: at(welcome), x: 68, y: 76, w: 17, h: 17, art: '', photos: [IMG.cats3], fit: 'fit', nophone: true },
  // dog split: white paw outlines in the top right of the pink area
  { id: pid(), page: 'home', at: at(dogs), x: 89, y: 8, w: 4.5, h: 8, art: 'pawline', color: '#ffffff', turn: 18 },
  { id: pid(), page: 'home', at: at(dogs), x: 94, y: 20, w: 3.5, h: 6, art: 'pawline', color: '#ffffff', turn: 32 },
  // Royal Court: a faint pink paw and circles at the top left
  { id: pid(), page: 'home', at: at(team), x: 3, y: 6, w: 6, h: 12, art: 'paw', color: '#fbd9e7', turn: -20 },
  { id: pid(), page: 'home', at: at(team), x: 10, y: 3, w: 2.2, h: 4, art: 'shape-dot', color: '#fbd9e7' },
  { id: pid(), page: 'home', at: at(team), x: 1.5, y: 22, w: 1.6, h: 3, art: 'shape-dot', color: '#fbd9e7' },
  // final call to action: the crowned dog standing on the right, the crowned cat walking along the bottom on the left
  { id: pid(), page: 'home', at: at(cta), x: 74, y: 22, w: 20, h: 84, art: '', photos: [IMG.crownDog], fit: 'fit' },
  { id: pid(), page: 'home', at: at(cta), x: 5, y: 58, w: 16, h: 42, art: '', photos: [IMG.crownCat], fit: 'fit' }
];
sections.texts = sections.texts || {};
sections.texts.pics = picBoxes.clean(pics);
sections.texts.items = textBoxes.clean([]);
// faint paw watermarks: the big one at the top right of "Why choose", one in each split's card
const wid = () => 'w' + Math.random().toString(36).slice(2, 9).padEnd(7, '0');
sections.texts.wmarks = watermark.clean([
  watermark.fromPreset('dog-section', { id: wid(), page: 'home', part: at(why), el: at(why) + '|section-1' }),
  watermark.fromPreset('dog-card', { id: wid(), page: 'home', part: at(dogs), el: at(dogs) + '|div-3' }),
  watermark.fromPreset('cat-card', { id: wid(), page: 'home', part: at(cats), el: at(cats) + '|div-3' })
]);

const layout = { order: ['hero', 'services', 'about', 'testimonials', 'whyChoose', 'gallery', 'faq', 'blog', 'extraPages', 'hours', 'contact'], hidden: ['testimonials', 'whyChoose', 'gallery', 'blog', 'extraPages', 'hours'], items: [] };
layout.items = layout.order.concat(order.map(b => 'blk:' + b.id));

const info = db.prepare('INSERT INTO sites (user_id, slug, name, theme, sections, layout, seo_title, seo_description) VALUES (?, ?, ?, ?, ?, ?, ?, ?)')
  .run(owner.user_id, SLUG, NAME, JSON.stringify(theme), JSON.stringify(sections), JSON.stringify(layout), seoTitle, seoDesc);
db.prepare('INSERT INTO site_versions (site_id, theme, sections, layout, label) VALUES (?, ?, ?, ?, ?)')
  .run(info.lastInsertRowid, JSON.stringify(theme), JSON.stringify(sections), JSON.stringify(layout), 'First build (Imperial Pet Grooming, 2026-12-14 prompt)');
console.log(`Made "${NAME}" (site ${info.lastInsertRowid}). Open http://localhost:3000/sites/${info.lastInsertRowid}/edit`);
console.log(IMG_DIR ? `Photos from ${IMG_DIR}.` : 'No img folder found, so every photo is a labeled stand-in.');
if (IMG_DIR && missing.length) console.log(`Not found there (stand-ins used): ${missing.join(', ')}`);
