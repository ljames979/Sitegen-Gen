# SiteGen styles (44)

Each style is a font link plus the opening `<div class="tpl" ...>` wrapper tag. The wrapper's inline CSS variables (`--t-*`) and data attributes are the whole style: put every section of the page inside this one wrapper. To match a client's brand, change only the colour variables (`--t-accent`, `--t-accent2`, `--t-bg`, `--t-surface`, `--t-text`, `--t-muted`, `--t-line`, `--t-on`) in the wrapper.

## Quick index

| id | Name | Mode | Best for |
|---|---|---|---|
| meridian | Meridian | Light | Wealth & finance |
| slate | Slate | Light | Software & SaaS |
| linen | Linen | Light | Consulting & advisory |
| polar | Polar | Light | Healthcare |
| graphite | Graphite | Dark | Architecture & design |
| harbor-blue | Harbor Blue | Light | Insurance |
| onyx | Onyx | Dark | SaaS & analytics |
| sandstone | Sandstone | Light | Interior design |
| clarity | Clarity | Light | Staffing & HR |
| fieldstone | Fieldstone | Dark | Property management |
| atrium | Atrium | Light | Senior living & care |
| monolith | Monolith | Light | Corporate law & finance |
| y2k-chrome | Y2K Chrome | Light | Phone & tech repair |
| picnic-table | Picnic Table | Light | BBQ & catering |
| topo-trail | Topo Trail | Light | Tours & outdoors |
| cover-story | Cover Story | Light | Real estate |
| blueprint | Blueprint | Dark | HVAC & trades |
| bubblegum-pop | Bubblegum Pop | Light | Party rentals |
| arcade-after-dark | Arcade After Dark | Dark | Entertainment & bars |
| barber-pole | Barber Pole | Dark | Barbershop |
| botanical-press | Botanical Press | Light | Florist & gifts |
| concrete | Concrete | Light | Auto repair |
| starfield | Starfield | Dark | Solar & energy |
| comic-book | Comic Book | Light | Pest control & services |
| sunset-motel | Sunset Motel | Light | Vacation rentals |
| signal-yellow | Signal Yellow | Light | Moving & hauling |
| swiss-grid | Swiss Grid | Light | Construction |
| tidepool | Tidepool | Light | Kids & lessons |
| riso-press | Riso Press | Light | Print & promo |
| clinic-white | Clinic White | Light | Dental & medical |
| gilded-room | Gilded Room | Dark | Events & venues |
| neon-taqueria | Neon Taqueria | Dark | Food truck |
| terminal | Terminal | Dark | Web & software |
| midnight-marina | Midnight Marina | Dark | Charters & outdoors |
| obsidian-counsel | Obsidian Counsel | Dark | Law firm |
| aurora-glass | Aurora Glass | Dark | Med spa & beauty |
| harbor-light | Harbor Light | Light | Home care |
| citrus-grove | Citrus Grove | Light | Insurance |
| paper-ledger | Paper Ledger | Light | Professional services |
| sunday-market | Sunday Market | Light | Food & café |
| night-shift | Night Shift | Dark | IT services |
| ember-studio | Ember Studio | Dark | Fitness |
| velvet-hour | Velvet Hour | Dark | Salon & spa |
| deep-canopy | Deep Canopy | Dark | Home services |

## Meridian (`meridian`)
Light · Best for: Wealth & finance

Quiet authority: deep navy, a refined serif with italics, hairline rules and a live portfolio chart.

Font link:
```html
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Newsreader:ital,wght@0,400;0,500;0,600;1,400;1,500&family=Instrument+Sans:wght@400;500;600;700&display=swap">
```
Wrapper:
```html
<div class="tpl" data-emph="italic" data-nav="pill" style="--t-script:'Newsreader', Georgia, serif;--t-stk:#B7C7DE;--t-stk-ink:#0F1D33;--t-stamp:#16325C;--t-hi:#16325C;--t-accent3:#B7C7DE;--t-bw:1px;--t-cshadow:none;--t-bshadow:none;--t-bborder:transparent;--t-ghost:color-mix(in srgb, #0F1D33 24%, transparent);--t-bg:#FFFFFF;--t-surface:#F5F7FA;--t-text:#0F1D33;--t-muted:#5A6679;--t-accent:#16325C;--t-accent2:#B7C7DE;--t-line:#E3E8EF;--t-on:#FFFFFF;--t-mark:#B7C7DE;--t-display:'Newsreader', Georgia, serif;--t-body:'Instrument Sans', system-ui, sans-serif;--t-mono:'Instrument Sans', system-ui, sans-serif;--t-dw:500;--t-dls:-0.025em;--t-dtt:none;--t-h1s:72px;--t-h2s:52px;--t-r:10px;--t-br:999px;--t-shadow:0 26px 60px -28px color-mix(in srgb, #0F1D33 35%, transparent);color-scheme:light">
```

## Slate (`slate`)
Light · Best for: Software & SaaS

Crisp product marketing: monochrome slate, one electric blue, a fine grid, customer logos and a live product chart.

Font link:
```html
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Geist:wght@400;500;600;700&family=Geist+Mono:wght@400;500&display=swap">
```
Wrapper:
```html
<div class="tpl" data-emph="color" data-nav="pill" style="--t-script:'Geist', system-ui, sans-serif;--t-stk:#93B4F7;--t-stk-ink:#0B1220;--t-stamp:#2563EB;--t-hi:#2563EB;--t-accent3:#93B4F7;--t-bw:1px;--t-cshadow:none;--t-bshadow:none;--t-bborder:transparent;--t-ghost:color-mix(in srgb, #0B1220 24%, transparent);--t-bg:#FFFFFF;--t-surface:#F8FAFC;--t-text:#0B1220;--t-muted:#556074;--t-accent:#2563EB;--t-accent2:#93B4F7;--t-line:#E5E9F0;--t-on:#FFFFFF;--t-mark:#93B4F7;--t-display:'Geist', system-ui, sans-serif;--t-body:'Geist', system-ui, sans-serif;--t-mono:'Geist Mono', ui-monospace, monospace;--t-dw:600;--t-dls:-0.045em;--t-dtt:none;--t-h1s:72px;--t-h2s:50px;--t-r:12px;--t-br:10px;--t-shadow:0 26px 60px -28px color-mix(in srgb, #0B1220 35%, transparent);color-scheme:light">
```

## Linen (`linen`)
Light · Best for: Consulting & advisory

Understated and editorial: warm paper white, forest green, a classic serif with italics and generous whitespace.

Font link:
```html
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Source+Serif+4:ital,wght@0,400;0,600;1,400&family=Schibsted+Grotesk:wght@400;500;600;700&display=swap">
```
Wrapper:
```html
<div class="tpl" data-emph="italic" style="--t-script:'Source Serif 4', Georgia, serif;--t-stk:#A9BFA9;--t-stk-ink:#1A1F1C;--t-stamp:#234B3A;--t-hi:#234B3A;--t-accent3:#A9BFA9;--t-bw:1px;--t-cshadow:none;--t-bshadow:none;--t-bborder:transparent;--t-ghost:color-mix(in srgb, #1A1F1C 24%, transparent);--t-bg:#F7F6F2;--t-surface:#FFFFFF;--t-text:#1A1F1C;--t-muted:#5E655F;--t-accent:#234B3A;--t-accent2:#A9BFA9;--t-line:#E3E1DA;--t-on:#FFFFFF;--t-mark:#A9BFA9;--t-display:'Source Serif 4', Georgia, serif;--t-body:'Schibsted Grotesk', system-ui, sans-serif;--t-mono:'Schibsted Grotesk', system-ui, sans-serif;--t-dw:400;--t-dls:-0.025em;--t-dtt:none;--t-h1s:72px;--t-h2s:52px;--t-r:4px;--t-br:4px;--t-shadow:0 26px 60px -28px color-mix(in srgb, #1A1F1C 35%, transparent);color-scheme:light">
```

## Polar (`polar`)
Light · Best for: Healthcare

Calm clinical clarity: ice white, teal, a friendly geometric sans and a live wait-time card up front.

Font link:
```html
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap">
```
Wrapper:
```html
<div class="tpl" data-emph="color" data-nav="pill" style="--t-script:'Plus Jakarta Sans', system-ui, sans-serif;--t-stk:#9DDCE1;--t-stk-ink:#0D2A33;--t-stamp:#0A7C86;--t-hi:#0A7C86;--t-accent3:#DDF2F4;--t-bw:1px;--t-cshadow:none;--t-bshadow:none;--t-bborder:transparent;--t-ghost:color-mix(in srgb, #0D2A33 24%, transparent);--t-bg:#F7FBFC;--t-surface:#FFFFFF;--t-text:#0D2A33;--t-muted:#557079;--t-accent:#0A7C86;--t-accent2:#9DDCE1;--t-line:#DDEBEE;--t-on:#FFFFFF;--t-mark:#9DDCE1;--t-display:'Plus Jakarta Sans', system-ui, sans-serif;--t-body:'Plus Jakarta Sans', system-ui, sans-serif;--t-mono:'Plus Jakarta Sans', system-ui, sans-serif;--t-dw:700;--t-dls:-0.04em;--t-dtt:none;--t-h1s:66px;--t-h2s:46px;--t-r:18px;--t-br:999px;--t-shadow:0 26px 60px -28px color-mix(in srgb, #0D2A33 35%, transparent);color-scheme:light">
```

## Graphite (`graphite`)
Dark · Best for: Architecture & design

Gallery-dark and minimal: graphite and warm white, a masthead studio name and a four-column hairline grid.

Font link:
```html
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Onest:wght@300;400;500;600;700&display=swap">
```
Wrapper:
```html
<div class="tpl" data-emph="underline" style="--t-script:'Onest', system-ui, sans-serif;--t-stk:#B79F7A;--t-stk-ink:#EDEBE6;--t-stamp:#EDEBE6;--t-hi:#EDEBE6;--t-accent3:#B79F7A;--t-bw:1px;--t-cshadow:none;--t-bshadow:none;--t-bborder:transparent;--t-ghost:color-mix(in srgb, #EDEBE6 24%, transparent);--t-bg:#111214;--t-surface:#1A1B1E;--t-text:#EDEBE6;--t-muted:#9A9893;--t-accent:#EDEBE6;--t-accent2:#B79F7A;--t-line:#2A2B2F;--t-on:#111214;--t-mark:#B79F7A;--t-display:'Onest', system-ui, sans-serif;--t-body:'Onest', system-ui, sans-serif;--t-mono:'Onest', system-ui, sans-serif;--t-dw:500;--t-dls:-0.05em;--t-dtt:none;--t-h1s:64px;--t-h2s:48px;--t-r:2px;--t-br:2px;--t-shadow:0 30px 80px -24px rgba(0,0,0,.65);color-scheme:dark">
```

## Harbor Blue (`harbor-blue`)
Light · Best for: Insurance

Confident and trustworthy: royal blue with warm amber, a rounded modern sans and carrier logos front and center.

Font link:
```html
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Lexend:wght@400;500;600;700&display=swap">
```
Wrapper:
```html
<div class="tpl" data-emph="mark" data-nav="pill" style="--t-script:'Lexend', system-ui, sans-serif;--t-stk:#FFB020;--t-stk-ink:#0D1B3E;--t-stamp:#0B5FFF;--t-hi:#0B5FFF;--t-accent3:#DCE7FF;--t-bw:1px;--t-cshadow:none;--t-bshadow:none;--t-bborder:transparent;--t-ghost:color-mix(in srgb, #0D1B3E 24%, transparent);--t-bg:#FFFFFF;--t-surface:#F4F7FD;--t-text:#0D1B3E;--t-muted:#556181;--t-accent:#0B5FFF;--t-accent2:#FFB020;--t-line:#E2E8F4;--t-on:#FFFFFF;--t-mark:#FFD27A;--t-display:'Lexend', system-ui, sans-serif;--t-body:'Lexend', system-ui, sans-serif;--t-mono:'Lexend', system-ui, sans-serif;--t-dw:600;--t-dls:-0.04em;--t-dtt:none;--t-h1s:64px;--t-h2s:46px;--t-r:16px;--t-br:12px;--t-shadow:0 26px 60px -28px color-mix(in srgb, #0D1B3E 35%, transparent);color-scheme:light">
```

## Onyx (`onyx`)
Dark · Best for: SaaS & analytics

Premium dark product site: soft blue glow, a clean modern grotesk, customer logos and a live metrics chart.

Font link:
```html
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Wix+Madefor+Display:wght@400;500;600;700;800&family=Wix+Madefor+Text:wght@400;500;600;700&display=swap">
```
Wrapper:
```html
<div class="tpl" data-emph="gradient" data-nav="pill" style="--t-script:'Wix Madefor Display', system-ui, sans-serif;--t-stk:#22D3EE;--t-stk-ink:#F1F3F9;--t-stamp:#4F8BFF;--t-hi:#4F8BFF;--t-accent3:#22D3EE;--t-bw:1px;--t-cshadow:none;--t-bshadow:none;--t-bborder:transparent;--t-ghost:color-mix(in srgb, #F1F3F9 24%, transparent);--t-bg:#08090D;--t-surface:#11131A;--t-text:#F1F3F9;--t-muted:#8E95A8;--t-accent:#4F8BFF;--t-accent2:#22D3EE;--t-line:#1F2330;--t-on:#FFFFFF;--t-mark:#22D3EE;--t-display:'Wix Madefor Display', system-ui, sans-serif;--t-body:'Wix Madefor Text', system-ui, sans-serif;--t-mono:'Wix Madefor Text', system-ui, sans-serif;--t-dw:700;--t-dls:-0.045em;--t-dtt:none;--t-h1s:68px;--t-h2s:48px;--t-r:14px;--t-br:999px;--t-shadow:0 30px 80px -24px rgba(0,0,0,.65);color-scheme:dark">
```

## Sandstone (`sandstone`)
Light · Best for: Interior design

Refined and warm: stone neutrals, walnut brown, an elegant Garamond with italics and a priced package menu.

Font link:
```html
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=EB+Garamond:ital,wght@0,400;0,500;1,400;1,500&family=Instrument+Sans:wght@400;500;600;700&display=swap">
```
Wrapper:
```html
<div class="tpl" data-emph="italic" style="--t-script:'EB Garamond', Garamond, Georgia, serif;--t-stk:#C9B79C;--t-stk-ink:#2A2420;--t-stamp:#6B4F3A;--t-hi:#6B4F3A;--t-accent3:#C9B79C;--t-bw:1px;--t-cshadow:none;--t-bshadow:none;--t-bborder:transparent;--t-ghost:color-mix(in srgb, #2A2420 24%, transparent);--t-bg:#F4F2EE;--t-surface:#FFFFFF;--t-text:#2A2420;--t-muted:#6F665E;--t-accent:#6B4F3A;--t-accent2:#C9B79C;--t-line:#E3DED6;--t-on:#FFFFFF;--t-mark:#C9B79C;--t-display:'EB Garamond', Garamond, Georgia, serif;--t-body:'Instrument Sans', system-ui, sans-serif;--t-mono:'Instrument Sans', system-ui, sans-serif;--t-dw:500;--t-dls:-0.02em;--t-dtt:none;--t-h1s:76px;--t-h2s:56px;--t-r:4px;--t-br:999px;--t-shadow:0 26px 60px -28px color-mix(in srgb, #2A2420 35%, transparent);color-scheme:light">
```

## Clarity (`clarity`)
Light · Best for: Staffing & HR

Bright and efficient: crisp white, signal orange and sea blue, a confident display sans and a four-step process.

Font link:
```html
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Red+Hat+Display:wght@400;500;600;700;800&family=Red+Hat+Text:wght@400;500;700&display=swap">
```
Wrapper:
```html
<div class="tpl" data-emph="color" data-nav="pill" style="--t-script:'Red Hat Display', system-ui, sans-serif;--t-stk:#2E86AB;--t-stk-ink:#121826;--t-stamp:#E4572E;--t-hi:#E4572E;--t-accent3:#FFE3D9;--t-bw:1px;--t-cshadow:none;--t-bshadow:none;--t-bborder:transparent;--t-ghost:color-mix(in srgb, #121826 24%, transparent);--t-bg:#FFFFFF;--t-surface:#F6F8FA;--t-text:#121826;--t-muted:#586174;--t-accent:#E4572E;--t-accent2:#2E86AB;--t-line:#E6E9EE;--t-on:#FFFFFF;--t-mark:#2E86AB;--t-display:'Red Hat Display', system-ui, sans-serif;--t-body:'Red Hat Text', system-ui, sans-serif;--t-mono:'Red Hat Text', system-ui, sans-serif;--t-dw:700;--t-dls:-0.04em;--t-dtt:none;--t-h1s:68px;--t-h2s:48px;--t-r:14px;--t-br:999px;--t-shadow:0 26px 60px -28px color-mix(in srgb, #121826 35%, transparent);color-scheme:light">
```

## Fieldstone (`fieldstone`)
Dark · Best for: Property management

Grounded and steady: deep evergreen, soft cream type, a clean grotesk and a rent-collection dashboard.

Font link:
```html
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Spline+Sans:wght@400;500;600;700&display=swap">
```
Wrapper:
```html
<div class="tpl" data-emph="color" data-nav="pill" style="--t-script:'Spline Sans', system-ui, sans-serif;--t-stk:#6FA287;--t-stk-ink:#EEF2EA;--t-stamp:#E9D8A6;--t-hi:#E9D8A6;--t-accent3:#6FA287;--t-bw:1px;--t-cshadow:none;--t-bshadow:none;--t-bborder:transparent;--t-ghost:color-mix(in srgb, #EEF2EA 24%, transparent);--t-bg:#0F1F1A;--t-surface:#162B24;--t-text:#EEF2EA;--t-muted:#9DB0A5;--t-accent:#E9D8A6;--t-accent2:#6FA287;--t-line:#23392F;--t-on:#0F1F1A;--t-mark:#6FA287;--t-display:'Spline Sans', system-ui, sans-serif;--t-body:'Spline Sans', system-ui, sans-serif;--t-mono:'Spline Sans', system-ui, sans-serif;--t-dw:600;--t-dls:-0.04em;--t-dtt:none;--t-h1s:66px;--t-h2s:48px;--t-r:12px;--t-br:10px;--t-shadow:0 30px 80px -24px rgba(0,0,0,.65);color-scheme:dark">
```

## Atrium (`atrium`)
Light · Best for: Senior living & care

Warm and reassuring: soft daylight, slate blue with honey, a gentle serif with italics and a tour-booking card.

Font link:
```html
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Literata:ital,wght@0,400;0,500;0,600;1,400;1,500&family=Rethink+Sans:wght@400;500;600;700&display=swap">
```
Wrapper:
```html
<div class="tpl" data-emph="italic" style="--t-script:'Literata', Georgia, serif;--t-stk:#F0C987;--t-stk-ink:#1E2A36;--t-stamp:#2F5D8A;--t-hi:#F0C987;--t-accent3:#E8EFF6;--t-bw:1px;--t-cshadow:none;--t-bshadow:none;--t-bborder:transparent;--t-ghost:color-mix(in srgb, #1E2A36 24%, transparent);--t-bg:#FAFAF7;--t-surface:#FFFFFF;--t-text:#1E2A36;--t-muted:#5F6B78;--t-accent:#2F5D8A;--t-accent2:#F0C987;--t-line:#E4E7EA;--t-on:#FFFFFF;--t-mark:#F0C987;--t-display:'Literata', Georgia, serif;--t-body:'Rethink Sans', system-ui, sans-serif;--t-mono:'Rethink Sans', system-ui, sans-serif;--t-dw:500;--t-dls:-0.025em;--t-dtt:none;--t-h1s:66px;--t-h2s:48px;--t-r:18px;--t-br:999px;--t-shadow:0 26px 60px -28px color-mix(in srgb, #1E2A36 35%, transparent);color-scheme:light">
```

## Monolith (`monolith`)
Light · Best for: Corporate law & finance

Black on white, nothing extra: a strict grotesk, an oversized poster headline, hairlines and a giant underlined closer.

Font link:
```html
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Familjen+Grotesk:wght@400;500;600;700&display=swap">
```
Wrapper:
```html
<div class="tpl" data-emph="underline" style="--t-script:'Familjen Grotesk', 'Helvetica Neue', Arial, sans-serif;--t-stk:#BDBDBA;--t-stk-ink:#0B0B0B;--t-stamp:#0B0B0B;--t-hi:#0B0B0B;--t-accent3:#BDBDBA;--t-bw:1px;--t-cshadow:none;--t-bshadow:none;--t-bborder:transparent;--t-ghost:color-mix(in srgb, #0B0B0B 24%, transparent);--t-bg:#FFFFFF;--t-surface:#F5F5F4;--t-text:#0B0B0B;--t-muted:#5C5C5A;--t-accent:#0B0B0B;--t-accent2:#BDBDBA;--t-line:#E4E4E2;--t-on:#FFFFFF;--t-mark:#BDBDBA;--t-display:'Familjen Grotesk', 'Helvetica Neue', Arial, sans-serif;--t-body:'Familjen Grotesk', 'Helvetica Neue', Arial, sans-serif;--t-mono:'Familjen Grotesk', Arial, sans-serif;--t-dw:600;--t-dls:-0.05em;--t-dtt:none;--t-h1s:76px;--t-h2s:54px;--t-r:0px;--t-br:0;--t-shadow:0 26px 60px -28px color-mix(in srgb, #0B0B0B 35%, transparent);color-scheme:light">
```

## Y2K Chrome (`y2k-chrome`)
Light · Best for: Phone & tech repair

Millennium bug energy: liquid-chrome lettering, lilac and hot pink, retro app windows and a ticker tape.

Font link:
```html
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Michroma&family=Chakra+Petch:wght@400;500;600;700&display=swap">
```
Wrapper:
```html
<div class="tpl" data-emph="chrome" style="--t-script:'Michroma', 'Eurostile', system-ui, sans-serif;--t-stk:#2FE0FF;--t-stk-ink:#1D1638;--t-stamp:#FF3FCF;--t-hi:#FF3FCF;--t-accent3:#C8FF4F;--t-bw:1.5px;--t-cshadow:none;--t-bshadow:none;--t-bborder:transparent;--t-ghost:color-mix(in srgb, #1D1638 24%, transparent);--t-bg:#EEE8FC;--t-surface:#FFFFFF;--t-text:#1D1638;--t-muted:#5E5780;--t-accent:#FF3FCF;--t-accent2:#2FE0FF;--t-line:#D7CEF3;--t-on:#FFFFFF;--t-mark:#2FE0FF;--t-display:'Michroma', 'Eurostile', system-ui, sans-serif;--t-body:'Chakra Petch', system-ui, sans-serif;--t-mono:'Chakra Petch', ui-monospace, monospace;--t-dw:400;--t-dls:-0.02em;--t-dtt:none;--t-h1s:54px;--t-h2s:38px;--t-r:18px;--t-br:999px;--t-shadow:0 26px 60px -28px color-mix(in srgb, #1D1638 35%, transparent);color-scheme:light">
```

## Picnic Table (`picnic-table`)
Light · Best for: BBQ & catering

Red gingham, wild-west wood type, a greasy-fingers receipt and a tilted ticker of everything on the pit.

Font link:
```html
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Rye&family=Cabin:wght@400;500;600;700&display=swap">
```
Wrapper:
```html
<div class="tpl" data-emph="sticker" style="--t-script:'Rye', 'Rockwell', Georgia, serif;--t-stk:#F2C14E;--t-stk-ink:#2B1A12;--t-stamp:#C8262E;--t-hi:#C8262E;--t-accent3:#2E6B3A;--t-bw:1px;--t-cshadow:none;--t-bshadow:none;--t-bborder:transparent;--t-ghost:color-mix(in srgb, #2B1A12 24%, transparent);--t-bg:#FFFFFF;--t-surface:#FFF7EF;--t-text:#2B1A12;--t-muted:#6E5446;--t-accent:#C8262E;--t-accent2:#F2C14E;--t-line:#EFD9C9;--t-on:#FFFFFF;--t-mark:#F2C14E;--t-display:'Rye', 'Rockwell', Georgia, serif;--t-body:'Cabin', system-ui, sans-serif;--t-mono:ui-monospace, 'Courier New', monospace;--t-dw:400;--t-dls:0;--t-dtt:none;--t-h1s:64px;--t-h2s:46px;--t-r:12px;--t-br:999px;--t-shadow:0 26px 60px -28px color-mix(in srgb, #2B1A12 35%, transparent);color-scheme:light">
```

## Topo Trail (`topo-trail`)
Light · Best for: Tours & outdoors

Topographic contour lines, sage and rust, a tear-off trip ticket and a passport-stamp headline.

Font link:
```html
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Chivo:wght@400;700;900&family=Chivo+Mono:wght@400;500&display=swap">
```
Wrapper:
```html
<div class="tpl" data-emph="stamp" style="--t-script:'Chivo', system-ui, sans-serif;--t-stk:#6E8B5E;--t-stk-ink:#1F2A1E;--t-stamp:#C2552D;--t-hi:#C2552D;--t-accent3:#E7B75F;--t-bw:1px;--t-cshadow:none;--t-bshadow:none;--t-bborder:transparent;--t-ghost:color-mix(in srgb, #1F2A1E 24%, transparent);--t-bg:#EDF1E8;--t-surface:#FFFFFF;--t-text:#1F2A1E;--t-muted:#596655;--t-accent:#C2552D;--t-accent2:#6E8B5E;--t-line:#D5DCCE;--t-on:#FFFFFF;--t-mark:#6E8B5E;--t-display:'Chivo', system-ui, sans-serif;--t-body:'Chivo', system-ui, sans-serif;--t-mono:'Chivo Mono', ui-monospace, monospace;--t-dw:900;--t-dls:-0.035em;--t-dtt:none;--t-h1s:68px;--t-h2s:48px;--t-r:14px;--t-br:12px;--t-shadow:0 26px 60px -28px color-mix(in srgb, #1F2A1E 35%, transparent);color-scheme:light">
```

## Cover Story (`cover-story`)
Light · Best for: Real estate

A glossy magazine cover: giant masthead, issue line, a taped-on listing polaroid and handwritten script.

Font link:
```html
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Gloock&family=Public+Sans:wght@400;500;600;700&family=Pinyon+Script&display=swap">
```
Wrapper:
```html
<div class="tpl" data-emph="script" style="--t-script:'Pinyon Script', 'Snell Roundhand', cursive;--t-stk:#D8B26E;--t-stk-ink:#121212;--t-stamp:#1C4D45;--t-hi:#1C4D45;--t-accent3:#D8B26E;--t-bw:1px;--t-cshadow:none;--t-bshadow:none;--t-bborder:transparent;--t-ghost:color-mix(in srgb, #121212 24%, transparent);--t-bg:#FAF9F6;--t-surface:#FFFFFF;--t-text:#121212;--t-muted:#5D5A54;--t-accent:#1C4D45;--t-accent2:#D8B26E;--t-line:#E2DFD8;--t-on:#FFFFFF;--t-mark:#D8B26E;--t-display:'Gloock', 'Didot', Georgia, serif;--t-body:'Public Sans', system-ui, sans-serif;--t-mono:'Public Sans', system-ui, sans-serif;--t-dw:400;--t-dls:-0.02em;--t-dtt:none;--t-h1s:62px;--t-h2s:48px;--t-r:2px;--t-br:999px;--t-shadow:0 26px 60px -28px color-mix(in srgb, #121212 35%, transparent);color-scheme:light">
```

## Blueprint (`blueprint`)
Dark · Best for: HVAC & trades

Engineering drawing: cyanotype blue, drafting grid, compass circles, condensed caps and a yellow stamp.

Font link:
```html
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Saira+Condensed:wght@500;700;800&family=Red+Hat+Text:wght@400;500;700&family=Red+Hat+Mono:wght@400;500&display=swap">
```
Wrapper:
```html
<div class="tpl" data-emph="stamp" style="--t-script:'Saira Condensed', 'Arial Narrow', sans-serif;--t-stk:#FFC93C;--t-stk-ink:#EAF2FF;--t-stamp:#FFC93C;--t-hi:#FFFFFF;--t-accent3:#FFC93C;--t-bw:1px;--t-cshadow:none;--t-bshadow:none;--t-bborder:transparent;--t-ghost:color-mix(in srgb, #EAF2FF 24%, transparent);--t-bg:#0B2A57;--t-surface:#0F3368;--t-text:#EAF2FF;--t-muted:#9DB6DB;--t-accent:#FFFFFF;--t-accent2:#FFC93C;--t-line:#2A4E86;--t-on:#0B2A57;--t-mark:#FFC93C;--t-display:'Saira Condensed', 'Arial Narrow', sans-serif;--t-body:'Red Hat Text', system-ui, sans-serif;--t-mono:'Red Hat Mono', ui-monospace, monospace;--t-dw:800;--t-dls:-0.01em;--t-dtt:uppercase;--t-h1s:90px;--t-h2s:62px;--t-r:4px;--t-br:4px;--t-shadow:0 30px 80px -24px rgba(0,0,0,.65);color-scheme:dark">
```

## Bubblegum Pop (`bubblegum-pop`)
Light · Best for: Party rentals

Memphis-style party: confetti, cartoon outlines, sticker headlines, speech bubbles and a scattered card collage.

Font link:
```html
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Lilita+One&family=Quicksand:wght@400;500;600;700&display=swap">
```
Wrapper:
```html
<div class="tpl" data-emph="sticker" data-float="bubble" style="--t-script:'Lilita One', 'Arial Rounded MT Bold', system-ui, sans-serif;--t-stk:#FFD23F;--t-stk-ink:#2A1B4D;--t-stamp:#FF4F9A;--t-hi:#FF4F9A;--t-accent3:#2EC4B6;--t-bw:2px;--t-cshadow:5px 5px 0 #2A1B4D;--t-bshadow:3px 3px 0 #2A1B4D;--t-bborder:#2A1B4D;--t-ghost:#2A1B4D;--t-bg:#FFF3FA;--t-surface:#FFFFFF;--t-text:#2A1B4D;--t-muted:#6A5B8A;--t-accent:#FF4F9A;--t-accent2:#FFD23F;--t-line:#2A1B4D;--t-on:#FFFFFF;--t-mark:#FFD23F;--t-display:'Lilita One', 'Arial Rounded MT Bold', system-ui, sans-serif;--t-body:'Quicksand', system-ui, sans-serif;--t-mono:'Quicksand', system-ui, sans-serif;--t-dw:400;--t-dls:0;--t-dtt:none;--t-h1s:76px;--t-h2s:54px;--t-r:22px;--t-br:999px;--t-shadow:8px 8px 0 #2A1B4D;color-scheme:light">
```

## Arcade After Dark (`arcade-after-dark`)
Dark · Best for: Entertainment & bars

Synthwave: a striped sunset, a neon grid floor, a high-score window and a giant GAME ON closer.

Font link:
```html
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Audiowide&family=Exo+2:wght@400;500;600;700&display=swap">
```
Wrapper:
```html
<div class="tpl" data-emph="gradient" style="--t-script:'Audiowide', system-ui, sans-serif;--t-stk:#FFB23E;--t-stk-ink:#F5EEFF;--t-stamp:#FF2E88;--t-hi:#FF2E88;--t-accent3:#2DE2E6;--t-bw:1px;--t-cshadow:none;--t-bshadow:none;--t-bborder:transparent;--t-ghost:color-mix(in srgb, #F5EEFF 24%, transparent);--t-bg:#120726;--t-surface:#1E0E3B;--t-text:#F5EEFF;--t-muted:#B3A0D6;--t-accent:#FF2E88;--t-accent2:#FFB23E;--t-line:#36215F;--t-on:#FFFFFF;--t-mark:#FFB23E;--t-display:'Audiowide', system-ui, sans-serif;--t-body:'Exo 2', system-ui, sans-serif;--t-mono:'Exo 2', ui-monospace, monospace;--t-dw:400;--t-dls:0.01em;--t-dtt:none;--t-h1s:68px;--t-h2s:48px;--t-r:12px;--t-br:999px;--t-shadow:0 30px 80px -24px rgba(0,0,0,.65);color-scheme:dark">
```

## Barber Pole (`barber-pole`)
Dark · Best for: Barbershop

Old-school shop: a striped pole, slab-serif signage, a printed service ticket and a dotted-leader price menu.

Font link:
```html
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Alfa+Slab+One&family=Roboto+Condensed:wght@400;500;700&display=swap">
```
Wrapper:
```html
<div class="tpl" data-emph="stamp" style="--t-script:'Alfa Slab One', 'Rockwell', Georgia, serif;--t-stk:#2F5DA8;--t-stk-ink:#F4EFE6;--t-stamp:#D7263D;--t-hi:#D7263D;--t-accent3:#F4EFE6;--t-bw:1px;--t-cshadow:none;--t-bshadow:none;--t-bborder:transparent;--t-ghost:color-mix(in srgb, #F4EFE6 24%, transparent);--t-bg:#15171C;--t-surface:#1E2128;--t-text:#F4EFE6;--t-muted:#A7A196;--t-accent:#D7263D;--t-accent2:#2F5DA8;--t-line:#2E323B;--t-on:#FFFFFF;--t-mark:#2F5DA8;--t-display:'Alfa Slab One', 'Rockwell', Georgia, serif;--t-body:'Roboto Condensed', 'Arial Narrow', sans-serif;--t-mono:'Roboto Condensed', ui-monospace, monospace;--t-dw:400;--t-dls:0;--t-dtt:none;--t-h1s:70px;--t-h2s:50px;--t-r:6px;--t-br:4px;--t-shadow:0 30px 80px -24px rgba(0,0,0,.65);color-scheme:dark">
```

## Botanical Press (`botanical-press`)
Light · Best for: Florist & gifts

Pressed-flower stationery: line-drawn leaves, dusty rose, a carved-stone serif and flowing calligraphy.

Font link:
```html
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Marcellus&family=Albert+Sans:wght@400;500;600&family=Pinyon+Script&display=swap">
```
Wrapper:
```html
<div class="tpl" data-emph="script" style="--t-script:'Pinyon Script', 'Snell Roundhand', cursive;--t-stk:#7F9A6A;--t-stk-ink:#24301F;--t-stamp:#B4566A;--t-hi:#B4566A;--t-accent3:#E8C9A0;--t-bw:1px;--t-cshadow:none;--t-bshadow:none;--t-bborder:transparent;--t-ghost:color-mix(in srgb, #24301F 24%, transparent);--t-bg:#F3F6EF;--t-surface:#FFFFFF;--t-text:#24301F;--t-muted:#62705B;--t-accent:#B4566A;--t-accent2:#7F9A6A;--t-line:#DAE2D1;--t-on:#FFFFFF;--t-mark:#7F9A6A;--t-display:'Marcellus', 'Trajan Pro', Georgia, serif;--t-body:'Albert Sans', system-ui, sans-serif;--t-mono:'Albert Sans', system-ui, sans-serif;--t-dw:400;--t-dls:0.005em;--t-dtt:none;--t-h1s:68px;--t-h2s:48px;--t-r:20px;--t-br:999px;--t-shadow:0 26px 60px -28px color-mix(in srgb, #24301F 35%, transparent);color-scheme:light">
```

## Concrete (`concrete`)
Light · Best for: Auto repair

Raw shop floor: gritty concrete texture, safety orange, hazard-tape highlights and towering condensed caps.

Font link:
```html
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Big+Shoulders+Display:wght@700;800;900&family=Public+Sans:wght@400;500;600;700&family=Chivo+Mono:wght@400;500&display=swap">
```
Wrapper:
```html
<div class="tpl" data-emph="tape" style="--t-script:'Big Shoulders Display', 'Arial Narrow', Impact, sans-serif;--t-stk:#FFD400;--t-stk-ink:#141414;--t-stamp:#FF5F15;--t-hi:#FF5F15;--t-accent3:#FFD400;--t-bw:1px;--t-cshadow:none;--t-bshadow:none;--t-bborder:transparent;--t-ghost:color-mix(in srgb, #141414 24%, transparent);--t-bg:#D9D8D4;--t-surface:#EDECE9;--t-text:#141414;--t-muted:#4A4946;--t-accent:#FF5F15;--t-accent2:#FFD400;--t-line:#B7B6B1;--t-on:#141414;--t-mark:#FFD400;--t-display:'Big Shoulders Display', 'Arial Narrow', Impact, sans-serif;--t-body:'Public Sans', system-ui, sans-serif;--t-mono:'Chivo Mono', ui-monospace, monospace;--t-dw:900;--t-dls:0;--t-dtt:uppercase;--t-h1s:84px;--t-h2s:66px;--t-r:2px;--t-br:2px;--t-shadow:0 26px 60px -28px color-mix(in srgb, #141414 35%, transparent);color-scheme:light">
```

## Starfield (`starfield`)
Dark · Best for: Solar & energy

Deep space: scattered stars, a rising golden planet, wide spacey type and a live app on a phone.

Font link:
```html
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Krona+One&family=Manrope:wght@400;500;600;700&display=swap">
```
Wrapper:
```html
<div class="tpl" data-emph="gradient" style="--t-script:'Krona One', system-ui, sans-serif;--t-stk:#FF6B3D;--t-stk-ink:#EEF0FF;--t-stamp:#FFB547;--t-hi:#FFB547;--t-accent3:#6C8BFF;--t-bw:1px;--t-cshadow:none;--t-bshadow:none;--t-bborder:transparent;--t-ghost:color-mix(in srgb, #EEF0FF 24%, transparent);--t-bg:#05060F;--t-surface:#0E1124;--t-text:#EEF0FF;--t-muted:#9AA0C4;--t-accent:#FFB547;--t-accent2:#FF6B3D;--t-line:#1E2340;--t-on:#05060F;--t-mark:#FF6B3D;--t-display:'Krona One', system-ui, sans-serif;--t-body:'Manrope', system-ui, sans-serif;--t-mono:'Manrope', system-ui, sans-serif;--t-dw:400;--t-dls:-0.02em;--t-dtt:none;--t-h1s:56px;--t-h2s:40px;--t-r:20px;--t-br:999px;--t-shadow:0 30px 80px -24px rgba(0,0,0,.65);color-scheme:dark">
```

## Comic Book (`comic-book`)
Light · Best for: Pest control & services

Sunday funnies: halftone dots, ink outlines, a speech-bubble callout, sticker headlines and a KA-POW closer.

Font link:
```html
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Bangers&family=Comic+Neue:wght@400;700&display=swap">
```
Wrapper:
```html
<div class="tpl" data-emph="sticker" data-float="bubble" style="--t-script:'Bangers', Impact, sans-serif;--t-stk:#2B7BE8;--t-stk-ink:#FFFFFF;--t-stamp:#E8322B;--t-hi:#E8322B;--t-accent3:#FFD43B;--t-bw:3px;--t-cshadow:6px 6px 0 #141414;--t-bshadow:4px 4px 0 #141414;--t-bborder:#141414;--t-ghost:#141414;--t-bg:#FFF3C4;--t-surface:#FFFFFF;--t-text:#141414;--t-muted:#3F3A2A;--t-accent:#E8322B;--t-accent2:#2B7BE8;--t-line:#141414;--t-on:#FFFFFF;--t-mark:#2B7BE8;--t-display:'Bangers', Impact, sans-serif;--t-body:'Comic Neue', 'Comic Sans MS', system-ui, sans-serif;--t-mono:'Comic Neue', system-ui, sans-serif;--t-dw:400;--t-dls:0.025em;--t-dtt:none;--t-h1s:84px;--t-h2s:60px;--t-r:14px;--t-br:12px;--t-shadow:8px 8px 0 #141414;color-scheme:light">
```

## Sunset Motel (`sunset-motel`)
Light · Best for: Vacation rentals

1970s roadside motel: chunky script, sunburst rays and burnt orange with mustard. Pure vacation energy.

Font link:
```html
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Shrikhand&family=Nunito+Sans:wght@400;600;700;800&display=swap">
```
Wrapper:
```html
<div class="tpl" data-emph="outline" style="--t-script:'Shrikhand', 'Cooper Black', Georgia, serif;--t-stk:#F0A532;--t-stk-ink:#3B1E13;--t-stamp:#DF5228;--t-hi:#DF5228;--t-accent3:#1E8C86;--t-bw:1px;--t-cshadow:none;--t-bshadow:none;--t-bborder:transparent;--t-ghost:color-mix(in srgb, #3B1E13 24%, transparent);--t-bg:#FCE7CF;--t-surface:#FFF6EC;--t-text:#3B1E13;--t-muted:#7D5541;--t-accent:#DF5228;--t-accent2:#F0A532;--t-line:#EDCBA8;--t-on:#FFF6EC;--t-mark:#F0A532;--t-display:'Shrikhand', 'Cooper Black', Georgia, serif;--t-body:'Nunito Sans', system-ui, sans-serif;--t-mono:'Nunito Sans', system-ui, sans-serif;--t-dw:400;--t-dls:0;--t-dtt:none;--t-h1s:76px;--t-h2s:50px;--t-r:20px;--t-br:999px;--t-shadow:0 26px 60px -28px color-mix(in srgb, #3B1E13 35%, transparent);color-scheme:light">
```

## Signal Yellow (`signal-yellow`)
Light · Best for: Moving & hauling

Neo-brutalist: hazard yellow, thick black outlines and hard offset shadows. Impossible to scroll past.

Font link:
```html
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Archivo+Black&family=Archivo:wght@400;500;600;700&display=swap">
```
Wrapper:
```html
<div class="tpl" data-emph="box" style="--t-script:'Archivo Black', 'Arial Black', sans-serif;--t-stk:#FF6A47;--t-stk-ink:#111111;--t-stamp:#111111;--t-hi:#111111;--t-accent3:#FF6A47;--t-bw:2.5px;--t-cshadow:6px 6px 0 #111111;--t-bshadow:4px 4px 0 #111111;--t-bborder:#111111;--t-ghost:#111111;--t-bg:#FFE84A;--t-surface:#FFFFFF;--t-text:#111111;--t-muted:#3E3B2C;--t-accent:#111111;--t-accent2:#FF6A47;--t-line:#111111;--t-on:#FFE84A;--t-mark:#FF6A47;--t-display:'Archivo Black', 'Arial Black', sans-serif;--t-body:'Archivo', system-ui, sans-serif;--t-mono:'Archivo', system-ui, sans-serif;--t-dw:400;--t-dls:-0.025em;--t-dtt:none;--t-h1s:70px;--t-h2s:50px;--t-r:10px;--t-br:10px;--t-shadow:8px 8px 0 #111111;color-scheme:light">
```

## Swiss Grid (`swiss-grid`)
Light · Best for: Construction

International typographic style: massive tight grotesk, signal red, a visible 12-column grid. Blueprint precise.

Font link:
```html
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Hanken+Grotesk:wght@400;500;600;700;800&display=swap">
```
Wrapper:
```html
<div class="tpl" data-emph="color" style="--t-script:'Hanken Grotesk', 'Helvetica Neue', Arial, sans-serif;--t-stk:#0A0A0A;--t-stk-ink:#0A0A0A;--t-stamp:#E1251B;--t-hi:#E1251B;--t-accent3:#0A0A0A;--t-bw:1px;--t-cshadow:none;--t-bshadow:none;--t-bborder:transparent;--t-ghost:color-mix(in srgb, #0A0A0A 24%, transparent);--t-bg:#FFFFFF;--t-surface:#F2F2EF;--t-text:#0A0A0A;--t-muted:#5B5B57;--t-accent:#E1251B;--t-accent2:#0A0A0A;--t-line:#DEDEDA;--t-on:#FFFFFF;--t-mark:#0A0A0A;--t-display:'Hanken Grotesk', 'Helvetica Neue', Arial, sans-serif;--t-body:'Hanken Grotesk', 'Helvetica Neue', Arial, sans-serif;--t-mono:'Hanken Grotesk', Arial, sans-serif;--t-dw:800;--t-dls:-0.05em;--t-dtt:none;--t-h1s:80px;--t-h2s:56px;--t-r:0px;--t-br:0;--t-shadow:0 26px 60px -28px color-mix(in srgb, #0A0A0A 35%, transparent);color-scheme:light">
```

## Tidepool (`tidepool`)
Light · Best for: Kids & lessons

Bubbly and soft: rounded type, floating rings, aqua with coral and a wavy underline. Made for parents.

Font link:
```html
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Fredoka:wght@400;500;600;700&family=Nunito:wght@400;600;700&display=swap">
```
Wrapper:
```html
<div class="tpl" data-emph="squiggle" style="--t-script:'Fredoka', 'Nunito', system-ui, sans-serif;--t-stk:#FF7A6B;--t-stk-ink:#0B394A;--t-stamp:#0A91B3;--t-hi:#0A91B3;--t-accent3:#FFD166;--t-bw:1px;--t-cshadow:none;--t-bshadow:none;--t-bborder:transparent;--t-ghost:color-mix(in srgb, #0B394A 24%, transparent);--t-bg:#EEF9FC;--t-surface:#FFFFFF;--t-text:#0B394A;--t-muted:#4D7280;--t-accent:#0A91B3;--t-accent2:#FF7A6B;--t-line:#CBE8F0;--t-on:#FFFFFF;--t-mark:#FF7A6B;--t-display:'Fredoka', 'Nunito', system-ui, sans-serif;--t-body:'Nunito', system-ui, sans-serif;--t-mono:'Nunito', system-ui, sans-serif;--t-dw:600;--t-dls:-0.015em;--t-dtt:none;--t-h1s:74px;--t-h2s:50px;--t-r:28px;--t-br:999px;--t-shadow:0 26px 60px -28px color-mix(in srgb, #0B394A 35%, transparent);color-scheme:light">
```

## Riso Press (`riso-press`)
Light · Best for: Print & promo

Risograph zine: fluorescent pink over blue ink, paper grain and misregistered type. Made to look printed.

Font link:
```html
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Unbounded:wght@400;600;800&family=Karla:wght@400;500;700&family=Space+Mono:wght@400;700&display=swap">
```
Wrapper:
```html
<div class="tpl" data-emph="riso" style="--t-script:'Unbounded', system-ui, sans-serif;--t-stk:#3755E8;--t-stk-ink:#1C1A4A;--t-stamp:#FF3D8B;--t-hi:#FF3D8B;--t-accent3:#FFD23F;--t-bw:1px;--t-cshadow:none;--t-bshadow:none;--t-bborder:transparent;--t-ghost:color-mix(in srgb, #1C1A4A 24%, transparent);--t-bg:#F6F2F7;--t-surface:#FFFFFF;--t-text:#1C1A4A;--t-muted:#5B5780;--t-accent:#FF3D8B;--t-accent2:#3755E8;--t-line:#E1DAEA;--t-on:#FFFFFF;--t-mark:#3755E8;--t-display:'Unbounded', system-ui, sans-serif;--t-body:'Karla', system-ui, sans-serif;--t-mono:'Space Mono', ui-monospace, monospace;--t-dw:800;--t-dls:-0.035em;--t-dtt:none;--t-h1s:60px;--t-h2s:44px;--t-r:8px;--t-br:8px;--t-shadow:0 26px 60px -28px color-mix(in srgb, #1C1A4A 35%, transparent);color-scheme:light">
```

## Clinic White (`clinic-white`)
Light · Best for: Dental & medical

Airy and clean: soft blue-mint mesh glow, a crisp geometric face and gentle gradients. Calm and modern.

Font link:
```html
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Sora:wght@400;600;700&family=Source+Sans+3:wght@400;600;700&display=swap">
```
Wrapper:
```html
<div class="tpl" data-emph="gradient" style="--t-script:'Sora', system-ui, sans-serif;--t-stk:#3FCFAE;--t-stk-ink:#10304A;--t-stamp:#1769E0;--t-hi:#1769E0;--t-accent3:#BFE1FF;--t-bw:1px;--t-cshadow:none;--t-bshadow:none;--t-bborder:transparent;--t-ghost:color-mix(in srgb, #10304A 24%, transparent);--t-bg:#F6FAFC;--t-surface:#FFFFFF;--t-text:#10304A;--t-muted:#566F86;--t-accent:#1769E0;--t-accent2:#3FCFAE;--t-line:#DCE8F1;--t-on:#FFFFFF;--t-mark:#3FCFAE;--t-display:'Sora', system-ui, sans-serif;--t-body:'Source Sans 3', system-ui, sans-serif;--t-mono:'Source Sans 3', system-ui, sans-serif;--t-dw:600;--t-dls:-0.04em;--t-dtt:none;--t-h1s:66px;--t-h2s:46px;--t-r:22px;--t-br:999px;--t-shadow:0 26px 60px -28px color-mix(in srgb, #10304A 35%, transparent);color-scheme:light">
```

## Gilded Room (`gilded-room`)
Dark · Best for: Events & venues

Art deco evening: gold on black, fanned arcs and tall uppercase capitals. Gatsby without the cliché.

Font link:
```html
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Italiana&family=Josefin+Sans:wght@300;400;600&display=swap">
```
Wrapper:
```html
<div class="tpl" data-emph="color" style="--t-script:'Italiana', 'Didot', Georgia, serif;--t-stk:#8C6A2B;--t-stk-ink:#F3EAD2;--t-stamp:#D4AF5A;--t-hi:#D4AF5A;--t-accent3:#8C6A2B;--t-bw:1px;--t-cshadow:none;--t-bshadow:none;--t-bborder:transparent;--t-ghost:color-mix(in srgb, #F3EAD2 24%, transparent);--t-bg:#0E0D0A;--t-surface:#18160F;--t-text:#F3EAD2;--t-muted:#A89D82;--t-accent:#D4AF5A;--t-accent2:#8C6A2B;--t-line:#2F2918;--t-on:#0E0D0A;--t-mark:#8C6A2B;--t-display:'Italiana', 'Didot', Georgia, serif;--t-body:'Josefin Sans', system-ui, sans-serif;--t-mono:'Josefin Sans', system-ui, sans-serif;--t-dw:400;--t-dls:0.03em;--t-dtt:uppercase;--t-h1s:76px;--t-h2s:52px;--t-r:2px;--t-br:2px;--t-shadow:0 30px 80px -24px rgba(0,0,0,.65);color-scheme:dark">
```

## Neon Taqueria (`neon-taqueria`)
Dark · Best for: Food truck

After-dark street food: glowing pink neon, lime pops, a tiled checker floor and blocky sign lettering.

Font link:
```html
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Bungee&family=Rubik:wght@400;500;700&display=swap">
```
Wrapper:
```html
<div class="tpl" data-emph="neon" style="--t-script:'Bungee', Impact, sans-serif;--t-stk:#B8FF3C;--t-stk-ink:#FFF0FA;--t-stamp:#FF3EA5;--t-hi:#FF3EA5;--t-accent3:#B8FF3C;--t-bw:1px;--t-cshadow:none;--t-bshadow:none;--t-bborder:transparent;--t-ghost:color-mix(in srgb, #FFF0FA 24%, transparent);--t-bg:#140A1F;--t-surface:#201231;--t-text:#FFF0FA;--t-muted:#B89DCA;--t-accent:#FF3EA5;--t-accent2:#B8FF3C;--t-line:#34214B;--t-on:#140A1F;--t-mark:#B8FF3C;--t-display:'Bungee', Impact, sans-serif;--t-body:'Rubik', system-ui, sans-serif;--t-mono:'Rubik', system-ui, sans-serif;--t-dw:400;--t-dls:0;--t-dtt:none;--t-h1s:64px;--t-h2s:46px;--t-r:14px;--t-br:999px;--t-shadow:0 30px 80px -24px rgba(0,0,0,.65);color-scheme:dark">
```

## Terminal (`terminal`)
Dark · Best for: Web & software

Command-line studio: phosphor green on black, monospace headlines, scanlines and a blinking cursor.

Font link:
```html
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;500;700;800&family=Geist:wght@400;500;600&display=swap">
```
Wrapper:
```html
<div class="tpl" data-emph="cursor" style="--t-script:'JetBrains Mono', ui-monospace, monospace;--t-stk:#FFB000;--t-stk-ink:#DCF4D6;--t-stamp:#7CFF6B;--t-hi:#7CFF6B;--t-accent3:#FFB000;--t-bw:1px;--t-cshadow:none;--t-bshadow:none;--t-bborder:transparent;--t-ghost:color-mix(in srgb, #DCF4D6 24%, transparent);--t-bg:#090C09;--t-surface:#101510;--t-text:#DCF4D6;--t-muted:#86A282;--t-accent:#7CFF6B;--t-accent2:#FFB000;--t-line:#1F2B1E;--t-on:#090C09;--t-mark:#FFB000;--t-display:'JetBrains Mono', ui-monospace, monospace;--t-body:'Geist', system-ui, sans-serif;--t-mono:'JetBrains Mono', ui-monospace, monospace;--t-dw:700;--t-dls:-0.045em;--t-dtt:none;--t-h1s:62px;--t-h2s:44px;--t-r:6px;--t-br:4px;--t-shadow:0 30px 80px -24px rgba(0,0,0,.65);color-scheme:dark">
```

## Midnight Marina (`midnight-marina`)
Dark · Best for: Charters & outdoors

Deep-water navy, a coral sunrise and tide-line ripples. A sturdy slab serif, ready to cast off.

Font link:
```html
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Zilla+Slab:ital,wght@0,500;0,700;1,500&family=Mulish:wght@400;600;700&display=swap">
```
Wrapper:
```html
<div class="tpl" data-emph="squiggle" style="--t-script:'Zilla Slab', 'Rockwell', Georgia, serif;--t-stk:#FFC56B;--t-stk-ink:#EAF2FA;--t-stamp:#FF8A5B;--t-hi:#FF8A5B;--t-accent3:#FFC56B;--t-bw:1px;--t-cshadow:none;--t-bshadow:none;--t-bborder:transparent;--t-ghost:color-mix(in srgb, #EAF2FA 24%, transparent);--t-bg:#0B1626;--t-surface:#12223A;--t-text:#EAF2FA;--t-muted:#93A7BF;--t-accent:#FF8A5B;--t-accent2:#FFC56B;--t-line:#20345A;--t-on:#0B1626;--t-mark:#FFC56B;--t-display:'Zilla Slab', 'Rockwell', Georgia, serif;--t-body:'Mulish', system-ui, sans-serif;--t-mono:'Mulish', system-ui, sans-serif;--t-dw:700;--t-dls:-0.02em;--t-dtt:none;--t-h1s:76px;--t-h2s:52px;--t-r:14px;--t-br:10px;--t-shadow:0 30px 80px -24px rgba(0,0,0,.65);color-scheme:dark">
```

## Obsidian Counsel (`obsidian-counsel`)
Dark · Best for: Law firm

Serious and expensive: charcoal, brass and a high-contrast Bodoni italic over fine column rules.

Font link:
```html
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Bodoni+Moda:ital,wght@0,400;0,500;0,600;1,400;1,500&family=Libre+Franklin:wght@400;500;600&display=swap">
```
Wrapper:
```html
<div class="tpl" data-emph="italic" style="--t-script:'Bodoni Moda', 'Didot', Georgia, serif;--t-stk:#8A3434;--t-stk-ink:#F1EEE8;--t-stamp:#C9A46A;--t-hi:#C9A46A;--t-accent3:#8A3434;--t-bw:1px;--t-cshadow:none;--t-bshadow:none;--t-bborder:transparent;--t-ghost:color-mix(in srgb, #F1EEE8 24%, transparent);--t-bg:#111214;--t-surface:#1A1B1F;--t-text:#F1EEE8;--t-muted:#A3A09A;--t-accent:#C9A46A;--t-accent2:#8A3434;--t-line:#2A2B30;--t-on:#111214;--t-mark:#8A3434;--t-display:'Bodoni Moda', 'Didot', Georgia, serif;--t-body:'Libre Franklin', system-ui, sans-serif;--t-mono:'Libre Franklin', system-ui, sans-serif;--t-dw:500;--t-dls:-0.02em;--t-dtt:none;--t-h1s:78px;--t-h2s:54px;--t-r:4px;--t-br:2px;--t-shadow:0 30px 80px -24px rgba(0,0,0,.65);color-scheme:dark">
```

## Aurora Glass (`aurora-glass`)
Dark · Best for: Med spa & beauty

Frosted glass panels floating over a slow teal-and-rose aurora. Light, airy type with a luminous finish.

Font link:
```html
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Urbanist:wght@300;400;600;700&display=swap">
```
Wrapper:
```html
<div class="tpl" data-emph="gradient" data-glass style="--t-script:'Urbanist', system-ui, sans-serif;--t-stk:#F28FB1;--t-stk-ink:#EAF7F6;--t-stamp:#5EE6D0;--t-hi:#5EE6D0;--t-accent3:#8C7CF0;--t-bw:1px;--t-cshadow:none;--t-bshadow:none;--t-bborder:transparent;--t-ghost:color-mix(in srgb, #EAF7F6 24%, transparent);--t-bg:#071417;--t-surface:#12292E;--t-text:#EAF7F6;--t-muted:#94B5B3;--t-accent:#5EE6D0;--t-accent2:#F28FB1;--t-line:#1D3B40;--t-on:#04181A;--t-mark:#F28FB1;--t-display:'Urbanist', system-ui, sans-serif;--t-body:'Urbanist', system-ui, sans-serif;--t-mono:'Urbanist', system-ui, sans-serif;--t-dw:300;--t-dls:-0.045em;--t-dtt:none;--t-h1s:84px;--t-h2s:58px;--t-r:24px;--t-br:999px;--t-shadow:0 30px 80px -24px rgba(0,0,0,.65);color-scheme:dark">
```

## Harbor Light (`harbor-light`)
Light · Best for: Home care

Sea-glass teal and soft apricot with a warm serif. Calm and reassuring for care services.

Font link:
```html
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Fraunces:ital,wght@0,400;0,500;0,600;1,400;1,500&family=Figtree:wght@400;500;600;700&display=swap">
```
Wrapper:
```html
<div class="tpl" data-emph="italic" style="--t-script:'Fraunces', Georgia, serif;--t-stk:#F2B880;--t-stk-ink:#143230;--t-stamp:#1F7A6D;--t-hi:#1F7A6D;--t-accent3:#F2B880;--t-bw:1px;--t-cshadow:none;--t-bshadow:none;--t-bborder:transparent;--t-ghost:color-mix(in srgb, #143230 24%, transparent);--t-bg:#F5F9F8;--t-surface:#FFFFFF;--t-text:#143230;--t-muted:#55706C;--t-accent:#1F7A6D;--t-accent2:#F2B880;--t-line:#D8E6E2;--t-on:#FFFFFF;--t-mark:#F2B880;--t-display:'Fraunces', Georgia, serif;--t-body:'Figtree', system-ui, sans-serif;--t-mono:'Figtree', system-ui, sans-serif;--t-dw:500;--t-dls:-0.02em;--t-dtt:none;--t-h1s:74px;--t-h2s:52px;--t-r:18px;--t-br:999px;--t-shadow:0 26px 60px -28px color-mix(in srgb, #143230 35%, transparent);color-scheme:light">
```

## Citrus Grove (`citrus-grove`)
Light · Best for: Insurance

Bold grotesque with citrus highlights and leafy green. Friendly and confident for local agencies.

Font link:
```html
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:wght@400;600;800&family=DM+Sans:wght@400;500;600;700&display=swap">
```
Wrapper:
```html
<div class="tpl" data-emph="mark" style="--t-script:'Bricolage Grotesque', system-ui, sans-serif;--t-stk:#FFB238;--t-stk-ink:#1A2911;--t-stamp:#2F6B1F;--t-hi:#2F6B1F;--t-accent3:#FFB238;--t-bw:1px;--t-cshadow:none;--t-bshadow:none;--t-bborder:transparent;--t-ghost:color-mix(in srgb, #1A2911 24%, transparent);--t-bg:#FFFFFF;--t-surface:#F2F6EC;--t-text:#1A2911;--t-muted:#5A654F;--t-accent:#2F6B1F;--t-accent2:#FFB238;--t-line:#DFE7D4;--t-on:#FFFFFF;--t-mark:#FFC85C;--t-display:'Bricolage Grotesque', system-ui, sans-serif;--t-body:'DM Sans', system-ui, sans-serif;--t-mono:'DM Sans', system-ui, sans-serif;--t-dw:800;--t-dls:-0.035em;--t-dtt:none;--t-h1s:76px;--t-h2s:54px;--t-r:24px;--t-br:999px;--t-shadow:0 26px 60px -28px color-mix(in srgb, #1A2911 35%, transparent);color-scheme:light">
```

## Paper Ledger (`paper-ledger`)
Light · Best for: Professional services

Ink blue on white with a fine grid and an elegant serif. Precise and trustworthy for professional firms.

Font link:
```html
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=Manrope:wght@400;500;600;700&display=swap">
```
Wrapper:
```html
<div class="tpl" data-emph="italic" style="--t-script:'Instrument Serif', Georgia, serif;--t-stk:#8FA7F2;--t-stk-ink:#0F1B3D;--t-stamp:#1E3FAE;--t-hi:#1E3FAE;--t-accent3:#8FA7F2;--t-bw:1px;--t-cshadow:none;--t-bshadow:none;--t-bborder:transparent;--t-ghost:color-mix(in srgb, #0F1B3D 24%, transparent);--t-bg:#FFFFFF;--t-surface:#F4F6FB;--t-text:#0F1B3D;--t-muted:#56617E;--t-accent:#1E3FAE;--t-accent2:#8FA7F2;--t-line:#DDE3F0;--t-on:#FFFFFF;--t-mark:#8FA7F2;--t-display:'Instrument Serif', Georgia, serif;--t-body:'Manrope', system-ui, sans-serif;--t-mono:'Manrope', system-ui, sans-serif;--t-dw:400;--t-dls:-0.01em;--t-dtt:none;--t-h1s:88px;--t-h2s:60px;--t-r:6px;--t-br:6px;--t-shadow:0 26px 60px -28px color-mix(in srgb, #0F1B3D 35%, transparent);color-scheme:light">
```

## Sunday Market (`sunday-market`)
Light · Best for: Food & café

Tomato red and butter yellow with a classic display serif. Warm and appetizing for food businesses.

Font link:
```html
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=DM+Serif+Display:ital@0;1&family=Outfit:wght@400;500;600;700&display=swap">
```
Wrapper:
```html
<div class="tpl" data-emph="color" style="--t-script:'DM Serif Display', Georgia, serif;--t-stk:#F4C03E;--t-stk-ink:#3A1911;--t-stamp:#CF4227;--t-hi:#CF4227;--t-accent3:#F4C03E;--t-bw:1px;--t-cshadow:none;--t-bshadow:none;--t-bborder:transparent;--t-ghost:color-mix(in srgb, #3A1911 24%, transparent);--t-bg:#FFF6EF;--t-surface:#FFFFFF;--t-text:#3A1911;--t-muted:#7A584E;--t-accent:#CF4227;--t-accent2:#F4C03E;--t-line:#F0DACB;--t-on:#FFFFFF;--t-mark:#F4C03E;--t-display:'DM Serif Display', Georgia, serif;--t-body:'Outfit', system-ui, sans-serif;--t-mono:'Outfit', system-ui, sans-serif;--t-dw:400;--t-dls:-0.01em;--t-dtt:none;--t-h1s:78px;--t-h2s:54px;--t-r:16px;--t-br:999px;--t-shadow:0 26px 60px -28px color-mix(in srgb, #3A1911 35%, transparent);color-scheme:light">
```

## Night Shift (`night-shift`)
Dark · Best for: IT services

Midnight navy with electric blue glow and a sharp geometric face. Technical and alert.

Font link:
```html
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Syne:wght@500;600;700;800&family=IBM+Plex+Sans:wght@400;500;600&family=IBM+Plex+Mono:wght@400;500&display=swap">
```
Wrapper:
```html
<div class="tpl" data-emph="gradient" style="--t-script:'Syne', system-ui, sans-serif;--t-stk:#2EE6D6;--t-stk-ink:#E8EDFF;--t-stamp:#3D7BFF;--t-hi:#3D7BFF;--t-accent3:#2EE6D6;--t-bw:1px;--t-cshadow:none;--t-bshadow:none;--t-bborder:transparent;--t-ghost:color-mix(in srgb, #E8EDFF 24%, transparent);--t-bg:#070B18;--t-surface:#0E1531;--t-text:#E8EDFF;--t-muted:#8D98BE;--t-accent:#3D7BFF;--t-accent2:#2EE6D6;--t-line:#1C2649;--t-on:#FFFFFF;--t-mark:#2EE6D6;--t-display:'Syne', system-ui, sans-serif;--t-body:'IBM Plex Sans', system-ui, sans-serif;--t-mono:'IBM Plex Mono', ui-monospace, monospace;--t-dw:700;--t-dls:-0.03em;--t-dtt:none;--t-h1s:76px;--t-h2s:52px;--t-r:12px;--t-br:10px;--t-shadow:0 30px 80px -24px rgba(0,0,0,.65);color-scheme:dark">
```

## Ember Studio (`ember-studio`)
Dark · Best for: Fitness

Charcoal and ember orange with condensed uppercase type. Loud and driven for gyms and coaches.

Font link:
```html
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Anton&family=Barlow:wght@400;500;600;700&display=swap">
```
Wrapper:
```html
<div class="tpl" data-emph="color" style="--t-script:'Anton', Impact, 'Arial Narrow', sans-serif;--t-stk:#FFB347;--t-stk-ink:#F5EFE9;--t-stamp:#FF5A1F;--t-hi:#FF5A1F;--t-accent3:#FFB347;--t-bw:1px;--t-cshadow:none;--t-bshadow:none;--t-bborder:transparent;--t-ghost:color-mix(in srgb, #F5EFE9 24%, transparent);--t-bg:#121110;--t-surface:#1C1A18;--t-text:#F5EFE9;--t-muted:#A69C93;--t-accent:#FF5A1F;--t-accent2:#FFB347;--t-line:#2E2A26;--t-on:#160A04;--t-mark:#FFB347;--t-display:'Anton', Impact, 'Arial Narrow', sans-serif;--t-body:'Barlow', system-ui, sans-serif;--t-mono:'Barlow', system-ui, sans-serif;--t-dw:400;--t-dls:0.01em;--t-dtt:uppercase;--t-h1s:92px;--t-h2s:62px;--t-r:4px;--t-br:3px;--t-shadow:0 30px 80px -24px rgba(0,0,0,.65);color-scheme:dark">
```

## Velvet Hour (`velvet-hour`)
Dark · Best for: Salon & spa

Deep plum and soft gold with a refined italic serif. Quiet luxury for salons and spas.

Font link:
```html
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;1,400;1,500&family=Jost:wght@400;500;600&display=swap">
```
Wrapper:
```html
<div class="tpl" data-emph="italic" style="--t-script:'Cormorant Garamond', Georgia, serif;--t-stk:#9C5C8F;--t-stk-ink:#F6EDF3;--t-stamp:#D9B26F;--t-hi:#D9B26F;--t-accent3:#9C5C8F;--t-bw:1px;--t-cshadow:none;--t-bshadow:none;--t-bborder:transparent;--t-ghost:color-mix(in srgb, #F6EDF3 24%, transparent);--t-bg:#1A1220;--t-surface:#251A2D;--t-text:#F6EDF3;--t-muted:#B9A7BA;--t-accent:#D9B26F;--t-accent2:#9C5C8F;--t-line:#3A2B44;--t-on:#1A1220;--t-mark:#9C5C8F;--t-display:'Cormorant Garamond', Georgia, serif;--t-body:'Jost', system-ui, sans-serif;--t-mono:'Jost', system-ui, sans-serif;--t-dw:500;--t-dls:-0.01em;--t-dtt:none;--t-h1s:90px;--t-h2s:62px;--t-r:20px;--t-br:999px;--t-shadow:0 30px 80px -24px rgba(0,0,0,.65);color-scheme:dark">
```

## Deep Canopy (`deep-canopy`)
Dark · Best for: Home services

Forest green with fresh lime and a rounded serif. Grounded and outdoorsy for home service crews.

Font link:
```html
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Young+Serif&family=Work+Sans:wght@400;500;600&display=swap">
```
Wrapper:
```html
<div class="tpl" data-emph="mark" style="--t-script:'Young Serif', Georgia, serif;--t-stk:#2E8B6E;--t-stk-ink:#ECF5EE;--t-stamp:#7EDC8A;--t-hi:#7EDC8A;--t-accent3:#2E8B6E;--t-bw:1px;--t-cshadow:none;--t-bshadow:none;--t-bborder:transparent;--t-ghost:color-mix(in srgb, #ECF5EE 24%, transparent);--t-bg:#0C1A14;--t-surface:#132620;--t-text:#ECF5EE;--t-muted:#9CB4A5;--t-accent:#7EDC8A;--t-accent2:#2E8B6E;--t-line:#21392E;--t-on:#0C1A14;--t-mark:#2E7A5E;--t-display:'Young Serif', Georgia, serif;--t-body:'Work Sans', system-ui, sans-serif;--t-mono:'Work Sans', system-ui, sans-serif;--t-dw:400;--t-dls:-0.02em;--t-dtt:none;--t-h1s:72px;--t-h2s:50px;--t-r:16px;--t-br:12px;--t-shadow:0 30px 80px -24px rgba(0,0,0,.65);color-scheme:dark">
```
