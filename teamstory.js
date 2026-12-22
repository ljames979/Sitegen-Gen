// Team story about block (Leo, 2026-12-20: an about & mission section with a serif heading, the company story on one
// side and a team group photo on the other, and a "Why us" row under it). Our own layout, drawn here from scratch:
// no code, photos or wording from the site that inspired it. It runs on the About Us field engine (aboutblocks.js
// merges these SPECS), so the editor fields, saving, the picker and the checks are shared.
//   aboutteam  centered serif heading and a line under it; a small logo tile, your story and a button on one side;
//              a rounded team photo with short tags over its lower edge on the other; a "Why us" title beside a
//              paragraph under both. Warm paper background and near-black ink by default, both editable.
// Nothing is made up: tags, story and the why row show only what the owner typed; an empty photo uses the site's own.
// Markup in views/_story-blocks.ejs, CSS in public/sg-site.css (.sg-tm-*).
const contrast = require('./contrast');

const SPECS = {
  aboutteam: {
    group: 'about', name: 'Team story with a why row',
    desc: 'A centered serif heading, your story beside a rounded team photo with tags on it, and a "Why us" row underneath',
    pic: 'T 18 3 24; t 22 7 16; k 5 12 5 5; t 5 19 19; t 5 22 19; t 5 25 17; t 5 28 18; p 28 12 27 19; b 31 27 7 2; b 40 27 7 2; T 5 35 10; t 29 35 24; t 29 38 20',
    photoLabel: 'Team photo (a wide group shot looks best; empty = your About photo)',
    sides: [['right', 'Story on the left, team photo on the right'], ['left', 'Team photo on the left, story on the right']],
    hint: 'Type the heading above: it shows in a serif type, centered. Words in [brackets] stay the same color. The tags sit over the bottom of the photo; keep them short. On phones the photo goes under the story and the why row stacks.',
    font: 'Newsreader:opsz,wght@6..72,400;6..72,500',
    fields: [
      { k: 'sub', kind: 'line', max: 160, ph: 'Line under the heading (optional), e.g. A family workshop with 20 years at the bench' },
      { k: 'mark', kind: 'rows', max: 1, nofill: true, label: 'Small logo in a tile over your story', cols: [{ k: 'photo', photo: true, ph: 'Logo or mark: https://... or upload (optional; empty = your site logo)' }] },
      { k: 'text', kind: 'paras', max: 4, ph: 'Your story: how you started, the problem you saw, what you built.' },
      { k: 'alt', kind: 'line', max: 160, ph: 'Describe the team photo for people using screen readers, e.g. Our eight groomers in the shop' },
      { k: 'chip', kind: 'rows', grow: true, max: 6, label: 'Tag on the photo', cols: [{ k: 'words', max: 60, ph: 'Short tag, only true facts, e.g. Family run since 2009' }] },
      { k: 'why', kind: 'line', max: 60, ph: 'Title of the row underneath, e.g. Why choose us?' },
      { k: 'whytext', kind: 'paras', max: 2, ph: 'A short paragraph beside it: what makes you different.' },
      { k: 'bg', kind: 'color', def: '#f8f4f0', label: 'Own background color for the block (unticked = warm paper)' },
      { k: 'ink', kind: 'color', def: '#070604', label: 'Own color for the words (unticked = near black)' },
      { k: 'tile', kind: 'color', def: '#f3dc6b', label: 'Own color for the logo tile (unticked = soft yellow)' },
      { k: 'logo', kind: 'toggle', label: 'Show the logo tile over the story' }
    ]
  }
};
Object.values(SPECS).forEach(s => { s.story = true; });

// the words' color: the owner's ink, unless it would be hard to read on the block's background
function ink(ab) {
  const bg = ab.bg || SPECS.aboutteam.fields.find(f => f.k === 'bg').def;
  const want = ab.ink || '#070604';
  return contrast.ratio(want, bg) >= 4.5 ? want : contrast.textOn(bg);
}

module.exports = { SPECS, ink };
