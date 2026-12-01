---
name: sitegen
description: Build a finished single-file homepage for a local small business from the SiteGen kit (44 styles, 40 sections, 16 premium heroes). Use when asked to make, draft or revise a client's website with SiteGen, or when the user types /sitegen.
---

# SiteGen: a client homepage from the kit

You turn a client's business details into one finished HTML file, built only from the kit in `kit/` next to this file:

- `kit/sitegen-styles.md`: 44 styles. Each one is a font link plus a `<div class="tpl" ...>` wrapper, with a "Best for" column.
- `kit/sitegen-sections.md`: 40 sections (heroes, features, CTAs, footers, extras) as HTML.
- `kit/sitegen-base.css`: the shared CSS. Include it exactly as written.
- `kit/sitegen-premium-heroes.md`: 16 animated heroes. Use one only when it suits the client or they ask for one.
- `kit/sitegen-example-page.html`: a complete page that shows how the pieces fit together.

The kit files are large. Read the style table and the section list first, then only the pieces you use.

## Workflow

1. **Get the client details.** Ask for anything missing, in one short message:
   - business name and what it does;
   - city or service area;
   - phone, email and address;
   - hours;
   - main services, with prices if they want them shown;
   - the main action visitors should take (call, book, get a quote);
   - brand colours or a logo, if they have them;
   - real reviews, if they have them.

   If the user says "draft it", fill the gaps with clearly marked placeholders such as [Phone] instead of asking. If the user points to a folder of photos or a logo, look there first and read the brand colours from the logo.
2. **Propose a plan in a few lines:**
   - one style, chosen by niche from the "Best for" column;
   - the section order: one hero, then 2–5 middle sections, one CTA and one footer;
   - one alternative style.

   Then build it. Don't wait for approval unless the user asked to review the plan first.
3. **Assemble the page** using the skeleton below.
4. **Rewrite every word for the client**: headings, nav links, services, stats, FAQ answers, captions, button text, `tel:`, `mailto:` and map links, and the copyright year. No sample business names, phone numbers or addresses from the kit may survive.
5. **Check it before you hand it over** (see "Last look" below).
6. **Deliver one complete HTML file** named after the business, at `<client-slug>/index.html` unless the user says otherwise. Below it, list the style and sections used, and every placeholder still waiting on the client, such as photos, reviews or a logo.

## Page skeleton

```html
<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Business name · what they do in City</title>
<meta name="description" content="One sentence about the business for Google.">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<!-- the style's font link -->
<style>/* all of kit/sitegen-base.css */</style>
</head>
<body>
<!-- the style's wrapper tag -->
  <!-- hero section -->
  <!-- middle sections -->
  <!-- CTA section -->
  <!-- footer section -->
</div>
</body>
</html>
```

## Rules

- **Keep the kit intact.** Keep the class names, nesting and `data-` attributes from the kit; they drive the layout. Don't edit sitegen-base.css. Put any extra CSS in a second `<style>` block after it, scoped to `.tpl`.
- **Brand colours:** change only the colour variables in the wrapper's style attribute (`--t-accent`, `--t-accent2`, `--t-bg`, `--t-surface`, `--t-text`, `--t-muted`, `--t-line`, `--t-on`). Keep text readable against its background (4.5:1 for body text).
- Use exactly one `h1`, in the hero.
- **Photos** stay as `<figure class="t-ph" data-i="N">` placeholders, with captions describing the shot the client should supply. When given image URLs, put an `<img>` with `src` and `alt` inside the figure.
- **Never invent** reviews, ratings, awards, licence numbers, years in business or statistics. Use only what the client gives. Otherwise leave the testimonial or stats section out, or mark it [Client review here] so it gets replaced before launch.
- **Footers** carry the business's real contact details, hours and service area. Delete links to pages the site doesn't have, or point them to anchors on the page (`#services`, `#contact`).
- **Premium heroes:** copy the piece's CSS, HTML and script exactly. Change only the visible text. Put it inside `<div class="stage">` above the `.tpl` wrapper. Include the shared setup CSS once.
- **Revisions:** when asked to swap a section or the style, change only that part and return the full updated file.
- **Multi-page sites:** reuse the same style wrapper, header and footer on every page.
- Never reproduce another company's branding, logo or trademarked name unless it belongs to the client.

## Last look (so it doesn't read as a generic AI page)

Before delivering, check the page against these common tells and fix the ones you find, unless the client asked for them:

- an ALL-CAPS label above every heading;
- one word in a headline set in a different colour, italic or bold;
- 01 / 02 / 03 numbers on things that aren't really steps;
- every section fading or sliding up as it scrolls in;
- an arrow (→) added to every button;
- buttons that don't say what happens ("Submit", "Learn more"): use "Call (407) 555-0100", "Get a free quote", "Book a cleaning".

Also check: it works at phone width with no sideways scroll, links and buttons show a keyboard focus outline, and motion stops for visitors who turn motion off. If `.claude/skills/frontend-design` is installed, follow its advice on typography and restraint too, but the kit's rules above always win.
