# SiteGen premium heroes (16)

Animated heroes drawn in code. Each has its own CSS, HTML and a JavaScript `init` function. They don't use the style wrapper: place one at the top of the page inside `<div class="stage">`, then put the regular sections below it inside a `.tpl` wrapper whose colours suit the hero. Rewrite the copy for the client but keep the class names, `data-` attributes and any elements the script looks up.

## Shared setup (include once)
```css
.stage{container-type:inline-size}
@media (prefers-reduced-motion: reduce){ .stage *{animation:none!important;transition:none!important} }
```

## Quick index

| id | Name | Built for | Description |
|---|---|---|---|
| undertow | Undertow | Surf school | A dawn sea drawn live in code. |
| bloom | Bloom | Florist | A garden that grows as the page loads. |
| thermal | Thermal | Coffee roaster | Heat rising off a roaster. |
| firefly | Firefly | Wedding venue | Twilight in an old orange grove. |
| papercut | Paper Cut | Kids dentist | A cut-paper landscape for a kids’ dentist. |
| ink | Ink | Tattoo studio | Ink dropped into water. |
| radar | Radar | Hurricane shutters | A live weather radar centered on Kissimmee. |
| dough | Dough | Sourdough bakery | Dough, alive on the page. |
| bubbles | Bubbles | Car wash | A hero full of soap. |
| lagoon | Ripple | Pool builder | The whole hero is a swimming pool seen from above, framed in stone coping. |
| survey | Terrain | Land surveyor | A 3D wireframe of the land, drawn from a 64 by 44 grid and projected in perspective. |
| gears | Gears | Watch repair | A live watch movement. |
| vinyl | Vinyl | Record shop | A turntable you can actually play with. |
| press | Letterpress | Stationery & print | A working press bed. |
| kaleido | Kaleidoscope | Kids art studio | A kaleidoscope kids can actually draw in. |
| flap | Split-Flap | Travel agency | An airport departure board for a travel agency. |

## Undertow (`undertow`)
Built for: Surf school · Sample business: Second Light Surf School

A dawn sea drawn live in code.

Font link:
```html
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=Outfit:wght@400;500;600;700&display=swap">
```
CSS:
```css
.p-undertow{--ink:#F7EBDD;--deep:#0E3B4A;--deeper:#0A2C38;--coral:#FF7A59;--peach:#FFC9A3;--night:#141A3A;--line:rgba(247,235,221,.16);--pad:max(clamp(20px, 5cqw, 72px), calc((100cqw - 1240px) / 2), env(safe-area-inset-left, 0px));background:var(--deep);color:var(--ink);font-family:'Outfit',system-ui,sans-serif;font-size:17px;line-height:1.55;overflow:hidden;text-align:left}
.p-undertow *{box-sizing:border-box}
.p-undertow :where(a){color:inherit;text-decoration:none}
.p-undertow :where(h1,h2,h3,p,dl,dd,figure){margin:0}
.u-pad{padding-left:var(--pad);padding-right:var(--pad)}
.u-hero{position:relative;min-height:880px;display:flex;flex-direction:column}
.u-cv{position:absolute;inset:0;width:100%;height:100%;display:block}
.u-nav{position:relative;display:flex;align-items:center;gap:32px;padding-block:28px}
.u-logo{display:flex;flex-direction:column;font-family:'Instrument Serif',Georgia,serif;font-size:30px;line-height:1}
.u-logo small{font-family:'Outfit',sans-serif;font-size:10.5px;letter-spacing:.34em;text-transform:uppercase;opacity:.72;margin-top:6px}
.u-nav nav{display:flex;gap:30px;margin-left:auto;font-size:15px;opacity:.86}
.u-btn{display:inline-flex;align-items:center;justify-content:center;height:46px;padding:0 22px;border-radius:999px;background:var(--ink);color:var(--night);font-weight:600;font-size:15px;white-space:nowrap}
.u-btn-lg{height:56px;padding:0 28px;font-size:16px;background:var(--coral);color:#1B0F0A}
.u-copy{position:relative;display:flex;flex-direction:column;align-items:flex-start;gap:24px;padding-top:40px;max-width:940px;text-shadow:0 2px 30px rgba(12,14,40,.5)}
.u-kick{font-size:12px;font-weight:600;letter-spacing:.3em;text-transform:uppercase;opacity:.82}
.u-copy h1{font-family:'Instrument Serif',Georgia,serif;font-weight:400;font-size:clamp(58px,10.4cqw,136px);line-height:.88;letter-spacing:-.02em;text-wrap:balance}
.u-copy h1 em{color:var(--peach)}
.u-lead{font-size:19px;max-width:31em;opacity:.92}
.u-actions{display:flex;align-items:center;flex-wrap:wrap;gap:14px 20px}
.u-note{font-size:14px;opacity:.82}
.u-chip{position:absolute;right:var(--pad);bottom:32px;display:flex;align-items:center;gap:10px;padding:10px 16px;border-radius:999px;background:rgba(10,30,40,.45);-webkit-backdrop-filter:blur(8px);backdrop-filter:blur(8px);border:1px solid var(--line);font-size:13px}
.u-chip i{width:8px;height:8px;border-radius:50%;background:#7CF2C4;box-shadow:0 0 0 4px rgba(124,242,196,.2)}
.u-sec{padding-block:112px}
.u-report{background:linear-gradient(var(--deep),var(--deeper))}
.u-head{display:flex;flex-direction:column;gap:14px;margin-bottom:48px;max-width:780px}
.u-head h2{font-family:'Instrument Serif',Georgia,serif;font-weight:400;font-size:clamp(40px,5.4cqw,72px);line-height:.98;letter-spacing:-.015em;text-wrap:balance}
.u-head h2 em{color:var(--peach)}
.u-rgrid{display:grid;grid-template-columns:minmax(0,.8fr) minmax(0,1.2fr);gap:48px;align-items:stretch}
.u-stats{display:grid;grid-template-columns:1fr 1fr;border-top:1px solid var(--line);align-content:start}
.u-stats div{padding:24px 0;border-bottom:1px solid var(--line)}
.u-stats div:nth-child(odd){padding-right:20px;border-right:1px solid var(--line)}
.u-stats div:nth-child(even){padding-left:24px}
.u-stats dt{font-size:12px;letter-spacing:.2em;text-transform:uppercase;opacity:.7}
.u-stats dd{font-family:'Instrument Serif',serif;font-size:58px;line-height:1.05;font-variant-numeric:tabular-nums}
.u-stats small{font-family:'Outfit',sans-serif;font-size:15px;margin-left:6px;opacity:.75}
.u-tide{border:1px solid var(--line);border-radius:20px;padding:24px;background:rgba(255,255,255,.03);display:flex;flex-direction:column;gap:14px;min-width:0}
.u-tide svg{width:100%;height:auto;display:block;overflow:visible}
.u-tide figcaption{font-size:14px;opacity:.8}
.u-lessons{background:var(--deeper)}
.u-wax{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:32px}
.u-label{position:relative;display:flex;flex-direction:column;align-items:center;gap:14px;padding:30px 24px 28px;border-radius:30px;background:var(--c);color:var(--night);transform:rotate(var(--r));box-shadow:0 26px 40px -24px rgba(0,0,0,.65);text-align:center;transition:transform .3s ease}
.u-label:hover{transform:rotate(0deg) translateY(-6px)}
.u-emb{position:relative;width:min(230px,100%);aspect-ratio:1}
.u-emb svg{position:absolute;inset:0;width:100%;height:100%}
.u-emb text{font:600 11.5px 'Outfit',sans-serif;letter-spacing:.24em;fill:#141A3A}
.u-emb circle{fill:none;stroke:#141A3A;stroke-width:1.2}
.u-emb h3{position:absolute;inset:0;display:grid;place-items:center;padding:46px;font-family:'Instrument Serif',serif;font-weight:400;font-style:italic;font-size:36px;line-height:.95}
.u-label p{font-size:13px;font-weight:600;letter-spacing:.14em;text-transform:uppercase}
.u-label b{font-family:'Instrument Serif',serif;font-weight:400;font-size:52px;line-height:1}
.u-label span{font-size:14px;opacity:.8}
.u-foot{display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:12px 32px;padding-block:32px;border-top:1px solid var(--line);font-size:14px;background:var(--deeper)}
.u-foot b{font-family:'Instrument Serif',serif;font-weight:400;font-size:24px}
@container (max-width:760px){
 .u-nav nav{display:none}
 .u-nav > .u-btn{margin-left:auto}
 .u-hero{min-height:780px}
 .u-copy{padding-top:16px}
 .u-lead{font-size:17px}
 .u-rgrid,.u-wax{grid-template-columns:1fr}
 .u-sec{padding-block:72px}
 .u-chip{left:var(--pad);right:auto}
 .u-stats dd{font-size:42px}
}
```
HTML (goes inside `<div class="stage">`):
```html
<div class="p-undertow">
<section class="u-hero">
<canvas class="u-cv" aria-hidden="true"></canvas>
<header class="u-nav u-pad"><a class="u-logo" href="#">Second Light<small>Surf School</small></a><nav><a href="#">Lessons</a><a href="#">Camps</a><a href="#">Rentals</a><a href="#">Surf report</a></nav><a class="u-btn" href="#">Book a lesson</a></header>
<div class="u-pad"><div class="u-copy">
<p class="u-kick">New Smyrna Beach · Since 2009</p>
<h1>Catch the <em>second</em> light.</h1>
<p class="u-lead">Dawn lessons on one of Florida’s most consistent beach breaks. Soft-top boards, wetsuits and a coach in the water beside you the whole session.</p>
<div class="u-actions"><a class="u-btn u-btn-lg" href="#">Book a dawn lesson</a><span class="u-note">From $85 · ages 6 and up</span></div>
</div></div>
<div class="u-chip"><i></i>Dawn session 6:30 AM · 2–3 ft · glassy</div>
</section>



</div>
```
Script (runs once at the end of `<body>`):
```html
<script>
(function(root){
    const hero=root.querySelector('.u-hero'), cv=root.querySelector('.u-cv'), ctx=cv.getContext('2d');
    const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
    let W=1,H=1,D=1,raf=0,t=0,mx=.45,tmx=.45;
    const lerp=(a,b,k)=>a+(b-a)*k;
    const mix=(c1,c2,k)=>'rgb('+c1.map((v,i)=>Math.round(lerp(v,c2[i],k))).join(',')+')';
    const BACK=[106,96,140], FRONT=[14,59,74], N=18;
    function size(){const r=hero.getBoundingClientRect();D=Math.min(2,window.devicePixelRatio||1);W=Math.max(1,Math.round(r.width));H=Math.max(1,Math.round(r.height));cv.width=W*D;cv.height=H*D;ctx.setTransform(D,0,0,D,0,0);}
    function frame(){
      t+=0.016; mx+=(tmx-mx)*0.04;
      const hz=H*(W<760?0.66:0.6), sx=W*(W<760?0.78:0.7);
      const g=ctx.createLinearGradient(0,0,0,hz);g.addColorStop(0,'#141A3A');g.addColorStop(.5,'#3F3567');g.addColorStop(.82,'#C9707A');g.addColorStop(1,'#F6B07F');
      ctx.fillStyle=g;ctx.fillRect(0,0,W,hz+2);
      const sg=ctx.createRadialGradient(sx,hz,0,sx,hz,Math.max(W,H)*.4);sg.addColorStop(0,'rgba(255,224,180,.9)');sg.addColorStop(.1,'rgba(255,200,150,.45)');sg.addColorStop(1,'rgba(255,160,120,0)');
      ctx.fillStyle=sg;ctx.fillRect(0,0,W,hz);
      ctx.fillStyle='#FFE6C2';ctx.beginPath();ctx.arc(sx,hz,46,Math.PI,0);ctx.fill();
      const swell=0.7+mx*0.8, step=Math.max(4,W/200);
      for(let i=0;i<N;i++){
        const k=i/(N-1), y0=hz+(H-hz)*Math.pow(k,1.7), amp=(1.5+k*k*26)*swell, wl=40+k*260, sp=0.6+k*0.9, ph=i*1.7;
        const ys=[];
        ctx.beginPath();ctx.moveTo(0,H);
        for(let x=0;x<=W+step;x+=step){const y=y0+Math.sin(x/wl+t*sp+ph)*amp+Math.sin(x/(wl*.37)-t*sp*1.3+ph)*amp*.25;ys.push([x,y]);ctx.lineTo(x,y);}
        ctx.lineTo(W+step,H);ctx.closePath();
        ctx.fillStyle=mix(BACK,FRONT,Math.pow(k,.6));ctx.fill();
        ctx.beginPath();ys.forEach((p,j)=>j?ctx.lineTo(p[0],p[1]):ctx.moveTo(p[0],p[1]));
        ctx.strokeStyle='rgba(255,226,196,'+(0.08+0.22*(1-k))+')';ctx.lineWidth=1+k*1.5;ctx.stroke();
        if(k>0.7){ctx.fillStyle='rgba(247,235,221,'+((k-.7)*1.5)+')';for(let j=0;j<ys.length;j+=3){const p=ys[j];if(Math.sin(p[0]/wl+t*sp+ph)<-0.6){ctx.beginPath();ctx.arc(p[0]+Math.sin(j+t)*3,p[1]-2,1+k*1.6,0,7);ctx.fill();}}}
      }
      ctx.globalCompositeOperation='lighter';
      for(let j=0;j<46;j++){const k=j/46,y=hz+4+Math.pow(k,1.5)*(H-hz)*.85,w=(14+k*120)*(0.5+0.5*Math.sin(t*3+j*1.9)),x=sx+Math.sin(t*1.3+j)*k*40-w/2;ctx.fillStyle='rgba(255,214,170,'+(0.35*(1-k))+')';ctx.fillRect(x,y,w,1.5+k*2);}
      ctx.globalCompositeOperation='source-over';
    }
    function loop(){frame();raf=requestAnimationFrame(loop);}
    const move=e=>{const r=hero.getBoundingClientRect();tmx=Math.min(1,Math.max(0,(e.clientX-r.left)/r.width));};
    hero.addEventListener('pointermove',move);
    const ro=new ResizeObserver(()=>{size();frame();});ro.observe(hero);
    size(); if(reduce){frame();} else loop();
    return ()=>{cancelAnimationFrame(raf);ro.disconnect();hero.removeEventListener('pointermove',move);};
  })(document.querySelector(".p-undertow"));
</script>
```

## Bloom (`bloom`)
Built for: Florist · Sample business: Wildling Flower Studio

A garden that grows as the page loads.

Font link:
```html
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght@0,9..144,300..600;1,9..144,300..600&family=Figtree:wght@400;500;600;700&family=IBM+Plex+Mono:wght@400;500&display=swap">
```
CSS:
```css
.p-bloom{--paper:#F4EDE1;--card:#FBF8F2;--ink:#2E2A24;--rose:#B4566A;--sage:#6E8460;--muted:#6E665C;--line:#DDD3C3;--pad:max(clamp(20px, 5cqw, 72px), calc((100cqw - 1240px) / 2), env(safe-area-inset-left, 0px));background:var(--paper);color:var(--ink);font-family:'Figtree',system-ui,sans-serif;font-size:17px;line-height:1.55;overflow:hidden;text-align:left}
.p-bloom *{box-sizing:border-box}
.p-bloom :where(a){color:inherit;text-decoration:none}
.p-bloom :where(h1,h2,h3,p,dl,dd){margin:0}
.b-pad{padding-left:var(--pad);padding-right:var(--pad)}
.b-hero{position:relative;min-height:880px;cursor:crosshair;touch-action:manipulation}
.b-cv{position:absolute;inset:0;width:100%;height:100%;display:block}
.b-grain{position:absolute;inset:0;pointer-events:none;opacity:.32;mix-blend-mode:multiply;background:url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='220' height='220'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='.8' numOctaves='3' stitchTiles='stitch'/><feColorMatrix values='0 0 0 0 0.2 0 0 0 0 0.15 0 0 0 0 0.1 0 0 0 .4 0'/></filter><rect width='100%' height='100%' filter='url(%23n)'/></svg>")}
.b-nav{position:relative;display:flex;align-items:center;gap:30px;padding-block:28px;cursor:auto}
.b-logo{font-family:'Fraunces',Georgia,serif;font-style:italic;font-size:32px;line-height:1;font-variation-settings:'opsz' 144}
.b-logo small{display:block;font-family:'Figtree',sans-serif;font-style:normal;font-size:11px;letter-spacing:.3em;text-transform:uppercase;color:var(--muted);margin-top:6px}
.b-nav nav{margin-left:auto;display:flex;gap:28px;font-size:15px;color:var(--muted)}
.b-btn{display:inline-flex;align-items:center;justify-content:center;height:48px;padding:0 24px;border-radius:999px;background:var(--ink);color:var(--paper);font-weight:600;font-size:15px;white-space:nowrap;cursor:pointer}
.b-btn-rose{background:var(--rose);color:#FFFFFF}
.b-btn-line{background:transparent;color:inherit;box-shadow:inset 0 0 0 1.5px currentColor}
.b-copy{position:relative;max-width:640px;display:flex;flex-direction:column;align-items:flex-start;gap:24px;padding-top:52px;pointer-events:none}
.b-copy a{pointer-events:auto}
.b-kick{font-size:12px;font-weight:600;letter-spacing:.28em;text-transform:uppercase;color:var(--rose)}
.b-copy h1{font-family:'Fraunces',Georgia,serif;font-weight:300;font-size:clamp(56px,8.4cqw,116px);line-height:.94;letter-spacing:-.025em;font-variation-settings:'opsz' 144;text-wrap:balance}
.b-copy h1 em{font-weight:400;color:var(--rose)}
.b-lead{font-size:19px;color:var(--muted);max-width:28em}
.b-actions{display:flex;flex-wrap:wrap;gap:12px}
.b-hint{display:inline-flex;align-items:center;gap:8px;font-family:'IBM Plex Mono',monospace;font-size:12.5px;color:var(--muted)}
.b-hint i{width:7px;height:7px;border-radius:50%;background:var(--rose)}
.b-sec{padding-block:112px}
.b-head{max-width:820px;display:flex;flex-direction:column;gap:16px;margin-bottom:64px}
.b-head h2{font-family:'Fraunces',serif;font-weight:300;font-size:clamp(38px,5cqw,66px);line-height:1;letter-spacing:-.02em;font-variation-settings:'opsz' 144;text-wrap:balance}
.b-head h2 em{color:var(--rose)}
.b-sheets{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:28px}
.b-sheet{position:relative;display:flex;flex-direction:column;gap:16px;background:var(--card);padding:30px 20px 20px;box-shadow:0 1px 0 var(--line),0 18px 30px -22px rgba(46,42,36,.45);transform:rotate(var(--r))}
.b-sheet::before{content:"";position:absolute;top:-12px;left:50%;width:96px;height:26px;margin-left:-48px;background:rgba(214,198,168,.72);transform:rotate(-2deg)}
.b-sheet svg{width:100%;height:220px}
.b-label{border:1px solid var(--ink);padding:12px 14px;font-family:'IBM Plex Mono',monospace;font-size:12px;display:flex;flex-direction:column;gap:6px;background:var(--card)}
.b-no{display:flex;justify-content:space-between;color:var(--muted)}
.b-label h3{font-family:'Fraunces',serif;font-style:italic;font-weight:400;font-size:21px;line-height:1.1}
.b-label p{color:var(--muted)}
.b-label dl{display:grid;grid-template-columns:auto 1fr;gap:2px 10px}
.b-label dd{text-align:right}
.b-price{font-family:'Fraunces',serif;font-size:21px;color:var(--rose)}
.b-band{display:grid;grid-template-columns:1fr 1fr;gap:28px}
.b-card{display:flex;flex-direction:column;align-items:flex-start;gap:16px;padding:44px;background:var(--card);border:1px solid var(--line)}
.b-card.dark{background:var(--ink);color:var(--paper);border-color:var(--ink)}
.b-card.dark .b-kick{color:#E7A9B4}
.b-card.dark .b-price{color:#E7A9B4}
.b-card h3{font-family:'Fraunces',serif;font-weight:300;font-size:46px;line-height:1;letter-spacing:-.02em;font-variation-settings:'opsz' 144}
.b-card p{opacity:.82;max-width:30em}
.b-foot{display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:12px 32px;padding-block:32px;border-top:1px solid var(--line);font-size:14px;color:var(--muted)}
.b-foot .b-logo{color:var(--ink);font-size:26px}
@container (max-width:760px){
 .b-nav nav{display:none}
 .b-nav > .b-btn{margin-left:auto}
 .b-hero{min-height:800px}
 .b-copy{padding-top:16px}
 .b-lead{font-size:17px}
 .b-sheets{grid-template-columns:1fr 1fr;gap:20px}
 .b-band{grid-template-columns:1fr}
 .b-card{padding:28px}
 .b-sec{padding-block:72px}
}
@container (max-width:460px){ .b-sheets{grid-template-columns:1fr} }
```
HTML (goes inside `<div class="stage">`):
```html
<div class="p-bloom">
<section class="b-hero">
<canvas class="b-cv" aria-hidden="true"></canvas>
<div class="b-grain"></div>
<header class="b-nav b-pad"><a class="b-logo" href="#">Wildling<small>Flower studio</small></a><nav><a href="#">Bouquets</a><a href="#">Weddings</a><a href="#">Sunday stems</a><a href="#">Workshops</a></nav><a class="b-btn" href="#">Order flowers</a></header>
<div class="b-pad"><div class="b-copy">
<p class="b-kick">Winter Park, Florida</p>
<h1>Grown slowly, <em>arranged by hand.</em></h1>
<p class="b-lead">Seasonal flowers from Florida growers, gathered loose and wild and never in foam. Same-day delivery across Winter Park and Orlando when you order by 1 PM.</p>
<div class="b-actions"><a class="b-btn b-btn-rose" href="#">Shop this week’s flowers</a><a class="b-btn b-btn-line" href="#">Wedding florals</a></div>
<p class="b-hint"><i></i>Tap anywhere to plant a flower</p>
</div></div>
</section>



</div>
```
Script (runs once at the end of `<body>`):
```html
<script>
(function(root){
    const hero=root.querySelector('.b-hero'), cv=root.querySelector('.b-cv'), ctx=cv.getContext('2d');
    const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
    const PAL=[['#E8A0A0','#C97272'],['#EE8A6A','#C9583D'],['#EDB95A','#C98E2E'],['#B6A5DD','#8A78BE'],['#F3CFC9','#DFA59C'],['#D4637A','#A23F56']];
    const KINDS=['daisy','cosmos','rose','tulip','pom'];
    let W=0,H=0,D=1,raf=0,flowers=[];const t0=performance.now();
    const now=()=>reduce?1000:(performance.now()-t0)/1000;
    const rand=(a,b)=>a+Math.random()*(b-a), pick=a=>a[Math.floor(Math.random()*a.length)];
    const ease=x=>1-Math.pow(1-x,3);
    function make(bx,tx,ty,start){return{bx,tx,ty,cx:bx+rand(-60,60),start,dur:rand(1.8,2.8),kind:pick(KINDS),pal:pick(PAL),s:rand(.8,1.25),ph:rand(0,6.28),rot:rand(0,6.28),lf:Math.random()<.5?1:-1};}
    function seed(){flowers=[];const narrow=W<760,n=narrow?9:16,T=now();
      for(let i=0;i<n;i++){const k=i/(n-1);const bx=narrow?rand(0,W):W*(.44+.56*k)+rand(-20,20);const ty=narrow?H*rand(.62,.88):H*rand(.2,.72);flowers.push(make(bx,bx+rand(-50,50),ty,T+.15+i*.11));}
      if(!narrow)for(let i=0;i<4;i++){const bx=W*rand(.02,.36);flowers.push(make(bx,bx+rand(-30,30),H*rand(.82,.92),T+.6+i*.2));}}
    function size(){const r=hero.getBoundingClientRect();D=Math.min(2,window.devicePixelRatio||1);const nw=Math.max(1,Math.round(r.width)),nh=Math.max(1,Math.round(r.height));const big=Math.abs(nw-W)>60||Math.abs(nh-H)>60;W=nw;H=nh;cv.width=W*D;cv.height=H*D;ctx.setTransform(D,0,0,D,0,0);if(big)seed();}
    function q(f,u,sw){const x0=f.bx,y0=H+12,x2=f.tx+sw,y2=f.ty,x1=f.cx+sw*.4,y1=(H+f.ty)/2,a=1-u;return[a*a*x0+2*a*u*x1+u*u*x2,a*a*y0+2*a*u*y1+u*u*y2];}
    function petals(n,len,wid,col,stroke){for(let i=0;i<n;i++){ctx.rotate(Math.PI*2/n);ctx.beginPath();ctx.ellipse(len/2,0,len/2,wid,0,0,7);ctx.fillStyle=col;ctx.fill();if(stroke){ctx.strokeStyle=stroke;ctx.lineWidth=.8;ctx.stroke();}}}
    function head(f,x,y,s,T){ctx.save();ctx.translate(x,y);const wob=Math.sin(T*.6+f.ph)*.05;ctx.rotate(f.kind==='tulip'?wob:f.rot+wob);ctx.scale(s,s);const c=f.pal[0],d=f.pal[1];
      if(f.kind==='daisy'){petals(18,26,4.2,'#FBF6EC','rgba(46,42,36,.2)');ctx.fillStyle='#E8B04A';ctx.beginPath();ctx.arc(0,0,6.5,0,7);ctx.fill();}
      else if(f.kind==='cosmos'){petals(8,30,9,c,'rgba(46,42,36,.12)');ctx.fillStyle='#E8B04A';ctx.beginPath();ctx.arc(0,0,6,0,7);ctx.fill();}
      else if(f.kind==='rose'){for(let i=0;i<7;i++){const r=24-i*3.2;ctx.rotate(.7);ctx.fillStyle=i%2?c:d;ctx.beginPath();ctx.ellipse(i*.6,0,r,r*.86,0,0,7);ctx.fill();}}
      else if(f.kind==='tulip'){ctx.fillStyle=d;ctx.beginPath();ctx.ellipse(-8,-14,10,20,-.35,0,7);ctx.fill();ctx.beginPath();ctx.ellipse(8,-14,10,20,.35,0,7);ctx.fill();ctx.fillStyle=c;ctx.beginPath();ctx.ellipse(0,-12,10,22,0,0,7);ctx.fill();}
      else{for(let i=0;i<46;i++){const a=i*2.39996,r=Math.sqrt(i/46)*20;ctx.fillStyle=i%3?c:d;ctx.beginPath();ctx.arc(Math.cos(a)*r,Math.sin(a)*r,3.2,0,7);ctx.fill();}}
      ctx.restore();}
    function draw(T){ctx.clearRect(0,0,W,H);
      for(const f of flowers){const g=Math.max(0,Math.min(1,(T-f.start)/f.dur));if(g<=0)continue;const e=ease(g),sw=Math.sin(T*.9+f.ph)*7*e;
        ctx.strokeStyle='#6E8460';ctx.lineWidth=2.2*f.s;ctx.lineCap='round';ctx.beginPath();
        for(let i=0;i<=28;i++){const p=q(f,i/28*e,sw);i?ctx.lineTo(p[0],p[1]):ctx.moveTo(p[0],p[1]);}ctx.stroke();
        [[.32,1],[.55,-1]].forEach(([u,side])=>{const lg=Math.min(1,Math.max(0,(e-u)/.2));if(!lg)return;const p=q(f,u,sw),p2=q(f,u+.01,sw);const ang=Math.atan2(p2[1]-p[1],p2[0]-p[0]);ctx.save();ctx.translate(p[0],p[1]);ctx.rotate(ang+side*f.lf);ctx.fillStyle='#93A983';ctx.beginPath();ctx.ellipse(15*f.s*lg,0,15*f.s*lg,5*f.s*lg,0,0,7);ctx.fill();ctx.strokeStyle='rgba(46,42,36,.25)';ctx.lineWidth=.8;ctx.beginPath();ctx.moveTo(0,0);ctx.lineTo(28*f.s*lg,0);ctx.stroke();ctx.restore();});
        const hg=(e-.82)/.18;if(hg>0){const p=q(f,e,sw);head(f,p[0],p[1],f.s*ease(Math.min(1,hg)),T);}
      }}
    function loop(){draw(now());raf=requestAnimationFrame(loop);}
    const click=e=>{if(e.target.closest('a,button'))return;const r=hero.getBoundingClientRect();const x=e.clientX-r.left,y=e.clientY-r.top;flowers.push(make(x+rand(-30,30),x,y,now()));if(flowers.length>70)flowers.splice(0,1);if(reduce)draw(now());};
    hero.addEventListener('click',click);
    const ro=new ResizeObserver(()=>{size();draw(now());});ro.observe(hero);
    size(); if(reduce)draw(now()); else loop();
    return ()=>{cancelAnimationFrame(raf);ro.disconnect();hero.removeEventListener('click',click);};
  })(document.querySelector(".p-bloom"));
</script>
```

## Thermal (`thermal`)
Built for: Coffee roaster · Sample business: Ember & Bean Roasters

Heat rising off a roaster.

Font link:
```html
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Big+Shoulders+Stencil+Display:wght@600;800;900&family=IBM+Plex+Mono:wght@400;500;600&display=swap">
```
CSS:
```css
.p-thermal{--bg:#0D0A08;--panel:#15100C;--cream:#F3E6D3;--ember:#FF6A1A;--rust:#C2410C;--muted:#A8988A;--line:#2E241D;--pad:max(clamp(20px, 5cqw, 72px), calc((100cqw - 1240px) / 2), env(safe-area-inset-left, 0px));background:var(--bg);color:var(--cream);font-family:'IBM Plex Mono',ui-monospace,monospace;font-size:15px;line-height:1.6;overflow:hidden;text-align:left}
.p-thermal *{box-sizing:border-box}
.p-thermal :where(a){color:inherit;text-decoration:none}
.p-thermal :where(h1,h2,h3,p){margin:0}
.r-pad{padding-left:var(--pad);padding-right:var(--pad)}
.r-hero{position:relative;min-height:880px;display:flex;flex-direction:column}
.r-cv{position:absolute;inset:0;width:100%;height:100%;display:block}
.r-nav{position:relative;display:flex;align-items:center;gap:28px;padding-block:26px;font-size:12.5px;text-transform:uppercase;letter-spacing:.14em}
.r-logo{font-family:'Big Shoulders Stencil Display',Impact,sans-serif;font-weight:900;font-size:32px;letter-spacing:.02em;line-height:1}
.r-logo span{color:var(--ember)}
.r-nav nav{margin-left:auto;display:flex;gap:26px;color:var(--muted)}
.r-btn{display:inline-flex;align-items:center;justify-content:center;height:46px;padding:0 20px;background:var(--ember);color:#1A0B03;font-weight:600;font-size:12.5px;letter-spacing:.12em;text-transform:uppercase;white-space:nowrap}
.r-btn-line{background:transparent;color:var(--cream);box-shadow:inset 0 0 0 1px var(--cream)}
.r-body{position:relative;flex:1;display:grid;grid-template-columns:minmax(0,1.3fr) minmax(0,.7fr);gap:48px;align-items:end;padding-block:24px 72px}
.r-copy{display:flex;flex-direction:column;gap:28px}
.r-h1{font-family:'Big Shoulders Stencil Display',Impact,sans-serif;font-weight:900;text-transform:uppercase;font-size:clamp(84px,14.5cqw,212px);line-height:.8;letter-spacing:-.005em}
.r-h1 span{display:block}
.r-temp{display:inline-block;font-family:'IBM Plex Mono',monospace;font-style:normal;font-weight:500;font-size:.13em;letter-spacing:.08em;color:var(--ember);border:1px solid var(--ember);padding:.35em .6em .3em;vertical-align:middle;position:relative;top:-.55em;margin-left:.3em}
.r-lead{max-width:40em;color:#D9CBB8}
.r-actions{display:flex;flex-wrap:wrap;gap:12px}
.r-log{border:1px solid var(--line);background:rgba(13,10,8,.66);-webkit-backdrop-filter:blur(10px);backdrop-filter:blur(10px);padding:22px;display:flex;flex-direction:column;font-size:13px}
.r-log-head{display:flex;justify-content:space-between;align-items:center;gap:12px;padding-bottom:12px;margin-bottom:6px;border-bottom:1px dashed var(--line);text-transform:uppercase;letter-spacing:.12em;font-size:11.5px;color:var(--muted)}
.r-live{display:inline-flex;align-items:center;gap:6px;color:var(--ember)}
.r-live i{width:7px;height:7px;border-radius:50%;background:var(--ember);animation:r-blink 1.2s steps(1) infinite}
@keyframes r-blink{50%{opacity:.2}}
.r-row{display:flex;justify-content:space-between;gap:16px;padding:7px 0;border-bottom:1px dotted var(--line)}
.r-row:last-child{border-bottom:0}
.r-row span{color:var(--muted)}
.r-row b{font-weight:500;font-variant-numeric:tabular-nums;text-align:right}
.r-sec{padding-block:112px}
.r-curve{background:var(--panel);border-block:1px solid var(--line)}
.r-head{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:20px 64px;align-items:end;margin-bottom:48px}
.r-kick{font-size:12px;letter-spacing:.2em;text-transform:uppercase;color:var(--ember);margin-bottom:14px}
.r-h2{font-family:'Big Shoulders Stencil Display',Impact,sans-serif;font-weight:800;text-transform:uppercase;font-size:clamp(52px,7cqw,100px);line-height:.84}
.r-head p{color:var(--muted);max-width:46ch}
.r-chart{overflow-x:auto}
.r-chart svg{display:block;width:100%;min-width:640px;height:auto}
.r-legend{display:flex;flex-wrap:wrap;gap:8px 24px;margin-top:18px;font-size:12px;color:var(--muted)}
.r-legend span{display:inline-flex;align-items:center;gap:8px}
.r-legend i{width:22px;height:0;border-top:2.5px solid var(--cream)}
.r-legend i.d{border-top:2px dashed var(--ember)}
.r-legend i.b{height:10px;border:0;background:rgba(255,106,26,.25)}
.r-bags{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:28px;align-items:end}
.r-bag{position:relative;display:flex;flex-direction:column;gap:18px;padding:48px 24px 26px;background:var(--c);color:var(--k);-webkit-mask:conic-gradient(from 135deg at top,#0000,#000 1deg 89deg,#0000 90deg) top/22px 11px repeat-x,linear-gradient(#000 0 0) 0 11px/100% calc(100% - 11px) no-repeat;mask:conic-gradient(from 135deg at top,#0000,#000 1deg 89deg,#0000 90deg) top/22px 11px repeat-x,linear-gradient(#000 0 0) 0 11px/100% calc(100% - 11px) no-repeat}
.r-bag:nth-child(2){padding-top:96px}
.r-bag::before{content:"";position:absolute;top:30px;right:24px;width:22px;height:22px;border-radius:50%;border:2px solid currentColor;opacity:.45}
.r-bag-kick{font-size:11.5px;letter-spacing:.16em;text-transform:uppercase;opacity:.8}
.r-bag h3{font-family:'Big Shoulders Stencil Display',Impact,sans-serif;font-weight:900;text-transform:uppercase;font-size:58px;line-height:.82}
.r-sticker{background:#F7EFE2;color:#1A1512;padding:14px 16px;display:flex;flex-direction:column;font-size:12px}
.r-sticker .r-row{border-color:#D8CBB8}
.r-sticker .r-row span{color:#6B5E52}
.r-notes{padding-top:10px;font-size:13px}
.r-level{display:flex;align-items:center;gap:6px;font-size:11px;text-transform:uppercase;letter-spacing:.12em}
.r-level i{width:14px;height:14px;border-radius:50%;border:1.5px solid currentColor}
.r-level i.on{background:currentColor}
.r-level span{margin-left:6px}
.r-price{display:flex;justify-content:space-between;align-items:baseline;gap:12px;font-size:12px;border-top:1px solid currentColor;padding-top:14px}
.r-price b{font-family:'Big Shoulders Stencil Display',Impact,sans-serif;font-size:40px;font-weight:800;line-height:1}
.r-foot{display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:12px 32px;padding-block:32px;border-top:1px solid var(--line);font-size:13px;color:var(--muted)}
@container (max-width:760px){
 .r-nav nav{display:none}
 .r-nav > .r-btn{margin-left:auto}
 .r-hero{min-height:820px}
 .r-body,.r-head,.r-bags{grid-template-columns:1fr}
 .r-body{gap:32px;padding-block:24px 48px}
 .r-bag:nth-child(2){padding-top:48px}
 .r-sec{padding-block:72px}
}
```
HTML (goes inside `<div class="stage">`):
```html
<div class="p-thermal">
<section class="r-hero">
<canvas class="r-cv" aria-hidden="true"></canvas>
<header class="r-nav r-pad"><a class="r-logo" href="#">Ember <span>&amp;</span> Bean</a><nav><a href="#">Coffee</a><a href="#">Subscriptions</a><a href="#">Wholesale</a><a href="#">Café</a></nav><a class="r-btn" href="#">Shop beans</a></header>
<div class="r-body r-pad">
<div class="r-copy">
<h1 class="r-h1"><span>Roasted</span><span>this <em class="r-temp">416°F</em></span><span>morning.</span></h1>
<p class="r-lead">Small-batch coffee roasted on a 15-kilo drum in downtown Kissimmee, every Tuesday and Friday. Bags ship the same afternoon, so it reaches you within days of the roast.</p>
<div class="r-actions"><a class="r-btn" href="#">Shop fresh roasts</a><a class="r-btn r-btn-line" href="#">Start a subscription</a></div>
</div>
<aside class="r-log" aria-label="Roast log"><div class="r-log-head"><span>Roast log · Batch 1187</span><span class="r-live"><i></i>Today</span></div>
<div class="r-row"><span>Origin</span><b>Huila, Colombia</b></div><div class="r-row"><span>Process</span><b>Washed</b></div><div class="r-row"><span>Batch size</span><b>12 kg green</b></div><div class="r-row"><span>Charge</span><b>400°F</b></div><div class="r-row"><span>Turning point</span><b>1:32 · 196°F</b></div><div class="r-row"><span>First crack</span><b>8:42 · 388°F</b></div><div class="r-row"><span>Drop</span><b>10:51 · 416°F</b></div><div class="r-row"><span>Development</span><b>19.8%</b></div>
</aside>
</div>
</section>



</div>
```
Script (runs once at the end of `<body>`):
```html
<script>
(function(root){
    const hero=root.querySelector('.r-hero'), cv=root.querySelector('.r-cv'), ctx=cv.getContext('2d');
    const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
    let W=1,H=1,D=1,raf=0,t=0,px=-1,py=-1;const P=[];
    function size(){const r=hero.getBoundingClientRect();D=Math.min(2,window.devicePixelRatio||1);W=Math.max(1,Math.round(r.width));H=Math.max(1,Math.round(r.height));cv.width=W*D;cv.height=H*D;ctx.setTransform(D,0,0,D,0,0);ctx.fillStyle='#0D0A08';ctx.fillRect(0,0,W,H);}
    function spawn(x,y,boost){P.push({x,y,vx:(Math.random()-.5)*.5,vy:-(0.7+Math.random()*1.5)*boost,life:0,max:140+Math.random()*170,r:1+Math.random()*2.2});if(P.length>950)P.shift();}
    function frame(){
      t+=0.016;
      ctx.globalCompositeOperation='source-over';ctx.fillStyle='rgba(13,10,8,0.17)';ctx.fillRect(0,0,W,H);
      const n=Math.max(2,Math.round(7*W/1280));
      for(let i=0;i<n;i++){const u=Math.random();spawn(W*(.5+(u-.5)*Math.abs(u-.5)*2.4+(Math.random()-.5)*.6),H+6,1);}
      if(px>=0)for(let i=0;i<4;i++)spawn(px+(Math.random()-.5)*30,py+(Math.random()-.5)*20,1.3);
      ctx.globalCompositeOperation='lighter';
      for(let i=P.length-1;i>=0;i--){const p=P[i];
        p.vx+=Math.sin(p.y*0.012+t*1.3+p.x*0.004)*0.035;p.vx*=0.985;p.x+=p.vx;p.y+=p.vy;p.life++;
        const k=p.life/p.max;if(k>=1||p.y<-30){P.splice(i,1);continue;}
        let col,a,r;
        if(k<.35){a=(1-k)*.7;col='255,'+((150-k*200)|0)+',40';r=p.r;}
        else if(k<.7){a=(1-k)*.55;col=((235-(k-.35)*280)|0)+','+((70-(k-.35)*60)|0)+',30';r=p.r*(1+k);}
        else{a=(1-k)*.12;col='150,130,115';r=p.r*(2+k*5);}
        ctx.fillStyle='rgba('+col+','+a.toFixed(3)+')';ctx.beginPath();ctx.arc(p.x,p.y,r,0,7);ctx.fill();
      }
      ctx.globalCompositeOperation='source-over';
      const g=ctx.createLinearGradient(0,H*.78,0,H);g.addColorStop(0,'rgba(255,90,20,0)');g.addColorStop(1,'rgba(255,90,20,.05)');ctx.fillStyle=g;ctx.fillRect(0,H*.78,W,H*.22);
    }
    function loop(){frame();raf=requestAnimationFrame(loop);}
    const move=e=>{const r=hero.getBoundingClientRect();px=e.clientX-r.left;py=e.clientY-r.top;};
    const leave=()=>{px=-1;};
    hero.addEventListener('pointermove',move);hero.addEventListener('pointerleave',leave);
    const ro=new ResizeObserver(()=>{size();if(reduce)for(let i=0;i<260;i++)frame();});ro.observe(hero);
    size(); if(reduce){for(let i=0;i<260;i++)frame();} else loop();
    return ()=>{cancelAnimationFrame(raf);ro.disconnect();hero.removeEventListener('pointermove',move);hero.removeEventListener('pointerleave',leave);};
  })(document.querySelector(".p-thermal"));
</script>
```

## Firefly (`firefly`)
Built for: Wedding venue · Sample business: Orange Hollow Estate

Twilight in an old orange grove.

Font link:
```html
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Pinyon+Script&family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;1,400;1,500&display=swap">
```
CSS:
```css
.p-firefly{--grove:#0E211B;--cream:#F4EAD2;--gold:#E9C46A;--muted:#A9B3A6;--line:rgba(244,234,210,.16);--pad:max(clamp(20px, 5cqw, 72px), calc((100cqw - 1240px) / 2), env(safe-area-inset-left, 0px));background:var(--grove);color:var(--cream);font-family:'Cormorant Garamond',Georgia,serif;font-size:21px;line-height:1.5;overflow:hidden;text-align:left}
.p-firefly *{box-sizing:border-box}
.p-firefly :where(a){color:inherit;text-decoration:none}
.p-firefly :where(h1,h2,h3,p){margin:0}
.f-pad{padding-left:var(--pad);padding-right:var(--pad)}
.f-hero{position:relative;min-height:920px}
.f-cv{position:absolute;inset:0;width:100%;height:100%;display:block}
.f-nav{position:relative;display:flex;align-items:center;gap:28px;padding-block:24px;font-size:14px;font-weight:600;letter-spacing:.24em;text-transform:uppercase}
.f-mark{font-family:'Pinyon Script',cursive;font-size:36px;font-weight:400;letter-spacing:0;text-transform:none;line-height:1}
.f-nav nav{margin-left:auto;display:flex;gap:28px;color:var(--muted)}
.f-copy{position:relative;display:flex;flex-direction:column;align-items:center;text-align:center;gap:18px;padding-top:48px}
.f-kick{font-size:13px;font-weight:600;letter-spacing:.42em;text-transform:uppercase;color:var(--gold)}
.f-h1{font-family:'Pinyon Script',cursive;font-weight:400;font-size:clamp(66px,9.6cqw,134px);line-height:1.04;text-shadow:0 0 40px rgba(233,196,106,.28);text-wrap:balance}
.f-lead{font-style:italic;font-size:24px;max-width:30em;color:#E3DCC8}
.f-actions{display:flex;flex-wrap:wrap;justify-content:center;gap:14px;margin-top:10px}
.f-btn{display:inline-flex;align-items:center;justify-content:center;height:52px;padding:0 28px;border-radius:999px;font-family:'Cormorant Garamond',serif;font-size:15px;font-weight:600;letter-spacing:.18em;text-transform:uppercase;background:var(--gold);color:#13201A;white-space:nowrap}
.f-btn-line{background:transparent;color:var(--cream);box-shadow:inset 0 0 0 1px var(--gold)}
.f-btn-sm{height:42px;padding:0 20px;font-size:13px}
.f-sec{padding-block:120px}
.f-head{text-align:center;display:flex;flex-direction:column;align-items:center;gap:12px;margin-bottom:64px}
.f-h2{font-weight:500;font-size:clamp(40px,5cqw,66px);line-height:1.05;text-wrap:balance}
.f-h2 em{font-family:'Pinyon Script',cursive;font-style:normal;font-weight:400;color:var(--gold);font-size:1.25em}
.f-time{max-width:900px;margin:0 auto;position:relative}
.f-time::before{content:"";position:absolute;left:160px;top:16px;bottom:16px;width:1px;background:var(--line)}
.f-step{position:relative;display:grid;grid-template-columns:160px minmax(0,1fr);gap:56px;padding:26px 0}
.f-step::after{content:"";position:absolute;left:154px;top:42px;width:13px;height:13px;border-radius:50%;background:#FFF3C4;box-shadow:0 0 16px 5px rgba(255,226,140,.45)}
.f-step time{font-style:italic;font-size:32px;color:var(--gold);text-align:right;line-height:1.2}
.f-step h3{font-weight:600;font-size:30px;line-height:1.15;margin-bottom:6px}
.f-step p{color:var(--muted)}
.f-facts{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));border-block:1px solid var(--line)}
.f-fact{display:flex;flex-direction:column;align-items:center;gap:6px;padding:36px 20px;text-align:center}
.f-fact + .f-fact{border-left:1px solid var(--line)}
.f-fact b{font-weight:500;font-size:52px;line-height:1}
.f-fact span{font-size:14px;font-weight:600;letter-spacing:.16em;text-transform:uppercase;color:var(--muted)}
.f-bloom{margin-top:64px;display:grid;grid-template-columns:minmax(0,1fr) auto;gap:24px 48px;align-items:center;padding:48px 56px;border:1px solid var(--gold);border-radius:999px}
.f-bloom h3{font-family:'Pinyon Script',cursive;font-weight:400;font-size:52px;line-height:1.05;color:var(--gold)}
.f-bloom p{color:#E3DCC8;max-width:34em}
.f-foot{display:flex;flex-direction:column;align-items:center;gap:6px;text-align:center;padding-block:56px;border-top:1px solid var(--line);font-size:17px;color:var(--muted)}
.f-foot .f-mark{color:var(--cream);font-size:48px}
@container (max-width:760px){
 .f-nav nav{display:none}
 .f-nav > .f-btn{margin-left:auto}
 .f-hero{min-height:840px}
 .f-copy{padding-top:24px}
 .f-lead{font-size:20px}
 .f-sec{padding-block:80px}
 .f-time::before{left:6px}
 .f-step{grid-template-columns:1fr;gap:4px;padding-left:34px}
 .f-step::after{left:0;top:38px}
 .f-step time{text-align:left;font-size:26px}
 .f-facts{grid-template-columns:1fr 1fr}
 .f-fact:nth-child(3){border-left:0}
 .f-fact:nth-child(n+3){border-top:1px solid var(--line)}
 .f-fact b{font-size:40px}
 .f-bloom{grid-template-columns:1fr;padding:32px 26px;border-radius:28px}
 .f-bloom h3{font-size:42px}
}
```
HTML (goes inside `<div class="stage">`):
```html
<div class="p-firefly">
<section class="f-hero">
<canvas class="f-cv" aria-hidden="true"></canvas>
<header class="f-nav f-pad"><a class="f-mark" href="#">Orange Hollow</a><nav><a href="#">The grove</a><a href="#">Weddings</a><a href="#">Gallery</a><a href="#">Visit</a></nav><a class="f-btn f-btn-line f-btn-sm" href="#">Book a tour</a></header>
<div class="f-copy f-pad">
<p class="f-kick">A 1926 citrus estate · Clermont, Florida</p>
<h1 class="f-h1">Married under the orange trees</h1>
<p class="f-lead">Twelve acres of old grove, a restored packing house and a long table under the branches. One wedding a day, never two.</p>
<div class="f-actions"><a class="f-btn" href="#">Check a date</a><a class="f-btn f-btn-line" href="#">Walk the grove at twilight</a></div>
</div>
</section>



</div>
```
Script (runs once at the end of `<body>`):
```html
<script>
(function(root){
    const hero=root.querySelector('.f-hero'), cv=root.querySelector('.f-cv'), ctx=cv.getContext('2d');
    const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
    const bg=document.createElement('canvas'), bx=bg.getContext('2d');
    const spr=document.createElement('canvas');spr.width=spr.height=64;const sx=spr.getContext('2d');
    const rg=sx.createRadialGradient(32,32,0,32,32,32);rg.addColorStop(0,'rgba(255,250,215,1)');rg.addColorStop(.16,'rgba(255,230,130,.95)');rg.addColorStop(.42,'rgba(255,205,90,.28)');rg.addColorStop(1,'rgba(255,205,90,0)');sx.fillStyle=rg;sx.fillRect(0,0,64,64);
    let W=1,H=1,D=1,raf=0,t=0,px=-999,py=-999,flies=[],seed=7;
    const rnd=()=>{seed=(seed*16807)%2147483647;return seed/2147483647;};
    function scene(){
      seed=7;bg.width=W*D;bg.height=H*D;bx.setTransform(D,0,0,D,0,0);
      const g=bx.createLinearGradient(0,0,0,H);g.addColorStop(0,'#081422');g.addColorStop(.5,'#12304A');g.addColorStop(.74,'#1D3D47');g.addColorStop(1,'#0C1F19');bx.fillStyle=g;bx.fillRect(0,0,W,H);
      for(let i=0;i<140;i++){const big=rnd()<.1;bx.fillStyle='rgba(244,234,210,'+(.2+rnd()*.6).toFixed(2)+')';bx.fillRect(rnd()*W,rnd()*H*.5,big?1.7:1,big?1.7:1);}
      const mx=W*.84,my=H*.14;const mg=bx.createRadialGradient(mx,my,0,mx,my,170);mg.addColorStop(0,'rgba(244,234,210,.32)');mg.addColorStop(1,'rgba(244,234,210,0)');bx.fillStyle=mg;bx.fillRect(mx-170,my-170,340,340);bx.fillStyle='#F4EAD2';bx.beginPath();bx.arc(mx,my,30,0,7);bx.fill();
      const cols=['#183A3A','#10291F','#07150E'],gys=[.74,.84,.96],sps=[72,98,132],rrs=[30,44,62];
      for(let L=0;L<3;L++){const gy=H*gys[L],sp=sps[L]*(W<760?.75:1),rr=rrs[L]*(W<760?.75:1);
        const hz=bx.createLinearGradient(0,gy-60,0,gy);hz.addColorStop(0,'rgba(140,175,180,0)');hz.addColorStop(1,'rgba(140,175,180,.07)');bx.fillStyle=hz;bx.fillRect(0,gy-60,W,60);
        bx.fillStyle=cols[L];
        for(let x=-sp;x<W+sp;x+=sp){const cx=x+rnd()*sp*.4,r=rr*(.85+rnd()*.3),th=rr*.5;
          bx.fillStyle=cols[L];bx.fillRect(cx-r*.08,gy-th,r*.16,th+2);
          for(let k=0;k<6;k++){const a=k/6*Math.PI*2;bx.beginPath();bx.arc(cx+Math.cos(a)*r*.45,gy-th-r*.7+Math.sin(a)*r*.32,r*(.48+rnd()*.12),0,7);bx.fill();}
          bx.beginPath();bx.arc(cx,gy-th-r*.8,r*.6,0,7);bx.fill();
          if(L>0){const n=L===2?6:3;for(let k=0;k<n;k++){bx.fillStyle=L===2?'rgba(232,137,43,.8)':'rgba(232,137,43,.35)';bx.beginPath();bx.arc(cx+(rnd()-.5)*r*1.3,gy-th-r*.7+(rnd()-.5)*r*.8,L===2?2.8:2,0,7);bx.fill();}}
        }
        bx.fillStyle=cols[L];bx.fillRect(0,gy,W,H-gy);
      }
    }
    function makeFlies(){flies=[];const n=Math.round(Math.min(110,W/11));for(let i=0;i<n;i++)flies.push({x:Math.random()*W,y:H*(.35+Math.random()*.62),a:Math.random()*6.28,s:.2+Math.random()*.5,f:.6+Math.random()*1.4,p:Math.random()*6.28,z:Math.random()});}
    function size(){const r=hero.getBoundingClientRect();D=Math.min(2,window.devicePixelRatio||1);W=Math.max(1,Math.round(r.width));H=Math.max(1,Math.round(r.height));cv.width=W*D;cv.height=H*D;scene();makeFlies();}
    function frame(){
      t+=0.016;
      ctx.setTransform(1,0,0,1,0,0);ctx.drawImage(bg,0,0);ctx.setTransform(D,0,0,D,0,0);
      ctx.globalCompositeOperation='lighter';
      for(const f of flies){
        if(!reduce){f.a+=Math.sin(t*.7+f.p)*.04;f.x+=Math.cos(f.a)*f.s;f.y+=Math.sin(f.a)*f.s*.6;
          if(px>-900){const dx=px-f.x,dy=py-f.y;if(dx*dx+dy*dy<200*200){f.x+=dx*.004;f.y+=dy*.004;}}
          if(f.x<-20)f.x=W+20;if(f.x>W+20)f.x=-20;if(f.y<H*.32){f.y=H*.32;f.a=-f.a;}if(f.y>H){f.y=H;f.a=-f.a;}}
        const b=Math.max(0,Math.sin(t*f.f+f.p)),al=reduce?.6:.12+.88*b*b*b,sz=10+f.z*24;
        ctx.globalAlpha=al;ctx.drawImage(spr,f.x-sz/2,f.y-sz/2,sz,sz);
      }
      ctx.globalAlpha=1;ctx.globalCompositeOperation='source-over';
    }
    function loop(){frame();raf=requestAnimationFrame(loop);}
    const move=e=>{const r=hero.getBoundingClientRect();px=e.clientX-r.left;py=e.clientY-r.top;};
    const leave=()=>{px=-999;};
    hero.addEventListener('pointermove',move);hero.addEventListener('pointerleave',leave);
    const ro=new ResizeObserver(()=>{size();frame();});ro.observe(hero);
    size(); if(reduce)frame(); else loop();
    return ()=>{cancelAnimationFrame(raf);ro.disconnect();hero.removeEventListener('pointermove',move);hero.removeEventListener('pointerleave',leave);};
  })(document.querySelector(".p-firefly"));
</script>
```

## Paper Cut (`papercut`)
Built for: Kids dentist · Sample business: Little Molars Pediatric Dentistry

A cut-paper landscape for a kids’ dentist.

Font link:
```html
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Baloo+2:wght@500;600;700;800&family=Nunito:wght@400;600;700;800&display=swap">
```
CSS:
```css
.p-papercut{--sky:#CDEAF4;--sky2:#EAF6F2;--ink:#24405A;--coral:#F07C6C;--coral-d:#C95C4E;--sun:#FFD166;--paper:#FFFDF8;--muted:#56708A;--pad:max(clamp(20px, 5cqw, 72px), calc((100cqw - 1240px) / 2), env(safe-area-inset-left, 0px));background:var(--paper);color:var(--ink);font-family:'Nunito',system-ui,sans-serif;font-size:18px;line-height:1.55;overflow:hidden;text-align:left}
.p-papercut *{box-sizing:border-box}
.p-papercut :where(a){color:inherit;text-decoration:none}
.p-papercut :where(h1,h2,h3,p){margin:0}
.c-pad{padding-left:var(--pad);padding-right:var(--pad)}
.c-hero{position:relative;min-height:860px;background:linear-gradient(var(--sky),var(--sky2));overflow:hidden;--mx:0;--my:0}
.c-grain{position:absolute;inset:0;z-index:6;pointer-events:none;opacity:.45;mix-blend-mode:multiply;background:url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='220' height='220'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='.8' numOctaves='3' stitchTiles='stitch'/><feColorMatrix values='0 0 0 0 0.2 0 0 0 0 0.15 0 0 0 0 0.1 0 0 0 .4 0'/></filter><rect width='100%' height='100%' filter='url(%23n)'/></svg>")}
.c-sun{position:absolute;top:110px;right:14%;width:150px;height:150px;border-radius:50%;background:var(--sun);box-shadow:0 0 0 22px rgba(255,209,102,.35),0 0 0 48px rgba(255,209,102,.18),0 8px 0 rgba(36,64,90,.08);transform:translate(calc(var(--mx) * 10px),calc(var(--my) * 6px))}
.c-cloud{position:absolute;width:var(--w);height:calc(var(--w) * .34);border-radius:999px;background:var(--paper);filter:drop-shadow(0 6px 0 rgba(36,64,90,.08));animation:c-drift var(--d) ease-in-out infinite alternate}
.c-cloud::before,.c-cloud::after{content:"";position:absolute;background:var(--paper);border-radius:50%}
.c-cloud::before{width:46%;height:120%;left:16%;bottom:30%}
.c-cloud::after{width:34%;height:96%;left:50%;bottom:36%}
.c-cloud-wrap{position:absolute;inset:0;transform:translateX(calc(var(--mx) * 16px))}
@keyframes c-drift{to{transform:translateX(var(--dx))}}
.c-hill{position:absolute;left:-6%;width:112%;bottom:0;filter:drop-shadow(0 -5px 0 rgba(36,64,90,.07)) drop-shadow(0 -14px 22px rgba(36,64,90,.10))}
.c-hill svg{display:block;width:100%;height:100%}
.c-l1{height:400px;transform:translateX(calc(var(--mx) * -8px))}
.c-l2{height:320px;transform:translateX(calc(var(--mx) * -18px))}
.c-l3{height:240px;transform:translateX(calc(var(--mx) * -30px))}
.c-l4{height:130px;transform:translateX(calc(var(--mx) * -46px));z-index:4}
.c-buddy{position:absolute;right:20%;bottom:150px;width:116px;z-index:3;transform:translateX(calc(var(--mx) * -30px));filter:drop-shadow(0 6px 0 rgba(36,64,90,.12))}
.c-buddy svg{display:block;width:100%;height:auto;animation:c-bob 3.2s ease-in-out infinite;transform-origin:50% 100%}
@keyframes c-bob{50%{transform:translateY(-10px) rotate(-4deg)}}
.c-nav{position:relative;z-index:5;display:flex;align-items:center;gap:28px;padding-block:24px}
.c-logo{display:flex;align-items:center;gap:10px;font-family:'Baloo 2',sans-serif;font-weight:800;font-size:27px;line-height:1}
.c-logo svg{width:34px;height:auto}
.c-nav nav{margin-left:auto;display:flex;gap:26px;font-weight:700;font-size:15px}
.c-btn{display:inline-flex;align-items:center;justify-content:center;height:54px;padding:0 26px;border-radius:999px;background:var(--coral);color:#FFFFFF;font-weight:800;font-size:16px;box-shadow:0 5px 0 var(--coral-d);white-space:nowrap}
.c-btn-sm{height:44px;padding:0 20px;font-size:15px;box-shadow:0 4px 0 var(--coral-d)}
.c-btn-paper{background:var(--paper);color:var(--ink);box-shadow:0 5px 0 rgba(36,64,90,.18)}
.c-copy{position:relative;z-index:5;max-width:640px;display:flex;flex-direction:column;align-items:flex-start;gap:22px;padding-top:40px}
.c-kick{display:inline-flex;padding:6px 14px;border-radius:999px;background:var(--paper);font-weight:800;font-size:13px;letter-spacing:.06em;text-transform:uppercase;color:var(--coral);box-shadow:0 3px 0 rgba(36,64,90,.1)}
.c-title{font-family:'Baloo 2',sans-serif;font-weight:800;font-size:clamp(56px,7.8cqw,104px);line-height:.92;letter-spacing:-.02em;text-wrap:balance}
.c-title em{font-style:normal;color:var(--coral)}
.c-lead{font-size:19px;color:var(--muted);max-width:30em}
.c-actions{display:flex;flex-wrap:wrap;gap:14px}
.c-sec{padding-block:104px}
.c-head{display:flex;flex-direction:column;align-items:flex-start;gap:14px;margin-bottom:56px;max-width:720px}
.c-h2{font-family:'Baloo 2',sans-serif;font-weight:800;font-size:clamp(42px,5cqw,66px);line-height:1;text-wrap:balance}
.c-steps{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:24px}
.c-step{display:flex;flex-direction:column;gap:12px;padding:28px 24px 30px;border-radius:24px;background:var(--c);transform:rotate(var(--r));box-shadow:0 6px 0 rgba(36,64,90,.10),0 18px 30px -18px rgba(36,64,90,.35);transition:transform .25s ease}
.c-step:hover{transform:rotate(0deg) translateY(-6px)}
.c-step b{font-family:'Baloo 2',sans-serif;font-weight:800;font-size:66px;line-height:.9;color:var(--paper);-webkit-text-stroke:2.5px var(--ink);paint-order:stroke fill}
.c-step h3{font-family:'Baloo 2',sans-serif;font-weight:800;font-size:25px;line-height:1.1}
.c-step p{font-size:16px;color:#3E5670}
.c-info{background:var(--ink);color:var(--paper)}
.c-info-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr)) auto;gap:32px;align-items:center}
.c-info-grid b{display:block;font-family:'Baloo 2',sans-serif;font-weight:800;font-size:30px;line-height:1.1;color:var(--sun)}
.c-info-grid span{font-size:15px;opacity:.85}
.c-foot{display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:12px 28px;padding-block:28px;font-size:14px;color:var(--muted)}
@container (max-width:760px){
 .c-nav nav{display:none}
 .c-nav > .c-btn{margin-left:auto}
 .c-hero{min-height:800px}
 .c-copy{padding-top:12px}
 .c-lead{font-size:17px}
 .c-sun{width:92px;height:92px;top:96px;right:7%}
 .c-l1{height:290px}.c-l2{height:230px}.c-l3{height:170px}.c-l4{height:96px}
 .c-buddy{width:80px;right:9%;bottom:104px}
 .c-steps,.c-info-grid{grid-template-columns:1fr}
 .c-sec{padding-block:72px}
}
```
HTML (goes inside `<div class="stage">`):
```html
<div class="p-papercut">
<section class="c-hero">
<div class="c-sun"></div>
<div class="c-cloud-wrap"><span class="c-cloud" style="--w:170px;top:170px;left:50%;--d:19s;--dx:70px"></span><span class="c-cloud" style="--w:120px;top:300px;left:72%;--d:23s;--dx:-60px"></span><span class="c-cloud" style="--w:140px;top:76px;left:38%;--d:27s;--dx:50px"></span></div>
<div class="c-hill c-l1"><svg viewBox="0 0 1200 400" preserveAspectRatio="none" aria-hidden="true"><path d="M0 200 C150 120 300 120 450 170 C600 220 750 90 900 120 C1050 150 1150 100 1200 130 L1200 400 L0 400Z" fill="#A8DCC8"></path></svg></div>
<div class="c-hill c-l2"><svg viewBox="0 0 1200 400" preserveAspectRatio="none" aria-hidden="true"><path d="M0 230 C200 160 350 260 560 200 C760 140 900 230 1200 180 L1200 400 L0 400Z" fill="#7CCBA6"></path></svg></div>
<div class="c-hill c-l3"><svg viewBox="0 0 1200 400" preserveAspectRatio="none" aria-hidden="true"><path d="M0 300 C240 230 420 300 640 260 C860 220 1000 290 1200 250 L1200 400 L0 400Z" fill="#F7D9A6"></path></svg></div>
<div class="c-buddy" aria-hidden="true"><svg viewBox="0 0 120 140"><path d="M20 14 C32 2 50 6 60 14 C70 6 88 2 100 14 C116 30 110 60 102 78 C96 92 94 116 86 126 C78 136 72 110 60 100 C48 110 42 136 34 126 C26 116 24 92 18 78 C10 60 4 30 20 14Z" fill="#FFFDF8" stroke="#24405A" stroke-width="3"></path><circle cx="44" cy="52" r="5" fill="#24405A"></circle><circle cx="76" cy="52" r="5" fill="#24405A"></circle><circle cx="35" cy="66" r="6" fill="#F8C9C1"></circle><circle cx="85" cy="66" r="6" fill="#F8C9C1"></circle><path d="M48 68 Q60 81 72 68" fill="none" stroke="#24405A" stroke-width="3.5" stroke-linecap="round"></path><path d="M104 2 l3 7 7 3 -7 3 -3 7 -3 -7 -7 -3 7 -3z" fill="#FFD166" stroke="#24405A" stroke-width="1.5"></path></svg></div>
<div class="c-hill c-l4"><svg viewBox="0 0 1200 400" preserveAspectRatio="none" aria-hidden="true"><path d="M0 300 C200 240 360 330 600 290 C840 250 1000 320 1200 280 L1200 400 L0 400Z" fill="#5FBF95"></path></svg></div>
<div class="c-grain"></div>
<header class="c-nav c-pad"><a class="c-logo" href="#"><svg viewBox="0 0 120 140" aria-hidden="true"><path d="M20 14 C32 2 50 6 60 14 C70 6 88 2 100 14 C116 30 110 60 102 78 C96 92 94 116 86 126 C78 136 72 110 60 100 C48 110 42 136 34 126 C26 116 24 92 18 78 C10 60 4 30 20 14Z" fill="#FFFDF8" stroke="#24405A" stroke-width="8"></path></svg>Little Molars</a><nav><a href="#">First visit</a><a href="#">Services</a><a href="#">Insurance</a><a href="#">Our team</a></nav><a class="c-btn c-btn-sm" href="#">Book a visit</a></header>
<div class="c-pad"><div class="c-copy">
<span class="c-kick">Pediatric dentistry · St. Cloud</span>
<h1 class="c-title">Brave smiles <em>start here.</em></h1>
<p class="c-lead">Gentle, unhurried dental care for kids from their first tooth through their teens, in an office designed to feel like a picture book.</p>
<div class="c-actions"><a class="c-btn" href="#">Book a first visit</a><a class="c-btn c-btn-paper" href="#">Meet the team</a></div>
</div></div>
</section>



</div>
```
Script (runs once at the end of `<body>`):
```html
<script>
(function(root){
    const hero=root.querySelector('.c-hero');
    if(matchMedia('(prefers-reduced-motion: reduce)').matches) return function(){};
    let tx=0,ty=0,x=0,y=0,raf=0;
    const mv=e=>{const r=hero.getBoundingClientRect();tx=((e.clientX-r.left)/r.width-.5)*2;ty=((e.clientY-r.top)/r.height-.5)*2;};
    const lv=()=>{tx=0;ty=0;};
    hero.addEventListener('pointermove',mv);hero.addEventListener('pointerleave',lv);
    function loop(){x+=(tx-x)*.06;y+=(ty-y)*.06;hero.style.setProperty('--mx',x.toFixed(3));hero.style.setProperty('--my',y.toFixed(3));raf=requestAnimationFrame(loop);}
    loop();
    return ()=>{cancelAnimationFrame(raf);hero.removeEventListener('pointermove',mv);hero.removeEventListener('pointerleave',lv);};
  })(document.querySelector(".p-papercut"));
</script>
```

## Ink (`ink`)
Built for: Tattoo studio · Sample business: Black Lantern Tattoo

Ink dropped into water.

Font link:
```html
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=UnifrakturMaguntia&family=Archivo:wght@400;500;600;700;800&display=swap">
```
CSS:
```css
.p-ink{--paper:#EEE8DF;--card:#F7F2EA;--ink:#121014;--red:#B3261E;--muted:#6A625A;--line:#D3C9BC;--pad:max(clamp(20px, 5cqw, 72px), calc((100cqw - 1240px) / 2), env(safe-area-inset-left, 0px));background:var(--paper);color:var(--ink);font-family:'Archivo',system-ui,sans-serif;font-size:17px;line-height:1.55;overflow:hidden;text-align:left}
.p-ink *{box-sizing:border-box}
.p-ink :where(a){color:inherit;text-decoration:none}
.p-ink :where(h1,h2,h3,p){margin:0}
.n-pad{padding-left:var(--pad);padding-right:var(--pad)}
.n-hero{position:relative;min-height:880px;background:var(--paper);cursor:crosshair;touch-action:manipulation;padding-bottom:64px}
.n-cv{position:absolute;inset:0;width:100%;height:100%;display:block}
.n-nav{position:relative;display:flex;align-items:center;gap:28px;padding-block:24px;font-size:13px;font-weight:700;text-transform:uppercase;letter-spacing:.12em;cursor:auto}
.n-logo{font-family:'UnifrakturMaguntia',serif;font-weight:400;font-size:32px;text-transform:none;letter-spacing:0;line-height:1}
.n-nav nav{margin-left:auto;display:flex;gap:26px;color:var(--muted)}
.n-btn{display:inline-flex;align-items:center;justify-content:center;height:50px;padding:0 24px;background:var(--ink);color:var(--paper);font-weight:700;font-size:13px;letter-spacing:.1em;text-transform:uppercase;white-space:nowrap;cursor:pointer}
.n-btn-red{background:var(--red);color:#FFF6EE}
.n-btn-line{background:transparent;color:var(--ink);box-shadow:inset 0 0 0 2px var(--ink)}
.n-copy{position:relative;padding-top:40px;display:flex;flex-direction:column;gap:12px;pointer-events:none;text-shadow:0 0 18px rgba(238,232,223,.95),0 0 4px rgba(238,232,223,.95)}
.n-copy a{pointer-events:auto;text-shadow:none}
.n-kick{font-size:12.5px;font-weight:700;letter-spacing:.24em;text-transform:uppercase;color:var(--red)}
.n-mark{font-family:'UnifrakturMaguntia',serif;font-weight:400;font-size:12.2cqw;line-height:.95;white-space:nowrap}
.n-row{display:grid;grid-template-columns:minmax(0,.9fr) minmax(0,1.1fr);gap:24px 64px;align-items:start;padding-top:28px;margin-top:12px;border-top:2px solid var(--ink)}
.n-tag{font-weight:800;font-size:clamp(34px,4.4cqw,60px);line-height:.95;text-transform:uppercase;letter-spacing:-.02em}
.n-tag em{font-style:normal;color:var(--red)}
.n-right{display:flex;flex-direction:column;gap:20px;align-items:flex-start}
.n-lead{font-size:18px;max-width:32em}
.n-actions{display:flex;flex-wrap:wrap;gap:12px}
.n-hint{font-size:12px;font-weight:700;letter-spacing:.18em;text-transform:uppercase;color:var(--muted)}
.n-sec{padding-block:112px}
.n-head{display:flex;justify-content:space-between;align-items:flex-end;flex-wrap:wrap;gap:20px 48px;margin-bottom:48px}
.n-h2{font-family:'UnifrakturMaguntia',serif;font-weight:400;font-size:clamp(50px,6cqw,86px);line-height:1}
.n-head p{max-width:34em;color:var(--muted)}
.n-sheet{background:var(--card);border:2px solid var(--ink);padding:24px;display:grid;grid-template-columns:repeat(3,minmax(0,1fr));box-shadow:10px 10px 0 var(--red)}
.n-flash{display:flex;flex-direction:column;align-items:center;gap:10px;padding:28px 16px;text-align:center}
.n-flash:not(:nth-child(3n+1)){border-left:1px dashed var(--line)}
.n-flash:nth-child(n+4){border-top:1px dashed var(--line)}
.n-flash svg{width:min(170px,80%);height:auto;transition:transform .3s ease}
.n-flash:hover svg{transform:rotate(-4deg) scale(1.05)}
.n-flash h3{font-weight:800;font-size:14px;letter-spacing:.16em;text-transform:uppercase}
.n-flash span{font-family:'UnifrakturMaguntia',serif;font-size:30px;color:var(--red);line-height:1}
.n-artists{border-top:2px solid var(--ink)}
.n-artist{display:grid;grid-template-columns:minmax(0,1.1fr) minmax(0,1fr) auto;gap:12px 32px;align-items:center;padding:26px 0;border-bottom:1px solid var(--line)}
.n-artist h3{font-weight:800;font-size:clamp(26px,3cqw,40px);letter-spacing:-.02em;text-transform:uppercase;line-height:1}
.n-artist p{color:var(--muted)}
.n-chip{display:inline-flex;align-items:center;gap:8px;height:34px;padding:0 14px;font-size:12px;font-weight:700;letter-spacing:.12em;text-transform:uppercase;border:2px solid var(--ink);white-space:nowrap}
.n-chip i{width:8px;height:8px;border-radius:50%;background:#2E8B57}
.n-chip.wait i{background:var(--red)}
.n-chip.walk i{background:#D99A1E}
.n-book{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:24px;margin-top:56px}
.n-book div{padding:24px;border:2px solid var(--ink);background:var(--card)}
.n-book b{display:block;font-family:'UnifrakturMaguntia',serif;font-weight:400;font-size:36px;color:var(--red);line-height:1.1}
.n-book p{font-size:15px;color:var(--muted);margin-top:6px}
.n-foot{background:var(--ink);color:var(--paper);display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:12px 32px;padding-block:32px;font-size:14px}
.n-foot .n-logo{font-size:36px}
@container (max-width:760px){
 .n-nav nav{display:none}
 .n-nav > .n-btn{margin-left:auto}
 .n-hero{min-height:820px}
 .n-row,.n-book{grid-template-columns:1fr}
 .n-sheet{grid-template-columns:1fr 1fr;padding:12px}
 .n-flash:not(:nth-child(3n+1)){border-left:0}
 .n-flash:nth-child(n+4){border-top:0}
 .n-flash:nth-child(even){border-left:1px dashed var(--line)}
 .n-flash:nth-child(n+3){border-top:1px dashed var(--line)}
 .n-artist{grid-template-columns:1fr}
 .n-sec{padding-block:72px}
}
```
HTML (goes inside `<div class="stage">`):
```html
<div class="p-ink">
<section class="n-hero">
<canvas class="n-cv" aria-hidden="true"></canvas>
<header class="n-nav n-pad"><a class="n-logo" href="#">Black Lantern</a><nav><a href="#">Artists</a><a href="#">Flash</a><a href="#">Booking</a><a href="#">Aftercare</a></nav><a class="n-btn" href="#">Book a consult</a></header>
<div class="n-copy n-pad">
<p class="n-kick">Tattoo studio · Orlando · Since 2014</p>
<div class="n-mark" role="heading" aria-level="1">Black Lantern</div>
<div class="n-row"><p class="n-tag">Permanent,<br><em>on purpose.</em></p><div class="n-right"><p class="n-lead">Custom tattoos by four resident artists in a quiet, private studio in Mills 50. Bring an idea and leave with something drawn only for you.</p><div class="n-actions"><a class="n-btn n-btn-red" href="#">Book a consultation</a><a class="n-btn n-btn-line" href="#">See the flash</a></div><p class="n-hint">Click or drag anywhere to drop ink</p></div></div>
</div>
</section>



</div>
```
Script (runs once at the end of `<body>`):
```html
<script>
(function(root){
    const hero=root.querySelector('.n-hero'), cv=root.querySelector('.n-cv'), ctx=cv.getContext('2d');
    const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
    const mk=(r,g,b)=>{const c=document.createElement('canvas');c.width=c.height=64;const x=c.getContext('2d');const gr=x.createRadialGradient(32,32,0,32,32,32);gr.addColorStop(0,'rgba('+r+','+g+','+b+',1)');gr.addColorStop(.5,'rgba('+r+','+g+','+b+',.45)');gr.addColorStop(1,'rgba('+r+','+g+','+b+',0)');x.fillStyle=gr;x.fillRect(0,0,64,64);return c;};
    const INK=mk(18,16,20), RED=mk(179,38,30);
    let W=1,H=1,D=1,raf=0,t=0,next=.4,down=false,clicks=0;const P=[];
    function size(){const r=hero.getBoundingClientRect();D=Math.min(2,window.devicePixelRatio||1);W=Math.max(1,Math.round(r.width));H=Math.max(1,Math.round(r.height));cv.width=W*D;cv.height=H*D;ctx.setTransform(D,0,0,D,0,0);ctx.clearRect(0,0,W,H);}
    function drop(x,y,n,red,spd){for(let i=0;i<n;i++){const a=Math.random()*6.283,s=Math.random()*spd;P.push({x,y,vx:Math.cos(a)*s,vy:Math.sin(a)*s*.6+Math.random()*.6,r:4+Math.random()*10,life:0,max:220+Math.random()*260,red:red&&Math.random()<.85,ph:Math.random()*6.28});}if(P.length>1600)P.splice(0,P.length-1600);}
    function frame(){
      t+=.016;
      if(t>next){next=t+2.2+Math.random()*1.6;const narrow=W<760;drop(W*(narrow?.15+Math.random()*.7:.38+Math.random()*.58),H*(narrow?.62+Math.random()*.3:.5+Math.random()*.42),60,Math.random()<.28,2.2);}
      ctx.globalAlpha=1;ctx.globalCompositeOperation='destination-out';ctx.fillStyle='rgba(0,0,0,0.022)';ctx.fillRect(0,0,W,H);ctx.globalCompositeOperation='source-over';
      for(let i=P.length-1;i>=0;i--){const p=P[i];
        p.vx+=Math.sin(p.y*.008+t*.6+p.ph)*.012;p.vy+=.006+Math.cos(p.x*.006-t*.4)*.006;p.vx*=.985;p.vy*=.985;p.x+=p.vx;p.y+=p.vy;p.life++;
        const k=p.life/p.max;if(k>=1){P.splice(i,1);continue;}
        const s=p.r*(1+k*7);ctx.globalAlpha=(1-k)*.05;ctx.drawImage(p.red?RED:INK,p.x-s,p.y-s,s*2,s*2);}
      ctx.globalAlpha=1;
    }
    function loop(){frame();raf=requestAnimationFrame(loop);}
    const pos=e=>{const r=hero.getBoundingClientRect();return[e.clientX-r.left,e.clientY-r.top];};
    const pd=e=>{if(e.target.closest('a,button'))return;down=true;clicks++;const[x,y]=pos(e);drop(x,y,70,clicks%4===0,2.6);if(reduce)for(let i=0;i<120;i++)frame();};
    const pm=e=>{if(!down||reduce)return;const[x,y]=pos(e);drop(x,y,5,false,.8);};
    const pu=()=>{down=false;};
    hero.addEventListener('pointerdown',pd);hero.addEventListener('pointermove',pm);window.addEventListener('pointerup',pu);
    const ro=new ResizeObserver(()=>{size();if(reduce){next=0;for(let i=0;i<500;i++)frame();}});ro.observe(hero);
    size(); if(reduce){for(let i=0;i<500;i++)frame();} else loop();
    return ()=>{cancelAnimationFrame(raf);ro.disconnect();hero.removeEventListener('pointerdown',pd);hero.removeEventListener('pointermove',pm);window.removeEventListener('pointerup',pu);};
  })(document.querySelector(".p-ink"));
</script>
```

## Radar (`radar`)
Built for: Hurricane shutters · Sample business: Storm Ready Shutters

A live weather radar centered on Kissimmee.

Font link:
```html
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Oxanium:wght@400;500;600;700;800&family=IBM+Plex+Sans+Condensed:wght@400;500;600;700&display=swap">
```
CSS:
```css
.p-radar{--bg:#050B08;--panel:#0A1510;--phos:#5CFF9D;--amber:#FFC23D;--red:#FF5A4D;--text:#E6F5EC;--muted:#86A894;--line:rgba(92,255,157,.18);--pad:max(clamp(20px, 5cqw, 72px), calc((100cqw - 1240px) / 2), env(safe-area-inset-left, 0px));background:var(--bg);color:var(--text);font-family:'IBM Plex Sans Condensed',system-ui,sans-serif;font-size:17px;line-height:1.5;overflow:hidden;text-align:left}
.p-radar *{box-sizing:border-box}
.p-radar :where(a){color:inherit;text-decoration:none}
.p-radar :where(h1,h2,h3,p){margin:0}
.p-radar [hidden]{display:none!important}
.w-pad{padding-left:var(--pad);padding-right:var(--pad)}
.w-hero{position:relative;min-height:880px;cursor:crosshair}
.w-cv{position:absolute;inset:0;width:100%;height:100%;display:block}
.w-scan{position:absolute;inset:0;pointer-events:none;background:repeating-linear-gradient(0deg,rgba(0,0,0,.22) 0 1px,transparent 1px 3px)}
.w-nav{position:relative;display:flex;align-items:center;gap:28px;padding-block:24px;font-family:'Oxanium',sans-serif;font-size:13px;font-weight:600;letter-spacing:.14em;text-transform:uppercase;cursor:auto}
.w-logo{display:flex;flex-direction:column;font-family:'Oxanium',sans-serif;font-weight:800;font-size:24px;letter-spacing:.04em;line-height:1}
.w-logo b{color:var(--phos);font-weight:800}
.w-logo small{font-family:'IBM Plex Sans Condensed',sans-serif;font-weight:500;font-size:11px;letter-spacing:.22em;color:var(--muted);margin-top:6px}
.w-nav nav{margin-left:auto;display:flex;gap:26px;color:var(--muted)}
.w-btn{display:inline-flex;align-items:center;justify-content:center;height:50px;padding:0 22px;border-radius:4px;background:var(--phos);color:#04140B;font-family:'Oxanium',sans-serif;font-weight:700;font-size:14px;letter-spacing:.12em;text-transform:uppercase;white-space:nowrap;cursor:pointer}
.w-btn-sm{height:42px;padding:0 16px;font-size:12.5px}
.w-btn-line{background:rgba(5,11,8,.6);color:var(--phos);box-shadow:inset 0 0 0 1.5px var(--phos)}
.w-copy{position:relative;max-width:540px;display:flex;flex-direction:column;align-items:flex-start;gap:24px;padding-top:56px;pointer-events:none}
.w-copy a{pointer-events:auto}
.w-kick{display:inline-flex;align-items:center;gap:10px;font-family:'Oxanium',sans-serif;font-size:13px;font-weight:600;letter-spacing:.2em;text-transform:uppercase;color:var(--phos)}
.w-kick i{width:9px;height:9px;border-radius:50%;background:var(--red);box-shadow:0 0 12px var(--red);animation:w-pulse 1.6s ease-in-out infinite}
@keyframes w-pulse{50%{opacity:.3}}
.w-h1{font-family:'Oxanium',sans-serif;font-weight:800;font-size:clamp(52px,6.8cqw,98px);line-height:.92;letter-spacing:-.01em;text-transform:uppercase;text-wrap:balance}
.w-h1 em{font-style:normal;color:var(--amber)}
.w-lead{font-size:19px;color:#BFD6C8;max-width:30em}
.w-actions{display:flex;flex-wrap:wrap;gap:12px}
.w-count{display:flex;align-items:baseline;gap:12px;padding:14px 18px;border:1px solid var(--line);border-radius:6px;background:rgba(10,21,16,.8)}
.w-count b{font-family:'Oxanium',sans-serif;font-size:44px;font-weight:700;color:var(--amber);line-height:1;font-variant-numeric:tabular-nums}
.w-count span{font-size:13px;color:var(--muted);text-transform:uppercase;letter-spacing:.12em}
.w-read{position:absolute;z-index:3;transform:translate(16px,16px);padding:6px 10px;border:1px solid var(--phos);background:rgba(5,11,8,.88);color:var(--phos);font-family:'Oxanium',sans-serif;font-size:12px;letter-spacing:.08em;white-space:nowrap;pointer-events:none}
.w-sec{padding-block:112px}
.w-head{display:flex;justify-content:space-between;align-items:flex-end;flex-wrap:wrap;gap:16px 48px;margin-bottom:48px}
.w-h2{font-family:'Oxanium',sans-serif;font-weight:800;font-size:clamp(40px,5.4cqw,76px);line-height:.95;text-transform:uppercase}
.w-head p{color:var(--muted);max-width:34em}
.w-cat{display:grid;grid-template-columns:110px minmax(0,1.3fr) minmax(0,1fr);gap:10px 28px;align-items:center;padding:18px 0;border-bottom:1px solid var(--line)}
.w-cat:first-child{border-top:1px solid var(--line)}
.w-cat b{font-family:'Oxanium',sans-serif;font-size:28px;font-weight:800;line-height:1}
.w-cat b small{display:block;font-size:11px;letter-spacing:.14em;color:var(--muted);margin-top:4px}
.w-bar{position:relative;height:30px;background:rgba(92,255,157,.05);border-radius:3px}
.w-bar i{position:absolute;left:var(--a);width:var(--w);top:0;bottom:0;background:var(--c);border-radius:3px;box-shadow:0 0 18px -4px var(--c)}
.w-bar span{position:absolute;left:var(--a);top:50%;transform:translate(8px,-50%);font-family:'Oxanium',sans-serif;font-size:12.5px;font-weight:700;color:#04140B;white-space:nowrap}
.w-bar::after{content:"";position:absolute;left:97.2%;top:-10px;bottom:-10px;border-left:2px dashed var(--amber)}
.w-cat p{color:var(--muted);font-size:15px}
.w-mark{display:flex;justify-content:flex-end;align-items:center;gap:10px;padding-top:16px;font-family:'Oxanium',sans-serif;font-size:13px;letter-spacing:.08em;color:var(--amber)}
.w-mark i{width:0;height:18px;border-left:2px dashed var(--amber)}
.w-prods{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:20px}
.w-prod{display:flex;flex-direction:column;gap:14px;padding:26px;border:1px solid var(--line);border-radius:8px;background:var(--panel)}
.w-prod h3{font-family:'Oxanium',sans-serif;font-weight:700;font-size:22px;text-transform:uppercase;line-height:1.1}
.w-prod p{color:var(--muted);font-size:15px}
.w-prod ul{list-style:none;margin:0;padding:0;display:flex;flex-direction:column;gap:6px;font-size:14px}
.w-prod li::before{content:"✓ ";color:var(--phos)}
.w-prod b{margin-top:auto;font-family:'Oxanium',sans-serif;font-size:28px;color:var(--phos);line-height:1}
.w-prod b small{font-size:13px;color:var(--muted);font-weight:500}
.w-foot{display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:12px 32px;padding-block:30px;border-top:1px solid var(--line);font-size:14px;color:var(--muted)}
@container (max-width:760px){
 .w-nav nav{display:none}
 .w-nav > .w-btn{margin-left:auto}
 .w-hero{min-height:980px}
 .w-copy{padding-top:20px}
 .w-lead{font-size:17px}
 .w-cat{grid-template-columns:1fr}
 .w-prods{grid-template-columns:1fr}
 .w-sec{padding-block:72px}
}
```
HTML (goes inside `<div class="stage">`):
```html
<div class="p-radar">
<section class="w-hero">
<canvas class="w-cv" aria-hidden="true"></canvas><div class="w-scan"></div>
<header class="w-nav w-pad"><a class="w-logo" href="#"><span>STORM<b>READY</b></span><small>Shutters &amp; impact windows</small></a><nav><a href="#">Shutters</a><a href="#">Impact windows</a><a href="#">Financing</a><a href="#">Storm prep</a></nav><a class="w-btn w-btn-sm" href="#">Free inspection</a></header>
<div class="w-pad"><div class="w-copy">
<p class="w-kick"><i></i>Live radar · Central Florida</p>
<h1 class="w-h1">Ready before the <em>cone.</em></h1>
<p class="w-lead">Hurricane shutters and impact windows for Central Florida homes, installed by our own crews and engineered for 175 mph design wind loads. Get protected in the off-season, not the week a storm is named.</p>
<div class="w-actions"><a class="w-btn" href="#">Book a free inspection</a><a class="w-btn w-btn-line" href="#">Compare shutters</a></div>
<div class="w-count"><b class="w-days">—</b><span class="w-days-l">days left in hurricane season</span></div>
</div></div>
<div class="w-read" hidden=""></div>
</section>



</div>
```
Script (runs once at the end of `<body>`):
```html
<script>
(function(root){
    const hero=root.querySelector('.w-hero'), cv=root.querySelector('.w-cv'), ctx=cv.getContext('2d'), read=root.querySelector('.w-read');
    const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
    const now=new Date(),y=now.getFullYear(),s0=new Date(y,5,1),s1=new Date(y,10,30,23,59);let n,l;
    if(now<s0){n=Math.ceil((s0-now)/864e5);l='days until hurricane season';}else if(now<=s1){n=Math.ceil((s1-now)/864e5);l='days left in hurricane season';}else{n=Math.ceil((new Date(y+1,5,1)-now)/864e5);l='days until next season';}
    root.querySelector('.w-days').textContent=n;root.querySelector('.w-days-l').textContent=l;
    let W=1,H=1,D=1,raf=0,t=0,sweep=1.2,px=-1,py=-1,cx=0,cy=0,R=1;
    const cells=[];for(let i=0;i<10;i++)cells.push({x:-.95+Math.random()*1.5,y:-.7+Math.random()*1.4,r:.04+Math.random()*.08,k:Math.random(),b:Array.from({length:7},()=>[(Math.random()-.5)*1.5,(Math.random()-.5)*1.5,.4+Math.random()*.7])});
    const cities=[['KISSIMMEE',0,0],['ORLANDO',.02,-.18],['TAMPA',-.72,.12],['LAKELAND',-.42,.14],['MELBOURNE',.62,.22],['DAYTONA',.4,-.6]];
    const DIRS=['N','NNE','NE','ENE','E','ESE','SE','SSE','S','SSW','SW','WSW','W','WNW','NW','NNW'];
    function size(){const r=hero.getBoundingClientRect();D=Math.min(2,window.devicePixelRatio||1);W=Math.max(1,Math.round(r.width));H=Math.max(1,Math.round(r.height));cv.width=W*D;cv.height=H*D;ctx.setTransform(D,0,0,D,0,0);
      if(W<760){cx=W*.5;cy=H*.8;R=Math.min(W*.44,H*.2);}else{cx=W*.7;cy=H*.55;R=Math.min(H*.4,W*.27);}}
    const P=(x,y)=>[cx+x*R,cy+y*R];
    function glow(x,y){const a=Math.atan2(y,x);const d=((sweep-a)%(Math.PI*2)+Math.PI*2)%(Math.PI*2);return .14+.86*Math.exp(-d*1.3);}
    function frame(){
      t+=.016;if(!reduce)sweep=(sweep+.017)%(Math.PI*2);
      ctx.fillStyle='#050B08';ctx.fillRect(0,0,W,H);
      const bg=ctx.createRadialGradient(cx,cy,0,cx,cy,R*1.6);bg.addColorStop(0,'rgba(20,70,45,.45)');bg.addColorStop(1,'rgba(5,11,8,0)');ctx.fillStyle=bg;ctx.fillRect(0,0,W,H);
      ctx.save();ctx.beginPath();ctx.arc(cx,cy,R,0,7);ctx.clip();
      ctx.fillStyle='rgba(8,26,17,.85)';ctx.fillRect(cx-R,cy-R,R*2,R*2);
      ctx.setLineDash([3,5]);ctx.lineWidth=1.2;ctx.strokeStyle='rgba(92,255,157,.35)';
      let a=P(.5,-1.1),b=P(.55,.3),c=P(.95,1.1);ctx.beginPath();ctx.moveTo(a[0],a[1]);ctx.quadraticCurveTo(b[0],b[1],c[0],c[1]);ctx.stroke();
      a=P(-1.1,-.55);b=P(-.72,.25);c=P(-.5,1.1);ctx.beginPath();ctx.moveTo(a[0],a[1]);ctx.quadraticCurveTo(b[0],b[1],c[0],c[1]);ctx.stroke();ctx.setLineDash([]);
      ctx.fillStyle='rgba(92,255,157,.35)';ctx.font='600 10px Oxanium, sans-serif';ctx.textAlign='center';let q=P(.86,-.15);ctx.fillText('ATLANTIC',q[0],q[1]);q=P(-.94,.55);ctx.fillText('GULF',q[0],q[1]);
      cells.forEach(cl=>{if(!reduce){cl.x+=.00028;cl.y-=.00012;if(cl.x>1.15){cl.x=-1.15;cl.y=-.7+Math.random()*1.4;}}
        const gl=glow(cl.x,cl.y);
        cl.b.forEach(bb=>{const p=P(cl.x+bb[0]*cl.r,cl.y+bb[1]*cl.r),rr=cl.r*R*bb[2];
          ctx.fillStyle='rgba(92,255,157,'+(.32*gl).toFixed(3)+')';ctx.beginPath();ctx.arc(p[0],p[1],rr,0,7);ctx.fill();
          if(cl.k>.35){ctx.fillStyle='rgba(255,194,61,'+(.5*gl).toFixed(3)+')';ctx.beginPath();ctx.arc(p[0],p[1],rr*.55,0,7);ctx.fill();}
          if(cl.k>.72){ctx.fillStyle='rgba(255,90,77,'+(.7*gl).toFixed(3)+')';ctx.beginPath();ctx.arc(p[0],p[1],rr*.25,0,7);ctx.fill();}});});
      const hx=.86,hy=.6,hg=glow(hx,hy),hc=P(hx,hy);
      for(let arm=0;arm<3;arm++)for(let s=0;s<70;s++){const an=s*.11+arm*2.094-t*.7,rad=(.02+s*.0042)*R;ctx.fillStyle='rgba(255,194,61,'+((1-s/70)*.75*hg).toFixed(3)+')';ctx.beginPath();ctx.arc(hc[0]+Math.cos(an)*rad,hc[1]+Math.sin(an)*rad,2.2+s*.06,0,7);ctx.fill();}
      ctx.fillStyle='#050B08';ctx.beginPath();ctx.arc(hc[0],hc[1],R*.022,0,7);ctx.fill();
      for(let i=0;i<46;i++){const a0=sweep-i*.018;ctx.fillStyle='rgba(92,255,157,'+(.24*(1-i/46)).toFixed(3)+')';ctx.beginPath();ctx.moveTo(cx,cy);ctx.arc(cx,cy,R,a0-.019,a0);ctx.closePath();ctx.fill();}
      ctx.strokeStyle='rgba(160,255,200,.95)';ctx.lineWidth=1.6;ctx.beginPath();ctx.moveTo(cx,cy);ctx.lineTo(cx+Math.cos(sweep)*R,cy+Math.sin(sweep)*R);ctx.stroke();
      ctx.strokeStyle='rgba(92,255,157,.22)';ctx.lineWidth=1;
      for(let i=1;i<=4;i++){ctx.beginPath();ctx.arc(cx,cy,R*i/4,0,7);ctx.stroke();}
      ctx.beginPath();ctx.moveTo(cx-R,cy);ctx.lineTo(cx+R,cy);ctx.moveTo(cx,cy-R);ctx.lineTo(cx,cy+R);ctx.stroke();
      ctx.fillStyle='rgba(92,255,157,.5)';ctx.font='500 10px Oxanium, sans-serif';ctx.textAlign='left';
      for(let i=1;i<=4;i++)ctx.fillText((i*25)+' MI',cx+4,cy-R*i/4+12);
      ctx.textAlign='center';
      cities.forEach(([nm,x,y],i)=>{const p=P(x,y);ctx.fillStyle=i?'rgba(230,245,236,.85)':'#FFC23D';ctx.beginPath();ctx.arc(p[0],p[1],i?2.6:4,0,7);ctx.fill();if(!i){ctx.strokeStyle='rgba(255,194,61,.6)';ctx.beginPath();ctx.arc(p[0],p[1],9,0,7);ctx.stroke();}ctx.fillStyle=i?'rgba(230,245,236,.7)':'#FFC23D';ctx.font='600 10px Oxanium, sans-serif';ctx.fillText(nm,p[0],p[1]-10);});
      q=P(.6,.4);ctx.fillStyle='rgba(255,194,61,'+(.4+.6*hg).toFixed(2)+')';ctx.fillText('TROPICAL STORM · 45 MPH',q[0],q[1]);
      ctx.restore();
      ctx.strokeStyle='rgba(92,255,157,.55)';ctx.lineWidth=1.5;ctx.beginPath();ctx.arc(cx,cy,R,0,7);ctx.stroke();
      for(let i=0;i<72;i++){const an=i*Math.PI/36,l=i%9===0?10:4;ctx.strokeStyle='rgba(92,255,157,.4)';ctx.beginPath();ctx.moveTo(cx+Math.cos(an)*R,cy+Math.sin(an)*R);ctx.lineTo(cx+Math.cos(an)*(R+l),cy+Math.sin(an)*(R+l));ctx.stroke();}
      ctx.fillStyle='rgba(92,255,157,.75)';ctx.font='700 12px Oxanium, sans-serif';[['N',0,-1],['E',1,0],['S',0,1],['W',-1,0]].forEach(([s,x,y])=>ctx.fillText(s,cx+x*(R+24),cy+y*(R+24)+4));
      if(px>=0){const dx=px-cx,dy=py-cy,dd=Math.hypot(dx,dy);if(dd<=R){ctx.strokeStyle='rgba(92,255,157,.5)';ctx.setLineDash([2,4]);ctx.beginPath();ctx.moveTo(cx,cy);ctx.lineTo(px,py);ctx.stroke();ctx.setLineDash([]);ctx.beginPath();ctx.arc(px,py,8,0,7);ctx.stroke();
        const brg=Math.round((Math.atan2(dx,-dy)*180/Math.PI+360)%360),mi=Math.round(dd/R*100);read.hidden=false;read.style.left=px+'px';read.style.top=py+'px';read.textContent=DIRS[Math.round(brg/22.5)%16]+' '+String(brg).padStart(3,'0')+'° · '+mi+' MI FROM KISSIMMEE';}else read.hidden=true;}
    }
    function loop(){frame();raf=requestAnimationFrame(loop);}
    const move=e=>{const r=hero.getBoundingClientRect();px=e.clientX-r.left;py=e.clientY-r.top;if(reduce)frame();};
    const leave=()=>{px=-1;read.hidden=true;if(reduce)frame();};
    hero.addEventListener('pointermove',move);hero.addEventListener('pointerleave',leave);
    const ro=new ResizeObserver(()=>{size();frame();});ro.observe(hero);
    size(); if(reduce)frame(); else loop();
    return ()=>{cancelAnimationFrame(raf);ro.disconnect();hero.removeEventListener('pointermove',move);hero.removeEventListener('pointerleave',leave);};
  })(document.querySelector(".p-radar"));
</script>
```

## Dough (`dough`)
Built for: Sourdough bakery · Sample business: Proof Bakehouse

Dough, alive on the page.

Font link:
```html
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Caprasimo&family=Work+Sans:wght@400;500;600;700&display=swap">
```
CSS:
```css
.p-dough{--flour:#F6EEE0;--card:#FFFAF0;--ink:#2B1D12;--crust:#B8732E;--muted:#7A6450;--line:#E6D7BF;--board:#2A2420;--chalk:#F3EBDD;--pad:max(clamp(20px, 5cqw, 72px), calc((100cqw - 1240px) / 2), env(safe-area-inset-left, 0px));background:var(--flour);color:var(--ink);font-family:'Work Sans',system-ui,sans-serif;font-size:17px;line-height:1.55;overflow:hidden;text-align:left}
.p-dough *{box-sizing:border-box}
.p-dough :where(a){color:inherit;text-decoration:none}
.p-dough :where(h1,h2,h3,p){margin:0}
.d-pad{padding-left:var(--pad);padding-right:var(--pad)}
.d-hero{position:relative;min-height:860px}
.d-cv{position:absolute;inset:0;width:100%;height:100%;display:block}
.d-nav{position:relative;display:flex;align-items:center;gap:28px;padding-block:24px}
.d-logo{font-family:'Caprasimo',Georgia,serif;font-size:30px;line-height:1}
.d-nav nav{margin-left:auto;display:flex;gap:26px;font-weight:500;font-size:15px;color:var(--muted)}
.d-btn{display:inline-flex;align-items:center;justify-content:center;height:54px;padding:0 26px;border-radius:14px;background:var(--ink);color:var(--flour);font-weight:600;font-size:15px;white-space:nowrap}
.d-btn-sm{height:44px;padding:0 18px;font-size:14px}
.d-btn-line{background:transparent;color:var(--ink);box-shadow:inset 0 0 0 2px var(--ink)}
.d-copy{position:relative;max-width:600px;display:flex;flex-direction:column;gap:24px;align-items:flex-start;padding-top:56px;pointer-events:none}
.d-copy a{pointer-events:auto}
.d-kick{font-size:12.5px;font-weight:600;letter-spacing:.22em;text-transform:uppercase;color:var(--crust)}
.d-h1{font-family:'Caprasimo',Georgia,serif;font-weight:400;font-size:clamp(64px,9cqw,132px);line-height:.9;letter-spacing:-.01em;text-wrap:balance}
.d-h1 em{font-style:normal;color:var(--crust)}
.d-lead{font-size:19px;color:var(--muted);max-width:28em}
.d-actions{display:flex;flex-wrap:wrap;gap:12px}
.d-hint{font-size:13px;color:var(--muted)}
.d-sec{padding-block:112px}
.d-h2{font-family:'Caprasimo',Georgia,serif;font-weight:400;font-size:clamp(44px,5.4cqw,76px);line-height:.95;text-wrap:balance}
.d-head{display:flex;justify-content:space-between;align-items:flex-end;flex-wrap:wrap;gap:16px 48px}
.d-head p{color:var(--muted);max-width:32em}
.d-bar{display:flex;height:64px;margin-top:48px;border-radius:14px;overflow:hidden;border:2px solid var(--ink)}
.d-seg{flex:var(--g) 1 0;min-width:0;display:flex;align-items:center;justify-content:center;background:var(--c);font-size:13px;font-weight:600;white-space:nowrap;overflow:hidden;border-right:2px solid var(--ink)}
.d-seg:last-child{border-right:0}
.d-ruler{display:flex;justify-content:space-between;padding-top:10px;font-size:12px;font-weight:600;color:var(--muted);font-variant-numeric:tabular-nums}
.d-steps{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:28px;margin-top:44px}
.d-step{display:flex;flex-direction:column;gap:6px;padding-top:16px;border-top:5px solid var(--c)}
.d-step time{font-size:12px;font-weight:600;letter-spacing:.14em;text-transform:uppercase;color:var(--muted)}
.d-step h3{font-family:'Caprasimo',Georgia,serif;font-weight:400;font-size:25px;line-height:1.1}
.d-step p{font-size:15px;color:var(--muted)}
.d-two{display:grid;grid-template-columns:minmax(0,1.3fr) minmax(0,.7fr);gap:28px;align-items:stretch}
.d-board{background:var(--board);color:var(--chalk);border-radius:20px;padding:44px;border:12px solid #6B4A2F;box-shadow:0 30px 50px -30px rgba(43,29,18,.7)}
.d-board .d-h2{font-size:clamp(40px,4.4cqw,60px)}
.d-board > p{color:#BFB2A0;margin-top:10px}
.d-items{margin-top:28px}
.d-item{display:grid;grid-template-columns:minmax(0,1fr) auto;gap:8px 24px;padding:18px 0;border-bottom:1px dashed rgba(243,235,221,.25)}
.d-item h3{font-family:'Caprasimo',Georgia,serif;font-weight:400;font-size:26px;line-height:1.1}
.d-item small{display:block;font-size:13px;color:#BFB2A0;margin-top:4px}
.d-item b{font-family:'Caprasimo',Georgia,serif;font-weight:400;font-size:24px;color:#F2C46B}
.d-meter{grid-column:1/-1;display:flex;align-items:center;gap:12px;font-size:12.5px;color:#BFB2A0}
.d-meter span{flex:1;height:8px;border-radius:99px;background:rgba(243,235,221,.12);overflow:hidden}
.d-meter i{display:block;height:100%;width:var(--w);background:#F2C46B;border-radius:99px}
.d-item.out h3,.d-item.out b{text-decoration:line-through;opacity:.5}
.d-card{display:flex;flex-direction:column;gap:18px;padding:36px;border-radius:20px;background:var(--card);border:1px solid var(--line)}
.d-card h3{font-family:'Caprasimo',Georgia,serif;font-weight:400;font-size:32px;line-height:1}
.d-card dl{margin:0;display:grid;grid-template-columns:auto 1fr;gap:8px 16px;font-size:15px}
.d-card dt{color:var(--muted)}
.d-card dd{margin:0;text-align:right;font-weight:600}
.d-card .d-btn{margin-top:auto}
.d-foot{display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:12px 32px;padding-block:30px;border-top:1px solid var(--line);font-size:14px;color:var(--muted)}
@container (max-width:760px){
 .d-nav nav{display:none}
 .d-nav > .d-btn{margin-left:auto}
 .d-hero{min-height:820px}
 .d-copy{padding-top:16px}
 .d-lead{font-size:17px}
 .d-steps,.d-two{grid-template-columns:1fr}
 .d-board{padding:26px;border-width:8px}
 .d-seg{font-size:0}
 .d-sec{padding-block:72px}
}
```
HTML (goes inside `<div class="stage">`):
```html
<div class="p-dough">
<section class="d-hero">
<canvas class="d-cv" aria-hidden="true"></canvas>
<header class="d-nav d-pad"><a class="d-logo" href="#">Proof</a><nav><a href="#">Today’s bake</a><a href="#">Pre-order</a><a href="#">Wholesale</a><a href="#">Classes</a></nav><a class="d-btn d-btn-sm" href="#">Pre-order</a></header>
<div class="d-pad"><div class="d-copy">
<p class="d-kick">Sourdough bakehouse · Winter Garden</p>
<h1 class="d-h1">Patience, <em>baked in.</em></h1>
<p class="d-lead">Naturally leavened bread, mixed by hand and given 36 hours from starter to crust. Out of the oven at 7 every morning on Plant Street.</p>
<div class="d-actions"><a class="d-btn" href="#">Pre-order for pickup</a><a class="d-btn d-btn-line" href="#">See today’s bake</a></div>
<p class="d-hint">Drag your pointer through the dough</p>
</div></div>
</section>



</div>
```
Script (runs once at the end of `<body>`):
```html
<script>
(function(root){
    const hero=root.querySelector('.d-hero'), cv=root.querySelector('.d-cv'), ctx=cv.getContext('2d');
    const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
    const off=document.createElement('canvas'), ox=off.getContext('2d');
    let W=1,H=1,F=4,w=1,h=1,img=null,raf=0,t=0,px=-999,py=-999,bx=-999,by=-999,blobs=[];
    function size(){const r=hero.getBoundingClientRect();W=Math.max(1,Math.round(r.width));H=Math.max(1,Math.round(r.height));F=W<760?5:4;w=Math.ceil(W/F);h=Math.ceil(H/F);off.width=w;off.height=h;img=ox.createImageData(w,h);cv.width=W;cv.height=H;
      const narrow=W<760,n=narrow?7:9;blobs=[];
      for(let i=0;i<n;i++)blobs.push({x:narrow?Math.random()*w:w*(.52+Math.random()*.46),y:narrow?h*(.68+Math.random()*.3):h*(.14+Math.random()*.82),r:(narrow?9:11)+Math.random()*(narrow?9:13),ph:Math.random()*6.28,s:.3+Math.random()*.5});}
    function frame(){
      t+=.016;
      const B=blobs.map(b=>[b.x+Math.sin(t*.25*b.s+b.ph)*6,b.y+Math.cos(t*.2*b.s+b.ph)*4,Math.pow(b.r*(1+.07*Math.sin(t*.5+b.ph)),2),b.r]);
      if(px>-900){if(bx<-900){bx=px/F;by=py/F;}bx+=(px/F-bx)*.08;by+=(py/F-by)*.08;B.push([bx,by,Math.pow(W<760?14:20,2),0]);}
      const d=img.data;
      for(let y=0;y<h;y++){for(let x=0;x<w;x++){let f=0;for(let k=0;k<B.length;k++){const dx=x-B[k][0],dy=y-B[k][1];f+=B[k][2]/(dx*dx+dy*dy+1);}
        const i=(y*w+x)*4,hs=((x*73856093)^(y*19349663))>>>0;
        if(f>1){const e=Math.min(1,(f-1)/.7);let r=196+(244-196)*e,g=128+(223-128)*e,b=64+(184-64)*e;if(hs%61===0){r=255;g=251;b=242;}else if(hs%89===0){r-=18;g-=16;b-=12;}d[i]=r;d[i+1]=g;d[i+2]=b;d[i+3]=255;}
        else if(f>.68){const a=(f-.68)/.32;d[i]=70;d[i+1]=44;d[i+2]=24;d[i+3]=a*a*80;}
        else{if(hs%173===0){d[i]=255;d[i+1]=255;d[i+2]=255;d[i+3]=150;}else d[i+3]=0;}}}
      ox.putImageData(img,0,0);ctx.clearRect(0,0,W,H);ctx.imageSmoothingEnabled=true;ctx.drawImage(off,0,0,W,H);
      ctx.lineCap='round';
      B.forEach(b=>{if(b[3]<17)return;const x=b[0]*F,y=b[1]*F,r=b[3]*F;ctx.strokeStyle='rgba(150,88,36,.55)';ctx.lineWidth=4;ctx.beginPath();ctx.arc(x-r*.12,y+r*.25,r*.5,-2.5,-.75);ctx.stroke();ctx.strokeStyle='rgba(255,246,228,.55)';ctx.lineWidth=2;ctx.beginPath();ctx.arc(x-r*.12,y+r*.25-3,r*.5,-2.4,-.85);ctx.stroke();});
    }
    function loop(){frame();raf=requestAnimationFrame(loop);}
    const move=e=>{const r=hero.getBoundingClientRect();px=e.clientX-r.left;py=e.clientY-r.top;if(reduce)frame();};
    const leave=()=>{px=-999;bx=-999;if(reduce)frame();};
    hero.addEventListener('pointermove',move);hero.addEventListener('pointerleave',leave);
    const ro=new ResizeObserver(()=>{size();frame();});ro.observe(hero);
    size(); if(reduce)frame(); else loop();
    return ()=>{cancelAnimationFrame(raf);ro.disconnect();hero.removeEventListener('pointermove',move);hero.removeEventListener('pointerleave',leave);};
  })(document.querySelector(".p-dough"));
</script>
```

## Bubbles (`bubbles`)
Built for: Car wash · Sample business: Splash Lane Car Wash

A hero full of soap.

Font link:
```html
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Fredoka:wght@500;600;700&family=Lexend:wght@400;500;600;700&display=swap">
```
CSS:
```css
.p-bubbles{--navy:#0B3D91;--ink:#0A1F44;--pink:#FF4FA3;--lime:#B6F24A;--aqua:#6FE3FF;--muted:#4A5F85;--line:#CFE3F5;--pad:max(clamp(20px, 5cqw, 72px), calc((100cqw - 1240px) / 2), env(safe-area-inset-left, 0px));background:#F4FAFF;color:var(--ink);font-family:'Lexend',system-ui,sans-serif;font-size:17px;line-height:1.55;overflow:hidden;text-align:left}
.p-bubbles *{box-sizing:border-box}
.p-bubbles :where(a){color:inherit;text-decoration:none}
.p-bubbles :where(h1,h2,h3,p,ul){margin:0}
.q-pad{padding-left:var(--pad);padding-right:var(--pad)}
.q-hero{position:relative;min-height:860px;background:linear-gradient(180deg,#E8F6FF 0%,#B9E3FF 55%,#7CC7F5 100%);overflow:hidden;cursor:pointer;touch-action:manipulation}
.q-cv{position:absolute;inset:0;width:100%;height:100%;display:block;z-index:1;pointer-events:none}
.q-car{position:absolute;right:max(16px,5%);bottom:44px;width:min(560px,48%);height:auto;z-index:0}
.q-nav{position:relative;z-index:3;display:flex;align-items:center;gap:28px;padding-block:24px;cursor:auto}
.q-logo{display:flex;align-items:center;gap:10px;font-family:'Fredoka',sans-serif;font-weight:700;font-size:28px;color:var(--navy);line-height:1}
.q-logo i{width:26px;height:26px;border-radius:50%;background:radial-gradient(circle at 34% 32%,#FFFFFF 0 18%,rgba(255,255,255,0) 20%),radial-gradient(circle,rgba(111,227,255,.25) 60%,rgba(255,79,163,.7) 72%,rgba(111,227,255,.8) 86%,transparent 90%)}
.q-nav nav{margin-left:auto;display:flex;gap:26px;font-weight:500;font-size:15px;color:#25406E}
.q-btn{display:inline-flex;align-items:center;justify-content:center;height:56px;padding:0 28px;border-radius:999px;background:var(--navy);color:#FFFFFF;font-weight:600;font-size:16px;box-shadow:0 6px 0 #062A66;white-space:nowrap}
.q-btn-sm{height:44px;padding:0 20px;font-size:14px;box-shadow:0 4px 0 #062A66}
.q-btn-pink{background:var(--pink);box-shadow:0 6px 0 #C2307C}
.q-btn-white{background:#FFFFFF;color:var(--navy);box-shadow:0 6px 0 #A9CDEB}
.q-copy{position:relative;z-index:3;max-width:640px;display:flex;flex-direction:column;align-items:flex-start;gap:22px;padding-top:40px;pointer-events:none}
.q-copy a{pointer-events:auto}
.q-badge{display:inline-flex;align-items:center;gap:10px;padding:6px 16px 6px 6px;border-radius:999px;background:#FFFFFF;box-shadow:0 8px 20px -12px rgba(11,61,145,.5);font-weight:600;font-size:14px}
.q-badge b{background:var(--pink);color:#FFFFFF;padding:4px 10px;border-radius:999px;font-weight:600}
.q-h1{font-family:'Fredoka',sans-serif;font-weight:700;font-size:clamp(62px,9cqw,128px);line-height:.9;letter-spacing:-.02em;color:var(--navy);text-wrap:balance}
.q-h1 em{font-style:normal;color:var(--pink)}
.q-lead{font-size:19px;color:#25406E;max-width:28em}
.q-actions{display:flex;flex-wrap:wrap;gap:14px}
.q-hint{font-size:13.5px;font-weight:500;color:#25406E}
.q-hint b{color:var(--pink);font-variant-numeric:tabular-nums}
.q-sec{padding-block:112px}
.q-head{display:flex;justify-content:space-between;align-items:flex-end;flex-wrap:wrap;gap:16px 48px;margin-bottom:48px}
.q-h2{font-family:'Fredoka',sans-serif;font-weight:700;font-size:clamp(44px,5.6cqw,78px);line-height:.95;color:var(--navy)}
.q-head p{color:var(--muted);max-width:32em}
.q-tunnel{position:relative;border-radius:28px;background:linear-gradient(#0B3D91,#0A2F6E);color:#FFFFFF;padding:36px 28px 18px;overflow:hidden}
.q-stages{position:relative;z-index:1;display:grid;grid-template-columns:repeat(7,minmax(0,1fr));gap:10px}
.q-stage{display:flex;flex-direction:column;align-items:center;gap:10px;text-align:center;font-size:13.5px;font-weight:500}
.q-stage i{width:56px;height:56px;border-radius:50%;display:grid;place-items:center;background:var(--c);color:var(--ink);font-style:normal;font-family:'Fredoka',sans-serif;font-weight:700;font-size:22px;box-shadow:0 0 0 6px rgba(255,255,255,.08)}
.q-road{position:relative;height:74px;margin-top:20px;border-top:2px dashed rgba(255,255,255,.3)}
.q-mini{position:absolute;bottom:4px;left:0;width:120px;animation:q-drive 10s linear infinite}
@keyframes q-drive{from{transform:translateX(-130px)}to{transform:translateX(100cqw)}}
.q-plans{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:22px;align-items:stretch;margin-top:72px}
.q-plan{position:relative;display:flex;flex-direction:column;gap:16px;padding:34px 28px 28px;border-radius:28px;background:#FFFFFF;border:2px solid var(--line)}
.q-plan.hot{border-color:var(--pink);box-shadow:0 22px 40px -24px rgba(255,79,163,.65)}
.q-flag{position:absolute;top:-14px;left:28px;background:var(--pink);color:#FFFFFF;font-size:12px;font-weight:600;padding:4px 12px;border-radius:999px}
.q-plan h3{font-family:'Fredoka',sans-serif;font-weight:700;font-size:30px;color:var(--navy)}
.q-price{display:flex;align-items:baseline;gap:8px}
.q-price b{font-family:'Fredoka',sans-serif;font-size:58px;line-height:1;color:var(--navy)}
.q-price span{color:var(--muted)}
.q-plan ul{list-style:none;padding:0;display:flex;flex-direction:column;gap:9px;flex:1}
.q-plan li{display:flex;gap:10px;font-size:15.5px}
.q-plan li::before{content:"";width:18px;height:18px;flex:none;margin-top:3px;border-radius:50%;background:radial-gradient(circle at 35% 35%,#FFFFFF 0 20%,#9ED8FF 22% 100%)}
.q-plan li.no{color:#9AAAC4;text-decoration:line-through}
.q-plan li.no::before{background:#E6EEF7}
.q-member{padding:12px 14px;border-radius:14px;background:#F0F8FF;font-size:14px}
.q-member b{color:var(--pink)}
.q-info{display:grid;grid-template-columns:repeat(3,minmax(0,1fr)) auto;gap:28px;align-items:center;padding-block:48px;border-top:2px solid var(--line)}
.q-info b{display:block;font-family:'Fredoka',sans-serif;font-weight:700;font-size:28px;color:var(--navy);line-height:1.1}
.q-info span{font-size:14px;color:var(--muted)}
.q-foot{display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:12px 32px;padding-block:28px;background:var(--navy);color:#DCEBFF;font-size:14px}
@container (max-width:760px){
 .q-nav nav{display:none}
 .q-nav > .q-btn{margin-left:auto}
 .q-hero{min-height:860px}
 .q-copy{padding-top:12px}
 .q-lead{font-size:17px}
 .q-car{width:82%;right:9%;bottom:28px}
 .q-stages{grid-template-columns:repeat(4,minmax(0,1fr));row-gap:20px}
 .q-plans,.q-info{grid-template-columns:1fr}
 .q-sec{padding-block:72px}
}
```
HTML (goes inside `<div class="stage">`):
```html
<div class="p-bubbles">
<section class="q-hero">
<svg class="q-car" viewBox="0 0 400 160" aria-hidden="true"><ellipse cx="200" cy="146" rx="180" ry="10" fill="rgba(10,31,68,.18)"></ellipse><path d="M18 118 C18 98 32 90 60 87 L108 82 C130 58 160 44 200 44 L248 44 C280 44 300 60 322 80 L360 86 C378 90 388 100 388 116 L388 126 L18 126Z" fill="#0B3D91"></path><path d="M126 82 C142 64 166 54 196 54 L244 54 C266 54 282 66 296 80Z" fill="#BFE6FF"></path><path d="M208 54 L208 82" stroke="#0B3D91" stroke-width="5"></path><path d="M34 104 L84 99" stroke="#6FE3FF" stroke-width="4" stroke-linecap="round"></path><rect x="372" y="98" width="14" height="8" rx="3" fill="#FFE15C"></rect><circle cx="96" cy="126" r="24" fill="#0A1F44"></circle><circle cx="96" cy="126" r="10" fill="#C9D6E8"></circle><circle cx="312" cy="126" r="24" fill="#0A1F44"></circle><circle cx="312" cy="126" r="10" fill="#C9D6E8"></circle><g fill="#FFFFFF" stroke="#CFE9FF" stroke-width="1.5"><circle cx="150" cy="48" r="16"></circle><circle cx="176" cy="38" r="20"></circle><circle cx="206" cy="35" r="18"></circle><circle cx="234" cy="39" r="20"></circle><circle cx="262" cy="48" r="15"></circle><circle cx="124" cy="72" r="12"></circle><circle cx="300" cy="72" r="12"></circle><circle cx="192" cy="30" r="12"></circle><circle cx="220" cy="28" r="10"></circle><circle cx="88" cy="84" r="9"></circle><circle cx="338" cy="84" r="10"></circle></g></svg>
<canvas class="q-cv" aria-hidden="true"></canvas>
<header class="q-nav q-pad"><a class="q-logo" href="#"><i></i>Splash Lane</a><nav><a href="#">Wash packages</a><a href="#">Unlimited</a><a href="#">Fleet</a><a href="#">Locations</a></nav><a class="q-btn q-btn-sm" href="#">Join unlimited</a></header>
<div class="q-pad"><div class="q-copy">
<span class="q-badge"><b>Unlimited</b>Wash every day from $19.99 a month</span>
<h1 class="q-h1">Shine in <em>five minutes.</em></h1>
<p class="q-lead">An express tunnel wash with soft-touch brushes, ceramic sealant and free vacuums. Drive in dusty, drive out dripping, and never leave your car.</p>
<div class="q-actions"><a class="q-btn q-btn-pink" href="#">See wash packages</a><a class="q-btn q-btn-white" href="#">Find a location</a></div>
<p class="q-hint">Click the bubbles to pop them · <b class="q-count">0</b> popped</p>
</div></div>
</section>



</div>
```
Script (runs once at the end of `<body>`):
```html
<script>
(function(root){
    const hero=root.querySelector('.q-hero'), cv=root.querySelector('.q-cv'), ctx=cv.getContext('2d'), cnt=root.querySelector('.q-count');
    const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
    let W=1,H=1,D=1,raf=0,t=0,px=-999,py=-999,B=[],pops=[],popped=0;
    const make=y=>{const r=8+Math.random()*Math.random()*58;return{x:Math.random()*W,y:y!==undefined?y:H+r+Math.random()*H*.4,r,vy:.25+Math.random()*.5+(60-r)*.004,ph:Math.random()*6.28,rot:Math.random()*6.28,vx:0};};
    function size(){const r=hero.getBoundingClientRect();D=Math.min(2,window.devicePixelRatio||1);W=Math.max(1,Math.round(r.width));H=Math.max(1,Math.round(r.height));cv.width=W*D;cv.height=H*D;ctx.setTransform(D,0,0,D,0,0);B=[];const n=Math.round(Math.min(46,W/28));for(let i=0;i<n;i++)B.push(make(Math.random()*H));}
    function bubble(b){const r=b.r;ctx.save();ctx.translate(b.x,b.y);
      const f=ctx.createRadialGradient(-r*.3,-r*.3,r*.1,0,0,r);f.addColorStop(0,'rgba(255,255,255,.06)');f.addColorStop(.82,'rgba(255,255,255,.04)');f.addColorStop(1,'rgba(255,255,255,.32)');ctx.fillStyle=f;ctx.beginPath();ctx.arc(0,0,r,0,7);ctx.fill();
      ctx.rotate(b.rot);const g=ctx.createLinearGradient(-r,-r,r,r);g.addColorStop(0,'rgba(255,79,163,.6)');g.addColorStop(.35,'rgba(255,230,120,.55)');g.addColorStop(.65,'rgba(80,220,255,.6)');g.addColorStop(1,'rgba(160,120,255,.6)');
      ctx.strokeStyle=g;ctx.lineWidth=Math.max(1.2,r*.06);ctx.beginPath();ctx.arc(0,0,r*.96,0,7);ctx.stroke();ctx.rotate(-b.rot);
      ctx.fillStyle='rgba(255,255,255,.85)';ctx.beginPath();ctx.ellipse(-r*.38,-r*.42,r*.22,r*.12,-.7,0,7);ctx.fill();
      ctx.fillStyle='rgba(255,255,255,.45)';ctx.beginPath();ctx.ellipse(r*.42,r*.44,r*.08,r*.05,-.7,0,7);ctx.fill();ctx.restore();}
    function frame(){
      t+=.016;ctx.clearRect(0,0,W,H);
      for(const b of B){
        if(!reduce){b.y-=b.vy;b.x+=Math.sin(t*1.2+b.ph)*.35+b.vx;b.vx*=.94;b.rot+=.006;
          const dx=b.x-px,dy=b.y-py,d=Math.hypot(dx,dy)||1,R=b.r+70;if(d<R){const k=(R-d)/R;b.vx+=dx/d*k*1.1;b.y+=dy/d*k*1.1;}
          if(b.y<-b.r-12)Object.assign(b,make());}
        bubble(b);}
      pops=pops.filter(p=>p.t<1);
      pops.forEach(p=>{p.t+=reduce?1:.06;const e=p.t;ctx.strokeStyle='rgba(255,255,255,'+(1-e)+')';ctx.lineWidth=2;ctx.beginPath();ctx.arc(p.x,p.y,p.r*(1+e*.5),0,7);ctx.stroke();
        ctx.fillStyle='rgba(255,255,255,'+(1-e)+')';for(let i=0;i<10;i++){const a=i*.628+p.r;ctx.beginPath();ctx.arc(p.x+Math.cos(a)*p.r*(1+e*1.1),p.y+Math.sin(a)*p.r*(1+e*1.1)+e*e*20,2.4*(1-e)+.6,0,7);ctx.fill();}});
    }
    function loop(){frame();raf=requestAnimationFrame(loop);}
    const pos=e=>{const r=hero.getBoundingClientRect();return[e.clientX-r.left,e.clientY-r.top];};
    const move=e=>{[px,py]=pos(e);};
    const leave=()=>{px=-999;py=-999;};
    const click=e=>{if(e.target.closest('a,button'))return;const[x,y]=pos(e);let best=null,bd=1e9;B.forEach(b=>{const d=Math.hypot(b.x-x,b.y-y);if(d<b.r+8&&d<bd){bd=d;best=b;}});
      if(best){pops.push({x:best.x,y:best.y,r:best.r,t:0});Object.assign(best,make());popped++;cnt.textContent=popped;if(reduce)frame();}};
    hero.addEventListener('pointermove',move);hero.addEventListener('pointerleave',leave);hero.addEventListener('click',click);
    const ro=new ResizeObserver(()=>{size();frame();});ro.observe(hero);
    size(); if(reduce)frame(); else loop();
    return ()=>{cancelAnimationFrame(raf);ro.disconnect();hero.removeEventListener('pointermove',move);hero.removeEventListener('pointerleave',leave);hero.removeEventListener('click',click);};
  })(document.querySelector(".p-bubbles"));
</script>
```

## Ripple (`lagoon`)
Built for: Pool builder · Sample business: Blue Lagoon Pools

The whole hero is a swimming pool seen from above, framed in stone coping.

Font link:
```html
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Sora:wght@400;600;700;800&display=swap">
```
CSS:
```css
.p-lagoon{--deep:#05467A;--aqua:#2CC6E0;--sun:#FFD54A;--ink:#06243D;--sand:#F5EEE2;--muted:#5B6F80;--line:#DCE3E6;--pad:max(clamp(20px, 5cqw, 72px), calc((100cqw - 1240px) / 2), env(safe-area-inset-left, 0px));background:var(--sand);color:var(--ink);font-family:'Sora',system-ui,sans-serif;font-size:17px;line-height:1.55;overflow:hidden;text-align:left}
.p-lagoon *{box-sizing:border-box}
.p-lagoon :where(a){color:inherit;text-decoration:none}
.p-lagoon :where(h1,h2,h3,p){margin:0}
.g-pad{padding-left:var(--pad);padding-right:var(--pad)}
.g-hero{position:relative;min-height:860px;background:#0A6FA8;color:#FFFFFF;cursor:crosshair;touch-action:pan-y}
.g-cv{position:absolute;inset:0;width:100%;height:100%;display:block}
.g-coping{position:absolute;inset:0;pointer-events:none;box-shadow:inset 0 0 0 18px #F2E9DA,inset 0 0 0 21px #D3C6AF,inset 0 30px 60px rgba(0,30,60,.35)}
.g-nav{position:relative;display:flex;align-items:center;gap:28px;padding-block:40px 20px;cursor:auto}
.g-logo{font-weight:800;font-size:24px;letter-spacing:-.03em;text-shadow:0 2px 14px rgba(0,40,80,.4)}
.g-nav nav{margin-left:auto;display:flex;gap:26px;font-size:15px;font-weight:600;text-shadow:0 2px 14px rgba(0,40,80,.5)}
.g-btn{display:inline-flex;align-items:center;justify-content:center;height:54px;padding:0 26px;border-radius:999px;background:var(--sun);color:var(--ink);font-weight:700;font-size:15px;white-space:nowrap}
.g-btn-sm{height:44px;padding:0 20px;font-size:14px}
.g-btn-line{background:rgba(255,255,255,.14);color:#FFFFFF;box-shadow:inset 0 0 0 1.5px rgba(255,255,255,.75);-webkit-backdrop-filter:blur(6px);backdrop-filter:blur(6px)}
.g-btn-ink{background:var(--ink);color:#FFFFFF}
.g-copy{position:relative;max-width:640px;display:flex;flex-direction:column;gap:22px;align-items:flex-start;padding-top:48px;text-shadow:0 2px 22px rgba(0,40,80,.55);pointer-events:none}
.g-copy a{pointer-events:auto;text-shadow:none}
.g-kick{font-size:12.5px;font-weight:700;letter-spacing:.24em;text-transform:uppercase;color:var(--sun)}
.g-h1{font-weight:800;font-size:clamp(56px,8cqw,114px);line-height:.92;letter-spacing:-.045em;text-wrap:balance}
.g-h1 em{font-style:normal;color:var(--sun)}
.g-lead{font-size:19px;max-width:30em;color:#E6F7FF}
.g-actions{display:flex;flex-wrap:wrap;gap:12px}
.g-hint{font-size:13px;color:#D4F1FF}
.g-sec{padding-block:112px}
.g-head{display:flex;justify-content:space-between;align-items:flex-end;flex-wrap:wrap;gap:16px 48px;margin-bottom:48px}
.g-h2{font-weight:800;font-size:clamp(42px,5.4cqw,76px);line-height:.96;letter-spacing:-.045em;text-wrap:balance}
.g-head p{color:var(--muted);max-width:32em}
.g-ganttwrap{overflow-x:auto}
.g-gantt{display:grid;grid-template-columns:190px repeat(11,minmax(0,1fr));gap:10px 4px;align-items:center;min-width:780px}
.g-wk{font-size:12px;font-weight:600;color:var(--muted);text-align:center}
.g-task{font-weight:600;font-size:15px}
.g-bar{height:34px;border-radius:999px;background:linear-gradient(90deg,#2CC6E0,#0A6FA8);box-shadow:inset 0 -3px 0 rgba(0,0,0,.12)}
.g-bar.last{background:linear-gradient(90deg,#FFD54A,#FFB23F)}
.g-shapes{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:22px}
.g-shape{display:flex;flex-direction:column;gap:12px;padding:20px;border-radius:24px;background:#FFFFFF;border:1px solid var(--line)}
.g-shape svg{display:block;width:100%;height:auto;border-radius:16px}
.g-shape h3{font-weight:700;font-size:22px;letter-spacing:-.02em}
.g-shape p{color:var(--muted);font-size:14.5px}
.g-shape b{font-weight:800;font-size:24px;letter-spacing:-.03em}
.g-foot{display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:12px 32px;padding-block:30px;background:var(--ink);color:#BFD9E8;font-size:14px}
@container (max-width:760px){
 .g-nav nav{display:none}
 .g-nav > .g-btn{margin-left:auto}
 .g-hero{min-height:820px}
 .g-copy{padding-top:20px}
 .g-lead{font-size:17px}
 .g-shapes{grid-template-columns:1fr 1fr}
 .g-sec{padding-block:72px}
}
@container (max-width:460px){ .g-shapes{grid-template-columns:1fr} }
```
HTML (goes inside `<div class="stage">`):
```html
<div class="p-lagoon">
<section class="g-hero">
<canvas class="g-cv" aria-hidden="true"></canvas><div class="g-coping"></div>
<header class="g-nav g-pad"><a class="g-logo" href="#">Blue Lagoon Pools</a><nav><a href="#">Pools</a><a href="#">Remodels</a><a href="#">Gallery</a><a href="#">Financing</a></nav><a class="g-btn g-btn-sm" href="#">Get a design</a></header>
<div class="g-pad"><div class="g-copy">
<p class="g-kick">Custom pools · Clermont, Florida</p>
<h1 class="g-h1">Make every day <em>a pool day.</em></h1>
<p class="g-lead">Custom gunite pools and spas designed in 3D, built by our own crews and swimmable in about eleven weeks. Central Florida swims nine months a year, and so should you.</p>
<div class="g-actions"><a class="g-btn" href="#">Get a free 3D design</a><a class="g-btn g-btn-line" href="#">See finished pools</a></div>
<p class="g-hint">Drag through the water, or click to drop a stone</p>
</div></div>
</section>



</div>
```
Script (runs once at the end of `<body>`):
```html
<script>
(function(root){
    const hero=root.querySelector('.g-hero'), cv=root.querySelector('.g-cv'), ctx=cv.getContext('2d');
    const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
    const off=document.createElement('canvas'), ox=off.getContext('2d');
    let W=1,H=1,cell=4,cw=1,ch=1,A=null,B=null,tex=null,img=null,raf=0,t=0,lx=-1,ly=-1;
    function size(){const r=hero.getBoundingClientRect();W=Math.max(1,Math.round(r.width));H=Math.max(1,Math.round(r.height));cell=W<760?5:4;cw=Math.ceil(W/cell);ch=Math.ceil(H/cell);
      A=new Float32Array(cw*ch);B=new Float32Array(cw*ch);off.width=cw;off.height=ch;img=ox.createImageData(cw,ch);cv.width=W;cv.height=H;
      tex=new Uint8ClampedArray(cw*ch*3);const T=Math.max(4,Math.round(22/cell)),lane=Math.floor(cw*.82);
      for(let y=0;y<ch;y++)for(let x=0;x<cw;x++){const i=(y*cw+x)*3,tx=Math.floor(x/T),ty=Math.floor(y/T),h=((tx*73856093)^(ty*19349663))>>>0,v=(h%100)/100,dk=1-.32*(y/ch);
        let r,g,b;if(x%T===0||y%T===0){r=96;g=196;b=222;}else{r=22+v*12;g=150+v*18;b=200+v*14;}
        if(Math.abs(x-lane)<T*.5&&y>ch*.12&&y<ch*.88){r=r*.45;g=g*.55;b=b*.75;}
        tex[i]=r*dk;tex[i+1]=g*dk;tex[i+2]=Math.min(255,b*dk+10);}}
    function drop(x,y,rad,amp){const cx=Math.floor(x/cell),cy=Math.floor(y/cell);for(let j=-rad;j<=rad;j++)for(let i=-rad;i<=rad;i++){const xx=cx+i,yy=cy+j;if(xx>0&&yy>0&&xx<cw-1&&yy<ch-1&&i*i+j*j<=rad*rad)A[yy*cw+xx]+=amp*(1-(i*i+j*j)/(rad*rad+1));}}
    function step(){for(let y=1;y<ch-1;y++){const o=y*cw;for(let x=1;x<cw-1;x++){const i=o+x;B[i]=((A[i-1]+A[i+1]+A[i-cw]+A[i+cw])*.5-B[i])*.984;}}const s=A;A=B;B=s;}
    function render(){const d=img.data;for(let y=1;y<ch-1;y++){for(let x=1;x<cw-1;x++){const i=y*cw+x,dx=A[i-1]-A[i+1],dy=A[i-cw]-A[i+cw];
        let sx=x+(dx*.03|0),sy=y+(dy*.03|0);if(sx<0)sx=0;else if(sx>=cw)sx=cw-1;if(sy<0)sy=0;else if(sy>=ch)sy=ch-1;
        const ti=(sy*cw+sx)*3,sh=(dx-dy)*.14,o=i*4,c=sh>26?(sh-26)*2.2:0;
        d[o]=tex[ti]+sh+c;d[o+1]=tex[ti+1]+sh+c;d[o+2]=tex[ti+2]+sh+c;d[o+3]=255;}}
      ox.putImageData(img,0,0);ctx.imageSmoothingEnabled=true;ctx.drawImage(off,0,0,W,H);}
    function frame(){t+=.016;if(Math.random()<.35)drop(Math.random()*W,Math.random()*H,1,70);step();render();}
    function loop(){frame();raf=requestAnimationFrame(loop);}
    const pos=e=>{const r=hero.getBoundingClientRect();return[e.clientX-r.left,e.clientY-r.top];};
    const move=e=>{if(reduce)return;const[x,y]=pos(e);if(lx>=0){const dist=Math.hypot(x-lx,y-ly),n=Math.min(6,Math.ceil(dist/(cell*3)));for(let k=1;k<=n;k++)drop(lx+(x-lx)*k/n,ly+(y-ly)*k/n,2,140);}lx=x;ly=y;};
    const leave=()=>{lx=-1;ly=-1;};
    const click=e=>{if(reduce||e.target.closest('a,button'))return;const[x,y]=pos(e);drop(x,y,4,900);};
    hero.addEventListener('pointermove',move);hero.addEventListener('pointerleave',leave);hero.addEventListener('click',click);
    const ro=new ResizeObserver(()=>{size();render();});ro.observe(hero);
    size(); if(reduce)render(); else loop();
    return ()=>{cancelAnimationFrame(raf);ro.disconnect();hero.removeEventListener('pointermove',move);hero.removeEventListener('pointerleave',leave);hero.removeEventListener('click',click);};
  })(document.querySelector(".p-lagoon"));
</script>
```

## Terrain (`survey`)
Built for: Land surveyor · Sample business: Truline Land Surveying

A 3D wireframe of the land, drawn from a 64 by 44 grid and projected in perspective.

Font link:
```html
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Barlow+Condensed:wght@500;600;700;800&family=Martian+Mono:wght@400;500;600&display=swap">
```
CSS:
```css
.p-survey{--bg:#0D1A1F;--panel:#12242B;--teal:#9FD3C7;--orange:#FF7A1A;--cream:#EDF2EE;--muted:#86A2A0;--line:rgba(159,211,199,.18);--pad:max(clamp(20px, 5cqw, 72px), calc((100cqw - 1240px) / 2), env(safe-area-inset-left, 0px));background:var(--bg);color:var(--cream);font-family:'Barlow Condensed',system-ui,sans-serif;font-size:20px;line-height:1.45;overflow:hidden;text-align:left}
.p-survey *{box-sizing:border-box}
.p-survey :where(a){color:inherit;text-decoration:none}
.p-survey :where(h1,h2,h3,p){margin:0}
.z-pad{padding-left:var(--pad);padding-right:var(--pad)}
.z-hero{position:relative;min-height:880px;cursor:crosshair}
.z-cv{position:absolute;inset:0;width:100%;height:100%;display:block}
.z-nav{position:relative;display:flex;align-items:center;gap:28px;padding-block:24px;font-family:'Martian Mono',monospace;font-size:11.5px;letter-spacing:.06em;text-transform:uppercase;cursor:auto}
.z-logo{font-family:'Barlow Condensed',sans-serif;font-weight:800;font-size:30px;letter-spacing:.04em;line-height:1}
.z-logo span{color:var(--orange)}
.z-nav nav{margin-left:auto;display:flex;gap:24px;color:var(--muted)}
.z-btn{display:inline-flex;align-items:center;justify-content:center;height:52px;padding:0 22px;background:var(--orange);color:#160B02;font-family:'Martian Mono',monospace;font-size:12px;font-weight:600;letter-spacing:.06em;text-transform:uppercase;white-space:nowrap}
.z-btn-sm{height:42px;padding:0 16px;font-size:11px}
.z-btn-line{background:rgba(13,26,31,.6);color:var(--cream);box-shadow:inset 0 0 0 1px var(--cream)}
.z-copy{position:relative;max-width:560px;display:flex;flex-direction:column;gap:22px;align-items:flex-start;padding-top:56px;pointer-events:none;text-shadow:0 2px 20px rgba(13,26,31,.95)}
.z-copy a{pointer-events:auto;text-shadow:none}
.z-kick{font-family:'Martian Mono',monospace;font-size:11.5px;letter-spacing:.1em;text-transform:uppercase;color:var(--orange)}
.z-h1{font-weight:800;font-size:clamp(64px,8.8cqw,128px);line-height:.86;text-transform:uppercase;text-wrap:balance}
.z-h1 em{font-style:normal;color:var(--orange)}
.z-lead{font-size:21px;font-weight:500;color:#C3D3D0;max-width:28em}
.z-actions{display:flex;flex-wrap:wrap;gap:12px}
.z-hud{position:absolute;right:var(--pad);bottom:28px;display:grid;grid-template-columns:auto auto;gap:5px 20px;padding:14px 18px;border:1px solid var(--line);background:rgba(13,26,31,.85);font-family:'Martian Mono',monospace;font-size:11px;letter-spacing:.04em}
.z-hud span{color:var(--muted)}
.z-hud b{font-weight:500;color:var(--teal);text-align:right;font-variant-numeric:tabular-nums}
.z-hud b.o{color:var(--orange)}
.z-sec{padding-block:112px}
.z-head{display:flex;justify-content:space-between;align-items:flex-end;flex-wrap:wrap;gap:16px 48px;margin-bottom:44px}
.z-h2{font-weight:800;font-size:clamp(48px,6cqw,84px);line-height:.9;text-transform:uppercase}
.z-head p{color:var(--muted);max-width:30em}
.z-row{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.4fr) 140px 120px;gap:12px 28px;align-items:center;padding:22px 0;border-bottom:1px solid var(--line)}
.z-row:first-child{border-top:1px solid var(--line)}
.z-row h3{font-weight:700;font-size:28px;text-transform:uppercase;line-height:1}
.z-row p{color:var(--muted);font-size:18px}
.z-row span{font-family:'Martian Mono',monospace;font-size:11.5px;color:var(--teal)}
.z-row b{font-weight:700;font-size:28px;color:var(--orange);text-align:right}
.z-datum{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:20px;margin-top:56px}
.z-datum div{padding:22px;border:1px solid var(--line);background:var(--panel)}
.z-datum small{display:block;font-family:'Martian Mono',monospace;font-size:11px;letter-spacing:.08em;text-transform:uppercase;color:var(--muted);margin-bottom:8px}
.z-datum b{font-weight:700;font-size:28px;line-height:1.1}
.z-foot{display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:12px 32px;padding-block:28px;border-top:1px solid var(--line);font-family:'Martian Mono',monospace;font-size:11.5px;color:var(--muted)}
@container (max-width:760px){
 .z-nav nav{display:none}
 .z-nav > .z-btn{margin-left:auto}
 .z-hero{min-height:960px}
 .z-copy{padding-top:20px}
 .z-lead{font-size:19px}
 .z-row{grid-template-columns:1fr}
 .z-row b{text-align:left}
 .z-datum{grid-template-columns:1fr}
 .z-hud{left:var(--pad);right:auto}
 .z-sec{padding-block:72px}
}
```
HTML (goes inside `<div class="stage">`):
```html
<div class="p-survey">
<section class="z-hero">
<canvas class="z-cv" aria-hidden="true"></canvas>
<header class="z-nav z-pad"><a class="z-logo" href="#">TRU<span>LINE</span></a><nav><a href="#">Services</a><a href="#">Flood &amp; FEMA</a><a href="#">Builders</a><a href="#">Order a survey</a></nav><a class="z-btn z-btn-sm" href="#">Get a quote</a></header>
<div class="z-pad"><div class="z-copy">
<p class="z-kick">Licensed land surveyors · Kissimmee, FL</p>
<h1 class="z-h1">Florida is flat. <em>Until you measure it.</em></h1>
<p class="z-lead">Boundary, topographic and elevation surveys across Central Florida. Field crews with GPS and robotic total stations, and drawings signed and sealed within a week.</p>
<div class="z-actions"><a class="z-btn" href="#">Order a survey</a><a class="z-btn z-btn-line" href="#">Elevation certificates</a></div>
</div></div>
<div class="z-hud" aria-live="off"><span>LAT</span><b>28°17′31″ N</b><span>LON</span><b>81°24′27″ W</b><span>ELEV</span><b class="o z-elev">—</b><span>BEARING</span><b class="z-brg">—</b><span>VERT. EXAG.</span><b>40×</b></div>
</section>


</div>
```
Script (runs once at the end of `<body>`):
```html
<script>
(function(root){
    const hero=root.querySelector('.z-hero'), cv=root.querySelector('.z-cv'), ctx=cv.getContext('2d'), elEl=root.querySelector('.z-elev'), brEl=root.querySelector('.z-brg');
    const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
    const NX=64,NZ=44,Hm=new Float32Array(NX*NZ);let hi=0,hiI=0;
    for(let j=0;j<NZ;j++)for(let i=0;i<NX;i++){const u=i/(NX-1),v=j/(NZ-1);let h=.35*Math.exp(-((u-.68)**2+(v-.4)**2)/.03)+.22*Math.exp(-((u-.3)**2+(v-.62)**2)/.05)+.08*Math.sin(u*9+v*4)+.05*Math.sin(u*21-v*13)+.04*Math.cos(v*17+u*5)-.18*Math.exp(-((u-.45)**2+(v-.25)**2)/.02);Hm[j*NX+i]=h;if(h>hi){hi=h;hiI=j*NX+i;}}
    let mn=1e9,mx=-1e9;Hm.forEach(h=>{mn=Math.min(mn,h);mx=Math.max(mx,h);});for(let k=0;k<Hm.length;k++)Hm[k]=(Hm[k]-mn)/(mx-mn);
    const ELEV=h=>(58+h*34).toFixed(2);
    let W=1,H=1,D=1,raf=0,t=0,yaw=-.6,pitch=.95,ty=-.6,tp=.95,px=-1,py=-1,sx=new Float32Array(NX*NZ),sy=new Float32Array(NX*NZ),lastE='',lastB='';
    function size(){const r=hero.getBoundingClientRect();D=Math.min(2,window.devicePixelRatio||1);W=Math.max(1,Math.round(r.width));H=Math.max(1,Math.round(r.height));cv.width=W*D;cv.height=H*D;ctx.setTransform(D,0,0,D,0,0);}
    const COL=['rgba(46,111,115,.75)','rgba(98,170,160,.8)','rgba(159,211,199,.9)','rgba(255,170,90,.9)','rgba(255,122,26,1)'];
    function frame(){
      if(!reduce)t+=.016;yaw+=(ty+t*.04-yaw)*.05;pitch+=(tp-pitch)*.05;
      ctx.fillStyle='#0D1A1F';ctx.fillRect(0,0,W,H);
      const narrow=W<760,cx=narrow?W*.5:W*.66,cy=narrow?H*.76:H*.56,fov=Math.min(W*(narrow?1.1:.75),H*1.1),dist=2.3,cy_=Math.cos(yaw),sy_=Math.sin(yaw),cp=Math.cos(pitch),sp=Math.sin(pitch);
      for(let j=0;j<NZ;j++)for(let i=0;i<NX;i++){const k=j*NX+i,x=(i/(NX-1)-.5)*1.7,z=(j/(NZ-1)-.5)*1.15,y=-(Hm[k]-.4)*.42;const x1=x*cy_-z*sy_,z1=x*sy_+z*cy_;const y2=y*cp-z1*sp,z2=y*sp+z1*cp;const f=fov/(z2+dist);sx[k]=cx+x1*f;sy[k]=cy+y2*f;}
      const paths=COL.map(()=>new Path2D());
      const seg=(a,b)=>{const h=(Hm[a]+Hm[b])/2,c=Math.min(4,Math.floor(h*5));paths[c].moveTo(sx[a],sy[a]);paths[c].lineTo(sx[b],sy[b]);};
      for(let j=0;j<NZ;j++)for(let i=0;i<NX;i++){const k=j*NX+i;if(i<NX-1)seg(k,k+1);if(j<NZ-1)seg(k,k+NX);}
      ctx.lineWidth=1;paths.forEach((p,c)=>{ctx.strokeStyle=COL[c];ctx.stroke(p);});
      const bx=sx[hiI],by=sy[hiI];ctx.fillStyle='#FF7A1A';ctx.beginPath();ctx.moveTo(bx,by-14);ctx.lineTo(bx-8,by);ctx.lineTo(bx+8,by);ctx.closePath();ctx.fill();
      ctx.strokeStyle='rgba(255,122,26,.7)';ctx.beginPath();ctx.moveTo(bx,by-14);ctx.lineTo(bx,by-46);ctx.stroke();
      ctx.font='500 11px "Martian Mono", ui-monospace, monospace';ctx.fillStyle='#FF7A1A';ctx.textAlign='left';ctx.fillText('BM-112 · '+ELEV(1)+' FT',bx+8,by-40);
      let best=-1,bd=24*24;if(px>=0){for(let k=0;k<NX*NZ;k++){const dx=sx[k]-px,dy=sy[k]-py,d=dx*dx+dy*dy;if(d<bd){bd=d;best=k;}}}
      let e;if(best>=0){const x=sx[best],y=sy[best];ctx.strokeStyle='#EDF2EE';ctx.lineWidth=1;ctx.beginPath();ctx.moveTo(x-14,y);ctx.lineTo(x-4,y);ctx.moveTo(x+4,y);ctx.lineTo(x+14,y);ctx.moveTo(x,y-14);ctx.lineTo(x,y-4);ctx.moveTo(x,y+4);ctx.lineTo(x,y+14);ctx.stroke();ctx.fillStyle='#EDF2EE';ctx.fillText(ELEV(Hm[best])+' FT',x+12,y-10);e=ELEV(Hm[best])+' FT';}else e=ELEV(1)+' FT · BM';
      if(e!==lastE){lastE=e;elEl.textContent=e;}
      const b=Math.round(((-yaw*180/Math.PI)%360+360)%360)+'°';if(b!==lastB){lastB=b;brEl.textContent=b;}
    }
    function loop(){frame();raf=requestAnimationFrame(loop);}
    const move=e=>{const r=hero.getBoundingClientRect();px=e.clientX-r.left;py=e.clientY-r.top;ty=-.6+(px/r.width-.5)*1.4;tp=.75+(py/r.height)*.45;if(reduce){yaw=ty;pitch=tp;frame();}};
    const leave=()=>{px=-1;if(reduce)frame();};
    hero.addEventListener('pointermove',move);hero.addEventListener('pointerleave',leave);
    const ro=new ResizeObserver(()=>{size();frame();});ro.observe(hero);
    size(); if(reduce)frame(); else loop();
    return ()=>{cancelAnimationFrame(raf);ro.disconnect();hero.removeEventListener('pointermove',move);hero.removeEventListener('pointerleave',leave);};
  })(document.querySelector(".p-survey"));
</script>
```

## Gears (`gears`)
Built for: Watch repair · Sample business: Escapement Watch Repair

A live watch movement.

Font link:
```html
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Libre+Bodoni:ital,wght@0,400;0,600;1,400;1,600&family=Jost:wght@400;500;600&display=swap">
```
CSS:
```css
.p-gears{--bg:#111110;--panel:#1A1917;--brass:#C9A35A;--ruby:#B0103A;--cream:#F1EADB;--muted:#A49C8C;--line:rgba(241,234,219,.14);--pad:max(clamp(20px, 5cqw, 72px), calc((100cqw - 1240px) / 2), env(safe-area-inset-left, 0px));background:var(--bg);color:var(--cream);font-family:'Jost',system-ui,sans-serif;font-size:17px;line-height:1.6;overflow:hidden;text-align:left}
.p-gears *{box-sizing:border-box}
.p-gears :where(a){color:inherit;text-decoration:none}
.p-gears :where(h1,h2,h3,p,ul){margin:0}
.e-pad{padding-left:var(--pad);padding-right:var(--pad)}
.e-hero{position:relative;min-height:980px;cursor:grab;touch-action:pan-y}
.e-hero:active{cursor:grabbing}
.e-cv{position:absolute;inset:0;width:100%;height:100%;display:block}
.e-nav{position:relative;display:flex;align-items:center;gap:28px;padding-block:24px;font-size:14px;letter-spacing:.08em;text-transform:uppercase;cursor:auto}
.e-logo{font-family:'Libre Bodoni',Georgia,serif;font-style:italic;font-size:28px;letter-spacing:0;text-transform:none;line-height:1}
.e-nav nav{margin-left:auto;display:flex;gap:26px;color:var(--muted)}
.e-btn{display:inline-flex;align-items:center;justify-content:center;height:52px;padding:0 24px;border:0;border-radius:999px;background:var(--brass);color:#1A1407;font-family:'Jost',sans-serif;font-weight:600;font-size:13px;letter-spacing:.1em;text-transform:uppercase;white-space:nowrap;cursor:pointer}
.e-btn-sm{height:42px;padding:0 18px;font-size:12px}
.e-btn-line{background:transparent;color:var(--cream);box-shadow:inset 0 0 0 1px rgba(241,234,219,.55)}
.e-btn:focus-visible{outline:2px solid var(--brass);outline-offset:3px}
.e-copy{position:relative;max-width:540px;display:flex;flex-direction:column;gap:22px;align-items:flex-start;padding-top:48px;pointer-events:none;text-shadow:0 2px 24px rgba(17,17,16,.95)}
.e-copy a{pointer-events:auto;text-shadow:none}
.e-kick{font-size:12px;font-weight:500;letter-spacing:.3em;text-transform:uppercase;color:var(--brass)}
.e-h1{font-family:'Libre Bodoni',Georgia,serif;font-weight:400;font-size:clamp(56px,7.4cqw,106px);line-height:.98;letter-spacing:-.02em;text-wrap:balance}
.e-h1 em{color:var(--brass)}
.e-lead{font-size:18px;color:#CFC7B6;max-width:30em}
.e-actions{display:flex;flex-wrap:wrap;gap:12px}
.e-panel{position:absolute;left:var(--pad);bottom:36px;display:flex;align-items:center;flex-wrap:wrap;gap:16px 22px;padding:16px 20px;border:1px solid var(--line);border-radius:18px;background:rgba(17,17,16,.85);-webkit-backdrop-filter:blur(8px);backdrop-filter:blur(8px);cursor:auto}
.e-time{font-family:'Libre Bodoni',Georgia,serif;font-size:36px;line-height:1;font-variant-numeric:tabular-nums}
.e-time small{display:block;font-family:'Jost',sans-serif;font-size:11px;letter-spacing:.16em;text-transform:uppercase;color:var(--muted);margin-top:6px}
.e-reserve{--v:.7;position:relative;width:60px;height:60px;border-radius:50%;background:conic-gradient(var(--brass) calc(var(--v) * 360deg),#2A2824 0);display:grid;place-items:center;font-size:12px;font-weight:600}
.e-reserve::before{content:"";position:absolute;inset:6px;border-radius:50%;background:#151513}
.e-reserve span{position:relative}
.e-rlbl{font-size:11px;letter-spacing:.14em;text-transform:uppercase;color:var(--muted);line-height:1.4}
.e-sec{padding-block:112px}
.e-head{display:flex;justify-content:space-between;align-items:flex-end;flex-wrap:wrap;gap:16px 48px;margin-bottom:44px}
.e-h2{font-family:'Libre Bodoni',Georgia,serif;font-weight:400;font-size:clamp(44px,5.4cqw,74px);line-height:1;text-wrap:balance}
.e-h2 em{color:var(--brass)}
.e-head p{color:var(--muted);max-width:32em}
.e-svc{list-style:none;padding:0;border-top:1px solid var(--line)}
.e-svc li{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.4fr) auto;gap:10px 28px;align-items:baseline;padding:24px 0;border-bottom:1px solid var(--line)}
.e-svc h3{font-family:'Libre Bodoni',Georgia,serif;font-weight:400;font-size:28px;line-height:1.1}
.e-svc p{color:var(--muted)}
.e-svc b{font-family:'Libre Bodoni',Georgia,serif;font-weight:400;font-size:26px;color:var(--brass);white-space:nowrap}
.e-tg{display:grid;grid-template-columns:1fr 1fr;gap:22px}
.e-card{padding:28px;border-radius:22px;border:1px solid var(--line);background:var(--panel)}
.e-card h3{display:flex;justify-content:space-between;align-items:center;gap:12px;font-family:'Libre Bodoni',Georgia,serif;font-weight:400;font-size:26px;margin-bottom:14px}
.e-chip{font-family:'Jost',sans-serif;font-size:11px;font-weight:600;letter-spacing:.14em;text-transform:uppercase;padding:5px 10px;border-radius:999px;background:rgba(176,16,58,.18);color:#F08AA6}
.e-chip.ok{background:rgba(201,163,90,.18);color:var(--brass)}
.e-card svg{display:block;width:100%;height:auto;border-radius:12px;background:#0C0C0B;margin-bottom:16px}
.e-card dl{margin:0;display:grid;grid-template-columns:1fr auto;gap:8px 16px;font-size:15px}
.e-card dt{color:var(--muted)}
.e-card dd{margin:0;font-variant-numeric:tabular-nums}
.e-foot{display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:12px 32px;padding-block:30px;border-top:1px solid var(--line);font-size:14px;color:var(--muted)}
.e-foot .e-logo{color:var(--cream);font-size:24px}
@container (max-width:760px){
 .e-nav nav{display:none}
 .e-nav > .e-btn{margin-left:auto}
 .e-hero{min-height:1080px}
 .e-copy{padding-top:20px}
 .e-svc li,.e-tg{grid-template-columns:1fr}
 .e-sec{padding-block:72px}
 .e-panel{right:var(--pad)}
}
```
HTML (goes inside `<div class="stage">`):
```html
<div class="p-gears">
<section class="e-hero">
<canvas class="e-cv" aria-hidden="true"></canvas>
<header class="e-nav e-pad"><a class="e-logo" href="#">Escapement</a><nav><a href="#">Services</a><a href="#">Vintage</a><a href="#">Straps</a><a href="#">Visit</a></nav><a class="e-btn e-btn-sm" href="#">Get an estimate</a></header>
<div class="e-pad"><div class="e-copy">
<p class="e-kick">Watch repair · Winter Park</p>
<h1 class="e-h1">Every second, <em>accounted for.</em></h1>
<p class="e-lead">Mechanical and quartz watch repair by a certified watchmaker, from a simple battery to a full overhaul. Free estimates, and every service is timed on the bench before it goes home.</p>
<div class="e-actions"><a class="e-btn" href="#">Request a free estimate</a><a class="e-btn e-btn-line" href="#">How a service works</a></div>
</div></div>
<div class="e-panel"><div class="e-time"><span class="e-clock">--:--:--</span><small>Ticking at 28,800 vph</small></div><div class="e-reserve"><span class="e-rv">34 h</span></div><div class="e-rlbl">Power<br>reserve</div><button class="e-btn e-btn-sm e-wind" type="button">Wind the crown</button></div>
</section>



</div>
```
Script (runs once at the end of `<body>`):
```html
<script>
(function(root){
    const hero=root.querySelector('.e-hero'), cv=root.querySelector('.e-cv'), ctx=cv.getContext('2d');
    const clock=root.querySelector('.e-clock'), rv=root.querySelector('.e-reserve'), rvT=root.querySelector('.e-rv'), wind=root.querySelector('.e-wind');
    const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
    let W=1,H=1,D=1,U=1,raf=0,th=0,power=.7,drag=false,lx=0,lastS='',lastP='',prev=performance.now(),G=null;const t0=performance.now();
    function size(){const r=hero.getBoundingClientRect();D=Math.min(2,window.devicePixelRatio||1);W=Math.max(1,Math.round(r.width));H=Math.max(1,Math.round(r.height));cv.width=W*D;cv.height=H*D;ctx.setTransform(D,0,0,D,0,0);
      const narrow=W<760;U=narrow?W*.075:Math.min(W*.046,H*.08);const m=U*.2;
      const A={x:narrow?W*.62:W*.76,y:narrow?H*.76:H*.44,n:48,m,s:5},phAB=2.45,phBC=1.15;
      const rA=A.n*m/2,B={n:18,m,s:4},C={n:30,m,s:5},rB=B.n*m/2,rC=C.n*m/2;
      B.x=A.x+Math.cos(phAB)*(rA+rB);B.y=A.y+Math.sin(phAB)*(rA+rB);C.x=B.x+Math.cos(phBC)*(rB+rC);C.y=B.y+Math.sin(phBC)*(rB+rC);
      G={A,B,C,phAB,phBC,bal:{x:narrow?W*.2:W*.9,y:narrow?H*.92:H*.84,r:U*1.4}};}
    function teeth(cx,cy,n,m,ang){const r=n*m/2,ro=r+m,rr=r-1.25*m,p=Math.PI*2/n;ctx.beginPath();for(let i=0;i<n;i++){const a=ang+i*p;[[rr,a-p*.5],[rr,a-p*.3],[ro,a-p*.15],[ro,a+p*.15],[rr,a+p*.3]].forEach(([rad,an],k)=>{const x=cx+Math.cos(an)*rad,y=cy+Math.sin(an)*rad;(i===0&&k===0)?ctx.moveTo(x,y):ctx.lineTo(x,y);});}ctx.closePath();}
    function gear(g,ang){const r=g.n*g.m/2;teeth(g.x,g.y,g.n,g.m,ang);const gr=ctx.createRadialGradient(g.x-r*.35,g.y-r*.35,r*.1,g.x,g.y,r*1.15);gr.addColorStop(0,'#EDD08C');gr.addColorStop(.55,'#C9A35A');gr.addColorStop(1,'#7E6029');ctx.fillStyle=gr;ctx.fill();ctx.strokeStyle='rgba(50,34,8,.7)';ctx.lineWidth=1;ctx.stroke();
      const ri=r*.8,rh=r*.26;ctx.fillStyle='#141412';for(let k=0;k<g.s;k++){const a0=ang+k*2*Math.PI/g.s+.16,a1=ang+(k+1)*2*Math.PI/g.s-.16;ctx.beginPath();ctx.arc(g.x,g.y,ri,a0,a1);ctx.arc(g.x,g.y,rh,a1-.05,a0+.05,true);ctx.closePath();ctx.fill();}
      ctx.strokeStyle='rgba(255,236,190,.22)';ctx.beginPath();ctx.arc(g.x,g.y,ri,0,7);ctx.stroke();
      ctx.fillStyle='#8E6E32';ctx.beginPath();ctx.arc(g.x,g.y,rh*.8,0,7);ctx.fill();jewel(g.x,g.y,Math.max(4,r*.08));}
    function jewel(x,y,r){ctx.fillStyle='#C9A35A';ctx.beginPath();ctx.arc(x,y,r*1.7,0,7);ctx.fill();const jg=ctx.createRadialGradient(x-r*.3,y-r*.3,0,x,y,r);jg.addColorStop(0,'#FF6E8E');jg.addColorStop(.6,'#B0103A');jg.addColorStop(1,'#5A0620');ctx.fillStyle=jg;ctx.beginPath();ctx.arc(x,y,r,0,7);ctx.fill();}
    function frame(){
      const now=performance.now(),dt=Math.min(.05,(now-prev)/1000);prev=now;
      if(!reduce){power=Math.max(0,power-dt*.006);th+=dt*(.08+power*.3);}
      ctx.fillStyle='#111110';ctx.fillRect(0,0,W,H);
      const {A,B,C,phAB,phBC,bal}=G,rA=A.n*A.m/2;
      ctx.save();ctx.beginPath();ctx.arc(A.x,A.y,rA*1.9,0,7);ctx.fillStyle='#181816';ctx.fill();ctx.clip();
      ctx.strokeStyle='rgba(241,234,219,.035)';ctx.lineWidth=10;for(let s=-rA*2;s<rA*2;s+=22){ctx.beginPath();ctx.moveTo(A.x+s-rA*2,A.y-rA*2);ctx.lineTo(A.x+s+rA*2,A.y+rA*2);ctx.stroke();}ctx.restore();
      ctx.strokeStyle='rgba(201,163,90,.25)';ctx.lineWidth=1;ctx.beginPath();ctx.arc(A.x,A.y,rA*1.9,0,7);ctx.stroke();
      [[.5,1.75],[2.2,1.8],[4.1,1.7]].forEach(([a,k])=>{const x=A.x+Math.cos(a)*rA*k,y=A.y+Math.sin(a)*rA*k;ctx.fillStyle='#8E8A80';ctx.beginPath();ctx.arc(x,y,U*.16,0,7);ctx.fill();ctx.strokeStyle='#333';ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(x-U*.1,y);ctx.lineTo(x+U*.1,y);ctx.stroke();});
      const thA=th, thB=phAB+Math.PI-Math.PI/B.n-(A.n/B.n)*(thA-phAB), thC=phBC+Math.PI-Math.PI/C.n-(B.n/C.n)*(thB-phBC);
      gear(C,thC);gear(B,thB);gear(A,thA);
      const tt=(now-t0)/1000,amp=reduce?0:(.5+power*.9),ab=amp*Math.sin(tt*2*Math.PI*1.6);
      ctx.save();ctx.translate(bal.x,bal.y);
      ctx.strokeStyle='rgba(205,214,224,.75)';ctx.lineWidth=1;ctx.beginPath();for(let a=0;a<Math.PI*14;a+=.08){const k=a/(Math.PI*14),rad=bal.r*(.08+.72*k),an=a+ab*(1-k);const x=Math.cos(an)*rad,y=Math.sin(an)*rad;a?ctx.lineTo(x,y):ctx.moveTo(x,y);}ctx.stroke();
      ctx.rotate(ab);ctx.strokeStyle='#C9A35A';ctx.lineWidth=U*.16;ctx.beginPath();ctx.arc(0,0,bal.r,0,7);ctx.stroke();
      ctx.lineWidth=U*.09;ctx.beginPath();ctx.moveTo(-bal.r,0);ctx.lineTo(bal.r,0);ctx.stroke();
      ctx.fillStyle='#EDD08C';for(let i=0;i<12;i++){const a=i*Math.PI/6;ctx.beginPath();ctx.arc(Math.cos(a)*bal.r,Math.sin(a)*bal.r,U*.07,0,7);ctx.fill();}
      ctx.restore();jewel(bal.x,bal.y,Math.max(4,U*.12));
      const d=new Date(),s=String(d.getHours()).padStart(2,'0')+':'+String(d.getMinutes()).padStart(2,'0')+':'+String(d.getSeconds()).padStart(2,'0');if(s!==lastS){lastS=s;clock.textContent=s;}
      const p=Math.round(power*48)+' h';if(p!==lastP){lastP=p;rvT.textContent=p;rv.style.setProperty('--v',power.toFixed(3));}
    }
    function loop(){frame();raf=requestAnimationFrame(loop);}
    const down=e=>{if(e.target.closest('a,button,.e-panel'))return;drag=true;lx=e.clientX;};
    const move=e=>{if(!drag)return;const dx=Math.abs(e.clientX-lx);lx=e.clientX;power=Math.min(1,power+dx*.0015);th+=dx*.004;if(reduce)frame();};
    const up=()=>{drag=false;};
    const windUp=()=>{power=Math.min(1,power+.15);if(reduce)frame();};
    hero.addEventListener('pointerdown',down);window.addEventListener('pointermove',move);window.addEventListener('pointerup',up);wind.addEventListener('click',windUp);
    const ro=new ResizeObserver(()=>{size();frame();});ro.observe(hero);
    size(); frame(); if(!reduce) loop(); const iv=reduce?setInterval(frame,1000):0;
    return ()=>{cancelAnimationFrame(raf);clearInterval(iv);ro.disconnect();hero.removeEventListener('pointerdown',down);window.removeEventListener('pointermove',move);window.removeEventListener('pointerup',up);wind.removeEventListener('click',windUp);};
  })(document.querySelector(".p-gears"));
</script>
```

## Vinyl (`vinyl`)
Built for: Record shop · Sample business: Side B Records

A turntable you can actually play with.

Font link:
```html
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Bagel+Fat+One&family=DM+Sans:wght@400;500;600;700&family=DM+Mono:wght@400;500&display=swap">
```
CSS:
```css
.p-vinyl{--mustard:#E9B44C;--cream:#FFF4DE;--ink:#1B1712;--red:#D9462B;--teal:#1F6F6B;--muted:#6B5D49;--line:#E8D6B4;--pad:max(clamp(20px, 5cqw, 72px), calc((100cqw - 1240px) / 2), env(safe-area-inset-left, 0px));background:var(--cream);color:var(--ink);font-family:'DM Sans',system-ui,sans-serif;font-size:17px;line-height:1.55;overflow:hidden;text-align:left}
.p-vinyl *{box-sizing:border-box}
.p-vinyl :where(a){color:inherit;text-decoration:none}
.p-vinyl :where(h1,h2,h3,p){margin:0}
.v-pad{padding-left:var(--pad);padding-right:var(--pad)}
.v-hero{position:relative;background:var(--mustard);overflow:hidden}
.v-hero::before{content:"";position:absolute;inset:0;background:repeating-conic-gradient(from 0deg at 74% 56%,rgba(255,255,255,.1) 0 5deg,transparent 5deg 10deg);pointer-events:none}
.v-nav{position:relative;display:flex;align-items:center;gap:28px;padding-block:24px}
.v-logo{font-family:'Bagel Fat One',sans-serif;font-size:32px;line-height:1}
.v-logo span{color:var(--red)}
.v-nav nav{margin-left:auto;display:flex;gap:26px;font-weight:600;font-size:15px}
.v-btn{display:inline-flex;align-items:center;justify-content:center;height:54px;padding:0 26px;border-radius:999px;background:var(--ink);color:var(--cream);font-weight:700;font-size:15px;white-space:nowrap}
.v-btn-sm{height:44px;padding:0 20px;font-size:14px}
.v-btn-line{background:transparent;color:var(--ink);box-shadow:inset 0 0 0 2px var(--ink)}
.v-body{position:relative;display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:56px;align-items:center;padding-block:24px 96px}
.v-copy{display:flex;flex-direction:column;gap:24px;align-items:flex-start}
.v-kick{display:inline-flex;align-items:center;gap:8px;padding:7px 14px;border-radius:999px;background:var(--ink);color:var(--mustard);font-family:'DM Mono',monospace;font-size:12px;letter-spacing:.1em;text-transform:uppercase}
.v-h1{font-family:'Bagel Fat One',sans-serif;font-weight:400;font-size:clamp(72px,10.4cqw,150px);line-height:.84;letter-spacing:-.01em}
.v-h1 em{font-style:normal;color:var(--red)}
.v-lead{font-size:19px;max-width:30em}
.v-actions{display:flex;flex-wrap:wrap;gap:12px}
.v-deck{position:relative;width:100%;max-width:620px;justify-self:end;aspect-ratio:1;padding:5%;border-radius:28px;background:linear-gradient(145deg,#3A3127,#1E1912);box-shadow:0 40px 60px -30px rgba(27,23,18,.7),inset 0 1px 0 rgba(255,255,255,.12)}
.v-cv{display:block;width:100%;height:100%;cursor:grab;touch-action:none}
.v-cv:active{cursor:grabbing}
.v-arm{position:absolute;inset:0;width:100%;height:100%;pointer-events:none;transform-origin:93% 15%;transition:transform .4s ease}
.v-readout{position:absolute;left:6%;bottom:-20px;display:flex;align-items:center;gap:10px;padding:9px 16px;border-radius:999px;background:var(--cream);color:var(--ink);font-family:'DM Mono',monospace;font-size:13px;box-shadow:0 10px 20px -10px rgba(0,0,0,.5);white-space:nowrap}
.v-readout b{font-weight:500;color:var(--red);min-width:4.5ch;text-align:right;font-variant-numeric:tabular-nums}
.v-sec{padding-block:112px}
.v-head{display:flex;justify-content:space-between;align-items:flex-end;flex-wrap:wrap;gap:16px 48px;margin-bottom:56px}
.v-h2{font-family:'Bagel Fat One',sans-serif;font-weight:400;font-size:clamp(50px,6.4cqw,90px);line-height:.88}
.v-legend{font-family:'DM Mono',monospace;font-size:12.5px;color:var(--muted);max-width:30em}
.v-crate{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:64px 40px}
.v-rec{display:flex;flex-direction:column;gap:18px;min-width:0}
.v-sw{position:relative;aspect-ratio:1;max-width:100%;margin-right:20%}
.v-disc{position:absolute;inset:3%;border-radius:50%;background:radial-gradient(circle,var(--lc) 0 15%,#151311 15.5% 17%,transparent 17.5%),repeating-radial-gradient(circle,#161412 0 2px,#24211D 2px 3px);transform:translateX(12%);transition:transform .55s cubic-bezier(.2,.8,.2,1)}
.v-rec:hover .v-disc{transform:translateX(34%) rotate(140deg)}
.v-sleeve{position:absolute;inset:0;border-radius:4px;box-shadow:0 20px 30px -18px rgba(27,23,18,.6),inset 0 0 0 1px rgba(0,0,0,.08);display:flex;align-items:flex-end;padding:16px;overflow:hidden}
.v-sleeve span{font-family:'Bagel Fat One',sans-serif;font-size:20px;line-height:1.05;color:#FFF4DE;background:rgba(27,23,18,.86);padding:7px 11px 8px;border-radius:6px;max-width:85%}
.v-artist{font-family:'DM Mono',monospace;font-size:12px;letter-spacing:.08em;text-transform:uppercase;color:var(--muted)}
.v-rec h3{font-weight:700;font-size:21px;line-height:1.2;margin-top:4px}
.v-row{display:flex;justify-content:space-between;align-items:center;gap:12px;margin-top:12px}
.v-tags{display:flex;flex-wrap:wrap;gap:6px}
.v-tags span{font-family:'DM Mono',monospace;font-size:11.5px;padding:4px 9px;border:1px solid var(--ink);border-radius:999px}
.v-tags .v-grade{background:var(--ink);color:var(--mustard)}
.v-price{font-family:'Bagel Fat One',sans-serif;font-size:30px;line-height:1}
.v-events{background:var(--ink);color:var(--cream)}
.v-events .v-legend{color:#C9BBA1}
.v-event{display:grid;grid-template-columns:150px minmax(0,1fr) auto;gap:12px 32px;align-items:center;padding:26px 0;border-bottom:1px solid rgba(255,244,222,.15)}
.v-event:first-child{border-top:1px solid rgba(255,244,222,.15)}
.v-date{font-family:'Bagel Fat One',sans-serif;font-size:36px;line-height:1;color:var(--mustard)}
.v-date small{display:block;font-family:'DM Mono',monospace;font-size:12px;letter-spacing:.12em;text-transform:uppercase;color:#C9BBA1;margin-bottom:4px}
.v-event h3{font-weight:700;font-size:22px}
.v-event p{color:#C9BBA1;font-size:15px}
.v-events .v-btn-line{color:var(--cream);box-shadow:inset 0 0 0 2px var(--cream)}
.v-foot{display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:12px 32px;padding-block:30px;background:var(--mustard);font-size:14px;font-weight:600}
@container (max-width:860px){
 .v-nav nav{display:none}
 .v-nav > .v-btn{margin-left:auto}
 .v-body{grid-template-columns:1fr;gap:48px;padding-block:16px 72px}
 .v-deck{justify-self:center}
 .v-lead{font-size:17px}
 .v-crate{grid-template-columns:1fr 1fr;gap:48px 24px}
 .v-event{grid-template-columns:1fr}
 .v-sec{padding-block:72px}
}
@container (max-width:520px){ .v-crate{grid-template-columns:1fr} }
```
HTML (goes inside `<div class="stage">`):
```html
<div class="p-vinyl">
<section class="v-hero">
<header class="v-nav v-pad"><a class="v-logo" href="#">Side <span>B</span></a><nav><a href="#">New arrivals</a><a href="#">Used</a><a href="#">We buy records</a><a href="#">Events</a></nav><a class="v-btn v-btn-sm" href="#">Shop online</a></header>
<div class="v-body v-pad">
<div class="v-copy"><span class="v-kick">● Now spinning · Mills 50, Orlando</span><h1 class="v-h1">Dig <em>deeper.</em></h1><p class="v-lead">Twelve thousand new and used records, graded by hand and priced fairly. New crates hit the floor every Thursday at noon.</p><div class="v-actions"><a class="v-btn" href="#">Browse new arrivals</a><a class="v-btn v-btn-line" href="#">Sell us your records</a></div></div>
<div class="v-deck"><canvas class="v-cv" aria-label="Spinning record. Drag to scratch." role="img"></canvas>
<svg class="v-arm" viewBox="0 0 100 100" aria-hidden="true"><circle cx="93" cy="15" r="6" fill="#2B251E" stroke="#8E8576" stroke-width=".6"></circle><rect x="91" y="3" width="4" height="7" rx="1.5" fill="#A59D8F"></rect><path d="M93 15 L87 55 L78 64" fill="none" stroke="#D8D2C6" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"></path><path d="M75.5 61 L81 66.5 L78 69.5 L72.5 64Z" fill="#1B1712" stroke="#D8D2C6" stroke-width=".6"></path><circle cx="93" cy="15" r="2.2" fill="#D8D2C6"></circle></svg>
<div class="v-readout"><b class="v-rpm">33⅓</b> RPM · drag to scratch</div></div>
</div>
</section>



</div>
```
Script (runs once at the end of `<body>`):
```html
<script>
(function(root){
    const cv=root.querySelector('.v-cv'), ctx=cv.getContext('2d'), arm=root.querySelector('.v-arm'), rpmEl=root.querySelector('.v-rpm');
    const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
    const grooves=document.createElement('canvas'), gx=grooves.getContext('2d');
    const W0=2*Math.PI*(100/3)/60, TARGET=reduce?0:W0;
    let S=1,D=1,raf=0,th=0,w=TARGET,drag=false,lastA=0,lastT=0,prev=performance.now(),shown='';
    function size(){const r=cv.getBoundingClientRect();D=Math.min(2,window.devicePixelRatio||1);S=Math.max(1,Math.round(r.width));cv.width=cv.height=S*D;ctx.setTransform(D,0,0,D,0,0);
      grooves.width=grooves.height=S*D;gx.setTransform(D,0,0,D,0,0);const c=S/2,R=S*.47;
      gx.fillStyle='#0F0E0D';gx.beginPath();gx.arc(c,c,R,0,7);gx.fill();
      for(let r=R*.36;r<R*.985;r+=1.25){gx.strokeStyle='rgba(255,255,255,'+(0.02+0.03*Math.abs(Math.sin(r*.37))).toFixed(3)+')';gx.lineWidth=.6;gx.beginPath();gx.arc(c,c,r,0,7);gx.stroke();}
      [.55,.7,.84].forEach(k=>{gx.strokeStyle='rgba(0,0,0,.95)';gx.lineWidth=2.4;gx.beginPath();gx.arc(c,c,R*k,0,7);gx.stroke();});
      gx.strokeStyle='rgba(255,255,255,.14)';gx.lineWidth=1;gx.beginPath();gx.arc(c,c,R,0,7);gx.stroke();}
    function draw(){const c=S/2,R=S*.47;ctx.clearRect(0,0,S,S);
      ctx.save();ctx.shadowColor='rgba(0,0,0,.5)';ctx.shadowBlur=28;ctx.shadowOffsetY=12;ctx.fillStyle='#0F0E0D';ctx.beginPath();ctx.arc(c,c,R,0,7);ctx.fill();ctx.restore();
      ctx.save();ctx.translate(c,c);ctx.rotate(th);ctx.drawImage(grooves,-c,-c,S,S);
      ctx.fillStyle='#D9462B';ctx.beginPath();ctx.arc(0,0,R*.32,0,7);ctx.fill();
      ctx.fillStyle='#FFF4DE';ctx.beginPath();ctx.moveTo(0,0);ctx.arc(0,0,R*.32,-.22,.22);ctx.closePath();ctx.fill();
      ctx.fillStyle='#FFF4DE';ctx.textAlign='center';ctx.textBaseline='middle';
      ctx.font='500 '+Math.max(8,Math.round(R*.042))+'px "DM Mono", ui-monospace, monospace';
      const txt='SIDE B RECORDS · ORLANDO FL · 33⅓ RPM · STEREO · ';const step=Math.PI*2/txt.length;
      for(let i=0;i<txt.length;i++){ctx.save();ctx.rotate(i*step);ctx.translate(0,-R*.26);ctx.fillText(txt[i],0,0);ctx.restore();}
      ctx.font=Math.round(R*.11)+'px "Bagel Fat One", "Arial Black", sans-serif';ctx.fillText('SIDE B',0,-R*.06);
      ctx.font='500 '+Math.max(8,Math.round(R*.04))+'px "DM Mono", ui-monospace, monospace';ctx.fillText('DIG DEEPER · LP',0,R*.07);
      ctx.fillStyle='#2A241D';ctx.beginPath();ctx.arc(0,0,R*.028,0,7);ctx.fill();
      ctx.restore();
      if(ctx.createConicGradient){const g=ctx.createConicGradient(-.7,c,c);g.addColorStop(0,'rgba(255,255,255,0)');g.addColorStop(.07,'rgba(255,255,255,.14)');g.addColorStop(.15,'rgba(255,255,255,0)');g.addColorStop(.5,'rgba(255,255,255,0)');g.addColorStop(.57,'rgba(255,255,255,.09)');g.addColorStop(.65,'rgba(255,255,255,0)');g.addColorStop(1,'rgba(255,255,255,0)');ctx.fillStyle=g;ctx.beginPath();ctx.arc(c,c,R,0,7);ctx.arc(c,c,R*.33,0,7,true);ctx.fill();}
    }
    function tick(){const now=performance.now(),dt=Math.min(.05,(now-prev)/1000);prev=now;
      if(!drag){w+=(TARGET-w)*.05;th+=w*dt;}
      draw();
      const rpm=w*60/(2*Math.PI),txt=Math.abs(rpm-100/3)<.6?'33⅓':(rpm<0?'−':'')+Math.abs(rpm).toFixed(0);
      if(txt!==shown){shown=txt;rpmEl.textContent=txt;}
      raf=requestAnimationFrame(tick);}
    const ang=e=>{const r=cv.getBoundingClientRect();return Math.atan2(e.clientY-r.top-r.height/2,e.clientX-r.left-r.width/2);};
    const pd=e=>{drag=true;cv.setPointerCapture(e.pointerId);lastA=ang(e);lastT=performance.now();arm.style.transform='rotate(-3deg)';};
    const pm=e=>{if(!drag)return;const a=ang(e),now=performance.now();let da=a-lastA;if(da>Math.PI)da-=2*Math.PI;if(da<-Math.PI)da+=2*Math.PI;th+=da;const dt=Math.max(.008,(now-lastT)/1000);w=w*.4+(da/dt)*.6;lastA=a;lastT=now;};
    const pu=()=>{drag=false;arm.style.transform='';};
    cv.addEventListener('pointerdown',pd);cv.addEventListener('pointermove',pm);cv.addEventListener('pointerup',pu);cv.addEventListener('pointercancel',pu);
    const ro=new ResizeObserver(()=>{size();draw();});ro.observe(cv);
    size(); tick();
    return ()=>{cancelAnimationFrame(raf);ro.disconnect();cv.removeEventListener('pointerdown',pd);cv.removeEventListener('pointermove',pm);cv.removeEventListener('pointerup',pu);cv.removeEventListener('pointercancel',pu);};
  })(document.querySelector(".p-vinyl"));
</script>
```

## Letterpress (`press`)
Built for: Stationery & print · Sample business: Kerning & Co. Letterpress

A working press bed.

Font link:
```html
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Abril+Fatface&family=Libre+Caslon+Text:ital,wght@0,400;0,700;1,400&display=swap">
```
CSS:
```css
.p-press{--paper:#F4EFE6;--ink:#1E2A4A;--red:#D9472B;--muted:#6B6458;--line:#DDD4C4;--pad:max(clamp(20px, 5cqw, 72px), calc((100cqw - 1240px) / 2), env(safe-area-inset-left, 0px));background:var(--paper);color:var(--ink);font-family:'Libre Caslon Text',Georgia,serif;font-size:17px;line-height:1.6;overflow:hidden;text-align:left}
.p-press *{box-sizing:border-box}
.p-press :where(a){color:inherit;text-decoration:none}
.p-press :where(h1,h2,h3,p,ul){margin:0}
.l-pad{padding-left:var(--pad);padding-right:var(--pad)}
.l-hero{position:relative;padding-bottom:104px}
.l-nav{display:flex;align-items:center;gap:28px;padding-block:24px;font-size:15px}
.l-logo{font-family:'Abril Fatface',Georgia,serif;font-size:28px;line-height:1}
.l-logo span{color:var(--red)}
.l-nav nav{margin-left:auto;display:flex;gap:26px;color:var(--muted);font-style:italic}
.l-btn{display:inline-flex;align-items:center;justify-content:center;height:52px;padding:0 24px;border:0;border-radius:2px;background:var(--ink);color:var(--paper);font-family:'Libre Caslon Text',Georgia,serif;font-weight:700;font-size:15px;white-space:nowrap;cursor:pointer}
.l-btn-sm{height:42px;padding:0 18px;font-size:14px}
.l-btn-red{background:var(--red);color:#FFF8F0}
.l-btn-line{background:transparent;color:var(--ink);box-shadow:inset 0 0 0 1.5px var(--ink)}
.l-btn:focus-visible{outline:2px solid var(--red);outline-offset:3px}
.l-grid{display:grid;grid-template-columns:minmax(0,.9fr) minmax(0,1.1fr);gap:56px;align-items:center;padding-top:40px}
.l-copy{display:flex;flex-direction:column;gap:22px;align-items:flex-start}
.l-kick{font-style:italic;font-size:17px;color:var(--red)}
.l-h1{font-family:'Abril Fatface',Georgia,serif;font-weight:400;font-size:clamp(56px,7.2cqw,102px);line-height:.95;text-wrap:balance}
.l-h1 em{font-style:normal;color:var(--red)}
.l-lead{font-size:18px;color:var(--muted);max-width:30em}
.l-actions{display:flex;flex-wrap:wrap;gap:12px}
.l-stage{display:flex;flex-direction:column;gap:30px;min-width:0}
.l-chase{padding:18px;border-radius:6px;background:linear-gradient(145deg,#4A4A4A,#2B2B2B);box-shadow:inset 0 0 0 4px #5C5C5C,0 30px 40px -28px rgba(0,0,0,.6)}
.l-bed{position:relative;display:flex;flex-wrap:wrap;justify-content:center;align-content:center;gap:6px;padding:18px 14px 22px;min-height:132px;background:#1F1F1F;border-radius:3px;overflow:hidden}
.l-word{display:flex;gap:6px;flex-wrap:nowrap}
.l-b{width:clamp(26px,4.2cqw,58px);aspect-ratio:.8;display:grid;place-items:center;border-radius:3px;background:repeating-linear-gradient(90deg,rgba(0,0,0,.07) 0 2px,transparent 2px 7px),linear-gradient(160deg,#DDB57E,#B88550);box-shadow:0 6px 0 #7E5530,inset 0 1px 0 rgba(255,255,255,.35);font-family:'Abril Fatface',Georgia,serif;font-size:clamp(24px,3.3cqw,44px);line-height:1;color:#2A1E14;transition:transform .12s ease,box-shadow .12s ease;cursor:pointer;user-select:none;-webkit-user-select:none}
.l-b span{display:block;transform:scaleX(-1)}
.l-b:hover,.l-b.down{transform:translateY(5px);box-shadow:0 1px 0 #7E5530,inset 0 1px 0 rgba(255,255,255,.35)}
.l-sp{width:clamp(12px,1.6cqw,22px);aspect-ratio:.28;border-radius:2px;background:#3A3A3A;box-shadow:0 6px 0 #222}
.l-roller{position:absolute;top:6px;bottom:6px;left:-90px;width:64px;border-radius:32px;background:linear-gradient(90deg,#0E0E0E,#2E3A5C 30%,#5A6A9A 50%,#2E3A5C 70%,#0E0E0E);opacity:0;pointer-events:none}
.l-roller.go{animation:l-roll .8s ease-in-out}
@keyframes l-roll{0%{left:-90px;opacity:1}100%{left:calc(100% + 30px);opacity:1}}
.l-sheet{position:relative;padding:44px 28px 30px;background:#FBF8F2;box-shadow:0 1px 0 var(--line),0 24px 40px -28px rgba(30,42,74,.45);text-align:center;transform:rotate(-1deg)}
.l-sheet::before{content:"";position:absolute;inset:0;background:url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='220' height='220'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='.8' numOctaves='3' stitchTiles='stitch'/><feColorMatrix values='0 0 0 0 0.2 0 0 0 0 0.15 0 0 0 0 0.1 0 0 0 .4 0'/></filter><rect width='100%' height='100%' filter='url(%23n)'/></svg>");opacity:.22;mix-blend-mode:multiply;pointer-events:none}
.l-imp{font-family:'Abril Fatface',Georgia,serif;font-size:clamp(30px,4.6cqw,64px);line-height:1.05;letter-spacing:.05em;color:var(--red);text-shadow:0 1px 0 rgba(255,255,255,.95),0 -1px 0 rgba(0,0,0,.2);transition:filter .6s ease,opacity .6s ease;overflow-wrap:anywhere}
.l-imp span{display:inline-block;transition:color .15s ease}
.l-imp span.hit{color:var(--ink)}
.l-imp.wet{filter:blur(3px);opacity:.25}
.l-sheet small{display:block;margin-top:16px;font-style:italic;color:var(--muted);font-size:14px}
.l-ctl{display:flex;flex-wrap:wrap;align-items:center;gap:12px 18px}
.l-ctl span{font-style:italic;color:var(--muted);font-size:14px}
.l-sec{padding-block:112px}
.l-head{display:flex;justify-content:space-between;align-items:flex-end;flex-wrap:wrap;gap:16px 48px;margin-bottom:48px}
.l-h2{font-family:'Abril Fatface',Georgia,serif;font-weight:400;font-size:clamp(44px,5.4cqw,74px);line-height:1}
.l-head p{color:var(--muted);max-width:32em}
.l-steps{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:22px;border-top:2px solid var(--ink);padding-top:28px}
.l-step b{display:grid;place-items:center;width:52px;height:64px;margin-bottom:14px;border-radius:3px;background:linear-gradient(160deg,#DDB57E,#B88550);box-shadow:0 5px 0 #7E5530;font-family:'Abril Fatface',Georgia,serif;font-weight:400;font-size:30px;color:#2A1E14}
.l-step h3{font-family:'Abril Fatface',Georgia,serif;font-weight:400;font-size:22px;line-height:1.15;margin-bottom:6px}
.l-step p{color:var(--muted);font-size:15px}
.l-fin{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:22px}
.l-tile{display:flex;flex-direction:column;gap:12px}
.l-sw{display:grid;place-items:center;aspect-ratio:4/3;max-width:100%;border-radius:4px;background:#FBF8F2;border:1px solid var(--line);font-family:'Abril Fatface',Georgia,serif;font-size:40px}
.l-sw.deboss{color:#F2EDE3;text-shadow:0 1px 0 #FFFFFF,0 -1px 1px rgba(0,0,0,.22)}
.l-sw.edge{background:repeating-linear-gradient(180deg,#FBF8F2 0 10px,var(--red) 10px 12px);color:var(--ink)}
.l-sw.duplex{background:linear-gradient(180deg,#FBF8F2 0 50%,#1E2A4A 50%);color:var(--red)}
.l-sw.foil{background:#1E2A4A;color:transparent;background-clip:padding-box}
.l-sw.foil span{background:linear-gradient(120deg,#8A6A2A,#F2D88A 40%,#B08A3E 60%,#F7E3A4);-webkit-background-clip:text;background-clip:text;color:transparent}
.l-tile h3{font-family:'Abril Fatface',Georgia,serif;font-weight:400;font-size:22px}
.l-tile p{color:var(--muted);font-size:15px}
.l-prices{list-style:none;padding:0;margin-top:56px;border-top:2px solid var(--ink)}
.l-prices li{display:flex;align-items:baseline;gap:14px;padding:18px 0;border-bottom:1px solid var(--line);font-size:19px}
.l-prices i{flex:1;border-bottom:2px dotted var(--line);transform:translateY(-6px)}
.l-prices b{font-family:'Abril Fatface',Georgia,serif;font-weight:400;font-size:24px;color:var(--red)}
.l-foot{display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:12px 32px;padding-block:30px;background:var(--ink);color:#DCD6CB;font-size:14px}
.l-foot .l-logo{color:var(--paper);font-size:24px}
@container (max-width:860px){
 .l-nav nav{display:none}
 .l-nav > .l-btn{margin-left:auto}
 .l-grid{grid-template-columns:1fr;gap:40px;padding-top:12px}
 .l-steps{grid-template-columns:1fr 1fr}
 .l-fin{grid-template-columns:1fr 1fr}
 .l-sec{padding-block:72px}
}
```
HTML (goes inside `<div class="stage">`):
```html
<div class="p-press">
<section class="l-hero l-pad">
<header class="l-nav"><a class="l-logo" href="#">Kerning <span>&amp;</span> Co.</a><nav><a href="#">Weddings</a><a href="#">Business</a><a href="#">Studio</a><a href="#">Workshops</a></nav><a class="l-btn l-btn-sm" href="#">Start an order</a></header>
<div class="l-grid">
<div class="l-copy"><p class="l-kick">Letterpress studio · Winter Park, Florida</p><h1 class="l-h1">Pressed by hand, <em>felt by everyone.</em></h1><p class="l-lead">Wedding suites, business cards and stationery printed one sheet at a time on cotton paper you can feel with your fingertips.</p><div class="l-actions"><a class="l-btn l-btn-red" href="#">Start a wedding suite</a><a class="l-btn l-btn-line" href="#">Order business cards</a></div></div>
<div class="l-stage">
<div class="l-chase"><div class="l-bed" role="img" aria-label="Wooden type set in the press bed"></div></div>
<div class="l-sheet"><p class="l-imp" aria-live="polite"></p><small>Impression 1 of 100 · 100% cotton, 220 lb</small></div>
<div class="l-ctl"><button class="l-btn l-pull" type="button">Pull a print</button><span>Type is set backwards, as it sits in the press. Hover a block to press it.</span></div>
</div>
</div>
</section>



</div>
```
Script (runs once at the end of `<body>`):
```html
<script>
(function(root){
    const bed=root.querySelector('.l-bed'), imp=root.querySelector('.l-imp'), btn=root.querySelector('.l-pull'), note=root.querySelector('.l-sheet small');
    const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
    const PH=['SAVE THE DATE','HELLO THERE','THANK YOU','WE DO','WITH LOVE','OPEN LATE'];
    let idx=0,count=1,busy=false,timer=0;
    function set(ph){
      const idx=ph.split('').map((ch,i)=>[ch,i]).reverse();const words=[];let cur=[];idx.forEach(([ch,i])=>{if(ch===' '){words.push(cur);cur=[];}else cur.push([ch,i]);});words.push(cur);
      bed.innerHTML=words.map(w=>'<span class="l-word">'+w.map(([ch,i])=>'<span class="l-b" data-i="'+i+'"><span>'+ch+'</span></span>').join('')+'</span>').join('<i class="l-sp"></i>')+'<div class="l-roller"></div>';
      imp.innerHTML=ph.split('').map((ch,i)=>ch===' '?'<span>&nbsp;</span>':'<span data-i="'+i+'" style="transform:rotate('+(Math.random()*2.4-1.2).toFixed(2)+'deg);opacity:'+(.8+Math.random()*.2).toFixed(2)+'">'+ch+'</span>').join('');
      imp.setAttribute('aria-label',ph);}
    set(PH[0]);
    const over=e=>{const b=e.target.closest('.l-b');if(!b)return;const s=imp.querySelector('[data-i="'+b.dataset.i+'"]');if(s)s.classList.add('hit');};
    const out=e=>{const b=e.target.closest('.l-b');if(!b)return;const s=imp.querySelector('[data-i="'+b.dataset.i+'"]');if(s)s.classList.remove('hit');};
    const tap=e=>{const b=e.target.closest('.l-b');if(!b)return;b.classList.add('down');const s=imp.querySelector('[data-i="'+b.dataset.i+'"]');if(s)s.classList.add('hit');setTimeout(()=>{b.classList.remove('down');if(s)s.classList.remove('hit');},350);};
    function pull(){if(busy)return;busy=true;idx=(idx+1)%PH.length;count++;
      const r=bed.querySelector('.l-roller');if(!reduce&&r)r.classList.add('go');
      timer=setTimeout(()=>{set(PH[idx]);note.textContent='Impression '+count+' of 100 · 100% cotton, 220 lb';if(!reduce){imp.classList.add('wet');requestAnimationFrame(()=>requestAnimationFrame(()=>imp.classList.remove('wet')));}busy=false;},reduce?0:780);}
    bed.addEventListener('pointerover',over);bed.addEventListener('pointerout',out);bed.addEventListener('click',tap);btn.addEventListener('click',pull);
    return ()=>{clearTimeout(timer);bed.removeEventListener('pointerover',over);bed.removeEventListener('pointerout',out);bed.removeEventListener('click',tap);btn.removeEventListener('click',pull);};
  })(document.querySelector(".p-press"));
</script>
```

## Kaleidoscope (`kaleido`)
Built for: Kids art studio · Sample business: Little Prism Art Studio

A kaleidoscope kids can actually draw in.

Font link:
```html
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Grandstander:wght@500;700;800&family=Mulish:wght@400;600;700;800&display=swap">
```
CSS:
```css
.p-kaleido{--night:#1B1640;--sun:#FFC83D;--pink:#FF5DA2;--teal:#3DDBD9;--lav:#B9A7FF;--paper:#FFF8EC;--line:rgba(255,255,255,.16);--muted:#5E5880;--pad:max(clamp(20px, 5cqw, 72px), calc((100cqw - 1240px) / 2), env(safe-area-inset-left, 0px));background:var(--paper);color:#1B1640;font-family:'Mulish',system-ui,sans-serif;font-size:17px;line-height:1.55;overflow:hidden;text-align:left}
.p-kaleido *{box-sizing:border-box}
.p-kaleido :where(a){color:inherit;text-decoration:none}
.p-kaleido :where(h1,h2,h3,p){margin:0}
.x-pad{padding-left:var(--pad);padding-right:var(--pad)}
.x-hero{position:relative;background:var(--night);color:#FFFFFF;overflow:hidden}
.x-hero::before{content:"";position:absolute;inset:0;background:radial-gradient(40% 50% at 78% 50%,rgba(185,167,255,.18),transparent 70%);pointer-events:none}
.x-nav{position:relative;display:flex;align-items:center;gap:28px;padding-block:24px}
.x-logo{font-family:'Grandstander',cursive;font-weight:800;font-size:28px;line-height:1}
.x-logo span:nth-child(1){color:var(--pink)}.x-logo span:nth-child(2){color:var(--sun)}.x-logo span:nth-child(3){color:var(--teal)}
.x-nav nav{margin-left:auto;display:flex;gap:26px;font-weight:700;font-size:15px;color:#D6D0FF}
.x-btn{display:inline-flex;align-items:center;justify-content:center;height:54px;padding:0 26px;border-radius:999px;background:var(--sun);color:#1B1640;font-weight:800;font-size:15px;white-space:nowrap;box-shadow:0 5px 0 #C9951A}
.x-btn-sm{height:44px;padding:0 20px;font-size:14px;box-shadow:0 4px 0 #C9951A}
.x-btn-line{background:transparent;color:#FFFFFF;box-shadow:inset 0 0 0 2px rgba(255,255,255,.6)}
.x-btn-ink{background:#1B1640;color:#FFFFFF;box-shadow:0 5px 0 #0B0820}
.x-body{position:relative;display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:48px;align-items:center;padding-block:16px 88px}
.x-copy{display:flex;flex-direction:column;gap:22px;align-items:flex-start}
.x-kick{font-size:12.5px;font-weight:800;letter-spacing:.2em;text-transform:uppercase;color:var(--teal)}
.x-h1{font-family:'Grandstander',cursive;font-weight:800;font-size:clamp(58px,8cqw,116px);line-height:.92;letter-spacing:-.01em;text-wrap:balance}
.x-h1 .r{display:inline-block}
.x-lead{font-size:19px;color:#D6D0FF;max-width:29em}
.x-actions{display:flex;flex-wrap:wrap;gap:12px}
.x-scopewrap{display:flex;flex-direction:column;align-items:center;gap:22px;justify-self:end;width:100%;max-width:600px}
.x-scope{position:relative;width:100%;aspect-ratio:1;border-radius:50%;background:#110D2E;box-shadow:0 0 0 14px #2A2360,0 0 0 16px #4A3F9A,0 40px 80px -30px rgba(0,0,0,.7);overflow:hidden;cursor:crosshair;touch-action:none}
.x-cv{position:absolute;inset:0;width:100%;height:100%;display:block}
.x-tools{display:flex;flex-wrap:wrap;justify-content:center;gap:8px;align-items:center}
.x-tools span{font-size:13px;font-weight:700;color:#D6D0FF;margin-right:4px}
.x-tool{font:inherit;font-weight:800;font-size:14px;color:#FFFFFF;background:rgba(255,255,255,.1);border:1px solid var(--line);border-radius:999px;padding:8px 15px;cursor:pointer}
.x-tool[aria-pressed="true"]{background:var(--sun);color:#1B1640;border-color:var(--sun)}
.x-tool:focus-visible{outline:2px solid var(--teal);outline-offset:2px}
.x-sec{padding-block:112px}
.x-head{display:flex;justify-content:space-between;align-items:flex-end;flex-wrap:wrap;gap:16px 48px;margin-bottom:48px}
.x-h2{font-family:'Grandstander',cursive;font-weight:800;font-size:clamp(44px,5.6cqw,78px);line-height:.95;text-wrap:balance}
.x-head p{color:var(--muted);max-width:32em}
.x-classes{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:20px}
.x-class{display:flex;flex-direction:column;gap:12px;padding:26px;border-radius:28px;background:var(--c);transform:rotate(var(--r));box-shadow:0 6px 0 rgba(27,22,64,.15)}
.x-class small{font-weight:800;font-size:12.5px;letter-spacing:.12em;text-transform:uppercase}
.x-class h3{font-family:'Grandstander',cursive;font-weight:800;font-size:30px;line-height:1}
.x-class p{font-size:15px}
.x-class b{margin-top:auto;font-family:'Grandstander',cursive;font-weight:800;font-size:26px}
.x-camp{display:grid;grid-template-columns:minmax(0,1fr) auto;gap:24px 48px;align-items:center;margin-top:48px;padding:40px;border-radius:32px;background:var(--night);color:#FFFFFF}
.x-camp h3{font-family:'Grandstander',cursive;font-weight:800;font-size:clamp(32px,3.6cqw,48px);line-height:1;margin-bottom:8px}
.x-camp p{color:#D6D0FF;max-width:40em}
.x-foot{display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:12px 32px;padding-block:28px;font-size:14px;color:var(--muted);border-top:2px dashed #E6DCC8}
@container (max-width:860px){
 .x-nav nav{display:none}
 .x-nav > .x-btn{margin-left:auto}
 .x-body{grid-template-columns:1fr;padding-block:8px 64px}
 .x-scopewrap{justify-self:center}
 .x-lead{font-size:17px}
 .x-classes{grid-template-columns:1fr 1fr}
 .x-camp{grid-template-columns:1fr;padding:28px}
 .x-sec{padding-block:72px}
}
@container (max-width:460px){ .x-classes{grid-template-columns:1fr} }
```
HTML (goes inside `<div class="stage">`):
```html
<div class="p-kaleido">
<section class="x-hero">
<header class="x-nav x-pad"><a class="x-logo" href="#"><span>Little</span> <span>Prism</span></a><nav><a href="#">Classes</a><a href="#">Camps</a><a href="#">Parties</a><a href="#">Gallery</a></nav><a class="x-btn x-btn-sm" href="#">Book a class</a></header>
<div class="x-body x-pad">
<div class="x-copy"><p class="x-kick">Kids art studio · Winter Garden</p><h1 class="x-h1">Make a mark. Make it <span class="r" style="color:#FF5DA2">b</span><span class="r" style="color:#FFC83D">e</span><span class="r" style="color:#3DDBD9">a</span><span class="r" style="color:#B9A7FF">u</span><span class="r" style="color:#FF5DA2">t</span><span class="r" style="color:#FFC83D">i</span><span class="r" style="color:#3DDBD9">f</span><span class="r" style="color:#B9A7FF">u</span><span class="r" style="color:#FF5DA2">l</span><span class="r" style="color:#FFC83D">.</span></h1><p class="x-lead">Weekly art classes, camps and paint parties for ages 3 to 15. Small groups, real materials, and every kid goes home with something they’re proud of.</p><div class="x-actions"><a class="x-btn" href="#">Find a class</a><a class="x-btn x-btn-line" href="#">Plan a paint party</a></div></div>
<div class="x-scopewrap"><div class="x-scope"><canvas class="x-cv" aria-label="Kaleidoscope drawing area. Drag to draw." role="img"></canvas></div>
<div class="x-tools" role="group" aria-label="Kaleidoscope settings"><span>Mirrors</span><button class="x-tool" type="button" data-n="6" aria-pressed="false">6</button><button class="x-tool" type="button" data-n="8" aria-pressed="true">8</button><button class="x-tool" type="button" data-n="12" aria-pressed="false">12</button><button class="x-tool x-clear" type="button">Clear</button></div></div>
</div>
</section>


</div>
```
Script (runs once at the end of `<body>`):
```html
<script>
(function(root){
    const scope=root.querySelector('.x-scope'), cv=root.querySelector('.x-cv'), ctx=cv.getContext('2d');
    const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
    let S=1,D=1,raf=0,t=0,n=8,hue=0,drawing=false,last=null,idle=99;const A={a:0,r:.2,p:null};
    function clear(){ctx.globalCompositeOperation='source-over';ctx.fillStyle='#110D2E';ctx.fillRect(0,0,S,S);}
    function size(){const r=scope.getBoundingClientRect();D=Math.min(2,window.devicePixelRatio||1);S=Math.max(1,Math.round(r.width));cv.width=cv.height=S*D;ctx.setTransform(D,0,0,D,0,0);clear();A.p=null;}
    function seg(p0,p1,w){const c=S/2;ctx.save();ctx.translate(c,c);ctx.globalCompositeOperation='lighter';ctx.lineCap='round';ctx.lineWidth=w;ctx.strokeStyle='hsla('+(hue%360)+',95%,62%,.85)';
      for(let k=0;k<n;k++){ctx.save();ctx.rotate(k*2*Math.PI/n);for(let m=0;m<2;m++){ctx.beginPath();ctx.moveTo(p0[0],m?-p0[1]:p0[1]);ctx.lineTo(p1[0],m?-p1[1]:p1[1]);ctx.stroke();}ctx.restore();}ctx.restore();}
    function autoStep(){A.a+=.03+Math.sin(t*.7)*.02;A.r=.08+.36*(.5+.5*Math.sin(t*.43+Math.cos(t*.21)*2));const p=[Math.cos(A.a)*A.r*S,Math.sin(A.a*1.7)*A.r*S*.6];if(A.p)seg(A.p,p,2.6);A.p=p;hue+=.7;}
    function frame(){t+=.016;idle+=.016;ctx.globalCompositeOperation='source-over';ctx.fillStyle='rgba(17,13,46,0.03)';ctx.fillRect(0,0,S,S);if(!drawing&&idle>1.2)autoStep();}
    function loop(){frame();raf=requestAnimationFrame(loop);}
    const pos=e=>{const r=scope.getBoundingClientRect();return[e.clientX-r.left-r.width/2,e.clientY-r.top-r.height/2];};
    const down=e=>{drawing=true;scope.setPointerCapture(e.pointerId);last=pos(e);idle=0;};
    const move=e=>{if(!drawing)return;const p=pos(e);seg(last,p,6);last=p;hue+=2.2;idle=0;A.p=null;};
    const up=()=>{drawing=false;};
    const tools=root.querySelector('.x-tools');
    const tool=e=>{const b=e.target.closest('button');if(!b)return;if(b.classList.contains('x-clear')){clear();A.p=null;if(reduce)for(let i=0;i<500;i++){t+=.016;autoStep();}return;}n=+b.dataset.n;tools.querySelectorAll('[data-n]').forEach(x=>x.setAttribute('aria-pressed',String(x===b)));};
    scope.addEventListener('pointerdown',down);scope.addEventListener('pointermove',move);scope.addEventListener('pointerup',up);scope.addEventListener('pointercancel',up);tools.addEventListener('click',tool);
    const ro=new ResizeObserver(()=>{size();if(reduce)for(let i=0;i<500;i++){t+=.016;autoStep();}});ro.observe(scope);
    size(); if(reduce){for(let i=0;i<500;i++){t+=.016;autoStep();}} else loop();
    return ()=>{cancelAnimationFrame(raf);ro.disconnect();scope.removeEventListener('pointerdown',down);scope.removeEventListener('pointermove',move);scope.removeEventListener('pointerup',up);scope.removeEventListener('pointercancel',up);tools.removeEventListener('click',tool);};
  })(document.querySelector(".p-kaleido"));
</script>
```

## Split-Flap (`flap`)
Built for: Travel agency · Sample business: Wanderly Travel Co.

An airport departure board for a travel agency.

Font link:
```html
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,700;1,500;1,700&family=Red+Hat+Mono:wght@500;600&family=Red+Hat+Text:wght@400;500;700&display=swap">
```
CSS:
```css
.p-flap{--bg:#121212;--cell:#222222;--chip:#FFD447;--white:#F3F1EC;--muted:#9B988F;--green:#5BD68A;--red:#FF6B57;--line:rgba(243,241,236,.12);--cream:#F6F1E7;--ink:#1A1916;--soft:#6E6A61;--pad:max(clamp(20px, 5cqw, 72px), calc((100cqw - 1240px) / 2), env(safe-area-inset-left, 0px));background:var(--cream);color:var(--ink);font-family:'Red Hat Text',system-ui,sans-serif;font-size:17px;line-height:1.55;overflow:hidden;text-align:left}
.p-flap *{box-sizing:border-box}
.p-flap :where(a){color:inherit;text-decoration:none}
.p-flap :where(h1,h2,h3,p){margin:0}
.sf-pad{padding-left:var(--pad);padding-right:var(--pad)}
.sf-hero{background:var(--bg);color:var(--white);padding-bottom:88px}
.sf-nav{display:flex;align-items:center;gap:28px;padding-block:24px}
.sf-logo{font-family:'Playfair Display',Georgia,serif;font-style:italic;font-weight:700;font-size:28px;line-height:1}
.sf-logo span{color:var(--chip)}
.sf-nav nav{margin-left:auto;display:flex;gap:26px;font-size:15px;color:var(--muted)}
.sf-btn{display:inline-flex;align-items:center;justify-content:center;height:52px;padding:0 24px;border-radius:999px;background:var(--chip);color:#1A1505;font-weight:700;font-size:15px;white-space:nowrap}
.sf-btn-sm{height:42px;padding:0 18px;font-size:14px}
.sf-btn-line{background:transparent;color:var(--white);box-shadow:inset 0 0 0 1.5px rgba(243,241,236,.55)}
.sf-btn-ink{background:var(--ink);color:var(--cream)}
.sf-top{display:grid;grid-template-columns:minmax(0,1.2fr) minmax(0,.8fr);gap:24px 56px;align-items:end;padding-top:36px}
.sf-kick{font-family:'Red Hat Mono',monospace;font-size:12px;letter-spacing:.14em;text-transform:uppercase;color:var(--chip);margin-bottom:16px}
.sf-h1{font-family:'Playfair Display',Georgia,serif;font-weight:700;font-style:italic;font-size:clamp(62px,8.8cqw,128px);line-height:.92;letter-spacing:-.02em}
.sf-h1 em{color:var(--chip)}
.sf-side{display:flex;flex-direction:column;gap:20px;align-items:flex-start}
.sf-lead{color:#CFCBC2;font-size:18px;max-width:30em}
.sf-actions{display:flex;flex-wrap:wrap;gap:12px}
.sf-boardwrap{margin-top:48px;overflow-x:auto;padding-bottom:8px}
.sf-board{--cw:clamp(17px,1.95cqw,27px);display:inline-block;min-width:100%;padding:22px 24px;border-radius:14px;background:#1A1A1A;box-shadow:inset 0 0 0 1px #2C2C2C,0 30px 60px -30px rgba(0,0,0,.8)}
.sf-row{display:flex;align-items:center;gap:calc(var(--cw) * .7);padding:5px 0}
.sf-row.sf-th{font-family:'Red Hat Mono',monospace;font-size:11px;letter-spacing:.14em;color:var(--muted);padding-bottom:10px}
.sf-col{display:flex;gap:3px;flex:none}
.sf-th .sf-col{display:block}
.sf-c{position:relative;width:var(--cw);height:calc(var(--cw) * 1.45);border-radius:4px;background:var(--cell);font-family:'Red Hat Mono',ui-monospace,monospace;font-weight:600;font-size:calc(var(--cw) * 1.02);color:var(--white);perspective:200px}
.sf-c > span{position:absolute;left:0;right:0;height:50%;overflow:hidden;background:var(--cell)}
.sf-c > .t{top:0;border-radius:4px 4px 0 0}
.sf-c > .b{bottom:0;border-radius:0 0 4px 4px}
.sf-c > .f{top:0;z-index:2;border-radius:4px 4px 0 0;transform-origin:50% 100%;backface-visibility:hidden;visibility:hidden}
.sf-c > .f.go{visibility:visible;animation:sf-flip .07s linear forwards}
@keyframes sf-flip{from{transform:rotateX(0deg)}to{transform:rotateX(-90deg)}}
.sf-c > span i{position:absolute;left:0;right:0;height:200%;display:grid;place-items:center;font-style:normal;line-height:1}
.sf-c > .t i,.sf-c > .f i{top:0}
.sf-c > .b i{bottom:0}
.sf-c::after{content:"";position:absolute;left:0;right:0;top:calc(50% - .5px);height:1px;background:#0A0A0A;z-index:3}
.sf-st .sf-c{color:var(--sc,var(--white))}
.sf-cap{display:flex;justify-content:space-between;flex-wrap:wrap;gap:8px 24px;margin-top:14px;font-family:'Red Hat Mono',monospace;font-size:12px;color:var(--muted)}
.sf-cap b{font-weight:500;color:var(--white)}
.sf-sec{padding-block:112px}
.sf-head{display:flex;justify-content:space-between;align-items:flex-end;flex-wrap:wrap;gap:16px 48px;margin-bottom:44px}
.sf-h2{font-family:'Playfair Display',Georgia,serif;font-weight:700;font-style:italic;font-size:clamp(44px,5.4cqw,76px);line-height:1;text-wrap:balance}
.sf-head p{color:var(--soft);max-width:32em}
.sf-kinds{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:20px}
.sf-kind{display:flex;flex-direction:column;gap:12px;padding:26px;border-radius:18px;background:#FFFFFF;border:1px solid #E6DFD1}
.sf-tag{align-self:flex-start;font-family:'Red Hat Mono',monospace;font-size:11.5px;font-weight:600;letter-spacing:.1em;padding:5px 9px;border-radius:4px;background:var(--ink);color:var(--chip)}
.sf-kind h3{font-family:'Playfair Display',Georgia,serif;font-weight:700;font-size:28px;line-height:1.05}
.sf-kind p{color:var(--soft);font-size:15px}
.sf-steps{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:24px;margin-top:64px;padding-top:32px;border-top:2px solid var(--ink)}
.sf-step small{font-family:'Red Hat Mono',monospace;font-size:12px;color:var(--soft)}
.sf-step h3{font-family:'Playfair Display',Georgia,serif;font-weight:700;font-style:italic;font-size:30px;margin:6px 0}
.sf-step p{color:var(--soft)}
.sf-foot{display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:12px 32px;padding-block:28px;background:var(--bg);color:var(--muted);font-size:14px}
@container (max-width:860px){
 .sf-nav nav{display:none}
 .sf-nav > .sf-btn{margin-left:auto}
 .sf-top{grid-template-columns:1fr;padding-top:12px}
 .sf-board{--cw:17px}
 .sf-kinds{grid-template-columns:1fr 1fr}
 .sf-steps{grid-template-columns:1fr}
 .sf-sec{padding-block:72px}
}
@container (max-width:460px){ .sf-kinds{grid-template-columns:1fr} }
```
HTML (goes inside `<div class="stage">`):
```html
<div class="p-flap">
<section class="sf-hero">
<header class="sf-nav sf-pad"><a class="sf-logo" href="#">Wanderly<span>.</span></a><nav><a href="#">Trips</a><a href="#">Honeymoons</a><a href="#">Groups</a><a href="#">Our advisors</a></nav><a class="sf-btn sf-btn-sm" href="#">Plan a trip</a></header>
<div class="sf-pad">
<div class="sf-top"><div><p class="sf-kick">Travel advisors · Celebration, Florida</p><h1 class="sf-h1">Where to <em>next?</em></h1></div>
<div class="sf-side"><p class="sf-lead">Hand-planned trips with real people who answer the phone. We book the flights, the hotels and the table with the view, and our fee is waived on most trips.</p><div class="sf-actions"><a class="sf-btn" href="#">Plan my trip</a><a class="sf-btn sf-btn-line" href="#">See all departures</a></div></div></div>
<div class="sf-boardwrap"><div class="sf-board" role="table" aria-label="Upcoming group trips">
<div class="sf-row sf-th" role="row"><span class="sf-col" role="columnheader" style="width:calc(var(--cw) * 10 + 27px)">DESTINATION</span><span class="sf-col" role="columnheader" style="width:calc(var(--cw) * 6 + 15px)">DEPARTS</span><span class="sf-col" role="columnheader" style="width:calc(var(--cw) * 2 + 3px)">NTS</span><span class="sf-col" role="columnheader" style="width:calc(var(--cw) * 6 + 15px)">FROM</span><span class="sf-col" role="columnheader" style="width:calc(var(--cw) * 9 + 24px)">STATUS</span></div>
<div class="sf-row" role="row"><span class="sf-col" role="cell"><span class="sf-c"><span class="t"><i> </i></span><span class="b"><i> </i></span><span class="f"><i> </i></span></span><span class="sf-c"><span class="t"><i> </i></span><span class="b"><i> </i></span><span class="f"><i> </i></span></span><span class="sf-c"><span class="t"><i> </i></span><span class="b"><i> </i></span><span class="f"><i> </i></span></span><span class="sf-c"><span class="t"><i> </i></span><span class="b"><i> </i></span><span class="f"><i> </i></span></span><span class="sf-c"><span class="t"><i> </i></span><span class="b"><i> </i></span><span class="f"><i> </i></span></span><span class="sf-c"><span class="t"><i> </i></span><span class="b"><i> </i></span><span class="f"><i> </i></span></span><span class="sf-c"><span class="t"><i> </i></span><span class="b"><i> </i></span><span class="f"><i> </i></span></span><span class="sf-c"><span class="t"><i> </i></span><span class="b"><i> </i></span><span class="f"><i> </i></span></span><span class="sf-c"><span class="t"><i> </i></span><span class="b"><i> </i></span><span class="f"><i> </i></span></span><span class="sf-c"><span class="t"><i> </i></span><span class="b"><i> </i></span><span class="f"><i> </i></span></span></span><span class="sf-col" role="cell"><span class="sf-c"><span class="t"><i> </i></span><span class="b"><i> </i></span><span class="f"><i> </i></span></span><span class="sf-c"><span class="t"><i> </i></span><span class="b"><i> </i></span><span class="f"><i> </i></span></span><span class="sf-c"><span class="t"><i> </i></span><span class="b"><i> </i></span><span class="f"><i> </i></span></span><span class="sf-c"><span class="t"><i> </i></span><span class="b"><i> </i></span><span class="f"><i> </i></span></span><span class="sf-c"><span class="t"><i> </i></span><span class="b"><i> </i></span><span class="f"><i> </i></span></span><span class="sf-c"><span class="t"><i> </i></span><span class="b"><i> </i></span><span class="f"><i> </i></span></span></span><span class="sf-col" role="cell"><span class="sf-c"><span class="t"><i> </i></span><span class="b"><i> </i></span><span class="f"><i> </i></span></span><span class="sf-c"><span class="t"><i> </i></span><span class="b"><i> </i></span><span class="f"><i> </i></span></span></span><span class="sf-col" role="cell"><span class="sf-c"><span class="t"><i> </i></span><span class="b"><i> </i></span><span class="f"><i> </i></span></span><span class="sf-c"><span class="t"><i> </i></span><span class="b"><i> </i></span><span class="f"><i> </i></span></span><span class="sf-c"><span class="t"><i> </i></span><span class="b"><i> </i></span><span class="f"><i> </i></span></span><span class="sf-c"><span class="t"><i> </i></span><span class="b"><i> </i></span><span class="f"><i> </i></span></span><span class="sf-c"><span class="t"><i> </i></span><span class="b"><i> </i></span><span class="f"><i> </i></span></span><span class="sf-c"><span class="t"><i> </i></span><span class="b"><i> </i></span><span class="f"><i> </i></span></span></span><span class="sf-col sf-st" role="cell"><span class="sf-c"><span class="t"><i> </i></span><span class="b"><i> </i></span><span class="f"><i> </i></span></span><span class="sf-c"><span class="t"><i> </i></span><span class="b"><i> </i></span><span class="f"><i> </i></span></span><span class="sf-c"><span class="t"><i> </i></span><span class="b"><i> </i></span><span class="f"><i> </i></span></span><span class="sf-c"><span class="t"><i> </i></span><span class="b"><i> </i></span><span class="f"><i> </i></span></span><span class="sf-c"><span class="t"><i> </i></span><span class="b"><i> </i></span><span class="f"><i> </i></span></span><span class="sf-c"><span class="t"><i> </i></span><span class="b"><i> </i></span><span class="f"><i> </i></span></span><span class="sf-c"><span class="t"><i> </i></span><span class="b"><i> </i></span><span class="f"><i> </i></span></span><span class="sf-c"><span class="t"><i> </i></span><span class="b"><i> </i></span><span class="f"><i> </i></span></span><span class="sf-c"><span class="t"><i> </i></span><span class="b"><i> </i></span><span class="f"><i> </i></span></span></span></div><div class="sf-row" role="row"><span class="sf-col" role="cell"><span class="sf-c"><span class="t"><i> </i></span><span class="b"><i> </i></span><span class="f"><i> </i></span></span><span class="sf-c"><span class="t"><i> </i></span><span class="b"><i> </i></span><span class="f"><i> </i></span></span><span class="sf-c"><span class="t"><i> </i></span><span class="b"><i> </i></span><span class="f"><i> </i></span></span><span class="sf-c"><span class="t"><i> </i></span><span class="b"><i> </i></span><span class="f"><i> </i></span></span><span class="sf-c"><span class="t"><i> </i></span><span class="b"><i> </i></span><span class="f"><i> </i></span></span><span class="sf-c"><span class="t"><i> </i></span><span class="b"><i> </i></span><span class="f"><i> </i></span></span><span class="sf-c"><span class="t"><i> </i></span><span class="b"><i> </i></span><span class="f"><i> </i></span></span><span class="sf-c"><span class="t"><i> </i></span><span class="b"><i> </i></span><span class="f"><i> </i></span></span><span class="sf-c"><span class="t"><i> </i></span><span class="b"><i> </i></span><span class="f"><i> </i></span></span><span class="sf-c"><span class="t"><i> </i></span><span class="b"><i> </i></span><span class="f"><i> </i></span></span></span><span class="sf-col" role="cell"><span class="sf-c"><span class="t"><i> </i></span><span class="b"><i> </i></span><span class="f"><i> </i></span></span><span class="sf-c"><span class="t"><i> </i></span><span class="b"><i> </i></span><span class="f"><i> </i></span></span><span class="sf-c"><span class="t"><i> </i></span><span class="b"><i> </i></span><span class="f"><i> </i></span></span><span class="sf-c"><span class="t"><i> </i></span><span class="b"><i> </i></span><span class="f"><i> </i></span></span><span class="sf-c"><span class="t"><i> </i></span><span class="b"><i> </i></span><span class="f"><i> </i></span></span><span class="sf-c"><span class="t"><i> </i></span><span class="b"><i> </i></span><span class="f"><i> </i></span></span></span><span class="sf-col" role="cell"><span class="sf-c"><span class="t"><i> </i></span><span class="b"><i> </i></span><span class="f"><i> </i></span></span><span class="sf-c"><span class="t"><i> </i></span><span class="b"><i> </i></span><span class="f"><i> </i></span></span></span><span class="sf-col" role="cell"><span class="sf-c"><span class="t"><i> </i></span><span class="b"><i> </i></span><span class="f"><i> </i></span></span><span class="sf-c"><span class="t"><i> </i></span><span class="b"><i> </i></span><span class="f"><i> </i></span></span><span class="sf-c"><span class="t"><i> </i></span><span class="b"><i> </i></span><span class="f"><i> </i></span></span><span class="sf-c"><span class="t"><i> </i></span><span class="b"><i> </i></span><span class="f"><i> </i></span></span><span class="sf-c"><span class="t"><i> </i></span><span class="b"><i> </i></span><span class="f"><i> </i></span></span><span class="sf-c"><span class="t"><i> </i></span><span class="b"><i> </i></span><span class="f"><i> </i></span></span></span><span class="sf-col sf-st" role="cell"><span class="sf-c"><span class="t"><i> </i></span><span class="b"><i> </i></span><span class="f"><i> </i></span></span><span class="sf-c"><span class="t"><i> </i></span><span class="b"><i> </i></span><span class="f"><i> </i></span></span><span class="sf-c"><span class="t"><i> </i></span><span class="b"><i> </i></span><span class="f"><i> </i></span></span><span class="sf-c"><span class="t"><i> </i></span><span class="b"><i> </i></span><span class="f"><i> </i></span></span><span class="sf-c"><span class="t"><i> </i></span><span class="b"><i> </i></span><span class="f"><i> </i></span></span><span class="sf-c"><span class="t"><i> </i></span><span class="b"><i> </i></span><span class="f"><i> </i></span></span><span class="sf-c"><span class="t"><i> </i></span><span class="b"><i> </i></span><span class="f"><i> </i></span></span><span class="sf-c"><span class="t"><i> </i></span><span class="b"><i> </i></span><span class="f"><i> </i></span></span><span class="sf-c"><span class="t"><i> </i></span><span class="b"><i> </i></span><span class="f"><i> </i></span></span></span></div><div class="sf-row" role="row"><span class="sf-col" role="cell"><span class="sf-c"><span class="t"><i> </i></span><span class="b"><i> </i></span><span class="f"><i> </i></span></span><span class="sf-c"><span class="t"><i> </i></span><span class="b"><i> </i></span><span class="f"><i> </i></span></span><span class="sf-c"><span class="t"><i> </i></span><span class="b"><i> </i></span><span class="f"><i> </i></span></span><span class="sf-c"><span class="t"><i> </i></span><span class="b"><i> </i></span><span class="f"><i> </i></span></span><span class="sf-c"><span class="t"><i> </i></span><span class="b"><i> </i></span><span class="f"><i> </i></span></span><span class="sf-c"><span class="t"><i> </i></span><span class="b"><i> </i></span><span class="f"><i> </i></span></span><span class="sf-c"><span class="t"><i> </i></span><span class="b"><i> </i></span><span class="f"><i> </i></span></span><span class="sf-c"><span class="t"><i> </i></span><span class="b"><i> </i></span><span class="f"><i> </i></span></span><span class="sf-c"><span class="t"><i> </i></span><span class="b"><i> </i></span><span class="f"><i> </i></span></span><span class="sf-c"><span class="t"><i> </i></span><span class="b"><i> </i></span><span class="f"><i> </i></span></span></span><span class="sf-col" role="cell"><span class="sf-c"><span class="t"><i> </i></span><span class="b"><i> </i></span><span class="f"><i> </i></span></span><span class="sf-c"><span class="t"><i> </i></span><span class="b"><i> </i></span><span class="f"><i> </i></span></span><span class="sf-c"><span class="t"><i> </i></span><span class="b"><i> </i></span><span class="f"><i> </i></span></span><span class="sf-c"><span class="t"><i> </i></span><span class="b"><i> </i></span><span class="f"><i> </i></span></span><span class="sf-c"><span class="t"><i> </i></span><span class="b"><i> </i></span><span class="f"><i> </i></span></span><span class="sf-c"><span class="t"><i> </i></span><span class="b"><i> </i></span><span class="f"><i> </i></span></span></span><span class="sf-col" role="cell"><span class="sf-c"><span class="t"><i> </i></span><span class="b"><i> </i></span><span class="f"><i> </i></span></span><span class="sf-c"><span class="t"><i> </i></span><span class="b"><i> </i></span><span class="f"><i> </i></span></span></span><span class="sf-col" role="cell"><span class="sf-c"><span class="t"><i> </i></span><span class="b"><i> </i></span><span class="f"><i> </i></span></span><span class="sf-c"><span class="t"><i> </i></span><span class="b"><i> </i></span><span class="f"><i> </i></span></span><span class="sf-c"><span class="t"><i> </i></span><span class="b"><i> </i></span><span class="f"><i> </i></span></span><span class="sf-c"><span class="t"><i> </i></span><span class="b"><i> </i></span><span class="f"><i> </i></span></span><span class="sf-c"><span class="t"><i> </i></span><span class="b"><i> </i></span><span class="f"><i> </i></span></span><span class="sf-c"><span class="t"><i> </i></span><span class="b"><i> </i></span><span class="f"><i> </i></span></span></span><span class="sf-col sf-st" role="cell"><span class="sf-c"><span class="t"><i> </i></span><span class="b"><i> </i></span><span class="f"><i> </i></span></span><span class="sf-c"><span class="t"><i> </i></span><span class="b"><i> </i></span><span class="f"><i> </i></span></span><span class="sf-c"><span class="t"><i> </i></span><span class="b"><i> </i></span><span class="f"><i> </i></span></span><span class="sf-c"><span class="t"><i> </i></span><span class="b"><i> </i></span><span class="f"><i> </i></span></span><span class="sf-c"><span class="t"><i> </i></span><span class="b"><i> </i></span><span class="f"><i> </i></span></span><span class="sf-c"><span class="t"><i> </i></span><span class="b"><i> </i></span><span class="f"><i> </i></span></span><span class="sf-c"><span class="t"><i> </i></span><span class="b"><i> </i></span><span class="f"><i> </i></span></span><span class="sf-c"><span class="t"><i> </i></span><span class="b"><i> </i></span><span class="f"><i> </i></span></span><span class="sf-c"><span class="t"><i> </i></span><span class="b"><i> </i></span><span class="f"><i> </i></span></span></span></div><div class="sf-row" role="row"><span class="sf-col" role="cell"><span class="sf-c"><span class="t"><i> </i></span><span class="b"><i> </i></span><span class="f"><i> </i></span></span><span class="sf-c"><span class="t"><i> </i></span><span class="b"><i> </i></span><span class="f"><i> </i></span></span><span class="sf-c"><span class="t"><i> </i></span><span class="b"><i> </i></span><span class="f"><i> </i></span></span><span class="sf-c"><span class="t"><i> </i></span><span class="b"><i> </i></span><span class="f"><i> </i></span></span><span class="sf-c"><span class="t"><i> </i></span><span class="b"><i> </i></span><span class="f"><i> </i></span></span><span class="sf-c"><span class="t"><i> </i></span><span class="b"><i> </i></span><span class="f"><i> </i></span></span><span class="sf-c"><span class="t"><i> </i></span><span class="b"><i> </i></span><span class="f"><i> </i></span></span><span class="sf-c"><span class="t"><i> </i></span><span class="b"><i> </i></span><span class="f"><i> </i></span></span><span class="sf-c"><span class="t"><i> </i></span><span class="b"><i> </i></span><span class="f"><i> </i></span></span><span class="sf-c"><span class="t"><i> </i></span><span class="b"><i> </i></span><span class="f"><i> </i></span></span></span><span class="sf-col" role="cell"><span class="sf-c"><span class="t"><i> </i></span><span class="b"><i> </i></span><span class="f"><i> </i></span></span><span class="sf-c"><span class="t"><i> </i></span><span class="b"><i> </i></span><span class="f"><i> </i></span></span><span class="sf-c"><span class="t"><i> </i></span><span class="b"><i> </i></span><span class="f"><i> </i></span></span><span class="sf-c"><span class="t"><i> </i></span><span class="b"><i> </i></span><span class="f"><i> </i></span></span><span class="sf-c"><span class="t"><i> </i></span><span class="b"><i> </i></span><span class="f"><i> </i></span></span><span class="sf-c"><span class="t"><i> </i></span><span class="b"><i> </i></span><span class="f"><i> </i></span></span></span><span class="sf-col" role="cell"><span class="sf-c"><span class="t"><i> </i></span><span class="b"><i> </i></span><span class="f"><i> </i></span></span><span class="sf-c"><span class="t"><i> </i></span><span class="b"><i> </i></span><span class="f"><i> </i></span></span></span><span class="sf-col" role="cell"><span class="sf-c"><span class="t"><i> </i></span><span class="b"><i> </i></span><span class="f"><i> </i></span></span><span class="sf-c"><span class="t"><i> </i></span><span class="b"><i> </i></span><span class="f"><i> </i></span></span><span class="sf-c"><span class="t"><i> </i></span><span class="b"><i> </i></span><span class="f"><i> </i></span></span><span class="sf-c"><span class="t"><i> </i></span><span class="b"><i> </i></span><span class="f"><i> </i></span></span><span class="sf-c"><span class="t"><i> </i></span><span class="b"><i> </i></span><span class="f"><i> </i></span></span><span class="sf-c"><span class="t"><i> </i></span><span class="b"><i> </i></span><span class="f"><i> </i></span></span></span><span class="sf-col sf-st" role="cell"><span class="sf-c"><span class="t"><i> </i></span><span class="b"><i> </i></span><span class="f"><i> </i></span></span><span class="sf-c"><span class="t"><i> </i></span><span class="b"><i> </i></span><span class="f"><i> </i></span></span><span class="sf-c"><span class="t"><i> </i></span><span class="b"><i> </i></span><span class="f"><i> </i></span></span><span class="sf-c"><span class="t"><i> </i></span><span class="b"><i> </i></span><span class="f"><i> </i></span></span><span class="sf-c"><span class="t"><i> </i></span><span class="b"><i> </i></span><span class="f"><i> </i></span></span><span class="sf-c"><span class="t"><i> </i></span><span class="b"><i> </i></span><span class="f"><i> </i></span></span><span class="sf-c"><span class="t"><i> </i></span><span class="b"><i> </i></span><span class="f"><i> </i></span></span><span class="sf-c"><span class="t"><i> </i></span><span class="b"><i> </i></span><span class="f"><i> </i></span></span><span class="sf-c"><span class="t"><i> </i></span><span class="b"><i> </i></span><span class="f"><i> </i></span></span></span></div><div class="sf-row" role="row"><span class="sf-col" role="cell"><span class="sf-c"><span class="t"><i> </i></span><span class="b"><i> </i></span><span class="f"><i> </i></span></span><span class="sf-c"><span class="t"><i> </i></span><span class="b"><i> </i></span><span class="f"><i> </i></span></span><span class="sf-c"><span class="t"><i> </i></span><span class="b"><i> </i></span><span class="f"><i> </i></span></span><span class="sf-c"><span class="t"><i> </i></span><span class="b"><i> </i></span><span class="f"><i> </i></span></span><span class="sf-c"><span class="t"><i> </i></span><span class="b"><i> </i></span><span class="f"><i> </i></span></span><span class="sf-c"><span class="t"><i> </i></span><span class="b"><i> </i></span><span class="f"><i> </i></span></span><span class="sf-c"><span class="t"><i> </i></span><span class="b"><i> </i></span><span class="f"><i> </i></span></span><span class="sf-c"><span class="t"><i> </i></span><span class="b"><i> </i></span><span class="f"><i> </i></span></span><span class="sf-c"><span class="t"><i> </i></span><span class="b"><i> </i></span><span class="f"><i> </i></span></span><span class="sf-c"><span class="t"><i> </i></span><span class="b"><i> </i></span><span class="f"><i> </i></span></span></span><span class="sf-col" role="cell"><span class="sf-c"><span class="t"><i> </i></span><span class="b"><i> </i></span><span class="f"><i> </i></span></span><span class="sf-c"><span class="t"><i> </i></span><span class="b"><i> </i></span><span class="f"><i> </i></span></span><span class="sf-c"><span class="t"><i> </i></span><span class="b"><i> </i></span><span class="f"><i> </i></span></span><span class="sf-c"><span class="t"><i> </i></span><span class="b"><i> </i></span><span class="f"><i> </i></span></span><span class="sf-c"><span class="t"><i> </i></span><span class="b"><i> </i></span><span class="f"><i> </i></span></span><span class="sf-c"><span class="t"><i> </i></span><span class="b"><i> </i></span><span class="f"><i> </i></span></span></span><span class="sf-col" role="cell"><span class="sf-c"><span class="t"><i> </i></span><span class="b"><i> </i></span><span class="f"><i> </i></span></span><span class="sf-c"><span class="t"><i> </i></span><span class="b"><i> </i></span><span class="f"><i> </i></span></span></span><span class="sf-col" role="cell"><span class="sf-c"><span class="t"><i> </i></span><span class="b"><i> </i></span><span class="f"><i> </i></span></span><span class="sf-c"><span class="t"><i> </i></span><span class="b"><i> </i></span><span class="f"><i> </i></span></span><span class="sf-c"><span class="t"><i> </i></span><span class="b"><i> </i></span><span class="f"><i> </i></span></span><span class="sf-c"><span class="t"><i> </i></span><span class="b"><i> </i></span><span class="f"><i> </i></span></span><span class="sf-c"><span class="t"><i> </i></span><span class="b"><i> </i></span><span class="f"><i> </i></span></span><span class="sf-c"><span class="t"><i> </i></span><span class="b"><i> </i></span><span class="f"><i> </i></span></span></span><span class="sf-col sf-st" role="cell"><span class="sf-c"><span class="t"><i> </i></span><span class="b"><i> </i></span><span class="f"><i> </i></span></span><span class="sf-c"><span class="t"><i> </i></span><span class="b"><i> </i></span><span class="f"><i> </i></span></span><span class="sf-c"><span class="t"><i> </i></span><span class="b"><i> </i></span><span class="f"><i> </i></span></span><span class="sf-c"><span class="t"><i> </i></span><span class="b"><i> </i></span><span class="f"><i> </i></span></span><span class="sf-c"><span class="t"><i> </i></span><span class="b"><i> </i></span><span class="f"><i> </i></span></span><span class="sf-c"><span class="t"><i> </i></span><span class="b"><i> </i></span><span class="f"><i> </i></span></span><span class="sf-c"><span class="t"><i> </i></span><span class="b"><i> </i></span><span class="f"><i> </i></span></span><span class="sf-c"><span class="t"><i> </i></span><span class="b"><i> </i></span><span class="f"><i> </i></span></span><span class="sf-c"><span class="t"><i> </i></span><span class="b"><i> </i></span><span class="f"><i> </i></span></span></span></div><div class="sf-row" role="row"><span class="sf-col" role="cell"><span class="sf-c"><span class="t"><i> </i></span><span class="b"><i> </i></span><span class="f"><i> </i></span></span><span class="sf-c"><span class="t"><i> </i></span><span class="b"><i> </i></span><span class="f"><i> </i></span></span><span class="sf-c"><span class="t"><i> </i></span><span class="b"><i> </i></span><span class="f"><i> </i></span></span><span class="sf-c"><span class="t"><i> </i></span><span class="b"><i> </i></span><span class="f"><i> </i></span></span><span class="sf-c"><span class="t"><i> </i></span><span class="b"><i> </i></span><span class="f"><i> </i></span></span><span class="sf-c"><span class="t"><i> </i></span><span class="b"><i> </i></span><span class="f"><i> </i></span></span><span class="sf-c"><span class="t"><i> </i></span><span class="b"><i> </i></span><span class="f"><i> </i></span></span><span class="sf-c"><span class="t"><i> </i></span><span class="b"><i> </i></span><span class="f"><i> </i></span></span><span class="sf-c"><span class="t"><i> </i></span><span class="b"><i> </i></span><span class="f"><i> </i></span></span><span class="sf-c"><span class="t"><i> </i></span><span class="b"><i> </i></span><span class="f"><i> </i></span></span></span><span class="sf-col" role="cell"><span class="sf-c"><span class="t"><i> </i></span><span class="b"><i> </i></span><span class="f"><i> </i></span></span><span class="sf-c"><span class="t"><i> </i></span><span class="b"><i> </i></span><span class="f"><i> </i></span></span><span class="sf-c"><span class="t"><i> </i></span><span class="b"><i> </i></span><span class="f"><i> </i></span></span><span class="sf-c"><span class="t"><i> </i></span><span class="b"><i> </i></span><span class="f"><i> </i></span></span><span class="sf-c"><span class="t"><i> </i></span><span class="b"><i> </i></span><span class="f"><i> </i></span></span><span class="sf-c"><span class="t"><i> </i></span><span class="b"><i> </i></span><span class="f"><i> </i></span></span></span><span class="sf-col" role="cell"><span class="sf-c"><span class="t"><i> </i></span><span class="b"><i> </i></span><span class="f"><i> </i></span></span><span class="sf-c"><span class="t"><i> </i></span><span class="b"><i> </i></span><span class="f"><i> </i></span></span></span><span class="sf-col" role="cell"><span class="sf-c"><span class="t"><i> </i></span><span class="b"><i> </i></span><span class="f"><i> </i></span></span><span class="sf-c"><span class="t"><i> </i></span><span class="b"><i> </i></span><span class="f"><i> </i></span></span><span class="sf-c"><span class="t"><i> </i></span><span class="b"><i> </i></span><span class="f"><i> </i></span></span><span class="sf-c"><span class="t"><i> </i></span><span class="b"><i> </i></span><span class="f"><i> </i></span></span><span class="sf-c"><span class="t"><i> </i></span><span class="b"><i> </i></span><span class="f"><i> </i></span></span><span class="sf-c"><span class="t"><i> </i></span><span class="b"><i> </i></span><span class="f"><i> </i></span></span></span><span class="sf-col sf-st" role="cell"><span class="sf-c"><span class="t"><i> </i></span><span class="b"><i> </i></span><span class="f"><i> </i></span></span><span class="sf-c"><span class="t"><i> </i></span><span class="b"><i> </i></span><span class="f"><i> </i></span></span><span class="sf-c"><span class="t"><i> </i></span><span class="b"><i> </i></span><span class="f"><i> </i></span></span><span class="sf-c"><span class="t"><i> </i></span><span class="b"><i> </i></span><span class="f"><i> </i></span></span><span class="sf-c"><span class="t"><i> </i></span><span class="b"><i> </i></span><span class="f"><i> </i></span></span><span class="sf-c"><span class="t"><i> </i></span><span class="b"><i> </i></span><span class="f"><i> </i></span></span><span class="sf-c"><span class="t"><i> </i></span><span class="b"><i> </i></span><span class="f"><i> </i></span></span><span class="sf-c"><span class="t"><i> </i></span><span class="b"><i> </i></span><span class="f"><i> </i></span></span><span class="sf-c"><span class="t"><i> </i></span><span class="b"><i> </i></span><span class="f"><i> </i></span></span></span></div>
</div></div>
<div class="sf-cap"><span>Small-group departures · prices per person, double occupancy</span><span>Board updates every 8 seconds · <b class="sf-page">1 / 2</b></span></div>
</div>
</section>


</div>
```
Script (runs once at the end of `<body>`):
```html
<script>
(function(root){
    const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
    const CH=' ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789$,.-:';
    const WID=[10,6,2,6,9];
    const SC={'ON TIME':'#5BD68A','FEW SEATS':'#FFD447','BOARDING':'#F3F1EC','WAITLIST':'#FF6B57'};
    const SETS=[[['LISBON','APR 12','9','$2,890','ON TIME'],['KYOTO','MAR 28','11','$4,450','FEW SEATS'],['REYKJAVIK','FEB 06','6','$3,120','ON TIME'],['AMALFI','MAY 19','8','$3,780','BOARDING'],['BALI','JUN 02','12','$3,990','ON TIME'],['PATAGONIA','NOV 30','10','$5,600','WAITLIST']],
      [['MARRAKECH','APR 03','7','$2,640','ON TIME'],['SANTORINI','JUN 14','8','$3,950','FEW SEATS'],['COSTA RICA','MAR 09','7','$2,380','ON TIME'],['AUCKLAND','JAN 22','14','$6,200','BOARDING'],['CARTAGENA','FEB 15','6','$2,150','ON TIME'],['MONTREAL','DEC 18','5','$1,890','FEW SEATS']]];
    const rows=[...root.querySelectorAll('.sf-board .sf-row:not(.sf-th)')], page=root.querySelector('.sf-page');
    const cells=[];rows.forEach((r,ri)=>[...r.querySelectorAll('.sf-col')].forEach((col,ci)=>[...col.querySelectorAll('.sf-c')].forEach((c,k)=>cells.push({el:c,t:c.querySelector('.t i'),b:c.querySelector('.b i'),f:c.querySelector('.f'),fi:c.querySelector('.f i'),cur:0,tgt:0,ri,ci,k,col}))));
    let set=0,timer=0,tick=0,last=0;
    function target(s){cells.forEach(c=>{const txt=(SETS[s][c.ri][c.ci]||'').padEnd(WID[c.ci],' ');const ch=txt[c.k]||' ';c.tgt=Math.max(0,CH.indexOf(ch));if(c.ci===4&&c.k===0)c.col.style.setProperty('--sc',SC[SETS[s][c.ri][4]]||'#F3F1EC');});page.textContent=(s+1)+' / '+SETS.length;}
    function show(c,i){const ch=CH[i];c.t.textContent=ch;c.b.textContent=ch;c.fi.textContent=ch;}
    function stepAll(now){if(now-last>=65){last=now;let moving=false;
      cells.forEach(c=>{if(c.cur===c.tgt)return;moving=true;const old=CH[c.cur];c.cur=(c.cur+1)%CH.length;const nw=CH[c.cur];c.fi.textContent=old;c.t.textContent=nw;c.f.classList.remove('go');void c.f.offsetWidth;c.f.classList.add('go');setTimeout(()=>{c.b.textContent=nw;},60);});}
      tick=requestAnimationFrame(stepAll);}
    function start(s){set=s;target(s);if(reduce){cells.forEach(c=>{c.cur=c.tgt;show(c,c.cur);});}}
    cells.forEach(c=>{c.cur=Math.floor(Math.random()*CH.length);show(c,c.cur);});
    start(0);
    if(!reduce)tick=requestAnimationFrame(stepAll);
    timer=setInterval(()=>start((set+1)%SETS.length),8000);
    return ()=>{cancelAnimationFrame(tick);clearInterval(timer);};
  })(document.querySelector(".p-flap"));
</script>
```
