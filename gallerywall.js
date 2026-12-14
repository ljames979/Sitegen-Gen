// "Gallery wall" hero block (Leo's photo of a bright gallery, 2026-12-14: "create a hero block out of this ... the
// center picture should allow for video to be uploaded and looped"). A white gallery room with a skylight, framed
// works on the side walls and visitors on a bench; the big framed picture in the middle is a slot for the owner's
// video (a silent loop) or photo. The room is Leo's photo with the big canvas cut out
// (public/blocks/gallerywall/room*.webp); the couple on the bench stays in front of the slot, so a video plays
// behind their heads like it hangs on the wall. With nothing in the slot the room's own painting shows (painting.webp).
// The owner's words sit on the left or right wall on a wide screen, or under the room (always on phones).
// Nothing is made up: words, label and button only show when the owner types them.
// Markup in views/_blocks.ejs, CSS in public/sg-site.css (.sg-gw-*), the reel's pause button in public/sg-fx.js.
// The editor writes the block's body as lines (the owner never types this):
//   label: Now showing                 (optional small line over the heading)
//   text: A sentence or two            (up to 2 paragraphs)
//   poster: /uploads/still.jpg         (optional still picture shown before the video plays and to visitors who
//                                       turn motion off; empty = the video's first frame)
//   fit: whole                         (show the whole video on dark; empty = fill the frame, trimming the edges)
// side: where the words go: left | right | below
// The block's photo box is the slot (an .mp4/.webm video or a photo), its heading and button the words' heading and
// button.
const content = require('./library/content');
const { videoInfo } = require('./video');
const heroCard = require('./herocard');

const BASE = '/blocks/gallerywall/';
const ROOM = { src: BASE + 'room.webp', small: BASE + 'room-1280.webp', painting: BASE + 'painting.webp', w: 1920, h: 1072 };
const MAX_TEXT = 2;
const SIDES = [['left', 'Words on the left wall'], ['right', 'Words on the right wall'], ['below', 'Words under the room']];
const PIC = /^(https?:\/\/|\/)[^\s"'<>]+$/i;
const flat = (v, n) => String(v || '').replace(/[|\r\n]+/g, ' ').replace(/\s+/g, ' ').trim().slice(0, n);
// a still picture link: a web or site address that is not a video
const pic = (v) => { const u = String(v || '').trim(); return u.length <= 500 && PIC.test(u) && !videoInfo(u) ? u : ''; };

function parse(v) {
  const out = { label: '', text: [], poster: '', fit: '' };
  String(v || '').split('\n').forEach(l => {
    const m = /^(label|text|poster|fit):\s?(.*)$/.exec(l.trim());
    if (!m) return;
    if (m[1] === 'label') out.label = flat(m[2], 60);
    else if (m[1] === 'text') { const t = flat(m[2], 500); if (t && out.text.length < MAX_TEXT) out.text.push(t); }
    else if (m[1] === 'poster') out.poster = pic(m[2]);
    else if (m[1] === 'fit') out.fit = m[2].trim() === 'whole' ? 'whole' : '';
  });
  return out;
}
function cleanBody(v) {
  const p = parse(v);
  return [].concat(p.label ? [`label: ${p.label}`] : [], p.text.map(t => `text: ${t}`), p.poster ? [`poster: ${p.poster}`] : [],
    p.fit ? [`fit: ${p.fit}`] : []).join('\n');
}
const cleanSide = (v) => (SIDES.some(s => s[0] === v) ? v : 'left');

function view(site, blk) {
  const b = blk || {}, own = parse(b.body);
  const m = heroCard.media(b.imageUrl);   // a video file plays as a silent loop; YouTube/Vimeo can't, so the painting shows
  const video = m && m.kind === 'video';
  return {
    room: ROOM,
    headingHtml: content.hlHtml(b.heading || ''),
    label: own.label, text: own.text,
    side: cleanSide(b.side),
    fit: own.fit,
    // the slot: the owner's video or photo, or the room's own painting
    slot: m ? { kind: m.kind, src: video && !own.poster ? m.src + '#t=0.1' : m.src, poster: video ? own.poster : '' } : { kind: 'img', src: ROOM.painting, poster: '' },
    own: !!m,
    button: b.buttonText && b.buttonUrl ? { text: b.buttonText, url: b.buttonUrl } : null
  };
}

module.exports = { parse, cleanBody, cleanSide, view, SIDES, MAX_TEXT, ROOM };
