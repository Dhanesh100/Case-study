import json
# ---------- page ----------
p=open('page2.html').read()
def rep(a,b):
    global p
    assert a in p,a[:90]; p=p.replace(a,b,1)
a=p.index("#pw{position:absolute"); b=p.index("#him{position:absolute")
p=p[:a]+"""/* bands from sky (0) to front (7). Wide pieces are painted by a travelling edge, objects arrive on their own */
#bands{position:absolute;inset:0}
.win{position:absolute;left:0;top:0;height:810px;overflow:hidden;will-change:transform;
 -webkit-mask:linear-gradient(#000,#000) 0 0/calc(100% - 399px) 100% no-repeat,url(img/edge.webp) 100% 0/400px 100% no-repeat;mask:linear-gradient(#000,#000) 0 0/calc(100% - 399px) 100% no-repeat,url(img/edge.webp) 100% 0/400px 100% no-repeat}
.win.pen{-webkit-mask:linear-gradient(90deg,#000 calc(100% - 260px),transparent);mask:linear-gradient(90deg,#000 calc(100% - 260px),transparent)}
.win.full{-webkit-mask:none;mask:none}
.g{position:absolute;left:0;top:0;height:810px}
.g img{position:absolute;max-width:none}
.ob img{opacity:0;transform-origin:50% 100%}
.ob.in img{opacity:1}
.ob.in.an img{animation:var(--a,fade) calc(var(--d) * var(--q,1)) var(--e,cubic-bezier(.2,.75,.25,1)) var(--w,0s) both}
@keyframes fade{from{opacity:0}}
@keyframes rise{from{transform:translateY(250px)}}
@keyframes set{from{transform:translateY(-250px)}}
@keyframes driftl{from{transform:translateX(-280px);opacity:0}}
@keyframes driftr{from{transform:translateX(280px);opacity:0}}
@keyframes roll{from{transform:translateX(1100px)}}
@keyframes sail{from{transform:translateX(240px) rotate(2deg);opacity:0}12%{opacity:1}}
@keyframes grow{0%{transform:scale(.5,0)}70%{transform:scale(1.03,1.05)}}
@keyframes pop{0%{transform:scale(0)}65%{transform:scale(1.08,1.06)}}
@keyframes drop{0%{transform:scaleY(0)}60%{transform:scaleY(1.08)}82%{transform:scaleY(.98)}}
@keyframes fly{from{transform:translate(-120px,360px) rotate(-50deg) scale(.6);opacity:0}15%{opacity:1}}
@keyframes wipe{from{-webkit-mask-position:100% 0;mask-position:100% 0}to{-webkit-mask-position:0 0;mask-position:0 0}}
@keyframes wipeb{from{-webkit-mask-position:0 0;mask-position:0 0}to{-webkit-mask-position:100% 0;mask-position:100% 0}}
.h-draw.an img.s{-webkit-mask:linear-gradient(97deg,#000 46%,transparent 48%) 0 0/230% 100%;mask:linear-gradient(97deg,#000 46%,transparent 48%) 0 0/230% 100%;--a:wipe;--q:.62;--e:linear}
.h-draw.an img.p{-webkit-mask:linear-gradient(112deg,#000 42%,transparent 56%) 0 0/240% 100%;mask:linear-gradient(112deg,#000 42%,transparent 56%) 0 0/240% 100%;--a:wipe;--q:.8;--w:calc(var(--d) * .55);--e:cubic-bezier(.4,.1,.3,1)}
.h-light.an img.p{-webkit-mask:linear-gradient(270deg,#000 46%,transparent 50%) 100% 0/230% 100%;mask:linear-gradient(270deg,#000 46%,transparent 50%) 100% 0/230% 100%;--a:wipeb;--e:steps(14)}
/* cut paper is laid down by hand, a few frames at a time */
@keyframes lay{from{transform:translate(18px,-46px) rotate(5deg) scale(1.14);opacity:0}1%{opacity:1}}
@keyframes sheet{from{transform:translateY(830px) rotate(1.2deg)}}
@keyframes sheett{from{transform:translateY(-830px) rotate(-1.2deg)}}
.cut .ob.an img{--a:lay;--d:.4s!important;--e:steps(4,end);-webkit-mask:none!important;mask:none!important;--w:0s!important;--q:1!important}
.cut .ob.wd.an img{--a:sheet;--d:.66s!important;--e:steps(8,end)}
.cut .ob.wd.b0.an img{--a:sheett}
.cut .ob.h-roll.an img{--a:roll;--d:1.5s!important;--e:steps(13,end)}
.cut{background:#efe7d6}
.cut #him .me{filter:drop-shadow(2.5px 0 0 #fffdf4) drop-shadow(-2.5px 0 0 #fffdf4) drop-shadow(0 2.5px 0 #fffdf4) drop-shadow(0 -2.5px 0 #fffdf4) drop-shadow(4px 6px 3px rgba(20,14,30,.34))}
"""+p[b:]
rep("#him{position:absolute;left:0;top:0;width:100%;height:810px;","#him{position:absolute;left:0;top:0;width:9920px;height:810px;")
# cards: outline drawn, then filled, then each part in its own way
rep(".k{position:absolute;top:96px;height:612px;border-radius:30px}",""".k{position:absolute;top:96px;height:612px;border-radius:30px}
.ko{position:absolute;inset:0;width:100%;height:100%;overflow:visible;pointer-events:none}
.ko rect{fill:none;stroke:var(--ink);stroke-width:2;stroke-dasharray:1;stroke-dashoffset:1;transition:stroke-dashoffset 1.1s cubic-bezier(.5,.1,.2,1),opacity .5s ease .9s}
.k.o .ko rect{stroke-dashoffset:0}.k.f .ko rect{opacity:0}
.kf{position:absolute;inset:0;border-radius:30px;overflow:hidden}
.kf i{position:absolute;left:0;top:0;height:100%;width:calc(100% + 420px);transform:translateX(calc(-100% - 10px));transition:transform .95s cubic-bezier(.3,.3,.2,1);background:var(--c);
 -webkit-mask:linear-gradient(#000,#000) 0 0/calc(100% - 399px) 100% no-repeat,url(img/edge.webp) 100% 0/400px 100% no-repeat;mask:linear-gradient(#000,#000) 0 0/calc(100% - 399px) 100% no-repeat,url(img/edge.webp) 100% 0/400px 100% no-repeat}
.k.f .kf i{transform:none}
.pt{transition:opacity .5s ease var(--w),transform var(--t,.6s) cubic-bezier(.2,.8,.2,1) var(--w),clip-path var(--t,.6s) cubic-bezier(.3,.1,.2,1) var(--w)}
.k:not(.f) .pt{opacity:0}
.k:not(.f) .kt .pt{transform:translateY(18px)}
.k:not(.f) .ui.pt{transform:translateY(70px) rotate(2deg)}
.k:not(.f) .why .pt{clip-path:inset(0 100% 0 0)}
.pt{clip-path:inset(-20% -20% -20% -20%)}
.bnk .kf,.bnk .ko{display:none}.k:not(.f) .tl.pt{transform:translateY(70px) scale(.94)}
.cut .k.f .kf,.cut .hab{box-shadow:5px 8px 12px rgba(30,20,30,.28)}""")
rep(".spk{background:var(--sp);color:var(--white)}",".spk{--c:var(--sp);color:var(--white)}")
rep(".ppk{background:#eef3fc}",".ppk{--c:#eef3fc}"); rep(".ssk{background:#fffdf8}",".ssk{--c:#fffdf8}")
rep(".hab::after{",""".hab,#door{transform-origin:50% calc(100% + var(--p,0px));transition:transform .7s cubic-bezier(.3,1.35,.5,1),opacity .2s ease}
.hab:not(.on){transform:scale(.9,0);opacity:0}
#door:not(.on){transform:translateY(90px);opacity:0}
.hab::after{""")
rep("@media (prefers-reduced-motion:reduce){.fall i,#plane.on{animation:none}.wt,.ph,#gone{transition:none}}","@media (prefers-reduced-motion:reduce){.fall i,#plane.on,.ob.in.an img{animation:none!important}.wt,.ph,#gone,.pt,.ko rect,.kf i,.hab,#door{transition:none}}")
rep(""".fh .pl{margin-left:auto;font:500 15px/1 var(--montreal)}""",""".fh .pl{font:500 15px/1 var(--montreal)}
.sty{display:flex;gap:2px;margin:0 auto;padding:4px;border-radius:999px;background:rgba(28,26,32,.07)}
.sty button{height:36px;padding:0 15px;border:0;border-radius:999px;background:none;color:var(--ink2);font:500 15px/1 var(--montreal);cursor:pointer}
.sty button[aria-pressed=true]{background:var(--ink);color:var(--white)}""")
rep("""  <div class="w" id="wsk" aria-hidden="true"></div>
  <div id="pw" aria-hidden="true"><div class="w" id="wpt"></div></div>
""","""  <div id="bands" aria-hidden="true"></div>
""")
rep("""<span class="pl" id="pl"></span><a href="#choose">Skip to the choices</a>""","""<div class="sty" id="sty" role="group" aria-label="Painting style"><button data-s="water">Watercolour</button><button data-s="brush">Brush strokes</button><button data-s="ink">Ink and wash</button><button data-s="cut">Cut paper</button></div><span class="pl" id="pl"></span>""")
open('page3.html','w').write(p)

# ---------- app ----------
a=open('app.js').read()
def ra(x,y):
    global a
    assert x in a,x[:90]; a=a.replace(x,y,1)
i=a.index("$('wsk').innerHTML="); j=a.index("function rnd(s)"); a=a[:i]+a[j:]
ra("still=0,maxx=W0","still=0,rest=0,maxx=W0")
i=a.index("  /* the paint keeps up with him"); j=a.index("  $('trodr')")
a=a[:i]+"""  var t='translate3d('+n(-cam)+'px,0,0)'; $('wfx').style.transform=t; $('wcd').style.transform=t;
  paint(cam,dt);
  for(var i=0;i<wts.length;i++) wts[i].classList.toggle('on',FR.text>+wts[i].dataset.x);
"""+a[j:]
ra("E=W0+200,","")
ra("him$.innerHTML=c;","him$.innerHTML=c.replace('<g ','<g class=\"me\" ');")
ra("c+='<g transform=\"translate('+n(bx)","c='<g>'+c+'</g><g transform=\"translate('+n(bx)")
ra("sc.style.width=vw+'px'; sc.style.transform='scale('+s+')'; $('pw').style.width=(vw+420)+'px'; }","sc.style.width=vw+'px'; sc.style.transform='scale('+s+')'; WIN.forEach(function(q){ q.el.style.width=(vw+420)+'px'; }); }")
ra("function want(){","""/* ── the pieces, in the chosen style ── */
var MAN=/*MAN*/, BF=[.05,.085,.035,.022,.012,0,0,0], RD=[1,.8,.62,.5,.42,.36,.9,1], LEAD=[330,0,260,210,170,120,170,0], RATE=[5,0,4,3.4,3.1,2.8,6,0], WIN=[],GR=[],OB=[],FR={o:-300,text:-300},CARDS=[],style='water',VER=Date.now();
function build(st){ var done={}; OB.forEach(function(q){ if(q.on) done[q.id]=1; }); var keep={}; WIN.forEach(function(q){ keep[q.b]=q.E; }); style=st; WIN=[]; GR=[]; OB=[]; var root=$('bands'),cut=st==='cut',M=MAN[st]; root.innerHTML=''; view.classList.toggle('cut',cut);
 document.querySelectorAll('#sty button').forEach(function(b){ b.setAttribute('aria-pressed',b.dataset.s===st); });
 function im(src,b,cls,x0){ return '<img class="'+cls+'" alt="" decoding="async" src="img/'+st+'/'+src+'.webp" style="left:'+n(x0+b[0])+'px;top:'+b[1]+'px;width:'+b[2]+'px;height:'+b[3]+'px">'; }
 function win(b,cls,html,lead,rate,rd){ var d=document.createElement('div'); d.className='win '+cls; d.style.width=(vw+420)+'px'; d.innerHTML='<div class="w">'+html+'</div>'; root.appendChild(d); WIN.push({b:cls+b,el:d,w:d.firstChild,lead:lead,rate:rate,rd:rd,E:keep[cls+b]!=null?keep[cls+b]:-120}); d.querySelectorAll('.g').forEach(function(g){ GR.push({el:g,b:b,p:PL[+g.dataset.p]}); }); }
 for(var b=0;b<8;b++){ var wide='',d=document.createElement('div'); d.className='w';
  PL.forEach(function(p,pi){ var L=MAN.info[p.f].l,h='',g=document.createElement('div'); g.className='g';
   L.forEach(function(l,li){ if(l.b!==b) return; var key=p.f+'-'+l.n,m=M[key]; if(!m||!m.p) return; if(l.wide&&!cut){ h+=im(key,m.p,'p',p.x); return; } var o=document.createElement('div'),id=pi+'.'+li; o.className='ob '+(l.wide?'wd b'+b:'h-'+l.how); o.innerHTML=(m.s&&!cut?im(key+'-s',m.s,'s',p.x):'')+im(key,m.p,'p',p.x); var A=({rise:['rise',2.6],set:['set',5.5],driftl:['driftl',4.6],driftr:['driftr',5.4],roll:['roll',2.9],sail:['sail',7.5],grow:['grow',1.2],pop:['pop',.62],drop:['drop',.6],fly:['fly',3],twinkle:['fade',3.4],draw:['wipe',2.6],light:['wipeb',2.8]})[l.how]||['sheet',.66], rr=((pi*7+li*13)%10)/10; o.style.setProperty('--a',A[0]); o.style.setProperty('--d',n(A[1]*(.85+.35*rr)*10)/10+'s'); if(done[id]) o.classList.add('in'); g.appendChild(o); OB.push({id:id,el:o,on:!!done[id],wide:l.wide,x:l.wide?p.x+40+b*26:p.x+m.p[0]+Math.min(m.p[2]*.25,160)+(rr-.5)*160,far:/roll|sail|set|rise|drift|twinkle/.test(l.how||'')}); });
   if(h) wide+='<div class="g" data-p="'+pi+'">'+h+'</div>'; if(g.children.length){ d.appendChild(g); GR.push({el:g,b:b,p:p}); } });
  if(wide) win(b,'',wide,LEAD[b],RATE[b],RD[b]);
  if(b===0&&!cut&&st!=='brush') win(0,'pen',PL.map(function(p,pi){ return '<div class="g" data-p="'+pi+'"><img alt="" decoding="async" src="img/'+st+'/'+p.f+'-sketch.webp" style="left:'+p.x+'px;top:0;width:'+p.w+'px;height:810px"></div>'; }).join(''),980,3,1.3);
  if(d.children.length){ root.appendChild(d); WIN.push({obj:1,w:d,el:d,b:'o'+b}); } } }
function paint(cam,dt){ var full=cam+vw+420, calm=moved&&(still>.25||red)||wx>W1-60, cut=style==='cut';
 WIN.forEach(function(q){ if(q.obj){ q.w.style.transform='translate3d('+n(-cam)+'px,0,0)'; return; } var to=Math.max(q.E,wx+q.lead); q.E=red?Math.max(full,to):q.E+(to-q.E)*(1-Math.exp(-dt*q.rate)); if(calm&&q.E<full) q.E=Math.min(full,q.E+Math.max(150,(full-q.E)*2)*q.rd*dt); var ex=Math.min(0,q.E-full); q.el.classList.toggle('full',ex===0); q.el.style.transform='translate3d('+n(ex)+'px,0,0)'; q.w.style.transform='translate3d('+n(-cam-ex)+'px,0,0)'; });
 /* far things move slower than near things */
 GR.forEach(function(q){ var f=BF[q.b]; if(!f||red) return; var c=q.p.x+q.p.w/2,m=cam+vw/2; if(Math.abs(m-c)>q.p.w/2+vw) return; q.el.style.transform='translate3d('+n((m-c)*f)+'px,0,0)'; });
 var to=wx+(cut?600:360); FR.o=red?full:Math.max(FR.o,FR.o+(to-FR.o)*(1-Math.exp(-dt*5))); if(calm&&FR.o<full) FR.o=Math.min(full,FR.o+620*dt); FR.text=Math.max(FR.text,cut?wx+700:WIN[0].E-110);
 var gap=0; OB.forEach(function(q){ if(q.on) return; var F=q.wide?Math.max(wx+940,FR.o):q.far?FR.o+220:FR.o; if(F>q.x){ q.on=true; q.el.style.setProperty('--w',q.wide?n(gap*10)/10+'s':'0s'); if(q.wide) gap+=.13; q.el.classList.add('in'); if(!red){ q.el.classList.add('an'); setTimeout(function(){ q.el.classList.remove('an'); },12000); } } });
 CARDS.forEach(function(q){ if(!q.o&&wx+920>q.x){ q.o=1; q.el.classList.add('o'); } if(!q.f&&(wx+640>q.x||(calm&&wx+900>q.x))){ q.f=1; q.el.classList.add(q.c); } }); }
document.querySelectorAll('.k').forEach(function(k){ k.insertAdjacentHTML('afterbegin','<div class="kf"><i></i></div><svg class="ko" aria-hidden="true"><rect x="1" y="1" width="'+(k.offsetWidth-2)+'" height="'+(k.offsetHeight-2)+'" rx="29" pathLength="1"/></svg>'); var i=0; k.querySelectorAll('.kt>*,.why>li,.ui,.c,.tl').forEach(function(e){ e.classList.add('pt'); var ui=e.classList.contains('ui'); e.style.setProperty('--w',(e.className.indexOf('tl')===0?.12*i:ui?.5+.14*(i%3):.3+i*.09).toFixed(2)+'s'); e.style.setProperty('--t',ui?'.95s':e.classList.contains('res')?'.75s':'.55s'); i++; }); CARDS.push({el:k,x:k.offsetLeft,c:'f'}); });
document.querySelectorAll('.hab,#door').forEach(function(h){ CARDS.push({el:h,x:h.offsetLeft-(h.id?260:0),c:'on'}); });
$('sty').addEventListener('click',function(e){ var b=e.target.closest('button'); if(b&&b.dataset.s!==style){ build(b.dataset.s); wake(); } });
function want(){""")
ra("size(); addEventListener('resize'","size(); build((location.search.match(/style=(water|brush|ink|cut)/)||[])[1]||'water'); size(); addEventListener('resize'")
open('app3.js','w').write(a)
