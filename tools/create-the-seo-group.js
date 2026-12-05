// One-off (Leo, 2026-12-05): build The SEO Group (TSG) home page, a South Florida marketing agency, as a normal, fully
// editable SiteGen site from Leo's own spec. Every section is its own content block you can move, duplicate, hide or
// delete in the editor; every word, link, list row and photo slot is a field. Colors and fonts live in one place:
// Design > Theme colors and fonts (orange buttons, green checks, blue links and labels, Inter). The 4 numbers, the
// founder's story and the team come from the client. The two quote cards are [bracketed] placeholders until TSG
// sends real quotes; nothing else is made up.
//
// Run it once:  node tools/create-the-seo-group.js
// It makes a NEW site with the address "the-seo-group" and prints its editor address. Running it again changes nothing
// while a site with that address exists.
const db = require('../db');
const { defaultSections, defaultTheme } = require('../defaults');
const themeTokens = require('../themetokens');
const mixPage = require('../mixpage');
const siteKit = require('../sitekit');
const aboutBlocks = require('../aboutblocks');

const SLUG = 'the-seo-group', NAME = 'The SEO Group';
const PHONE = '1-305-419-0198', ADDRESS = '407 Lincoln Rd. Suite 12J, Miami Beach, FL 33139';
if (db.prepare('SELECT id FROM sites WHERE slug = ?').get(SLUG)) { console.log(`A site with the address "${SLUG}" already exists. Nothing changed.`); process.exit(0); }
const owner = db.prepare('SELECT id AS user_id FROM users ORDER BY id LIMIT 1').get();
if (!owner) { console.error('No SiteGen account found. Sign up in SiteGen first, then run this again.'); process.exit(1); }

// ---- theme: white pages, orange buttons with dark text, green checks, blue links and labels, Inter ----
const ORANGE = '#F1A531', ON_ORANGE = '#1A1206', GREEN = '#388219', BLUE = '#004AAD', INK = '#0B0A10', BODY = '#5F5A68', TINT = '#F7F8FA', LINE = '#E7E8EE';
const tokens = themeTokens.clean({
  on: true,
  name: 'The SEO Group',
  colors: [['orange', ORANGE], ['orange-text', '#A86A00'], ['green', GREEN], ['blue', BLUE], ['ink', INK], ['body', BODY], ['tint', TINT], ['line', LINE], ['white', '#FFFFFF']].map(([key, hex]) => ({ key, hex })),
  fonts: {
    display: { family: 'Inter', weights: '700;800', italic: false },
    accent: { family: 'Inter', weights: '600', italic: false },
    body: { family: 'Inter', weights: '400;500;600;700', italic: false }
  },
  text: { heading: INK, body: BODY, eyebrow: BLUE, eyebrowOnBlue: BLUE, eyebrowSize: 13, eyebrowSpacing: 0.09, surface: TINT, brandColor: 'blue' },
  buttons: {
    primary: { bg: ORANGE, text: ON_ORANGE, border: '', borderW: 0, hover: '#E39A22', padY: 14, padX: 26, lift: 1, weight: 700, shape: 'pill' },
    secondary: { bg: '#FFFFFF', text: BLUE, border: BLUE, borderW: 2, hover: '', padY: 14, padX: 26, lift: 1, weight: 700, shape: 'pill' },
    onDark: { bg: '#FFFFFF', text: BLUE, border: '', borderW: 0, hover: '', padY: 14, padX: 26, lift: 1, weight: 700, shape: 'pill' }
  },
  cards: {
    glass: { fill: 'rgba(247,248,250,0.85)', border: LINE, radius: 20, shadow: 'none' },
    square: { fill: '#FFFFFF', border: LINE, radius: 20, shadow: '0 10px 30px -18px rgba(11,10,16,0.3)' },
    rounded: { fill: '#FFFFFF', border: LINE, radius: 20, shadow: '0 10px 30px -18px rgba(11,10,16,0.3)' }
  },
  layout: { maxWidth: 1180, sidePad: 24, sectionPad: 96 }
});
const theme = {
  ...defaultTheme(), style: 'modern', homeLayout: 'mix', tokens, bgColor: '#FFFFFF', darkMode: 'off',
  header: '', glassNav: true, softShadows: true, hoverLift: true, motionStyle: 'subtle', corners: 'round', footerStyle: 'light'
};
Object.assign(theme, themeTokens.linked(theme));

// ---- blocks ----
const used = new Set();
const bid = () => { let id; do { id = 'b' + Math.random().toString(36).slice(2, 9).padEnd(7, '0'); } while (used.has(id) || !/^b[a-z0-9]{7}$/.test(id)); used.add(id); return id; };
const block = (type, o) => ({ id: bid(), type, heading: '', body: '', imageUrl: '', buttonText: '', buttonUrl: '', side: 'auto', bg: 'none', bgmix: '', bgink: '', gx: '', cardbg: '', cardgx: '', edge: 'none', place: 'top', page: 'home', pin: '', film: '', imgfx: '', height: '', ...o });
const spec = (type, o, body) => block(type, { ...o, body: aboutBlocks.cleanBody(type, body.filter(Boolean).join('\n')), side: aboutBlocks.cleanSide(type, o.side) });

// 1. Hero: free visibility check
const bHero = spec('agcheck', { heading: 'How easy is your business to [find?]' }, [
  'label: Free visibility check',
  "text: Enter your website and we'll show you where customers find you, where they slip away, and what one South Florida team can fix.",
  'field: yourbusiness.com',
  'go: Check my visibility →',
  'send: ~/contact?audit=1',
  'note: No cost, no pressure. A real person replies within one business day.',
  'link: Explore services | ~/#services',
  'link: Book the Content Studio | ~/#studio',
  'search: best bakery near me',
  'result: yourbusiness.com | Your Business · Fresh bakes daily in North Miami | ★★★★★ 4.9 (212 reviews) · Open now · Order online',
  'result: competitor-one.com | Another bakery | ★★★☆☆ 3.4 · Closes soon',
  'result: competitor-two.com | Yet another bakery | ★★★★☆ 4.0',
  'chip: Found on Google | blue',
  'chip: Chosen over competitors | green',
  'chip: Remembered next time | orange'
]);
// stats strip (client's own numbers)
const bStats = spec('agstats', {}, [
  'item: 15y | Website and SEO experience | Over 15 years helping businesses build an online presence. | blue',
  "item: 4x | Traffic increase | Our SEO work has grown clients' site traffic up to four times. | green",
  "item: 750k | Audience views | Combined views on content we've made for Facebook, Instagram, TikTok and YouTube. | orange",
  'item: 38% | Email open rate | Email campaigns that get opened and drive steady clicks. | blue'
]);
// 2. scrolling service words
const WORDS = ['SEO', 'Websites', 'Billboards', 'Paid Ads', 'Content', 'Social Media', 'Content Studio'];
const bWords = spec('agwords', { heading: 'Our services' }, [
  ...WORDS.map(w => `word: ${w}`),
  ...['Brand awareness', ...WORDS.slice().reverse()].map(w => `back: ${w}`)
]);
// 3. how we work
const bJourney = spec('agjourney', { heading: 'Every customer is a guest' }, [
  'label: How we work',
  "text: Digital Hospitality means every step from search to sale feels welcoming. Here's how we turn strangers into regulars.",
  'item: 01 | Get found. | Show up where your customers are already looking: on Google, on their feeds and on the drive home. | SEO · Paid ads · Billboards',
  "item: 02 | Make them welcome. | A fast, friendly website and a profile that answers questions before they're asked. | Websites · Content",
  'item: 03 | Get chosen. | Real photos, real reviews and a clear next step turn a visitor into a call, a booking or a sale. | Content Studio · Ads',
  'item: 04 | Keep them coming back. | Consistent social posts and fresh content keep you top of mind long after the first visit. | Social media · Monthly Content Day'
]);
// 4. services (light gray tint)
const svc = (icon, title, slug, words) => `item: ${icon} | ${title} | ${words} | /services#${slug} | ~/contact?service=${slug}`;
const bServices = spec('agservices', { heading: 'Everything you need to be seen', bg: 'tint' }, [
  'label: What we do',
  'all: All services → | /services',
  'learn: Learn more',
  'quote: Get a quote →',
  svc('search', 'SEO', 'seo', 'Show up when your customers search. We get your business found on Google and keep it there.'),
  svc('browser', 'Websites', 'websites', 'A fast, good-looking site built to turn visitors into calls, bookings and sales.'),
  svc('billboard', 'Billboards', 'billboards', 'Be seen around town. We plan, design and place billboard campaigns that people remember.'),
  svc('megaphone', 'Paid Ads', 'paid-ads', 'Google and Meta campaigns managed for leads and sales, not just clicks.'),
  svc('camera', 'Content', 'content', "Photo, video and written content that tells your story the way you'd tell it."),
  svc('heart', 'Social Media', 'social-media', 'Consistent, on-brand posting and community management so you stay top of mind.')
]);
// 5. meet the founder
const bFounder = spec('agfounder', { heading: 'Bringing your brand more visibility', side: 'left' }, [
  'slogan: Because you deserve to be seen.',
  'bold: Period.',
  'label: Meet the founder',
  "text: With over 15 years in web design, graphic design and SEO, and a Master's in Business with a specialty in Marketing, Christine brings a strategic approach to every project.",
  "text: TSG works on a satisfaction guarantee, because your success is the priority. You're not just hiring a service provider. You're gaining a partner who takes the time to understand your business and delivers real, measurable results.",
  'name: Christine Sanon-Jules',
  'role: Founder & CEO'
]);
// 6. content studio
const bStudio = spec('agstudio', { heading: 'Create. Shoot. Be Seen.', side: 'left', buttonText: 'Book the Studio', buttonUrl: '~/contact?service=studio-session' }, [
  'photo: | Photo: the studio set, lights and backdrop',
  'photo: | Photo: filming a reel',
  'photo: | Photo: the podcast corner',
  'label: TSG Content Studio',
  "text: TSG Content Studio is a ready-to-shoot space for business owners, creators and brands. Bring your ideas and leave with content you're proud to post.",
  'check: Brand and headshot photos', 'check: Product photography', 'check: Reels, TikToks and short video', 'check: Podcast and interview clips',
  'price: $150',
  'unit: per 3-hour session · 📍 North Miami area',
  'second: Make It Monthly | ~/contact?service=monthly-content-day'
]);
// 7. Featured Local
const bSeal = spec('agseal', { heading: 'Get your business in the spotlight', side: 'left', bg: 'tint', buttonText: 'Apply or nominate a business', buttonUrl: '~/contact?service=featured-local' }, [
  'top: Featured Local',
  'small: The SEO Group',
  'ring: THE SEO GROUP · RECOGNITION PROGRAM · SOUTH FLORIDA ·',
  'label: Featured Local™',
  "text: Featured Local™ is our recognition program for outstanding local businesses. We highlight three businesses a day across South Florida, and it's recognition, not traditional advertising.",
  'check: A billboard highlight in the area you serve', 'check: A commercial feature', 'check: Social media visibility and a dedicated reel',
  'check: An official Featured Local™ digital seal for your website and socials', 'check: Proof-of-feature assets from your spotlight',
  'price: $199',
  'badge: Founding rate · limited spots'
]);
// 8. results: placeholders until TSG sends real quotes
const bQuotes = spec('agquotes', { heading: "Businesses we've helped be seen" }, [
  'label: Results',
  'item: [Client review here] A real client quote goes here once TSG sends it. | [Client name] | [Business]',
  'item: [Client review here] A real client quote goes here once TSG sends it. | [Client name] | [Business]',
  'more: See case studies → | /case-studies'
]);
// 9. My TSG portal (light gray tint)
const bPortal = spec('agportal', { heading: 'Your whole project in one place', side: 'right', bg: 'tint' }, [
  'label: My TSG',
  "text: Every client gets My TSG, a private portal with live project status, approvals and files. You can always see what we're doing and what's next.",
  'check: Live project status', 'check: Approve work in one click', 'check: Share files and messages', 'check: Billing you can see',
  'app: My TSG', 'hello: Welcome back',
  'row: Website redesign | On track | green',
  'row: Homepage design | Needs approval | orange',
  'row: Monthly SEO report | Ready | blue',
  'bar: Progress | 72'
]);
// 10. team
const bTeam = spec('agteam', { heading: 'The people behind your visibility' }, [
  'label: The team',
  'item: Christine Sanon-Jules | Founder & CEO',
  'item: Geoffrey Sanon-Jules | Director of Sales',
  'item: Fiona Usher | Director of Advertising & Marketing, West Coast',
  'item: Maurice Rabsatt | Director of Advertising & Marketing, East Coast'
]);
// 11. FAQ
const bFaq = spec('agfaq', { heading: 'Good to know', bg: 'tint' }, [
  'label: Questions',
  'text: Still wondering about something? Call',
  'item: What is Digital Hospitality? | It\'s how we work: every step a customer takes with your business, from searching to buying to coming back, should feel as welcoming as walking through your front door. We fix the steps that lose people.',
  'item: Do I have to sign up for everything? | No. Start with the one service you need most. Most clients add more once they see results, and everything is billed monthly on one invoice.',
  'item: Where is the TSG Content Studio? | In the North Miami area. Sessions are $150 for 3 hours, and we share the exact address once your session is confirmed.',
  'item: What is a customer journey audit? | We look at how a new customer finds you, what they see and where they drop off, then send you the fixes that matter most. Ask for one through our contact form.',
  'item: How fast will I hear back? | Within one business day. Tell us a little about your business and the right person on our team will reach out.'
]);
// 12. final call to action
const bCta = spec('agcta', { heading: 'Your all-in-one branding essentials', buttonText: 'Audit my customer journey', buttonUrl: '~/contact?audit=1' }, [
  'label: You deserve to win from day one',
  "text: Tell us about your business and we'll show you where customers are slipping away, and how to welcome them back. Success ain't nothing for the SEOG's!",
  'second: Start the conversation | ~/contact'
]);

const home = [bHero, bStats, bWords, bJourney, bServices, bFounder, bStudio, bSeal, bQuotes, bPortal, bTeam, bFaq, bCta];
const anchors = new Map([[bServices, 'services'], [bStudio, 'studio'], [bSeal, 'featured-local'], [bQuotes, 'results'], [bPortal, 'my-tsg'], [bTeam, 'team'], [bFaq, 'faq']]);
const sections = defaultSections();
sections.blocks.items = home;
theme.mix = mixPage.clean(home.map((b) => ({ k: 'blk', f: 'own', v: b.id, ...(anchors.has(b) ? { a: anchors.get(b) } : {}) })));

sections.services.items = [];
sections.whyChoose.items = [];
sections.about.body = '';
sections.faq.items = [];
sections.contact.heading = 'Contact';
Object.assign(sections.hero, { headline: 'How easy is your business to find?', subheadline: 'One South Florida team for SEO, websites, billboards, paid ads, content and social media.', ctaText: 'Get in touch', ctaLink: '/contact' });
Object.assign(sections.contact, {
  phone: PHONE, email: '', address: ADDRESS, footerHours: false, acceptSubmissions: true,
  form: {
    mode: 'custom', title: 'Tell us about your business', intro: 'A real person replies within one business day.', submitText: 'Send',
    fields: [
      { label: 'Your name', type: 'name', required: true },
      { label: 'Business name', type: 'text', required: false },
      { label: 'Your website', type: 'text', required: false },
      { label: 'Phone', type: 'phone', required: false },
      { label: 'Email', type: 'email', required: true },
      { label: 'How can we help?', type: 'message', required: false }
    ]
  }
});
sections.trust.serviceAreas = ['Miami Beach', 'Miami', 'North Miami', 'Fort Lauderdale', 'South Florida'];
sections.meta = { ...sections.meta, businessType: 'marketing agency', city: 'Miami Beach' };
const seoTitle = 'The SEO Group | SEO, Websites, Billboards & Ads in South Florida';
const seoDesc = 'One South Florida team for SEO, websites, billboards, paid ads, content and social media, with our own content studio. Get a free visibility check.';
sections.seo.title = seoTitle; sections.seo.description = seoDesc;
sections.kit = siteKit.clean({ button: { text: 'Get in touch', url: '~/contact', newTab: false }, phoneMenu: true });

const layout = {
  order: ['hero', 'services', 'whyChoose', 'about', 'faq', 'contact', 'testimonials', 'gallery', 'blog', 'extraPages', 'hours'],
  hidden: ['services', 'whyChoose', 'about', 'faq', 'testimonials', 'gallery', 'blog', 'extraPages', 'hours'],
  items: []
};
layout.items = layout.order.concat(home.map(b => 'blk:' + b.id));

const info = db.prepare('INSERT INTO sites (user_id, slug, name, theme, sections, layout, seo_title, seo_description) VALUES (?, ?, ?, ?, ?, ?, ?, ?)')
  .run(owner.user_id, SLUG, NAME, JSON.stringify(theme), JSON.stringify(sections), JSON.stringify(layout), seoTitle, seoDesc);
db.prepare('INSERT INTO site_versions (site_id, theme, sections, layout, label) VALUES (?, ?, ?, ?, ?)')
  .run(info.lastInsertRowid, JSON.stringify(theme), JSON.stringify(sections), JSON.stringify(layout), 'First build (The SEO Group)');
console.log(`Made "${NAME}" (site ${info.lastInsertRowid}). Open http://localhost:3000/sites/${info.lastInsertRowid}/edit`);
