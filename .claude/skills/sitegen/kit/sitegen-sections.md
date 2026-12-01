# SiteGen sections (40)

Markup for every regular section. The markup is the same in every style; the style wrapper re-skins it. The sample copy, names, phone numbers and reviews are placeholders: rewrite all of it for the client and keep the class names and structure. Photo placeholders are `<figure class="t-ph" data-i="N">`; to use a real photo, add `<img src="..." alt="...">` inside the figure.

## Quick index

| Category | Section | Tag | Shown in |
|---|---|---|---|
| Heroes | Split | Versatile | harbor-light |
| Heroes | Centered | Product | night-shift |
| Heroes | Poster | Bold | sunset-motel |
| Heroes | Framed | Contained | signal-yellow |
| Heroes | Magazine masthead | Editorial | cover-story |
| Heroes | Full-bleed cover | Photo | atrium |
| Heroes | Lead-gen form | Converts | harbor-blue |
| Heroes | Photo strip | Photo | meridian |
| Heroes | Mosaic | Photo | picnic-table |
| Heroes | Split screen | Photo | sandstone |
| Features | Bento grid | Visual | slate |
| Features | Two-column cards | Classic | polar |
| Features | List rows | Minimal | swiss-grid |
| Features | Numbered steps | Process | clarity |
| Features | Scattered collage | Playful | bubblegum-pop |
| Features | Price menu | Pricing | barber-pole |
| Features | Minimal four-column | Professional | meridian |
| CTAs | Color band | Bold | ember-studio |
| CTAs | Centered card | Soft | velvet-hour |
| CTAs | Split with contact card | Local | terminal |
| CTAs | Giant headline | Editorial | concrete |
| Footers | Classic columns | Standard | citrus-grove |
| Footers | Big wordmark | Bold | monolith |
| Footers | Map & contact | Local | deep-canopy |
| Footers | Newsletter | Grow | sunday-market |
| Footers | Minimal strip | Minimal | linen |
| Footers | Mega footer | Complete | onyx |
| Footers | Final ask | Converts | gilded-room |
| Footers | Hours board | Walk-in | neon-taqueria |
| Footers | Reviews footer | Trust | tidepool |
| Extras | Stats band | Proof | fieldstone |
| Extras | Testimonial | Trust | harbor-light |
| Extras | Testimonial with photo | Trust | paper-ledger |
| Extras | Photo gallery | Photo | swiss-grid |
| Extras | Image & text rows | Story | sandstone |
| Extras | FAQ | Helpful | polar |
| Extras | Service area | Local | deep-canopy |
| Extras | Pricing tables | Pricing | starfield |
| Extras | Logo strip | Proof | slate |
| Extras | Scrolling ticker | Motion | riso-press |

# Heroes

## Heroes: Split
Tag: Versatile · Sample style: `harbor-light`

Headline and buttons beside a live info card, with trust stats underneath.

```html
<section class="t-hero" data-layout="split"><div class="t-bg" data-bg="waves"></div><div class="t-wrap">
<header class="t-nav"><div class="t-logo t-disp"><span class="t-logo-mark"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z"/></svg></span>Bayview Home Care</div><nav><a href="#">Services</a><a href="#">Caregivers</a><a href="#">Pricing</a><a href="#">About</a></nav><a class="t-btn t-btn-sm" href="#">Call us</a></header>
<div class="t-hero-body"><div class="t-hero-copy"><span class="t-eyebrow">In-home care · Central Florida</span><h1 class="t-h1 t-disp">Care that feels like <span class="t-em">family</span>, right at home.</h1><p class="t-lead">Licensed caregivers for bathing, meals, medication reminders and companionship. We match you with a caregiver within 48 hours.</p><div class="t-actions"><a class="t-btn" href="#">Schedule a free assessment</a><a class="t-btn t-btn-ghost" href="#">See our services</a></div><ul class="t-trust"><li><b class="t-disp">24/7</b><span>On-call support</span></li><li><b class="t-disp">48 hr</b><span>Caregiver match</span></li><li><b class="t-disp">4.9★</b><span>Family reviews</span></li></ul></div><div class="t-hero-visual"><div class="t-panel"><div class="t-panel-head"><span>Today's visit plan</span><span class="t-chip">On schedule</span></div>

<ul class="t-panel-rows"><li><i class="d"></i><span>8:00 AM</span><b>Breakfast &amp; meds</b></li><li><i class="d"></i><span>10:30 AM</span><b>Walk to the park</b></li><li><i class="d"></i><span>1:00 PM</span><b>Lunch &amp; tidy up</b></li><li><i class="d"></i><span>3:30 PM</span><b>Video call with daughter</b></li></ul>
<div class="t-panel-foot">Caregiver: Maria R. · 6 years experience</div></div>
<div class="t-float"><b class="t-disp">98%</b><span>of families stay with us past six months</span></div></div></div></div></section>
```

## Heroes: Centered
Tag: Product · Sample style: `night-shift`

Centered headline over the info card. Great for software, clinics and services with one clear offer.

```html
<section class="t-hero" data-layout="center"><div class="t-bg" data-bg="glowgrid"></div><div class="t-wrap">
<header class="t-nav"><div class="t-logo t-disp"><span class="t-logo-mark"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M13 2L4 14h7l-1 8 9-12h-7z"/></svg></span>Relay IT Services</div><nav><a href="#">Services</a><a href="#">Security</a><a href="#">Plans</a><a href="#">Clients</a></nav><a class="t-btn t-btn-sm" href="#">Client portal</a></header>
<div class="t-hero-body"><div class="t-hero-copy"><span class="t-eyebrow">Managed IT · Florida businesses</span><h1 class="t-h1 t-disp">Your IT, handled before <span class="t-em">it breaks</span>.</h1><p class="t-lead">24/7 monitoring, help desk and cybersecurity for offices of 5 to 200. One flat monthly rate per device.</p><div class="t-actions"><a class="t-btn" href="#">Get a free network audit</a><a class="t-btn t-btn-ghost" href="#">See plans</a></div><ul class="t-trust"><li><b class="t-disp">99.98%</b><span>Uptime last quarter</span></li><li><b class="t-disp">11 min</b><span>Avg. response</span></li><li><b class="t-disp">24/7</b><span>Live help desk</span></li></ul></div><div class="t-hero-visual"><div class="t-panel"><div class="t-panel-head"><span>Network status</span><span class="t-chip">All systems normal</span></div>

<ul class="t-panel-rows"><li><i class="d"></i><span>Firewall</span><b>Healthy</b></li><li><i class="d"></i><span>Backups · 42 devices</span><b>02:00 OK</b></li><li><i class="d"></i><span>Patch updates</span><b>38 / 38</b></li><li><i class="d"></i><span>Open tickets</span><b>2</b></li></ul>
<div class="t-panel-foot">Last scan 4 minutes ago</div></div>
<div class="t-float"><b class="t-disp">0</b><span>breaches across client sites in 2026</span></div></div></div></div></section>
```

## Heroes: Poster
Tag: Bold · Sample style: `sunset-motel`

An oversized headline across the full width, with copy and the info card below it.

```html
<section class="t-hero" data-layout="poster"><div class="t-bg" data-bg="sunburst"></div><div class="t-wrap">
<header class="t-nav"><div class="t-logo t-disp"><span class="t-logo-mark"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M2 12h2M20 12h2M5 5l1.5 1.5M17.5 17.5L19 19M19 5l-1.5 1.5M6.5 17.5L5 19"/></svg></span>Palm Court Vacation Homes</div><nav><a href="#">Homes</a><a href="#">Amenities</a><a href="#">Parks guide</a><a href="#">Specials</a></nav><a class="t-btn t-btn-sm" href="#">Book direct</a></header>
<div class="t-poster"><span class="t-eyebrow">Vacation homes · 15 min to the parks</span><h1 class="t-h1 t-disp">Your own pool, <span class="t-em">ten minutes</span> from the magic.</h1><div class="t-poster-row"><div class="t-poster-copy"><p class="t-lead">Private homes with heated pools, game rooms and themed bedrooms near Kissimmee. Book direct and skip the platform fees.</p><div class="t-actions"><a class="t-btn" href="#">Check availability</a><a class="t-btn t-btn-ghost" href="#">Browse homes</a></div><ul class="t-trust"><li><b class="t-disp">86</b><span>Private homes</span></li><li><b class="t-disp">0%</b><span>Booking fees</span></li><li><b class="t-disp">4.9★</b><span>Guest rating</span></li></ul></div><div class="t-hero-visual"><div class="t-panel"><div class="t-panel-head"><span>Lakeview Villa · 6 BR</span><span class="t-chip">Available</span></div>

<ul class="t-panel-rows"><li><i class="d"></i><span>Check in</span><b>Sat, Mar 14</b></li><li><i class="d"></i><span>Nights</span><b>7</b></li><li><i class="d"></i><span>Guests</span><b>12</b></li><li><i class="d"></i><span>Total</span><b>$2,184</b></li></ul>
<div class="t-panel-foot">Pool heat included · Free cancellation 30 days out</div></div>
<div class="t-float"><b class="t-disp">1,900+</b><span>families hosted last year</span></div></div></div></div></div></section>
```

## Heroes: Framed
Tag: Contained · Sample style: `signal-yellow`

The whole hero sits inside an outlined panel. Works with loud styles and hard shadows.

```html
<section class="t-hero" data-layout="framed"><div class="t-bg" data-bg="stripes"></div><div class="t-wrap">
<header class="t-nav"><div class="t-logo t-disp"><span class="t-logo-mark"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 6h11v10H3zM14 9h4l3 3v4h-7z"/><circle cx="7" cy="17.5" r="1.8"/><circle cx="17" cy="17.5" r="1.8"/></svg></span>Two Trucks Moving Co.</div><nav><a href="#">Local</a><a href="#">Long distance</a><a href="#">Packing</a><a href="#">Storage</a></nav><a class="t-btn t-btn-sm" href="#">Get a price</a></header>
<div class="t-hero-body"><div class="t-hero-copy"><span class="t-eyebrow">Local &amp; long-distance moving</span><h1 class="t-h1 t-disp">Moving day without the <span class="t-em">drama</span>.</h1><p class="t-lead">Flat-rate moves with packing, two trucks and a crew that shows up on time. Your price is locked the moment you book.</p><div class="t-actions"><a class="t-btn" href="#">Get a flat-rate price</a><a class="t-btn t-btn-ghost" href="#">How it works</a></div><ul class="t-trust"><li><b class="t-disp">Flat</b><span>Rate, never hourly</span></li><li><b class="t-disp">2</b><span>Trucks per move</span></li><li><b class="t-disp">$0</b><span>Surprise fees</span></li></ul></div><div class="t-hero-visual"><div class="t-panel"><div class="t-panel-head"><span>Your move</span><span class="t-chip">Price locked</span></div>

<ul class="t-panel-rows"><li><i class="d"></i><span>From</span><b>Kissimmee</b></li><li><i class="d"></i><span>To</span><b>Lake Nona</b></li><li><i class="d"></i><span>Home size</span><b>3 bedroom</b></li><li><i class="d"></i><span>Flat price</span><b>$1,480</b></li></ul>
<div class="t-panel-foot">Includes boxes, tape and furniture assembly</div></div>
<div class="t-float"><b class="t-disp">4,300</b><span>moves since 2016</span></div></div></div></div></section>
```

## Heroes: Magazine masthead
Tag: Editorial · Sample style: `cover-story`

The business name set huge like a magazine cover, with an issue line underneath.

```html
<section class="t-hero" data-layout="magazine"><div class="t-bg" data-bg="paper"></div><div class="t-wrap">
<header class="t-nav"><div class="t-logo t-disp"><span class="t-logo-mark"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 11l8-7 8 7v9H4z"/><path d="M10 20v-5h4v5"/></svg></span>Casa Vela Realty</div><nav><a href="#">Listings</a><a href="#">Sold</a><a href="#">Neighborhoods</a><a href="#">Journal</a></nav><a class="t-btn t-btn-sm" href="#">Book a call</a></header>
<div class="t-mast"><div class="t-mast-name t-disp" style="--mast:173.6px">Casa Vela</div><div class="t-mast-line"><span>Fall 2026 · Celebration, Lake Nona &amp; Windermere</span><span>Luxury homes · Central Florida</span></div></div><div class="t-hero-body"><div class="t-hero-copy"><h1 class="t-h1 t-disp">The house you’ll <span class="t-em">never want to leave</span>.</h1><p class="t-lead">Lake-view estates, golf-course homes and new builds in Celebration, Lake Nona and Windermere. One agent from first tour to closing table.</p><div class="t-actions"><a class="t-btn" href="#">Browse listings</a><a class="t-btn t-btn-ghost" href="#">Get my home’s value</a></div><ul class="t-trust"><li><b class="t-disp">$412M</b><span>Sold since 2015</span></li><li><b class="t-disp">19 days</b><span>Avg. to contract</span></li><li><b class="t-disp">4</b><span>Agents, no assistants</span></li></ul></div><div class="t-hero-visual" data-panel="tilt"><div class="t-panel"><div class="t-panel-head"><span>14 Heron Point Ln</span><span class="t-chip">Just listed</span></div>

<ul class="t-panel-rows"><li><i class="d"></i><span>Price</span><b>$1,385,000</b></li><li><i class="d"></i><span>Beds / baths</span><b>5 / 4.5</b></li><li><i class="d"></i><span>Living area</span><b>4,210 sq ft</b></li><li><i class="d"></i><span>Lot</span><b>Lakefront · 0.6 ac</b></li></ul>
<div class="t-panel-foot">Open house Sunday 1–4 PM</div></div>
<div class="t-float"><b class="t-disp">102%</b><span>of list price, on average</span></div></div></div></div></section>
```

## Heroes: Full-bleed cover
Tag: Photo · Sample style: `atrium`

One big photo behind the headline. The strongest choice when a client has a great shot.

```html
<section class="t-hero t-cover" data-layout="cover"><figure class="t-ph" data-i="0"><span class="t-ph-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 11l8-7 8 7v9H4z"/><path d="M10 20v-5h4v5"/></svg></span><figcaption><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 8h3l2-3h6l2 3h3v11H4z"/><circle cx="12" cy="13" r="3.5"/></svg><span>Residents laughing over lunch</span></figcaption></figure><div class="t-cover-shade"></div><div class="t-wrap"><header class="t-nav"><div class="t-logo t-disp"><span class="t-logo-mark"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z"/></svg></span>Willowbrook Senior Living</div><nav><a href="#">Living options</a><a href="#">Life here</a><a href="#">Dining</a><a href="#">Pricing</a></nav><a class="t-btn t-btn-sm" href="#">Schedule a tour</a></header><div class="t-cover-body"><span class="t-eyebrow">Independent · Assisted · Memory care</span><h1 class="t-h1 t-disp">A home that grows <span class="t-em">with you</span>.</h1><p class="t-lead">Independent living, assisted living and memory care on one campus, with chef-prepared meals, a full activity calendar and licensed nurses on site around the clock.</p><div class="t-actions"><a class="t-btn" href="#">Schedule a tour</a><a class="t-btn t-btn-ghost" href="#">See pricing</a></div></div></div></section>
```

## Heroes: Lead-gen form
Tag: Converts · Sample style: `harbor-blue`

A quote or booking form right in the hero. Best for insurance, contractors and clinics.

```html
<section class="t-hero" data-layout="form"><div class="t-bg" data-bg="mesh"></div><div class="t-wrap"><header class="t-nav"><div class="t-logo t-disp"><span class="t-logo-mark"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3l8 3v6c0 4.5-3.4 8-8 9-4.6-1-8-4.5-8-9V6z"/></svg></span>Coastline Insurance Partners</div><nav><a href="#">Auto</a><a href="#">Home</a><a href="#">Life</a><a href="#">Health</a></nav><a class="t-btn t-btn-sm" href="#">Get a quote</a></header><div class="t-hero-body"><div class="t-hero-copy"><span class="t-eyebrow">Independent insurance agency</span><h1 class="t-h1 t-disp">The right coverage, <span class="t-em">compared for you</span>.</h1><p class="t-lead">We shop 40+ carriers for auto, home, life and health coverage, explain the differences in plain English and stay with you for every claim.</p><a class="t-link" href="#">Talk to an agent →</a></div>
<form class="t-form" onsubmit="return false"><div class="t-form-head"><b class="t-disp">Compare my quotes</b><span>Takes about a minute. No obligation.</span></div>
<div class="t-field-row"><label class="t-field">Name<input type="text" placeholder="Your name"></label><label class="t-field">Phone<input type="tel" placeholder="(407) 555-0100"></label></div>
<label class="t-field">What do you need?<select><option>Auto</option><option>Home &amp; flood</option><option>Life</option><option>Health &amp; Medicare</option></select></label>
<label class="t-field">Email<input type="email" placeholder="you@example.com"></label>
<button class="t-btn" type="button">Compare my quotes</button><p class="t-form-note">Prefer to talk? Call (407) 555-0168</p></form></div></div></section>
```

## Heroes: Photo strip
Tag: Photo · Sample style: `meridian`

Big headline above a strip of three photos. Calm and editorial.

```html
<section class="t-hero" data-layout="strip"><div class="t-bg" data-bg="none"></div><div class="t-wrap"><header class="t-nav"><div class="t-logo t-disp"><span class="t-logo-mark"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 20h18M6 16v-4M11 16V7M16 16v-6M21 16v-9"/></svg></span>Meridian Wealth Partners</div><nav><a href="#">Planning</a><a href="#">Investing</a><a href="#">Retirement</a><a href="#">Insights</a></nav><a class="t-btn t-btn-sm" href="#">Schedule a call</a></header><div class="t-strip"><span class="t-eyebrow">Fee-only fiduciary advisors</span><h1 class="t-h1 t-disp">Plan the next thirty years <span class="t-em">with clarity</span>.</h1><div class="t-strip-row"><p class="t-lead">Retirement, tax and investment planning for families and business owners. You pay us directly, never through commissions, and we are required to act in your interest.</p><div class="t-actions"><a class="t-btn" href="#">Schedule an intro call</a><a class="t-btn t-btn-ghost" href="#">How we charge</a></div></div><div class="t-strip-imgs"><figure class="t-ph" data-i="0"><span class="t-ph-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 20h18M6 16v-4M11 16V7M16 16v-6M21 16v-9"/></svg></span><figcaption><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 8h3l2-3h6l2 3h3v11H4z"/><circle cx="12" cy="13" r="3.5"/></svg><span>Advisor meeting a couple at a table</span></figcaption></figure><figure class="t-ph" data-i="1"><span class="t-ph-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="4" y="5" width="16" height="15" rx="2"/><path d="M4 10h16M8 3v4M16 3v4"/></svg></span><figcaption><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 8h3l2-3h6l2 3h3v11H4z"/><circle cx="12" cy="13" r="3.5"/></svg><span>Retired couple on a lakeside dock</span></figcaption></figure><figure class="t-ph" data-i="2"><span class="t-ph-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3l8 3v6c0 4.5-3.4 8-8 9-4.6-1-8-4.5-8-9V6z"/></svg></span><figcaption><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 8h3l2-3h6l2 3h3v11H4z"/><circle cx="12" cy="13" r="3.5"/></svg><span>Financial plan on a tablet</span></figcaption></figure></div></div></div></section>
```

## Heroes: Mosaic
Tag: Photo · Sample style: `picnic-table`

Copy beside a three-photo mosaic with a floating stat badge.

```html
<section class="t-hero" data-layout="mosaic" data-mq><div class="t-bg" data-bg="plaid"></div><div class="t-wrap"><header class="t-nav"><div class="t-logo t-disp"><span class="t-logo-mark"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M2 12h2M20 12h2M5 5l1.5 1.5M17.5 17.5L19 19M19 5l-1.5 1.5M6.5 17.5L5 19"/></svg></span>Old 192 Smokehouse</div><nav><a href="#">Menu</a><a href="#">Catering</a><a href="#">Family packs</a><a href="#">Visit</a></nav><a class="t-btn t-btn-sm" href="#">Order ahead</a></header><div class="t-hero-body"><div class="t-hero-copy"><span class="t-eyebrow">Texas-style BBQ · Catering</span><h1 class="t-h1 t-disp">Low and slow, <span class="t-em">14 hours</span> deep.</h1><p class="t-lead">Post-oak smoked brisket, ribs and pulled pork by the pound. Order for pickup or let us cater your next cookout.</p><div class="t-actions"><a class="t-btn" href="#">Order for pickup</a><a class="t-btn t-btn-ghost" href="#">Cater my event</a></div><ul class="t-trust"><li><b class="t-disp">14 hr</b><span>Brisket smoke</span></li><li><b class="t-disp">Post oak</b><span>Wood only</span></li><li><b class="t-disp">4.8★</b><span>2,000+ reviews</span></li></ul></div><div class="t-mosaic"><figure class="t-ph" data-i="0"><span class="t-ph-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M2 12h2M20 12h2M5 5l1.5 1.5M17.5 17.5L19 19M19 5l-1.5 1.5M6.5 17.5L5 19"/></svg></span><figcaption><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 8h3l2-3h6l2 3h3v11H4z"/><circle cx="12" cy="13" r="3.5"/></svg><span>Sliced brisket with a smoke ring</span></figcaption></figure><figure class="t-ph" data-i="1"><span class="t-ph-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="4" y="5" width="16" height="15" rx="2"/><path d="M4 10h16M8 3v4M16 3v4"/></svg></span><figcaption><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 8h3l2-3h6l2 3h3v11H4z"/><circle cx="12" cy="13" r="3.5"/></svg><span>Offset smoker puffing at dawn</span></figcaption></figure><figure class="t-ph" data-i="2"><span class="t-ph-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z"/></svg></span><figcaption><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 8h3l2-3h6l2 3h3v11H4z"/><circle cx="12" cy="13" r="3.5"/></svg><span>Picnic tables under string lights</span></figcaption></figure><div class="t-float"><b class="t-disp">600 lb</b><span>smoked every Saturday</span></div></div></div></div><div class="t-marquee" data-tilt><div class="t-marquee-track"><span>Brisket</span><span>Burnt ends</span><span>Pork ribs</span><span>Pulled pork</span><span>Mac &amp; cheese</span><span>Banana pudding</span><span>Brisket</span><span>Burnt ends</span><span>Pork ribs</span><span>Pulled pork</span><span>Mac &amp; cheese</span><span>Banana pudding</span><span>Brisket</span><span>Burnt ends</span><span>Pork ribs</span><span>Pulled pork</span><span>Mac &amp; cheese</span><span>Banana pudding</span><span>Brisket</span><span>Burnt ends</span><span>Pork ribs</span><span>Pulled pork</span><span>Mac &amp; cheese</span><span>Banana pudding</span></div></div></section>
```

## Heroes: Split screen
Tag: Photo · Sample style: `sandstone`

Half text, half full-height photo, with the info card overlapping the image.

```html
<section class="t-hero t-half" data-layout="half"><div class="t-bg" data-bg="none"></div><div class="t-wrap"><header class="t-nav"><div class="t-logo t-disp"><span class="t-logo-mark"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 11l8-7 8 7v9H4z"/><path d="M10 20v-5h4v5"/></svg></span>Aldridge Interiors</div><nav><a href="#">Portfolio</a><a href="#">Services</a><a href="#">Process</a><a href="#">Journal</a></nav><a class="t-btn t-btn-sm" href="#">Book a consultation</a></header></div><div class="t-half-grid"><div class="t-half-copy"><span class="t-eyebrow">Interior design studio</span><h1 class="t-h1 t-disp">Rooms that feel <span class="t-em">collected</span>, not decorated.</h1><p class="t-lead">Full-service interior design for new builds, renovations and second homes. We handle layouts, furnishings, contractors and install day.</p><div class="t-actions"><a class="t-btn" href="#">Book a consultation</a><a class="t-btn t-btn-ghost" href="#">View portfolio</a></div><ul class="t-trust"><li><b class="t-disp">180+</b><span>Homes designed</span></li><li><b class="t-disp">8 wks</b><span>Typical room timeline</span></li><li><b class="t-disp">Trade</b><span>Pricing passed to you</span></li></ul></div><div class="t-half-media"><figure class="t-ph" data-i="0"><span class="t-ph-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 11l8-7 8 7v9H4z"/><path d="M10 20v-5h4v5"/></svg></span><figcaption><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 8h3l2-3h6l2 3h3v11H4z"/><circle cx="12" cy="13" r="3.5"/></svg><span>Layered living room with a linen sofa</span></figcaption></figure><div class="t-panel"><div class="t-panel-head"><span>Lake Nona residence</span><span class="t-chip">Install week</span></div><ul class="t-panel-rows"><li><i class="d"></i><span>Living room</span><b>Complete</b></li><li><i class="d"></i><span>Primary suite</span><b>Furniture arrives Thu</b></li><li><i class="d"></i><span>Kitchen</span><b>Lighting install</b></li><li><i class="d"></i><span>Reveal</span><b>Saturday 10 AM</b></li></ul><div class="t-panel-foot">Project lead: Claire A.</div></div></div></div></section>
```

# Features

## Features: Bento grid
Tag: Visual · Sample style: `slate`

One large feature tile, smaller tiles around it, and a stat tile in the accent color.

```html
<section class="t-sec t-feat"><div class="t-wrap"><div class="t-sec-head"><span class="t-eyebrow">Product</span><h2 class="t-h2 t-disp">Everything between hire and paycheck</h2><p class="t-lead">One system for pay, time and people, so nothing gets typed twice.</p></div><div class="t-bento"><article class="t-card"><span class="t-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M13 2L4 14h7l-1 8 9-12h-7z"/></svg></span><div class="t-card-txt"><h3 class="t-disp">Automatic payroll</h3><p>Set a schedule once. We run it, file the taxes and send pay stubs.</p></div></article><article class="t-card"><span class="t-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg></span><div class="t-card-txt"><h3 class="t-disp">Time tracking</h3><p>Mobile clock-in with GPS, breaks and overtime rules built in.</p></div></article><article class="t-card"><span class="t-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 11l8-7 8 7v9H4z"/><path d="M10 20v-5h4v5"/></svg></span><div class="t-card-txt"><h3 class="t-disp">Onboarding</h3><p>Offer letters, I-9s and direct deposit set up before day one.</p></div></article><article class="t-card"><span class="t-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 20h18M6 16v-4M11 16V7M16 16v-6M21 16v-9"/></svg></span><div class="t-card-txt"><h3 class="t-disp">Reports</h3><p>Labor cost, PTO and tax reports your accountant can export.</p></div></article><div class="t-stat"><b class="t-disp">99.99%</b><span>on-time pay since launch</span></div></div></div></section>
```

## Features: Two-column cards
Tag: Classic · Sample style: `polar`

Heading and stat on the left, four service cards on the right.

```html
<section class="t-sec t-feat"><div class="t-wrap"><div class="t-split"><div class="t-side"><div class="t-sec-head"><span class="t-eyebrow">Services</span><h2 class="t-h2 t-disp">Care for the things that can’t wait</h2><p class="t-lead">Board-certified providers, on-site imaging and lab results sent to your phone.</p></div><div class="t-stat"><b class="t-disp">60,000</b><span>patient visits a year</span></div></div><div class="t-grid2"><article class="t-card"><span class="t-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z"/></svg></span><div class="t-card-txt"><h3 class="t-disp">Illness</h3><p>Flu, strep, COVID and sinus testing with same-visit results.</p></div></article><article class="t-card"><span class="t-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3l8 3v6c0 4.5-3.4 8-8 9-4.6-1-8-4.5-8-9V6z"/></svg></span><div class="t-card-txt"><h3 class="t-disp">Injuries</h3><p>Sprains, cuts and minor fractures with on-site X-ray and stitches.</p></div></article><article class="t-card"><span class="t-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 12.5l5 5L20 6.5"/></svg></span><div class="t-card-txt"><h3 class="t-disp">Physicals</h3><p>School, sports and work physicals without an appointment.</p></div></article><article class="t-card"><span class="t-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 5h16v11H9l-5 4z"/></svg></span><div class="t-card-txt"><h3 class="t-disp">Telehealth</h3><p>Video visits for minor issues, from home, in minutes.</p></div></article></div></div></div></section>
```

## Features: List rows
Tag: Minimal · Sample style: `swiss-grid`

Services as clean ruled rows next to the heading. Feels expert and calm.

```html
<section class="t-sec t-feat"><div class="t-wrap"><div class="t-split"><div class="t-side"><div class="t-sec-head"><span class="t-eyebrow">Services</span><h2 class="t-h2 t-disp">Commercial and residential construction</h2><p class="t-lead">We self-perform framing and finish carpentry, so the schedule stays in our hands.</p></div><div class="t-stat"><b class="t-disp">21 yrs</b><span>building in Central Florida</span></div></div><div class="t-list"><article class="t-card"><span class="t-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 21V5l8-2v18M12 8h8v13M2 21h20M7 8h2M7 12h2M7 16h2M15 12h2M15 16h2"/></svg></span><div class="t-card-txt"><h3 class="t-disp">Commercial builds</h3><p>Medical offices, retail and light industrial, from slab to certificate of occupancy.</p></div></article><article class="t-card"><span class="t-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 11l8-7 8 7v9H4z"/><path d="M10 20v-5h4v5"/></svg></span><div class="t-card-txt"><h3 class="t-disp">Custom homes</h3><p>Design-build homes on fixed-price contracts with a dedicated superintendent.</p></div></article><article class="t-card"><span class="t-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 20h18M6 16v-4M11 16V7M16 16v-6M21 16v-9"/></svg></span><div class="t-card-txt"><h3 class="t-disp">Tenant improvements</h3><p>Fast build-outs scheduled around your lease start date.</p></div></article><article class="t-card"><span class="t-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3l8 3v6c0 4.5-3.4 8-8 9-4.6-1-8-4.5-8-9V6z"/></svg></span><div class="t-card-txt"><h3 class="t-disp">Storm repair</h3><p>Roof, envelope and structural repairs after hurricane season.</p></div></article></div></div></div></section>
```

## Features: Numbered steps
Tag: Process · Sample style: `clarity`

A four-step “how it works” with connecting lines. Use only when the order matters.

```html
<section class="t-sec t-feat"><div class="t-wrap"><div class="t-head-row"><div class="t-sec-head"><span class="t-eyebrow">How it works</span><h2 class="t-h2 t-disp">From job order to first shift</h2><p class="t-lead">One account manager handles every step, so you only ever talk to one person.</p></div><div class="t-stat-inline"><b class="t-disp">94%</b><span>of shifts filled</span></div></div>
<ol class="t-steps"><li class="t-card"><div class="t-step-top"><span class="t-step-n t-disp">01</span><span class="t-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 5h16v11H9l-5 4z"/></svg></span></div><div class="t-card-txt"><h3 class="t-disp">Tell us the role</h3><p>Share the job, schedule and pay range on a 10-minute call.</p></div></li><li class="t-card"><div class="t-step-top"><span class="t-step-n t-disp">02</span><span class="t-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 12.5l5 5L20 6.5"/></svg></span></div><div class="t-card-txt"><h3 class="t-disp">We screen</h3><p>Background checks, drug screens and skills tests on every candidate.</p></div></li><li class="t-card"><div class="t-step-top"><span class="t-step-n t-disp">03</span><span class="t-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z"/></svg></span></div><div class="t-card-txt"><h3 class="t-disp">You interview</h3><p>Meet a shortlist of three, or skip straight to a start date.</p></div></li><li class="t-card"><div class="t-step-top"><span class="t-step-n t-disp">04</span><span class="t-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="4" y="5" width="16" height="15" rx="2"/><path d="M4 10h16M8 3v4M16 3v4"/></svg></span></div><div class="t-card-txt"><h3 class="t-disp">They start</h3><p>Your new hire shows up on day one with paperwork done.</p></div></li></ol></div></section>
```

## Features: Scattered collage
Tag: Playful · Sample style: `bubblegum-pop`

Tilted cards and a stat tile, like things pinned to a board.

```html
<section class="t-sec t-feat"><div class="t-bg" data-bg="confetti"></div><div class="t-wrap"><div class="t-sec-head"><span class="t-eyebrow">Rentals</span><h2 class="t-h2 t-disp">Everything for the backyard party</h2><p class="t-lead">We deliver, set up, safety-check and pick up. You just light the candles.</p></div><div class="t-collage"><article class="t-card"><span class="t-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z"/></svg></span><div class="t-card-txt"><h3 class="t-disp">Bounce houses</h3><p>Castles, combos and obstacle courses, sanitized after every party.</p></div></article><article class="t-card"><span class="t-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 15c3 0 3-3 6-3s3 3 6 3 3-3 6-3M3 10c3 0 3-3 6-3s3 3 6 3 3-3 6-3"/></svg></span><div class="t-card-txt"><h3 class="t-disp">Water slides</h3><p>Dual-lane slides up to 22 feet tall for hot Florida weekends.</p></div></article><article class="t-card"><span class="t-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 11l8-7 8 7v9H4z"/><path d="M10 20v-5h4v5"/></svg></span><div class="t-card-txt"><h3 class="t-disp">Tents &amp; seating</h3><p>Tents, tables and chairs for 10 to 300 guests.</p></div></article><article class="t-card"><span class="t-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z"/></svg></span><div class="t-card-txt"><h3 class="t-disp">Concessions</h3><p>Snow cone, cotton candy and popcorn machines with supplies.</p></div></article><div class="t-stat"><b class="t-disp">Free</b><span>delivery within 15 miles</span></div></div></div></section>
```

## Features: Price menu
Tag: Pricing · Sample style: `barber-pole`

Services with dotted leaders to the price. Made for barbers, florists, salons and cafés.

```html
<section class="t-sec t-feat"><div class="t-wrap"><div class="t-head-row"><div class="t-sec-head"><span class="t-eyebrow">The menu</span><h2 class="t-h2 t-disp">Services &amp; prices</h2><p class="t-lead">Every cut includes a hot towel and a neck shave.</p></div><div class="t-stat-inline"><b class="t-disp">4.9★</b><span>from 3,100 reviews</span></div></div>
<div class="t-menu"><div class="t-menu-item"><span class="t-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="6" cy="6" r="2.5"/><circle cx="6" cy="18" r="2.5"/><path d="M8 7.5L20 18M8 16.5L20 6"/></svg></span><div class="t-menu-body"><div class="t-menu-top"><h3 class="t-disp">Classic cut</h3><span class="t-leader"></span><b>$30</b></div><p>Scissor or clipper cut, finished with a neck shave and style.</p></div></div><div class="t-menu-item"><span class="t-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z"/></svg></span><div class="t-menu-body"><div class="t-menu-top"><h3 class="t-disp">Skin fade</h3><span class="t-leader"></span><b>$35</b></div><p>Bald to blended fade with a line-up and hot lather finish.</p></div></div><div class="t-menu-item"><span class="t-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 19c0-9 6-14 15-14 0 9-5 15-14 15"/><path d="M5 19l7-7"/></svg></span><div class="t-menu-body"><div class="t-menu-top"><h3 class="t-disp">Beard sculpt</h3><span class="t-leader"></span><b>$20</b></div><p>Shape, line-up and conditioning oil for any length.</p></div></div><div class="t-menu-item"><span class="t-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3s6 6.5 6 11a6 6 0 0 1-12 0c0-4.5 6-11 6-11z"/></svg></span><div class="t-menu-body"><div class="t-menu-top"><h3 class="t-disp">Hot towel shave</h3><span class="t-leader"></span><b>$40</b></div><p>Straight razor, steamed towels and a cold-towel finish.</p></div></div></div></div></section>
```

## Features: Minimal four-column
Tag: Professional · Sample style: `meridian`

Four services under a hairline, with a big stat on the right. No boxes at all.

```html
<section class="t-sec t-feat"><div class="t-wrap"><div class="t-head-row"><div class="t-sec-head"><span class="t-eyebrow">What we do</span><h2 class="t-h2 t-disp">One plan for every part of your financial life</h2><p class="t-lead">Your planner coordinates investments, taxes and estate decisions so nothing falls through the cracks.</p></div><div class="t-stat-inline"><b class="t-disp">22 yrs</b><span>average advisor experience</span></div></div><div class="t-minimal"><article class="t-card"><span class="t-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 20h18M6 16v-4M11 16V7M16 16v-6M21 16v-9"/></svg></span><div class="t-card-txt"><h3 class="t-disp">Investment management</h3><p>Low-cost, tax-aware portfolios built around your goals and timeline.</p></div></article><article class="t-card"><span class="t-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="4" y="5" width="16" height="15" rx="2"/><path d="M4 10h16M8 3v4M16 3v4"/></svg></span><div class="t-card-txt"><h3 class="t-disp">Retirement planning</h3><p>Income plans that show when you can retire and how long it lasts.</p></div></article><article class="t-card"><span class="t-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3l8 3v6c0 4.5-3.4 8-8 9-4.6-1-8-4.5-8-9V6z"/></svg></span><div class="t-card-txt"><h3 class="t-disp">Tax strategy</h3><p>Roth conversions, loss harvesting and withdrawal order, planned every year.</p></div></article><article class="t-card"><span class="t-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 11l8-7 8 7v9H4z"/><path d="M10 20v-5h4v5"/></svg></span><div class="t-card-txt"><h3 class="t-disp">Estate &amp; legacy</h3><p>Beneficiaries, trusts and charitable giving coordinated with your attorney.</p></div></article></div></div></section>
```

# CTAs

## CTAs: Color band
Tag: Bold · Sample style: `ember-studio`

A full-width accent band with the closing line and two buttons.

```html
<section class="t-cta"><div class="t-wrap"><div class="t-band"><div class="t-band-copy"><h2 class="t-h2 t-disp">Your first week is on us</h2><p>Seven days of classes and open gym. No card required.</p></div><div class="t-actions"><a class="t-btn t-btn-inv" href="#">Claim my free week</a><a class="t-btn t-btn-line" href="#">(407) 555-0181</a></div></div></div></section>

```

## CTAs: Centered card
Tag: Soft · Sample style: `velvet-hour`

A centered card with a soft glow, for calmer brands.

```html
<section class="t-cta"><div class="t-wrap"><div class="t-ctacard"><div class="t-bg" data-bg="glow"></div><span class="t-eyebrow">Get started</span><h2 class="t-h2 t-disp">Your chair is waiting</h2><p class="t-lead">New guests receive a complimentary consultation and gloss.</p><div class="t-actions"><a class="t-btn" href="#">Book my visit</a><a class="t-btn t-btn-ghost" href="#">(407) 555-0124</a></div></div></div></section>

```

## CTAs: Split with contact card
Tag: Local · Sample style: `terminal`

The ask on the left, phone, hours and address on the right.

```html
<section class="t-cta"><div class="t-wrap"><div class="t-ctasplit"><div class="t-ctasplit-copy"><span class="t-eyebrow">Get started</span><h2 class="t-h2 t-disp">Tell us what’s eating your week</h2><p class="t-lead">Book a 20-minute call. We’ll scope it and send a fixed quote within two days.</p><div class="t-actions"><a class="t-btn" href="#">Book a call</a><a class="t-btn t-btn-ghost" href="#">(407) 555-0170</a></div></div>
<div class="t-panel"><div class="t-panel-head"><span>Contact us</span><span class="t-chip">Replies same day</span></div><ul class="t-panel-rows"><li><i class="d"></i><span>Phone</span><b>(407) 555-0170</b></li><li><i class="d"></i><span>Hours</span><b>Mon–Fri 9am–6pm</b></li><li><i class="d"></i><span>Address</span><b>Remote · Based in Kissimmee, FL</b></li></ul><div class="t-panel-foot">Websites, CRMs and automations for local service businesses.</div></div></div></div></section>

```

## CTAs: Giant headline
Tag: Editorial · Sample style: `concrete`

A huge closing line between heavy rules. Unmissable.

```html
<section class="t-cta"><div class="t-wrap"><div class="t-giant"><span class="t-eyebrow">Get started</span><h2 class="t-giant-h t-disp">Check engine light on?</h2><div class="t-giant-row"><p class="t-lead">Free code scan and a plain-English explanation, usually in 20 minutes.</p><div class="t-actions"><a class="t-btn" href="#">Book a free scan</a><a class="t-btn t-btn-ghost" href="#">(407) 555-0115</a></div></div></div></div></section>

```

# Footers

## Footers: Classic columns
Tag: Standard · Sample style: `citrus-grove`

Logo, tagline and contact on the left, three link columns on the right.

```html
<footer class="t-foot"><div class="t-wrap"><div class="t-foot-grid">
<div class="t-foot-brand"><div class="t-logo t-disp"><span class="t-logo-mark"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3l8 3v6c0 4.5-3.4 8-8 9-4.6-1-8-4.5-8-9V6z"/></svg></span>Lakeside Coverage Co.</div><p>Independent insurance for Florida families, from a local office.</p><div class="t-contact"><b>(407) 555-0198</b><span>88 Lakeshore Dr, Kissimmee, FL</span></div></div>
<div><h4>Coverage</h4><ul><li><a href="#">Auto</a></li><li><a href="#">Home</a></li><li><a href="#">Life</a></li><li><a href="#">Health</a></li></ul></div><div><h4>Company</h4><ul><li><a href="#">About</a></li><li><a href="#">Our agents</a></li><li><a href="#">Reviews</a></li></ul></div><div><h4>Resources</h4><ul><li><a href="#">File a claim</a></li><li><a href="#">FAQ</a></li><li><a href="#">Contact</a></li></ul></div>
</div><div class="t-foot-bottom"><span>© 2026 Lakeside Coverage Co.</span><span>Privacy · Terms · Accessibility</span></div></div></footer>
```

## Footers: Big wordmark
Tag: Bold · Sample style: `monolith`

The business name set edge to edge across the bottom of the page.

```html
<footer class="tf tf-word"><div class="t-wrap"><div class="tf-row"><nav class="tf-links"><a href="#">Practice areas</a><a href="#">Attorneys</a><a href="#">Insights</a><a href="#">Contact</a></nav><div class="tf-contact"><b>(407) 555-0107</b><span>301 E Pine St, Suite 800, Orlando, FL</span></div></div><div class="tf-big t-disp" style="font-size:min(107px,8.93cqw)">Vance Whitaker LLP</div><div class="t-foot-bottom"><span>© 2026 Vance Whitaker LLP</span><span>Attorney advertising · Privacy · Terms</span></div></div></footer>
```

## Footers: Map & contact
Tag: Local · Sample style: `deep-canopy`

Contact details and a directions button beside a stylized map pin.

```html
<footer class="t-foot tf"><div class="t-wrap"><div class="tf-map-grid"><div class="tf-brand"><div class="t-logo t-disp"><span class="t-logo-mark"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 19c0-9 6-14 15-14 0 9-5 15-14 15"/><path d="M5 19l7-7"/></svg></span>Evergreen Pool &amp; Lawn</div><p>Weekly pool and lawn care across Osceola and south Orange County.</p><dl class="tf-dl"><dt>Call</dt><dd>(407) 555-0156</dd><dt>Visit</dt><dd>1550 Poinciana Blvd, Kissimmee, FL</dd><dt>Hours</dt><dd>Mon–Fri 8 AM – 6 PM</dd></dl><a class="t-btn" href="#">Get directions</a></div><div class="t-map" role="img" aria-label="Map to Evergreen Pool &amp; Lawn"><span class="t-pin"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 21s-6-5.3-6-11a6 6 0 0 1 12 0c0 5.7-6 11-6 11z"/><circle cx="12" cy="10" r="2"/></svg></span><span class="t-map-label">Evergreen Pool &amp; Lawn</span></div></div><div class="t-foot-bottom"><span>© 2026 Evergreen Pool &amp; Lawn</span><span>Privacy · Terms · Accessibility</span></div></div></footer>
```

## Footers: Newsletter
Tag: Grow · Sample style: `sunday-market`

An email sign-up card above the link columns.

```html
<footer class="t-foot tf"><div class="t-wrap"><div class="tf-news"><div><span class="t-eyebrow">Stay in the loop</span><h3 class="t-disp">News and offers from Gulfcoast Bakehouse, once a month.</h3></div><form class="tf-form" onsubmit="return false"><input type="email" placeholder="you@example.com" aria-label="Email address"><button class="t-btn" type="button">Subscribe</button><small>No spam. Unsubscribe with one click.</small></form></div><div class="t-foot-grid"><div class="t-foot-brand"><div class="t-logo t-disp"><span class="t-logo-mark"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z"/></svg></span>Gulfcoast Bakehouse</div><p>Scratch bakery and café. Open every day at 7 a.m.</p><div class="t-contact"><b>(407) 555-0117</b><span>45 Broadway, Kissimmee, FL</span></div></div><div><h4>Menu</h4><ul><li><a href="#">Breads</a></li><li><a href="#">Pastries</a></li><li><a href="#">Coffee</a></li><li><a href="#">Cakes</a></li></ul></div><div><h4>Visit</h4><ul><li><a href="#">Hours</a></li><li><a href="#">Location</a></li><li><a href="#">Parking</a></li></ul></div><div><h4>Company</h4><ul><li><a href="#">Our story</a></li><li><a href="#">Careers</a></li><li><a href="#">Contact</a></li></ul></div></div><div class="t-foot-bottom"><span>© 2026 Gulfcoast Bakehouse</span><span>Privacy · Terms · Accessibility</span></div></div></footer>
```

## Footers: Minimal strip
Tag: Minimal · Sample style: `linen`

Logo, links, phone and copyright on one tidy line.

```html
<footer class="tf tf-miniwrap"><div class="t-wrap tf-mini"><div class="t-logo t-disp"><span class="t-logo-mark"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 12.5l5 5L20 6.5"/></svg></span>Harlow &amp; Pierce</div><nav class="tf-links"><a href="#">Services</a><a href="#">Industries</a><a href="#">Case studies</a><a href="#">Team</a></nav><b>(407) 555-0126</b><small>© 2026 Harlow &amp; Pierce</small></div></footer>
```

## Footers: Mega footer
Tag: Complete · Sample style: `onyx`

Brand, three link columns, an hours table and social links.

```html
<footer class="t-foot tf"><div class="t-wrap"><div class="tf-mega"><div class="t-foot-brand"><div class="t-logo t-disp"><span class="t-logo-mark"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 20h18M6 16v-4M11 16V7M16 16v-6M21 16v-9"/></svg></span>Signalwise</div><p>Revenue analytics for B2B sales teams.</p><div class="t-contact"><b>(407) 555-0179</b><span>Orlando, FL · Remote</span></div></div><div><h4>Product</h4><ul><li><a href="#">Forecasting</a></li><li><a href="#">Deal risk</a></li><li><a href="#">Call insights</a></li><li><a href="#">Integrations</a></li></ul></div><div><h4>Company</h4><ul><li><a href="#">About</a></li><li><a href="#">Customers</a></li><li><a href="#">Careers</a></li></ul></div><div><h4>Resources</h4><ul><li><a href="#">Docs</a></li><li><a href="#">Security</a></li><li><a href="#">Contact</a></li></ul></div><div><h4>Hours</h4><dl class="tf-hours"><dt>Monday – Friday</dt><dd>8 AM – 6 PM</dd><dt>Saturday</dt><dd>9 AM – 2 PM</dd><dt>Sunday</dt><dd>Closed</dd></dl></div></div><div class="tf-social"><a href="#">Instagram</a><a href="#">Facebook</a><a href="#">Google reviews</a><a href="#">Nextdoor</a></div><div class="t-foot-bottom"><span>© 2026 Signalwise</span><span>Privacy · Terms · Accessibility</span></div></div></footer>
```

## Footers: Final ask
Tag: Converts · Sample style: `gilded-room`

The footer itself is the call to action: a huge closing line on the accent color.

```html
<footer class="tf tf-ask"><div class="t-wrap"><span class="t-eyebrow">Ready when you are</span><h2 class="t-disp">Come see the room in person</h2><div class="t-actions"><a class="t-btn t-btn-inv" href="#">Book a tour</a><a class="t-btn t-btn-line" href="#">(407) 555-0188</a></div><div class="tf-row"><nav class="tf-links"><a href="#">Weddings</a><a href="#">Galas</a><a href="#">Rentals</a><a href="#">Tours</a></nav><div class="tf-contact"><b>The Gilded Room</b><span>77 Lakeview Ave, Orlando, FL</span></div></div><div class="t-foot-bottom"><span>© 2026 The Gilded Room</span><span>Privacy · Terms · Accessibility</span></div></div></footer>
```

## Footers: Hours board
Tag: Walk-in · Sample style: `neon-taqueria`

Opening hours on a sign-style card, for shops, restaurants and salons.

```html
<footer class="t-foot tf"><div class="t-wrap"><div class="tf-board"><div class="tf-sign"><div class="tf-sign-head"><h4>Hours</h4><span class="t-chip">Open today</span></div><dl><dt>Monday – Friday</dt><dd>8 AM – 6 PM</dd><dt>Saturday</dt><dd>9 AM – 2 PM</dd><dt>Sunday</dt><dd class="off">Closed</dd></dl></div><div class="tf-brand"><div class="t-logo t-disp"><span class="t-logo-mark"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M2 12h2M20 12h2M5 5l1.5 1.5M17.5 17.5L19 19M19 5l-1.5 1.5M6.5 17.5L5 19"/></svg></span>Luna Taco Truck</div><p>Street tacos from the trompo, served until 2 a.m.</p><dl class="tf-dl"><dt>Call</dt><dd>(407) 555-0102</dd><dt>Visit</dt><dd>Weekly schedule online · Kissimmee, FL</dd></dl></div><div><h4>Quick links</h4><ul><li><a href="#">Menu</a></li><li><a href="#">Schedule</a></li><li><a href="#">Catering</a></li><li><a href="#">Merch</a></li></ul></div></div><div class="t-foot-bottom"><span>© 2026 Luna Taco Truck</span><span>Privacy · Terms · Accessibility</span></div></div></footer>
```

## Footers: Reviews footer
Tag: Trust · Sample style: `tidepool`

Three review cards above the link columns.

```html
<footer class="t-foot tf"><div class="t-wrap"><div class="tf-reviews"><figure class="tf-rev" style="margin:0"><div class="t-stars" aria-label="5 out of 5">★★★★★</div><p>“My son was scared of water in March. By June he was swimming the length of the pool.”</p><span>Priya N. · Parent of a 5-year-old</span></figure><figure class="tf-rev" style="margin:0"><div class="t-stars" aria-label="5 out of 5">★★★★★</div><p>“Showed up on time, did exactly what they promised, and the final price matched the quote.”</p><span>Alex R. · Customer</span></figure><figure class="tf-rev" style="margin:0"><div class="t-stars" aria-label="5 out of 5">★★★★★</div><p>“Friendly, fast and easy to book. Our whole street uses them now.”</p><span>Sam T. · Customer</span></figure></div><div class="t-foot-grid"><div class="t-foot-brand"><div class="t-logo t-disp"><span class="t-logo-mark"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 15c3 0 3-3 6-3s3 3 6 3 3-3 6-3M3 10c3 0 3-3 6-3s3 3 6 3 3-3 6-3"/></svg></span>Little Fins Swim School</div><p>Year-round indoor swim lessons for kids in Osceola County.</p><div class="t-contact"><b>(407) 555-0133</b><span>2200 Simpson Rd, Kissimmee, FL</span></div></div><div><h4>Lessons</h4><ul><li><a href="#">Parent &amp; tot</a></li><li><a href="#">Learn to swim</a></li><li><a href="#">Private</a></li><li><a href="#">Camps</a></li></ul></div><div><h4>School</h4><ul><li><a href="#">Coaches</a></li><li><a href="#">Our pool</a></li><li><a href="#">Safety</a></li></ul></div><div><h4>Help</h4><ul><li><a href="#">Schedule</a></li><li><a href="#">Pricing</a></li><li><a href="#">Contact</a></li></ul></div></div><div class="t-foot-bottom"><span>© 2026 Little Fins Swim School</span><span>Privacy · Terms · Accessibility</span></div></div></footer>
```

# Extras

## Extras: Stats band
Tag: Proof · Sample style: `fieldstone`

Four big numbers in a full-width band.

```html
<section class="t-statband"><div class="t-wrap"><ul><li><b class="t-disp">1,400</b><span>Doors managed</span></li><li><b class="t-disp">98.6%</b><span>Rent collected on time</span></li><li><b class="t-disp">21 days</b><span>Avg. time to lease</span></li><li><b class="t-disp">8%</b><span>flat management fee</span></li></ul></div></section>
```

## Extras: Testimonial
Tag: Trust · Sample style: `harbor-light`

One centered quote with stars and an avatar.

```html
<section class="t-sec t-quote"><div class="t-wrap"><figure class="t-quote-fig"><div class="t-stars" aria-label="Rated 5 out of 5">★★★★★</div><blockquote class="t-disp">“Maria has become part of our family. Mom looks forward to every visit, and I finally sleep through the night.”</blockquote><figcaption><span class="t-avatar">DR</span><div><b>Denise R.</b><span>Daughter of a client</span></div></figcaption></figure></div></section>
```

## Extras: Testimonial with photo
Tag: Trust · Sample style: `paper-ledger`

The quote beside a tall portrait photo frame.

```html
<section class="t-sec t-quote" data-side><div class="t-wrap"><div class="t-quote-grid"><figure class="t-ph" data-i="3"><span class="t-ph-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 20h18M6 16v-4M11 16V7M16 16v-6M21 16v-9"/></svg></span><figcaption><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 8h3l2-3h6l2 3h3v11H4z"/><circle cx="12" cy="13" r="3.5"/></svg><span>Coffee beside a laptop spreadsheet</span></figcaption></figure><figure class="t-quote-fig"><div class="t-stars" aria-label="Rated 5 out of 5">★★★★★</div><blockquote class="t-disp">“I used to spend Sundays on receipts. Now the books are closed before I think about them.”</blockquote><figcaption><span class="t-avatar">AM</span><div><b>Alicia M.</b><span>Owner, Bloom Café</span></div></figcaption></figure></div></div></section>
```

## Extras: Photo gallery
Tag: Photo · Sample style: `swiss-grid`

A four-photo grid with one tall and one wide frame.

```html
<section class="t-sec t-gallery"><div class="t-wrap"><div class="t-sec-head"><span class="t-eyebrow">In pictures</span><h2 class="t-h2 t-disp">A closer look</h2></div><div class="t-gal"><figure class="t-ph" data-i="1"><span class="t-ph-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 11l8-7 8 7v9H4z"/><path d="M10 20v-5h4v5"/></svg></span><figcaption><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 8h3l2-3h6l2 3h3v11H4z"/><circle cx="12" cy="13" r="3.5"/></svg><span>Finished modern medical office</span></figcaption></figure><figure class="t-ph" data-i="2"><span class="t-ph-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 20h18M6 16v-4M11 16V7M16 16v-6M21 16v-9"/></svg></span><figcaption><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 8h3l2-3h6l2 3h3v11H4z"/><circle cx="12" cy="13" r="3.5"/></svg><span>Superintendent reviewing drawings</span></figcaption></figure><figure class="t-ph" data-i="3"><span class="t-ph-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3l8 3v6c0 4.5-3.4 8-8 9-4.6-1-8-4.5-8-9V6z"/></svg></span><figcaption><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 8h3l2-3h6l2 3h3v11H4z"/><circle cx="12" cy="13" r="3.5"/></svg><span>Custom home exterior at dusk</span></figcaption></figure><figure class="t-ph" data-i="0"><span class="t-ph-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 21V5l8-2v18M12 8h8v13M2 21h20M7 8h2M7 12h2M7 16h2M15 12h2M15 16h2"/></svg></span><figcaption><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 8h3l2-3h6l2 3h3v11H4z"/><circle cx="12" cy="13" r="3.5"/></svg><span>Steel framing at a clinic site</span></figcaption></figure></div></div></section>
```

## Extras: Image & text rows
Tag: Story · Sample style: `sandstone`

Two alternating rows of photo and copy.

```html
<section class="t-sec t-story"><div class="t-wrap"><div class="t-story-row"><figure class="t-ph" data-i="1"><span class="t-ph-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z"/></svg></span><figcaption><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 8h3l2-3h6l2 3h3v11H4z"/><circle cx="12" cy="13" r="3.5"/></svg><span>Walnut kitchen with brass fixtures</span></figcaption></figure><div class="t-story-copy"><span class="t-eyebrow">Services</span><h3 class="t-h2 t-disp">Single room</h3><p class="t-lead">Layout, furnishings and styling for one room, start to finish.</p><a class="t-link" href="#">Learn more →</a></div></div><div class="t-story-row" data-rev><figure class="t-ph" data-i="2"><span class="t-ph-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 21V5l8-2v18M12 8h8v13M2 21h20M7 8h2M7 12h2M7 16h2M15 12h2M15 16h2"/></svg></span><figcaption><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 8h3l2-3h6l2 3h3v11H4z"/><circle cx="12" cy="13" r="3.5"/></svg><span>Designer with fabric swatches</span></figcaption></figure><div class="t-story-copy"><span class="t-eyebrow">Services</span><h3 class="t-h2 t-disp">Full home</h3><p class="t-lead">Every room designed as one story, with procurement and install.</p><a class="t-link" href="#">Learn more →</a></div></div></div></section>
```

## Extras: FAQ
Tag: Helpful · Sample style: `polar`

Expandable questions next to a heading and phone number.

```html
<section class="t-sec t-faq"><div class="t-wrap t-faq-grid"><div class="t-faq-side"><span class="t-eyebrow">FAQ</span><h2 class="t-h2 t-disp">Questions, answered</h2><p class="t-lead">Still unsure? Call (407) 555-0145 and talk to a real person.</p></div><div class="t-faq-list"><details open><summary>How do I get started?</summary><p>Save your spot online and we’ll text you when it’s time to come in.</p></details><details><summary>Where are you located?</summary><p>2105 Fortune Rd, Kissimmee, FL. Hours: Open daily 8am–8pm.</p></details><details><summary>What makes you different?</summary><p>Board-certified providers, on-site imaging and lab results sent to your phone.</p></details><details><summary>How can I reach you?</summary><p>Call (407) 555-0145 or send a request through this site. We reply within one business day.</p></details></div></div></section>
```

## Extras: Service area
Tag: Local · Sample style: `deep-canopy`

Town chips beside a map with the business pinned.

```html
<section class="t-sec t-area"><div class="t-wrap t-area-grid"><div class="t-area-copy"><span class="t-eyebrow">Service area</span><h2 class="t-h2 t-disp">Proudly serving Central Florida</h2><p class="t-lead">Based at 1550 Poinciana Blvd, Kissimmee, FL. Weekly pool and lawn care across Osceola and south Orange County.</p><ul class="t-towns"><li>Kissimmee</li><li>St. Cloud</li><li>Celebration</li><li>Poinciana</li><li>Lake Nona</li><li>Orlando</li><li>Davenport</li><li>Windermere</li></ul></div><div class="t-map" role="img" aria-label="Service area map"><span class="t-pin"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 21s-6-5.3-6-11a6 6 0 0 1 12 0c0 5.7-6 11-6 11z"/><circle cx="12" cy="10" r="2"/></svg></span><span class="t-map-label">Evergreen Pool &amp; Lawn</span></div></div></section>
```

## Extras: Pricing tables
Tag: Pricing · Sample style: `starfield`

Three plans with the middle one highlighted.

```html
<section class="t-sec t-pricing"><div class="t-wrap"><div class="t-sec-head t-center"><span class="t-eyebrow">Pricing</span><h2 class="t-h2 t-disp">Clear pricing, up front</h2><p class="t-lead">No setup fees and no surprises. Change plans anytime.</p></div><div class="t-plans"><div class="t-plan"><h3 class="t-disp">Buy</h3><div class="t-price"><b>$2.45</b><span>/watt installed</span></div><ul><li>Own it outright</li><li>Highest lifetime savings</li><li>25-year warranty</li></ul><a class="t-btn t-btn-ghost" href="#">See my savings</a></div><div class="t-plan" data-featured><span class="t-chip">Most popular</span><h3 class="t-disp">Finance</h3><div class="t-price"><b>$0</b><span> down</span></div><ul><li>Fixed monthly payment</li><li>Own it from day one</li><li>Battery included</li></ul><a class="t-btn" href="#">See my savings</a></div><div class="t-plan"><h3 class="t-disp">Lease</h3><div class="t-price"><b>$89</b><span>/mo</span></div><ul><li>No upfront cost</li><li>Maintenance included</li><li>Production guarantee</li></ul><a class="t-btn t-btn-ghost" href="#">See my savings</a></div></div></div></section>
```

## Extras: Logo strip
Tag: Proof · Sample style: `slate`

A row of partner or customer logos.

```html
<section class="tf-logos"><div class="t-wrap"><div class="t-logos"><small>Trusted by 6,000+ teams</small><span>Harbor &amp; Co</span><span>Northbeam</span><span>Oakline</span><span>Pinegrove</span><span>Lumen Dental</span></div></div></section>
```

## Extras: Scrolling ticker
Tag: Motion · Sample style: `riso-press`

A band of services scrolling sideways, flat or tilted.

```html
<section class="tf-tick"><div class="t-marquee"><div class="t-marquee-track"><span>Screen printing</span><span>Embroidery</span><span>Promo items</span><span>Rush orders</span><span>(407) 555-0122</span><span>Screen printing</span><span>Embroidery</span><span>Promo items</span><span>Rush orders</span><span>(407) 555-0122</span><span>Screen printing</span><span>Embroidery</span><span>Promo items</span><span>Rush orders</span><span>(407) 555-0122</span><span>Screen printing</span><span>Embroidery</span><span>Promo items</span><span>Rush orders</span><span>(407) 555-0122</span></div></div></section>
```
