// Proof-and-offer blocks (Leo, 2026-11-29, batch 2 of the competitor layout research: coupons, job stories and
// guarantees are standard on local-business templates). Our own layouts. They run on the About Us field engine
// (aboutblocks.js merges these SPECS), so the editor fields, saving, the picker and the checks are shared.
//   offers     1 to 3 coupon cards with a dashed edge: the amount, what it covers, fine print and an end date; a card
//              hides itself after its end date; "Claim" goes to the quote form on the page (or the Contact page)
//   jobs       recent jobs: a photo (or a before and after pair), the town and the kind of job, then three short lines
//              for the problem, what was done and the result; the town links to its own page when it has one
//   guarantee  a round seal beside the promise in the owner's words, with fine print under it
// Nothing is made up: every offer, job and promise is one the owner typed. Markup in views/_blocks.ejs (the SPECS
// branch), CSS in public/sg-site.css (.sg-of-*, .sg-jb-*, .sg-gu-*).
const DATE = /^\d{4}-\d{2}-\d{2}$/;
const flat = (v, n) => String(v == null ? '' : v).replace(/[|\r\n]+/g, ' ').replace(/\s+/g, ' ').trim().slice(0, n);

const SPECS = {
  offers: {
    group: 'words', name: 'Offers and coupons',
    desc: 'One to three coupon cards with a dashed edge: the amount, what it covers, fine print and an end date, each with a Claim button',
    pic: 'T 16 4 28; k 3 12 17 24; k 22 12 17 24; k 41 12 17 24; T 6 16 10; t 6 22 11; b 6 29 10; T 25 16 10; t 25 22 11; b 25 29 10; T 44 16 10; t 44 22 11; b 44 29 10',
    hint: 'Type a heading above, e.g. Current offers. Only offers the business really gives. Type the end date as 2026-12-31: the card hides itself the day after. "Claim" goes to the quote form on this page (the page top with a quote form, or the contact form block), or to the Contact page.',
    fields: [
      { k: 'label', kind: 'line', max: 60, ph: 'Small line over the heading (optional)' },
      { k: 'text', kind: 'paras', max: 1, ph: 'A sentence under the heading (optional)' },
      { k: 'offer', kind: 'rows', grow: true, max: 3, label: 'Offer', cols: [{ k: 'amount', max: 24, ph: 'Amount, e.g. $50 off' }, { k: 'title', max: 60, ph: 'What it covers, e.g. Any water heater install' }, { k: 'terms', max: 160, ph: 'Fine print, e.g. One per household. Not with other offers.' }, { k: 'ends', max: 10, ph: 'Ends (optional), e.g. 2026-12-31' }] },
      { k: 'claim', kind: 'line', max: 30, ph: 'Words on the buttons (empty = Claim this offer)' },
      { k: 'color', kind: 'color', def: '#c2410c', label: 'Own color for the amounts, edges and buttons (unticked = burnt orange)' },
      { k: 'card', kind: 'color', def: '#ffffff', label: 'Own color for the coupons (unticked = white)' },
      { k: 'bg', kind: 'color', def: '#fff7ed', label: 'Own background color for the block (unticked = soft peach)' }
    ]
  },
  jobs: {
    group: 'photos', name: 'Recent jobs',
    desc: 'Job cards: a photo or a before and after pair, the town and the job, then the problem, what was done and the result',
    pic: 'T 4 4 24; p 4 11 16 13; p 22 11 16 13; p 40 11 16 13; t 4 27 12; t 4 31 14; t 22 27 12; t 22 31 14; t 40 27 12; t 40 31 14',
    hint: 'Type a heading above, e.g. Recent jobs around Kissimmee. One card per real job. Add a Before photo to show a before and after pair. When the town is one of your towns with its own page (Trust section), it links there. Three in a row on computers, one under another on phones.',
    fields: [
      { k: 'label', kind: 'line', max: 60, ph: 'Small line over the heading (optional)' },
      { k: 'text', kind: 'paras', max: 1, ph: 'A sentence under the heading (optional)' },
      { k: 'job', kind: 'rows', grow: true, nofill: true, max: 9, label: 'Job', cols: [{ k: 'photo', photo: true, ph: 'Photo (after): https://... or upload' }, { k: 'before', photo: true, ph: 'Before photo (optional)' }, { k: 'town', max: 40, ph: 'Town, e.g. St. Cloud' }, { k: 'kind', max: 60, ph: 'Job, e.g. Water heater replacement' }, { k: 'problem', max: 160, ph: 'The problem' }, { k: 'done', max: 160, ph: 'What we did' }, { k: 'result', max: 160, ph: 'The result' }] },
      { k: 'color', kind: 'color', def: '#1d4ed8', label: 'Own color for the towns and labels (unticked = blue)' },
      { k: 'card', kind: 'color', def: '#ffffff', label: 'Own color for the cards (unticked = white)' },
      { k: 'bg', kind: 'color', def: '#f3f6fb', label: 'Own background color for the block (unticked = pale blue-grey)' }
    ]
  },
  guarantee: {
    group: 'words', name: 'Guarantee seal',
    desc: 'A round seal beside your promise, in your own words, with the fine print under it',
    pic: 'o 15 20 11; T 32 11 22; t 32 17 22; t 32 21 18; t 32 27 20',
    sides: [['left', 'Seal on the left'], ['right', 'Seal on the right']],
    hint: 'Type the promise as the heading above, e.g. If it leaks again within a year, we fix it free. Only a promise the business really keeps, in its own words. The seal\'s big words are short, e.g. 1 YEAR or 100%.',
    fields: [
      { k: 'big', kind: 'line', max: 10, ph: 'Big words on the seal, e.g. 1 YEAR' },
      { k: 'small', kind: 'line', max: 40, ph: 'Small words round the seal, e.g. Workmanship guarantee' },
      { k: 'text', kind: 'paras', max: 2, ph: 'A sentence or two about the promise' },
      { k: 'fine', kind: 'line', max: 240, ph: 'Fine print (optional)' },
      { k: 'color', kind: 'color', def: '#15803d', label: 'Own color for the seal (unticked = green)' },
      { k: 'bg', kind: 'color', def: '#f2f8f3', label: 'Own background color for the block (unticked = pale green)' }
    ]
  }
};
Object.values(SPECS).forEach(s => { s.sides = s.sides || [['center', 'Centered']]; });

// Offers still running on this day ('YYYY-MM-DD'); a bad or empty end date never hides an offer
function liveOffers(list, today) {
  return (list || []).filter(o => o && (o.amount || o.title)).filter(o => !DATE.test(o.ends || '') || !DATE.test(today || '') || o.ends >= today);
}
// "Ends Dec 31, 2026"
function endsWords(ends) {
  if (!DATE.test(ends || '')) return '';
  const [y, m, d] = ends.split('-').map(Number);
  const M = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'][m - 1];
  return M && d >= 1 && d <= 31 ? `Ends ${M} ${d}, ${y}` : '';
}
// Where "Claim" goes: the quote form on the home page, else the first contact form block, else the Contact page
function claimHref(site, basePath) {
  const items = ((site && site.sections && site.sections.blocks) || {}).items || [];
  const home = items.filter(b => (b.page || 'home') === 'home');
  if (home.some(b => b.type === 'quotehero')) return '#quote';
  if (home.some(b => b.type === 'shapeform' || b.type === 'bookcall')) return '#form';
  return (basePath || '') + '/contact';
}
// The town's own page, when the Trust section has one with words for it
function townLink(areas, town, basePath) {
  const t = flat(town, 40).toLowerCase();
  const a = t && (areas || []).find(x => x && x.text && String(x.name || '').toLowerCase() === t);
  return a ? `${basePath || ''}/areas/${a.slug}` : '';
}

module.exports = { SPECS, liveOffers, endsWords, claimHref, townLink, flat };
