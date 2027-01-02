import re
p=open('template.html').read()
def r(a,b,c=1):
    global p
    assert a in p,a[:80]; p=p.replace(a,b,c)
# ---- css
r("/* ════════ the walk: one sheet","""/* ── options you can play ── */
.nav{display:flex;flex-wrap:wrap;gap:8px;margin-top:22px}
.nav a,.pl2{display:inline-flex;align-items:center;height:40px;padding:0 16px;border:1.5px solid var(--ink);border-radius:999px;background:none;color:var(--ink);font:500 15px/1 var(--montreal);text-decoration:none;cursor:pointer}
@media (hover:hover){.nav a:hover,.pl2:hover{background:var(--ink);color:var(--white)}}
.dr{position:relative;aspect-ratio:16/9;border-radius:16px;overflow:hidden;background:var(--paper)}
.ds{position:absolute;left:0;top:0;width:1440px;height:810px;transform-origin:0 0;overflow:hidden}
.ds img{max-width:none}
.bgw,.rm,.lw,.bw{position:absolute;left:0;top:0;width:1440px;height:810px}
.rm{overflow:hidden}.rm>img,.bgw,.lw{transform-origin:0 0}
.bgw>img,.rm>img{width:1440px;height:810px}
.bw{width:1860px;overflow:hidden;-webkit-mask:linear-gradient(#000,#000) 0 0/calc(100% - 399px) 100% no-repeat,url(img/edge.webp) 100% 0/400px 100% no-repeat;mask:linear-gradient(#000,#000) 0 0/calc(100% - 399px) 100% no-repeat,url(img/edge.webp) 100% 0/400px 100% no-repeat}
.lf{position:absolute;left:290px;top:96px;width:860px;height:605px;transform-origin:0 50%}
.lf>img{display:block;width:860px;height:605px}
.dt{position:absolute;border-radius:18px;overflow:hidden}
.dt i{position:absolute;font-style:normal}
.gl{left:0;top:0;width:50%;height:100%}.gl.r{left:50%}
.sl{inset:0}.sl u{position:absolute;inset:0;border-bottom:9px solid rgba(20,30,24,.6);background:repeating-linear-gradient(transparent 0 14px,rgba(10,24,16,.34) 14px 17px)}
.vt{inset:0;background:#8d97a3;box-shadow:inset 0 0 0 9px #6d7782}.dt svg{position:absolute;left:50%;top:50%;width:166px;height:166px;margin:-83px 0 0 -83px}
.dq{position:relative;aspect-ratio:16/9;border-radius:16px;overflow:hidden}
.dq .ds>img{width:1440px;height:810px}
.hm{position:absolute;left:0;top:0;width:1440px;height:810px;z-index:4}
.tr{position:absolute;left:0;top:461px;width:1555px;height:233px;z-index:5}
.nt{position:absolute;left:44px;bottom:34px;z-index:7;padding:16px 30px 20px 26px;border-radius:20px;background:var(--paper);opacity:0}
.nt b{display:block;margin-top:6px;font:600 46px/1 var(--pangram);letter-spacing:-.03em}.nt .meta{color:var(--ink3);font-size:18px}
.dc{display:flex;align-items:flex-start;gap:20px;margin-top:14px}.dc .cap{margin:0;flex:1}.dc .pl2{flex:none}
figure>img,figure>div:not([class])>img{width:100%;height:auto}
.small{display:none;margin-top:12px;color:var(--ink2)}
/* map */
.mapw{margin-top:36px;overflow-x:auto}
#trail{position:relative;min-width:980px;aspect-ratio:1600/810;background:url(img/trail.webp) 0 0/100% 100% no-repeat}
#trail>svg{position:absolute;inset:0;width:100%;height:100%;overflow:visible}
.pin{position:absolute;width:30px;height:30px;margin:-15px 0 0 -15px;padding:0;border:0;background:none;color:var(--ink);cursor:pointer}
.pin i{display:grid;place-items:center;width:30px;height:30px;border:2.5px solid var(--ink);border-radius:50%;background:#fffdf5;font:700 14px/1 var(--montreal);transition:transform .2s ease,background-color .2s ease}
.pin.dn i{background:var(--sun)}.pin[aria-pressed=true] i{transform:scale(1.25)}
.pin span{position:absolute;white-space:nowrap;padding:4px 9px;border-radius:7px;background:#fffdf5;font:600 15px/1.2 var(--pangram)}
.pin.t span{left:50%;bottom:36px;transform:translateX(-50%)}.pin.b span{left:50%;top:36px;transform:translateX(-50%)}.pin.r span{left:38px;top:3px}
#tcard{position:absolute;left:7%;bottom:7%;width:272px;padding:18px 20px 20px;border-radius:18px;background:var(--paper)}
#tcard b{display:block;margin-top:4px;font:600 24px/1.15 var(--pangram);letter-spacing:-.02em}#tcard p:last-child{margin-top:6px;font-size:15px;line-height:1.4;color:var(--ink2)}#tcard .meta{color:var(--ink3)}
.mp svg{display:block;width:100%;height:auto;border-radius:16px;font-family:var(--montreal)}
/* a case study as a place */
.ins{display:grid;grid-template-columns:1fr 1fr;gap:72px;margin-top:40px}
#cut{position:sticky;top:6vh;height:88vh;border-radius:20px;overflow:hidden;background:#e6f2f2}
.cw{position:absolute;left:0;top:0;width:640px;height:1700px;transform-origin:0 0;will-change:transform}
.cw img,.cw svg{position:absolute;left:0;top:0;width:640px;height:1700px;max-width:none}
.fl{min-height:88vh;display:flex;flex-direction:column;justify-content:center;opacity:.34;transition:opacity .4s ease}.fl.on{opacity:1}
.fl .meta{color:var(--ink3)}.fl h3{margin-top:10px;font:600 clamp(28px,3vw,44px)/1.08 var(--pangram);letter-spacing:-.03em;text-wrap:balance}.fl p:last-child{margin-top:16px;max-width:46ch;font-size:19px;color:var(--ink2)}
.mock{position:relative;aspect-ratio:4/3;border-radius:16px;overflow:hidden;background:#fff;border:1.5px solid var(--rule)}
.mock img{position:absolute;max-width:none}.mock i{position:absolute;border-radius:5px;background:#dcd7cc}.mock i.d{background:#4a4650}
.ov{position:relative}.ov img{width:100%;height:auto}.ov svg{position:absolute;inset:0;width:100%;height:100%}.ov.rd{border-radius:16px;overflow:hidden}
.snap .fsh{position:absolute;inset:0;background:#fff;opacity:0;pointer-events:none}
.snap #pr{transition:none}.snap.go #pr{animation:prd .7s cubic-bezier(.3,1.3,.5,1) .55s both}.snap.go .fsh{animation:fsh .5s ease-out .2s both}.snap.go #br{animation:brk .55s ease both}
#br{opacity:0}
@keyframes fsh{0%{opacity:0}20%{opacity:.85}100%{opacity:0}}
@keyframes brk{0%{opacity:0}30%,80%{opacity:1}100%{opacity:0}}
@keyframes prd{from{transform:translate(0,-70px) rotate(-9deg);opacity:0}}
#pr{transform-origin:1120px 120px}
.code{margin-top:28px;padding:26px 32px;border-radius:22px;background:color-mix(in srgb,var(--sun) 24%,var(--paper));font:600 22px/1.45 var(--pangram);letter-spacing:-.01em}.code small{display:block;margin-bottom:6px;font:500 15px/1.4 var(--montreal);letter-spacing:0;color:var(--ink2)}

/* ════════ the walk: one sheet""")
r(".two,.thr,.list,.you{grid-template-columns:1fr}",".two,.thr,.list,.you{grid-template-columns:1fr}.ins{grid-template-columns:1fr;gap:0}.ins>div:last-child{order:-1;position:sticky;top:0;z-index:3;align-self:start}#cut{position:relative;top:0;height:40vh;border-radius:0 0 20px 20px}.fh .logo,.fh .pl,.fh>a{display:none}.sty{margin:0;overflow-x:auto;max-width:100%}.sty button{flex:none;white-space:nowrap}.small{display:block!important}.fl{min-height:58vh}.dc{flex-direction:column;gap:12px}.nt{transform-origin:0 100%}")
r("</style>","@media (prefers-reduced-motion:reduce){.fl,.pin i{transition:none}.snap.go #pr,.snap.go .fsh,.snap.go #br{animation:none}}\n</style>")
# ---- the real bento, in the walk
i=p.index('   <article class="k ssk"'); j=p.index('</article>',i)+len('</article>')
T=[(0,0,214,395),(223,0,293,395),(526,0,334,274),(526,283,334,322),(298,405,218,200)]
p=p[:i]+'   <article class="k bnk" style="left:5200px;width:860px" aria-label="Shoppers Stop: dynamic personalised system that evolves with every interaction">'+''.join('<i class="tl" style="left:%dpx;top:%dpx;width:%dpx;height:%dpx;background:url(img/b-ss.webp) -%dpx -%dpx/860px 605px"></i>'%(x,y,w,h,x,y) for x,y,w,h in T)+'</article>'+p[j:]
i=p.index('   <div id="door"'); j=p.index('</div>',i)+6
p=p[:i]+'   <div id="door" style="left:5200px;top:501px;width:289px;height:200px;background:url(img/b-ss.webp) 0 -405px/860px 605px"></div>'+p[j:]
r("#door{position:absolute;overflow:hidden;border-radius:30px;border:7px solid var(--ink);background:var(--white)}\n#door img{position:absolute;max-width:none}","#door,.tl{position:absolute;border-radius:18px;overflow:hidden}")
r('<h3 class="eik" style="font-size:82px;text-transform:none">','<h3 class="eik" style="font-size:82px;text-transform:none;white-space:nowrap">')
r("He goes behind the phone in a lungi and comes out in a block-print shirt, bag in hand.","He goes behind the Bargains Store tile in a lungi and comes out in a block-print shirt, bag in hand.")
r("He walks out from behind the Shoppers Stop phone in a new printed shirt, with a bag","He walks past the Shoppers Stop bento card in a new printed shirt, with a bag")
# ---- intro
r(""" Or <a href="#choose">skip to the choices</a>.</p>""",""" Everything here is a preview: your live V3 page hasn&rsquo;t changed.</p>
 <p class="small">You&rsquo;re on a small screen. This preview is drawn for a laptop, so the walk is cropped here. The phone version comes after you choose.</p>
 <nav class="nav" aria-label="On this page"><a href="#bento">Bento cards</a><a href="#door">The door</a><a href="#map-s">The map</a><a href="#inside">Inside a case study</a><a href="#style">Painting style</a><a href="#more">More places and food</a><a href="#photos">Your photos</a><a href="#choose">What to choose</a></nav>""")
# ---- new sections after "he uses the cards"
i=p.index(' <section>\n  <h2 class="bh2">How should it be painted?</h2>')
new=''' <section id="bento">
  <h2 class="bh2">Your bento cards fit, and they&rsquo;re better here than the plain ones</h2>
  <p class="sub">These are the cards from your first home page. The tiles look like shop windows on a street, and he walks along them. Photos stay inside the tiles and paint stays outside, so the two don&rsquo;t fight. It&rsquo;s in the walk too: find it in Jaipur, and try the other styles there.</p>
  <figure style="margin-top:36px"><div class="dq"><div class="ds" id="bn"></div></div></figure>
  <ul class="list">
   <li><b>One tile is the door</b><span>Here it&rsquo;s the Bargains Store. The door is always at the bottom, at his height.</span></li>
   <li><b>Your numbers stay</b><span>They come from your clients and product team. Say what each one counts: &ldquo;40M+ customers a year&rdquo; is stronger than &ldquo;40M+ users&rdquo;.</span></li>
   <li><b>Live text, not images</b><span>Six of the cards are pictures today, so their small text can&rsquo;t be read on a phone. I&rsquo;d rebuild them the way the Share Policy card is built.</span></li>
   <li><b>One bento per place</b><span>A bento is loud. Two in view at once would hide the painting and each other.</span></li>
  </ul>
 </section>

 <section id="door">
  <h2 class="bh2">One tile opens, and he walks in</h2>
  <p class="sub">Four ways to go from a card to its case study. Each one plays when you reach it. I&rsquo;ve slowed them down so you can see them; on the real page they take about a second.</p>
  <figure style="margin-top:36px"><div class="dr" data-k="slide"><div class="ds"></div></div><figcaption class="dc"><div class="cap"><b>A. One tile is the door, and it opens like its own place <span class="mine" style="display:inline">(my pick)</span></b><span>The Bargains Store tile slides apart like mall doors. The view follows him through it, and the case study starts inside. The movement is always the same and only the door changes, so people learn it once. The next two are the same idea.</span></div><button class="pl2" type="button">Play</button></figcaption></figure>
  <div class="two">
   <figure><div class="dr" data-k="shutter"><div class="ds"></div></div><figcaption class="dc"><div class="cap"><b>A. ICICI Ozone: a canteen shutter</b><span>The 30K+ tile rolls up, and lunch is on.</span></div><button class="pl2" type="button">Play</button></figcaption></figure>
   <figure><div class="dr" data-k="vault"><div class="ds"></div></div><figcaption class="dc"><div class="cap"><b>A. Kotak: a vault wheel</b><span>The photo turns into a vault, and the bank opens.</span></div><button class="pl2" type="button">Play</button></figcaption></figure>
   <figure><div class="dr" data-k="hinge"><div class="ds"></div></div><figcaption class="dc"><div class="cap"><b>B. The whole card is the door</b><span>The clearest, and the same for every card. But your work swings away just as people look at it.</span></div><button class="pl2" type="button">Play</button></figcaption></figure>
   <figure><div class="dr" data-k="brush"><div class="ds"></div></div><figcaption class="dc"><div class="cap"><b>C. He paints it open</b><span>The next place is painted over this one. It matches the walk best, but there&rsquo;s no door any more.</span></div><button class="pl2" type="button">Play</button></figcaption></figure>
   <figure><div class="dr" data-k="train"><div class="ds"></div></div><figcaption class="dc"><div class="cap"><b>D. He takes the local</b><span>Too slow for opening a card. I&rsquo;d use it at the end of a case study, to carry him to the next one.</span></div><button class="pl2" type="button">Play</button></figcaption></figure>
  </div>
 </section>

 <section id="map-s">
  <h2 class="bh2">The index becomes a map</h2>
  <p class="sub">This would replace the &ldquo;Today&rsquo;s route&rdquo; list on V3. Pick a stop and he runs there.</p>
  <div class="mapw"><div id="trail"><svg viewBox="0 0 1600 810" aria-hidden="true"></svg><div id="tcard" aria-live="polite"></div></div></div>
  <div class="cap"><b>A. A painted trail map <span class="mine" style="display:inline">(my pick)</span></b><span>All nine stops in one look, in the same paint as the walk. It isn&rsquo;t to scale, and the distances are V3&rsquo;s. On the real page, picking a stop walks the page there.</span></div>
  <div class="thr mp">
   <figure><svg viewBox="0 0 480 360" id="mapb" role="img" aria-label="A maps app with a route, the next turn and a start button"></svg><figcaption class="cap"><b>B. A maps app</b><span>Everyone knows how to use it. But it looks like an app, not like you.</span></figcaption></figure>
   <figure><svg viewBox="0 0 480 360" id="mapc" role="img" aria-label="A local train line map with each case study as a station"></svg><figcaption class="cap"><b>C. A local train line</b><span>Very Bombay, and thin enough to replace the menu at the top. It shows order, not places.</span></figcaption></figure>
   <figure><svg viewBox="0 0 480 360" id="mapd" role="img" aria-label="He holds a phone that shows the painted map with his position"></svg><figcaption class="cap"><b>D. The map in his hand</b><span>Stop walking and he takes out his phone. Tap it and it grows into map A.</span></figcaption></figure>
  </div>
  <div class="you"><b>Better than one map: the same map three times</b><p>It&rsquo;s the index at the start. It&rsquo;s on his phone whenever you stop. At the end the view pulls back, and the line shows everywhere you walked together.</p></div>
 </section>

 <section id="inside">
  <h2 class="bh2">The story goes on inside the case study</h2>
  <p class="sub">Scroll through Shoppers Stop as a mall. Your case study already says &ldquo;think of a store where a stylist instantly picks outfits for you&rdquo;, so the mall explains the work. Each section is a floor.</p>
  <div class="ins">
   <div>
    <article class="fl"><p class="meta">Floor 4 · the problem</p><h3>One home page for everyone</h3><p>Every shopper got the same page, full of sections that didn&rsquo;t fit them.</p></article>
    <article class="fl"><p class="meta">Floor 3 · the person</p><h3>Arya has a housewarming party and no time</h3><p>She&rsquo;s a busy engineer and a mom. She needs outfits and home decor, without endless scrolling.</p></article>
    <article class="fl"><p class="meta">Floor 2 · what I found</p><h3>65% of users scroll only 5 to 6 times</h3><p>So there are 16 sections, and each person sees 8 to 10 of them. The ones that fit her light up.</p></article>
    <article class="fl"><p class="meta">Floor 1 · what I designed</p><h3>The shop window changes for each person</h3><p>Her wishlist, searches, past orders and browsing decide what it shows. He leaves with a new shirt.</p></article>
    <article class="fl"><p class="meta">Ground floor · the exit</p><h3>The door out leads to the next case study</h3><p>Nobody reaches a dead end. He walks out of the mall and on to Invesco.</p></article>
   </div>
   <div><div id="cut" aria-hidden="true"><div class="cw"><img src="img/cutaway.webp" alt="" width="640" height="1700"><svg viewBox="0 0 640 1700"></svg></div></div></div>
  </div>

  <h3 class="bh2" style="margin-top:88px;font-size:28px">How much of the page should be story?</h3>
  <div class="thr">
   <figure><div class="mock"><img src="img/mall.webp" alt="" loading="lazy" style="left:0;top:0;width:100%"><i class="d" style="left:12%;top:64%;width:46%;height:6%"></i><i style="left:12%;top:76%;width:72%;height:3%"></i><i style="left:12%;top:82%;width:66%;height:3%"></i><i style="left:12%;top:88%;width:70%;height:3%"></i></div><figcaption class="cap"><b>A. The door only</b><span>He walks in, then the case study is as it is today. The least work, and the story stops early.</span></figcaption></figure>
   <figure><div class="mock"><img src="img/cutaway.webp" alt="" loading="lazy" style="right:0;top:-62%;width:38%"><i class="d" style="left:8%;top:14%;width:40%;height:6%"></i><i style="left:8%;top:26%;width:46%;height:3%"></i><i style="left:8%;top:32%;width:42%;height:3%"></i><i style="left:8%;top:44%;width:46%;height:42%"></i></div><figcaption class="cap"><b>B. He walks beside it <span class="mine" style="display:inline">(my pick)</span></b><span>What you just scrolled. The work stays in clear text, and someone with 60 seconds can ignore him.</span></figcaption></figure>
   <figure><div class="mock"><img src="img/mall.webp" alt="" loading="lazy" style="left:-16%;top:0;height:100%"><i style="left:16%;top:16%;width:34%;height:44%;background:#fffdf5"></i><i class="d" style="left:20%;top:23%;width:22%;height:5%"></i><i style="left:20%;top:33%;width:26%;height:3%"></i><i style="left:20%;top:39%;width:22%;height:3%"></i><i style="left:58%;top:24%;width:28%;height:36%;background:#fffdf5"></i></div><figcaption class="cap"><b>C. The whole page is the mall</b><span>The most striking, but the screens and results fight the background. I wouldn&rsquo;t use it.</span></figcaption></figure>
  </div>

  <h3 class="bh2" style="margin-top:88px;font-size:28px">The place for each case study</h3>
  <p class="sub">The rule: the place has to explain the product. If it only decorates, we leave it out.</p>
  <div class="two">
   <figure><div class="ov rd"><img src="img/bank.webp" width="1440" height="810" loading="lazy" alt="A bank hall with 26 grey counters on the left and one bright counter on the right"><svg viewBox="0 0 1440 810" id="v-bank" aria-hidden="true"></svg></div><figcaption class="cap"><b>Kotak: a bank with 26 counters</b><span>Each old website is a counter. As you scroll they close, until one counter does everything.</span></figcaption></figure>
   <figure><div class="ov rd"><img src="img/market.webp" width="1440" height="810" loading="lazy" alt="A distributor meets an investor at a desk under a share market board"><svg viewBox="0 0 1440 810" id="v-market" aria-hidden="true"></svg></div><figcaption class="cap"><b>Invesco: a meeting under the market board</b><span>He&rsquo;s the distributor. He fills in the investment, and the investor only taps to pay. That is the design.</span></figcaption></figure>
   <figure><div class="ov rd"><img src="img/canteen.webp" width="1440" height="810" loading="lazy" alt="An office canteen with a counter, and a TV that says the order is ready"><svg viewBox="0 0 1440 810" id="v-canteen" aria-hidden="true"></svg></div><figcaption class="cap"><b>ICICI Ozone: the office canteen</b><span>He orders on his phone, the TV calls him, and he picks up lunch. Your food trips fit here too.</span></figcaption></figure>
   <figure><div class="ov rd"><img src="img/post.webp" width="1440" height="810" loading="lazy" alt="A hill post office with a red post box"><svg viewBox="0 0 1440 810" id="v-post" aria-hidden="true"></svg></div><figcaption class="cap"><b>Share Policy: a hill post office</b><span>The policy is a letter home. He writes it, chooses who gets it and posts it.</span></figcaption></figure>
  </div>
  <ul class="list">
   <li><b>Policy Portfolio</b><span>A trek base camp. The guide checks what&rsquo;s already in his bag, then hands him the one thing that&rsquo;s missing. Those are the rules you designed.</span></li>
   <li><b>Kingdom OTT</b><span>A family living room at night, lit by the TV.</span></li>
   <li><b>Shapoorji Pallonji</b><span>A show flat. Each room is a section.</span></li>
   <li><b>Photos on the way</b><span>He photographs the key screen in each case study. At the end, the photos sum it up in one look.</span></li>
  </ul>
 </section>

'''
p=p[:i]+new+p[i:]
# ---- styles
a=p.index('<section>\n  <h2 class="bh2">How should it be painted?</h2>'); b=p.index('  <div class="you"><b>The best version is painted by you</b>')
p=p[:a]+'''<section id="style">
  <h2 class="bh2">How should it be painted?</h2>
  <p class="sub">The same spot in four styles, with a real bento card in it, because the card has to win. You can switch styles at the top of the walk.</p>
  <div class="two">
   <figure><div class="shot"><img src="img/y-water.webp" width="1440" height="810" loading="lazy" alt="The Shoppers Stop bento in Jaipur, in watercolour"></div><figcaption class="cap"><b>A. Watercolour <span class="mine" style="display:inline">(my pick)</span></b><span>Soft behind the card, and the bare paper gives your text a clean place.</span></figcaption></figure>
   <figure><div class="shot"><img src="img/y-brush.webp" width="1440" height="810" loading="lazy" alt="The same spot in brush strokes"></div><figcaption class="cap"><b>B. Brush strokes</b><span>Richer and more like a canvas. My second choice: the texture is busier around small text.</span></figcaption></figure>
   <figure><div class="shot"><img src="img/y-ink.webp" width="1440" height="810" loading="lazy" alt="The same spot in ink and wash"></div><figcaption class="cap"><b>C. Ink and wash</b><span>A travel sketchbook. Personal, but the black lines compete with the headings.</span></figcaption></figure>
   <figure><div class="shot"><img src="img/y-cut.webp" width="1440" height="810" loading="lazy" alt="The same spot in cut paper"></div><figcaption class="cap"><b>D. Cut paper</b><span>Closest to the poster you sent. The most striking, and the loudest next to the work.</span></figcaption></figure>
  </div>
'''+p[b:]
r("If you paint the six places by hand, I scan them in and everything else works the same.","If you paint the places by hand and scan them, everything else works the same.")
r("His photos come home</b>","His photos come home</b>")
# ---- more places
i=p.index(' <section id="choose">')
p=p[:i]+''' <section id="more">
  <h2 class="bh2">More of your places, and the food</h2>
  <p class="sub">Each would pass in a few seconds between two case studies, with no card, so the work still gets the time.</p>
  <div class="two">
   <figure><div class="ov"><img src="img/falls.webp" width="1440" height="810" loading="lazy" alt="Dudhsagar, with a train crossing in front of the waterfall"><svg viewBox="0 0 1440 810" id="p-falls" aria-hidden="true"></svg></div><figcaption class="cap"><b>Dudhsagar <span class="mine" style="display:inline">(add this one)</span></b><span>The train crosses in front of the falls. It&rsquo;s the strongest single view of all your places.</span></figcaption></figure>
   <figure><div class="ov"><img src="img/stall.webp" width="1440" height="810" loading="lazy" alt="He eats at a street stall at night"><svg viewBox="0 0 1440 810" id="p-stall" aria-hidden="true"></svg></div><figcaption class="cap"><b>A street stall <span class="mine" style="display:inline">(add this one)</span></b><span>Stop scrolling near it and he eats. One local dish per place.</span></figcaption></figure>
   <figure><div class="ov"><img src="img/matheran.webp" width="1440" height="810" loading="lazy" alt="Matheran, with the toy train on red soil"><svg viewBox="0 0 1440 810" id="p-math" aria-hidden="true"></svg></div><figcaption class="cap"><b>Matheran</b><span>Red soil and the toy train. It should replace the tea hills if you haven&rsquo;t been to any.</span></figcaption></figure>
   <figure><div class="ov"><img src="img/goa.webp" width="1440" height="810" loading="lazy" alt="A Goa beach with palms and a shack"><svg viewBox="0 0 1440 810" id="p-goa" aria-hidden="true"></svg></div><figcaption class="cap"><b>Goa or Alibag</b><span>A rest stop before the last stretch. Pick one: two beaches would look the same.</span></figcaption></figure>
  </div>
 </section>

'''+p[i:]
r("None of these is in the walk above yet. Each would play once.","None of these is finished in the walk above. Each would play once.")
# ---- photos
i=p.index(' <section id="choose">')
p=p[:i]+''' <section id="photos">
  <h2 class="bh2">Your real photos: yes, one per place</h2>
  <p class="sub">A good idea. The paintings could be anywhere; a photo proves you were there. It stays simple if each place has one photo, in the gap between two cards, never beside one. The grey boxes stand in for your photos.</p>
  <figure style="margin-top:36px"><div class="ov snap" id="snap"><img src="img/falls.webp" width="1440" height="810" loading="lazy" alt="He takes a photo of Dudhsagar and a print drops in"><svg viewBox="0 0 1440 810" aria-hidden="true" id="p-snap"></svg><i class="fsh"></i></div><figcaption class="dc"><div class="cap"><b>A. He takes the photo <span class="mine" style="display:inline">(my pick)</span></b><span>Stop at a place and he lifts his camera. The print that drops in is your real photo of that spot, pinned to the painting. It only adds one picture to something he already does.</span></div><button class="pl2" type="button" id="snapb">Take the photo</button></figcaption></figure>
  <div class="two">
   <figure><div class="ov"><svg viewBox="0 0 720 405" id="p-pins" role="img" aria-label="The painted map with three photo prints pinned to it" style="position:static;display:block;height:auto"></svg></div><figcaption class="cap"><b>B. Pinned to the map</b><span>Each print appears on the map once he has passed that place. It works well together with A, using the same photos.</span></figcaption></figure>
   <figure><div class="ov rd"><svg viewBox="0 0 720 405" id="p-full" role="img" aria-label="A painting that turns into a full-size photo" style="position:static;display:block;height:auto"></svg></div><figcaption class="cap"><b>C. The painting turns into the photo</b><span>A big moment, but full-size photos pull attention from the case studies. I&rsquo;d skip it.</span></figcaption></figure>
  </div>
 </section>

'''+p[i:]
# ---- still sizes
p=re.sub(r'(src="img/[sy]-[a-z]+\.webp") width="1440" height="810"',r'\1 width="1800" height="933"',p)
# ---- choose
r('''<h2 class="bh2">What I need you to choose</h2>

  <h3 class="bh2" style="margin-top:48px;font-size:24px">1. The route</h3>''','''<h2 class="bh2">What I need you to choose</h2>
  <div class="code"><small>My picks. Reply with this line, and change any letter.</small>Bento cards, door A, map A, inside B, photos A, style A, route B, ending A</div>

  <h3 class="bh2" style="margin-top:64px;font-size:24px">The route</h3>''')
r('font-size:24px">2. The ending</h3>','font-size:24px">The ending</h3>')
r('font-size:24px">3. Things only you know</h3>','font-size:24px">Things only you know</h3>')
r("<li>Marine Drive</li></ol><p>City, hills, rain, heat, snow, home. One place per chapter, so each is remembered.</p>","<li>Marine Drive</li></ol><p>City, hills, rain, heat, snow, home. Dudhsagar and one food stall go between them.</p>")
r("The six, plus Matheran, Madurai, Pondicherry, Udaipur, Delhi, Mathura, Rishikesh and Srinagar","The six, plus Matheran, Alibag, Goa, Dudhsagar, Madurai, Pondicherry, Udaipur, Delhi, Mathura, Rishikesh and Srinagar")
r("The full story, but 14 places go by too fast and compete with the work.","The full story, but 17 places go by too fast and compete with the work.")
r('''   <li><b>The snow trek</b>''','''   <li><b>Your photos</b><span>Send one wide photo for each place, without other people&rsquo;s faces, because the site is public. I&rsquo;ll remove the location data.</span></li>
   <li><b>The food</b><span>Which local dishes do you remember, and where did you eat them?</span></li>
   <li><b>The big waterfall</b><span>What is the one near Mumbai called? I haven&rsquo;t drawn it.</span></li>
   <li><b>The snow trek</b>''')
r('''<a href="#choose">Skip to the choices</a>''','''<a href="#choose">Skip to the choices</a>''')
# door id clash: the phone in the walk is #door
p=p.replace('<section id="door">','<section id="doors">').replace('href="#door"','href="#doors"')
open('page2.html','w').write(p)
