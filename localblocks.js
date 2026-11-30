// Menu, price list, area map and email list blocks (Leo, 2026-11-30, batch 3 of the competitor layout research:
// restaurant templates ship a tabbed menu with Order / Reserve / Gift buttons, salons and trades a price list where each
// row books, local templates a drawn map of the area served, and most a band to join an email list). Our own layouts.
// They run on the About Us field engine (aboutblocks.js merges these SPECS), so the editor fields, saving, the picker
// and the checks are shared.
//   menutabs   the menu in tabs (Starters, Mains, Drinks...), each dish with words, a price and a small tag; a strip of
//              Order online / Reserve a table / Gift cards buttons above it (only the links the owner typed)
//   pricelist  a price list; each row has a Book button that opens the booking page with that service chosen (or the
//              quote form with that service chosen, when the site has no online booking for it)
//   areamap    a drawn map of the area served: the home town in the middle and the other towns round it, linked to
//              their own pages. A drawing, not a real map, so no map service and nothing to load
//   emailband  a band to join the email list: the address goes to the Leads inbox (and the CRM webhook, when one is set)
// Nothing is made up: every dish, price, town and promise is one the owner typed (towns can come from the Trust section).
// Markup in views/_blocks.ejs (the SPECS branch), CSS in public/sg-site.css (.sg-mt-*, .sg-pl-*, .sg-am-*, .sg-eb-*).
const flat = (v, n) => String(v == null ? '' : v).replace(/[|\r\n]+/g, ' ').replace(/\s+/g, ' ').trim().slice(0, n);
const MAX_TOWNS = 12;

const SPECS = {
  menutabs: {
    group: 'words', name: 'Menu with tabs',
    desc: 'Your menu in tabs (starters, mains, drinks), each dish with a price, and Order online, Reserve a table and Gift card buttons above it',
    pic: 'T 20 3 20; b 9 9 12; b 24 9 12; b 39 9 12; wb 10 16 9; t 22 17 8; t 33 17 8; t 6 23 30; t 48 23 6; t 6 27 20; t 6 31 30; t 48 31 6; t 6 35 18',
    hint: 'Type a heading above, e.g. Our menu. One line per dish: the tab it goes under (e.g. Mains), the dish, a short line, the price and a small tag (e.g. Spicy or Vegan). Dishes with the same tab name share a tab. The Order, Reserve and Gift buttons only show when you type their links.',
    fields: [
      { k: 'label', kind: 'line', max: 60, ph: 'Small line over the heading (optional)' },
      { k: 'text', kind: 'paras', max: 1, ph: 'A sentence under the heading (optional)' },
      { k: 'order', kind: 'url', ph: 'Order online link (optional), e.g. https://order...' },
      { k: 'reserve', kind: 'url', ph: 'Reserve a table link (optional), e.g. https://...' },
      { k: 'gift', kind: 'url', ph: 'Gift cards link (optional), e.g. https://...' },
      { k: 'dish', kind: 'rows', grow: true, max: 60, label: 'Dish', cols: [{ k: 'tab', max: 30, ph: 'Tab, e.g. Mains' }, { k: 'name', max: 60, ph: 'Dish, e.g. Grilled snapper' }, { k: 'words', max: 160, ph: 'A short line (optional)' }, { k: 'price', max: 20, ph: 'Price, e.g. $18' }, { k: 'tag', max: 30, ph: 'Tag (optional), e.g. Spicy' }] },
      { k: 'note', kind: 'line', max: 200, ph: 'Small print under the menu (optional), e.g. Ask us about allergies' },
      { k: 'color', kind: 'color', def: '#b45309', label: 'Own color for the tabs, prices and buttons (unticked = warm amber)' },
      { k: 'card', kind: 'color', def: '#ffffff', label: 'Own color for the menu card (unticked = white)' },
      { k: 'bg', kind: 'color', def: '#fbf5ec', label: 'Own background color for the block (unticked = warm cream)' }
    ]
  },
  pricelist: {
    group: 'words', name: 'Price list you can book',
    desc: 'A price list where every row has a Book button that opens booking (or the quote form) with that service already chosen',
    pic: 'T 4 4 22; t 4 12 22; t 40 12 6; b 49 11 8; t 4 19 18; t 40 19 6; b 49 18 8; t 4 26 24; t 40 26 6; b 49 25 8; t 4 33 20; t 40 33 6; b 49 32 8',
    hint: 'Type a heading above, e.g. Prices. One line per service: the name, a short line, the price and how long it takes. When the name matches a service in Online booking, Book opens the booking page with it chosen; when it matches one of your Services, it opens the quote form with it chosen. Other rows show no button.',
    fields: [
      { k: 'label', kind: 'line', max: 60, ph: 'Small line over the heading (optional)' },
      { k: 'text', kind: 'paras', max: 1, ph: 'A sentence under the heading (optional)' },
      { k: 'row', kind: 'rows', grow: true, max: 30, label: 'Service', cols: [{ k: 'name', max: 60, ph: 'Service, e.g. Full groom' }, { k: 'words', max: 160, ph: 'A short line (optional)' }, { k: 'price', max: 24, ph: 'Price, e.g. From $65' }, { k: 'time', max: 24, ph: 'Time (optional), e.g. 90 min' }] },
      { k: 'book', kind: 'line', max: 24, ph: 'Words on the buttons (empty = Book)' },
      { k: 'note', kind: 'line', max: 200, ph: 'Small print (optional), e.g. Prices depend on size and coat' },
      { k: 'color', kind: 'color', def: '#7c3aed', label: 'Own color for the prices and buttons (unticked = violet)' },
      { k: 'card', kind: 'color', def: '#ffffff', label: 'Own color for the list card (unticked = white)' },
      { k: 'bg', kind: 'color', def: '#f6f3fc', label: 'Own background color for the block (unticked = pale lilac)' }
    ]
  },
  areamap: {
    group: 'words', name: 'Map of the area you serve',
    desc: 'A drawn map: your home town in the middle and the towns you serve round it, each linked to its own page, beside your words',
    pic: 'k 30 4 28 32; o 44 20 9; O 44 20 2; o 36 12 1; o 53 13 1; o 51 28 1; o 36 27 1; T 4 10 20; t 4 17 22; t 4 21 18; b 4 28 11',
    sides: [['right', 'Map on the right'], ['left', 'Map on the left']],
    hint: 'Type a heading above, e.g. Where we work. The towns come from the Trust section (switch on) and from the towns you add here; a town with its own page links there. It is a drawing, not a real map: the towns are placed round your home town, not at their real spots.',
    fields: [
      { k: 'label', kind: 'line', max: 60, ph: 'Small line over the heading (optional)' },
      { k: 'text', kind: 'paras', max: 2, ph: 'A sentence or two about where you work' },
      { k: 'base', kind: 'line', max: 40, ph: 'Home town in the middle (empty = your first town)' },
      { k: 'reach', kind: 'line', max: 60, ph: 'How far you go (optional, only if true), e.g. Within 25 miles' },
      { k: 'town', kind: 'rows', grow: true, max: MAX_TOWNS, label: 'Town', cols: [{ k: 'name', max: 40, ph: 'Town, e.g. St. Cloud' }] },
      { k: 'auto', kind: 'toggle', label: 'Also use the towns in the Trust section' },
      { k: 'color', kind: 'color', def: '#0e7490', label: 'Own color for the pins and roads (unticked = teal)' },
      { k: 'land', kind: 'color', def: '#e6f0ec', label: 'Own color for the land (unticked = soft green)' },
      { k: 'bg', kind: 'color', def: '#f7faf9', label: 'Own background color for the block (unticked = off-white)' }
    ]
  },
  emailband: {
    group: 'words', name: 'Join the email list',
    desc: 'A band with a short line and an email box to join your list; each address lands in your Leads inbox and your CRM',
    pic: 'n 0 8 60 24; T 5 14 20; t 5 20 18; k 30 15 17 7; b 48 15 8',
    hint: 'Type a heading above, e.g. Get our seasonal tips. Each address goes to your Leads inbox (Contact section: "Take messages" on) marked as an email list sign-up, and to your CRM when the CRM link is set. Only promise what you really send.',
    fields: [
      { k: 'label', kind: 'line', max: 60, ph: 'Small line over the heading (optional)' },
      { k: 'text', kind: 'paras', max: 1, ph: 'What they get, e.g. One email a month with offers and tips' },
      { k: 'short', kind: 'toggle', label: 'Ask for the email only (untick to also ask for a first name)' },
      { k: 'send', kind: 'line', max: 24, ph: 'Words on the button (empty = Join)' },
      { k: 'note', kind: 'line', max: 160, ph: 'Small line under the box (optional, only if true), e.g. Unsubscribe any time' },
      { k: 'band', kind: 'color', def: '#1e293b', label: 'Own color for the band (unticked = slate)' },
      { k: 'color', kind: 'color', def: '#facc15', label: 'Own color for the button (unticked = yellow)' }
    ]
  }
};
Object.values(SPECS).forEach(s => { s.sides = s.sides || [['center', 'Centered']]; });

// The menu's tabs in the order they first appear: [{ name, id, dishes }]
function menuTabs(dishes) {
  const tabs = [];
  (dishes || []).filter(d => d && d.name).forEach(d => {
    const name = flat(d.tab, 30) || 'Menu';
    let t = tabs.find(x => x.name.toLowerCase() === name.toLowerCase());
    if (!t) { t = { name, id: (name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || 'menu') + '-' + tabs.length, dishes: [] }; tabs.push(t); }
    t.dishes.push(d);
  });
  return tabs;
}

// Where each price list row's Book button goes: the booking page with the service chosen, else the quote form with the
// service chosen, else nowhere (no button)
function priceRows(site, rows, basePath) {
  const s = (site && site.sections) || {}, bp = basePath || '';
  const bk = s.booking && s.booking.enabled ? (s.booking.services || []).map(x => x && x.name).filter(Boolean) : [];
  const svc = ((s.services && s.services.items) || []).map(x => x && x.title).filter(Boolean);
  const same = (list, n) => list.find(x => String(x).toLowerCase() === String(n || '').toLowerCase());
  return (rows || []).filter(r => r && r.name).map(r => {
    const b = same(bk, r.name), q = !b && same(svc, r.name);
    return { ...r, href: b ? `${bp}/book?service=${encodeURIComponent(b)}` : q ? `${bp}/contact?service=${encodeURIComponent(q)}#contact` : '' };
  });
}

// The drawn map: the home town in the middle of a 600 x 420 drawing, the others spread round it on one or two rings
function areaMap(site, own, basePath, areas) {
  const o = own || {}, t = (site && site.sections && site.sections.trust) || {};
  const seen = new Set(), towns = [];
  const add = (n) => { const v = flat(n, 40), k = v.toLowerCase(); if (v && !seen.has(k) && towns.length < MAX_TOWNS + 1) { seen.add(k); towns.push(v); } };
  if (o.base) add(o.base);
  (o.town || []).forEach(r => add(r && r.name));
  if (o.auto !== false) (t.serviceAreas || []).forEach(add);
  if (!towns.length) return { base: null, towns: [] };
  const link = (n) => { const k = n.toLowerCase(), a = (areas || []).find(x => x && x.text && String(x.name || '').toLowerCase() === k); return a ? `${basePath || ''}/areas/${a.slug}` : ''; };
  const W = 600, H = 420, cx = W / 2, cy = H / 2, rest = towns.slice(1), n = rest.length, two = n > 6;
  const out = rest.map((name, i) => {
    const ring = two && i % 2 ? 1 : 0, a = -Math.PI / 2 + (i / Math.max(n, 1)) * Math.PI * 2 + (n % 2 ? 0 : Math.PI / n / 2);
    const rx = ring ? 240 : 165, ry = ring ? 170 : 120;
    const x = Math.round(cx + Math.cos(a) * rx), y = Math.round(cy + Math.sin(a) * ry);
    return { name, x, y, href: link(name), anchor: x < cx - 30 ? 'end' : x > cx + 30 ? 'start' : 'middle', below: y > cy };
  });
  return { base: { name: towns[0], x: cx, y: cy, href: link(towns[0]) }, towns: out, w: W, h: H };
}

module.exports = { SPECS, MAX_TOWNS, menuTabs, priceRows, areaMap, flat };
