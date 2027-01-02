/* The interactive walk. Scroll says where he should be; he walks there. Everything he does blends from
   the pose he is in, so a click works mid-step. All positions are in scene units: the scene is 810 high. */
(function(){
function $(i){ return document.getElementById(i); }
function clamp(v,a,b){ return v<a?a:v>b?b:v; }
function mixn(a,b,t){ return a+(b-a)*t; }
function smooth(t){ return t*t*(3-2*t); }
var red=matchMedia('(prefers-reduced-motion:reduce)').matches;
var IMG='../ideas/img/', GROUND=692, JX=1310, WORLD=JX+1440;
var CARD={x:JX+290,y:96,w:860,h:605}, DOOR={x:CARD.x,y:CARD.y+405,w:289,h:200}, DX=DOOR.x+DOOR.w/2;
var OUT=[230,WORLD-130], IN=[120,1330], INX=470;
var defs=document.createElement('div'); defs.innerHTML='<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs>'+PATS+'</defs></svg>'; document.body.prepend(defs.firstChild);

/* ── the painted world: far layers move less than near ones ── */
var LAYERS=[ /* place x, name, [x,y,w,h], how much it lags */
 [0,'bombay-sky',[0,0,1438.4,789.6],.05],[JX,'jaipur-sky',[11.2,0,1428.8,648.8],.05],
 [0,'bombay-sun',[632.8,392,168,169.6],.085],[0,'bombay-haze',[612.8,178.4,818.4,108.8],.085],[JX,'jaipur-sun',[942.4,131.2,162.4,165.6],.085],
 [0,'bombay-city1',[29.6,348.8,1373.6,267.2],.035],[JX,'jaipur-fort',[21.6,431.2,1415.2,217.6],.035],
 [0,'bombay-city2',[7.2,421.6,1403.2,291.2],.012],
 [0,'bombay-wires',[11.2,496,1394.4,201.6],0],[0,'bombay-train',[464.8,564,880.8,132],0],[JX,'jaipur-street',[19.2,464,1420.8,240],0],
 [0,'bombay-platform',[74.4,680.8,1340.8,129.6],0],[JX,'jaipur-ground',[10.4,680.8,1426.4,129.6],0],
 [0,'bombay-board',[813.6,516.8,174.4,176.8],0],[JX,'jaipur-hawa',[983.2,292.8,402.4,405.6],0],
 [JX,'jaipur-kite2',[1308,220,50.4,125.6],.02],[JX,'jaipur-kite3',[1238.4,104,49.6,128],.03]];
function img(src,x,b){ return '<img alt="" draggable="false" src="'+IMG+src+'.webp" style="left:'+(x+b[0])+'px;top:'+b[1]+'px;width:'+b[2]+'px;height:'+b[3]+'px">'; }
var world=$('world'); world.className='lay';
world.innerHTML=LAYERS.map(function(l){ return '<div class="lay">'+img('water/'+l[1],l[0],l[2])+'</div>'; }).join('')
 +'<div id="intro"><h1>Scroll, and he walks</h1><p>Stop, scroll back, or tap him. Tap the Shoppers Stop card and he goes inside.</p></div>'
 +img('b-ss',CARD.x,[0,CARD.y,CARD.w,CARD.h]);
LAYERS.forEach(function(l,i){ l.el=world.children[i]; });
var tile=$('tile'),card=$('card'),gl=tile.children;
card.style.cssText='left:'+CARD.x+'px;top:'+CARD.y+'px;width:'+CARD.w+'px;height:'+CARD.h+'px';
tile.style.cssText='left:'+DOOR.x+'px;top:'+DOOR.y+'px;width:'+DOOR.w+'px;height:'+DOOR.h+'px';
[0,1].forEach(function(i){ gl[i].style.backgroundImage='url('+IMG+'b-ss.webp)'; gl[i].style.backgroundPosition=(-i*DOOR.w/2)+'px -405px'; });

/* ── state ── */
var view=$('view'),sc=$('sc'),room=$('room'),rimg=room.firstChild,doors=$('doors'),svg=$('him'),tap=$('tap'),say=$('say'),hint=$('hint'),inn=$('in');
var s=1,vw=1440,place='out',dir=0,zt=0,wx=OUT[0],ix=INX,v=0,face=1,fx=1,ph=.8,still=0,open=0,hop=-1,auto=null,after=null,shopped=false,known=false,hash='#shoppers-stop';
function range(){ return place==='in'?IN:OUT; }
function pos(){ return place==='in'?ix:wx; }
function size(){ var p=pos(); s=view.clientHeight/810; vw=view.clientWidth/s; sc.style.width=vw+'px'; sc.style.transform='scale('+s+')'; $('intro').style.left=(camera(OUT[0],WORLD)+(vw<700?20:96))+'px'; setLen(p); }
function setLen(p){ var r=range(); $('len').style.height=Math.ceil((r[1]-r[0])*s+view.clientHeight)+'px'; toScroll(p); }
function toScroll(p){ scrollTo({top:(p-range()[0])*s,behavior:'instant'}); }
function want(){ var r=range(); return clamp(r[0]+scrollY/s,r[0],r[1]); }

/* ── poses: every pose is the same 11 numbers, so any two can be blended ── */
function arms(nh,fh){ var a=ik([25,23],nh),b=ik([25,23],fh); return [a[0],a[1],b[0],b[1]]; }
function vec(legs,arm,lean,up,head){ return legs.concat(arm,[lean||0,up||0,head||0]); }
var LEGS=[3,-1,-3,-5],REST=arms([28,43],[24,43]);
var P0={stand:vec(LEGS,REST),look:vec(LEGS,REST,0,0,-16),phone:vec(LEGS,arms([39,20],[24,43]),0,0,14),drink:vec(LEGS,arms([36,9.5],[24,43]),0,0,-20)};
var cur=P0.stand.slice(),from=cur,name='stand',bl=1,kind='walk';
function target(nm){ if(P0[nm]) return P0[nm];
 if(nm==='wave'){ var w=Math.sin(hop*17); return vec(LEGS,[142+8*w,158+26*w,REST[2],REST[3]],-2,0,-8); }
 var g=gait(ph,nm); return vec(g.legs,g.arms,g.lean,g.up,nm==='stroll'?-6:0); }
function choose(sp){ /* what he should be doing right now */
 if(hop>=0) return 'wave'; if(say.classList.contains('on')) return 'phone';
 if(red) return 'stand';
 if(sp>=12){ kind=sp>(kind==='run'?620:760)?'run':sp<(kind==='stroll'?170:130)?'stroll':'walk'; return kind; }
 if(still<.5) return 'stand'; if(still<1.8) return 'look';
 if(still<5.5) return place==='out'&&wx>JX+60?'drink':'phone'; return 'stand'; }

/* ── going somewhere by himself. Any scroll from the visitor takes over ── */
function goTo(x,then){ shut(); auto=x; after=then||null; wake(); }
function stopAuto(){ auto=null; after=null; }
function enter(push){ if(place!=='out'||dir||after==='enter') return; if(push!==false) history.pushState({in:1},'',hash); goTo(DX,'enter'); }
function leave(){ if(place==='in'||dir>0) { shut(); stopAuto(); inn.classList.remove('on'); if(place==='in'){ place='out'; wx=DX; setLen(wx); } dir=-1; known=true; if(red){ zt=0; shopped=true; arrive(); } wake(); } else if(after==='enter') stopAuto(); }
function arrive(){ dir=0; v=0; still=0; if(zt>=1){ place='in'; setLen(ix); inn.classList.add('on'); } else { place='out'; setLen(wx); } }
function exit(){ if(location.hash===hash) history.back(); else leave(); }

/* ── tapping him ── */
function poke(){ if(dir) return; if(say.classList.contains('on')){ shut(); return; } stopAuto(); toScroll(pos()); known=true; hint.classList.remove('on'); hop=red?-1:0;
 var at=place==='in'?[['Walk around the mall',function(){ goTo(ix<700?IN[1]-120:IN[0]+120); }],['Go back outside',exit]]:[[wx<900?'Walk to Jaipur':'Walk back to Ghatkopar',function(){ goTo(wx<900?JX+120:OUT[0]+90); }],['Go inside Shoppers Stop',function(){ enter(); }]];
 say.innerHTML='<b>Where should I go?</b>'; at.forEach(function(q){ var b=document.createElement('button'); b.textContent=q[0]; b.addEventListener('click',function(){ shut(); q[1](); }); say.appendChild(b); });
 setTimeout(function(){ if(!dir&&auto===null){ say.classList.add('on'); tap.setAttribute('aria-expanded','true'); wake(); } },red?0:420); wake(); }
function shut(){ if(say.contains(document.activeElement)) tap.focus({preventScroll:true}); say.classList.remove('on'); tap.setAttribute('aria-expanded','false'); }

/* ── one frame ── */
function camera(x,w){ return clamp(x-Math.min(vw*.4,560),0,Math.max(0,w-vw)); }
function draw(dt){
 var z=smooth(zt),cam=camera(wx,WORLD),cx=DX-cam,cy=DOOR.y+DOOR.h/2,K=Math.max(vw/DOOR.w,810/DOOR.h),zm=Math.pow(K,z),cw=(zm-1)/(K-1);
 var X=mixn(cx,vw/2,cw),Y=mixn(cy,405,cw),hw=DOOR.w/2*zm,hh=DOOR.h/2*zm;
 /* outside: the camera pushes towards the door until the door is the screen */
 var t='translate3d('+n(X-DX*zm)+'px,'+n(Y-cy*zm)+'px,0) scale('+zm.toFixed(4)+')'; world.style.transform=doors.style.transform=t; world.style.visibility=doors.style.visibility=zt>=1?'hidden':'visible';
 if(zt<1&&!red) LAYERS.forEach(function(l){ if(l[3]) l.el.style.transform='translate3d('+n((cam+vw/2-l[0]-720)*l[3])+'px,0,0)'; });
 /* inside: seen through the door, then it fills the screen */
 var R=Math.max(1,vw/1440),ci=camera(ix*R,1440*R),mx=mixn(wx-cam,ix*R-ci,z),my=mixn(GROUND,694,z),px=mixn(cx,ix*R-ci,z);
 var L=Math.max(0,X-hw),T=Math.max(0,Y-hh),Rt=Math.min(vw,X+hw),rs=Math.max(.4*Math.pow(R/.4,z),(my-T)/694,(px-L)/ix,(Rt-px)/(1440-ix));
 if(zt>=1) rs=R;
 var seen=zt>0||(open>.01&&Rt>L); room.style.visibility=seen?'visible':'hidden';
 if(seen){ room.style.clipPath=zt>=1?'none':'inset('+n(T)+'px '+n(Math.max(0,vw-Rt))+'px '+n(Math.max(0,810-Y-hh))+'px '+n(L)+'px round '+n(18*zm*(1-z))+'px)'; rimg.style.transform='translate3d('+n(px-ix*rs)+'px,'+n(my-694*rs)+'px,0) scale('+rs.toFixed(4)+')'; }
 var od=smooth(clamp(open,0,1))*100; gl[0].style.transform='translateX('+n(-od)+'%)'; gl[1].style.transform='translateX('+n(od)+'%)';
 /* him */
 var h=mixn(136,150,z)*(zt>0?mixn(1,R,z):1),c=cur,prop=null; if(bl>.6) prop=name==='phone'?phone:name==='drink'?bottle:null;
 var fit=shopped?'block':'city'; if(shopped&&!prop&&name!=='wave') prop=bag;
 var body=him({fit:fit,x:0,y:0,h:h,legs:c.slice(0,4),arms:c.slice(4,8),lean:c[8],up:c[9],head:c[10],prop:prop});
 var w=Math.abs(fx)<.12?.12*(fx<0?-1:1):fx; svg.innerHTML='<g transform="translate('+n(mx)+' '+n(my)+') scale('+w.toFixed(3)+' 1)">'+body+'</g>';
 tap.style.transform='translate3d('+n(mx-38)+'px,'+n(my-146)+'px,0)'; tap.style.visibility=dir?'hidden':'visible';
 /* what he says, kept on screen */
 var top=(my-h-12)*s,sx=mx*s,W=view.clientWidth; [say,hint].forEach(function(e){ var ew=e.offsetWidth; e.style.transform='translate3d('+n(clamp(sx-ew/2,12,W-ew-12))+'px,'+n(Math.max(12,top-e.offsetHeight))+'px,0)'; });
}
var raf=0,last=0;
function tick(ts){ raf=0; var dt=last?Math.min(.05,(ts-last)/1000):.016; last=ts;
 if(dir){ zt=clamp(zt+dir*dt/1.25,0,1); if(dir<0&&zt<.5) shopped=true; v=dir*150; if(auto!==null) wx+=(DX-wx)*(1-Math.exp(-dt*7)); still=0; if(zt===0||zt===1){ auto=null; arrive(); } }
 else { var p=pos(),o=p,w;
  if(auto!==null){ var d=auto-p,a=Math.abs(d),top=a>520?860:300,step=Math.min(a,Math.max(40,Math.min(top,a*4.5))*dt); if(red) step=a; p+=(d<0?-1:1)*step; if(Math.abs(auto-p)<.5) p=auto; if(place==='in') ix=p; else wx=p; toScroll(p);
   if(after==='enter'&&Math.abs(auto-p)<80){ after=null; dir=1; if(red){ wx=DX; zt=1; auto=null; arrive(); } } else if(p===auto) auto=null; }
  else { w=want(); p+=(w-p)*(red?1:1-Math.exp(-dt*13)); if(Math.abs(w-p)<.3) p=w; if(place==='in') ix=p; else wx=p; }
  v+=((p-o)/dt-v)*(1-Math.exp(-dt*9)); if(p===o&&Math.abs(v)<12) v=0; }
 var sp=Math.abs(v); still=sp<12?still+dt:0; if(sp>=12&&!dir) face=v<0?-1:1; if(dir) face=1;
 fx=red?face:fx+clamp(face-fx,-dt*9,dt*9);
 if(hop>=0){ hop+=dt; if(hop>.95) hop=-1; }
 ph+=sp*dt/(kind==='run'?205:kind==='stroll'?66:98)*Math.PI;
 var near=place==='out'&&Math.abs(wx-DX)<240; open=clamp(open+((near||dir||zt>0||after==='enter'&&Math.abs(wx-DX)<500)?1:-1)*dt/.45,0,1); if(red) open=near?1:0;
 var nm=choose(sp); if(nm!==name){ from=cur.slice(); name=nm; bl=0; } bl=red?1:Math.min(1,bl+dt/.24); var g=target(name),e=smooth(bl); cur=g.map(function(q,i){ return mixn(from[i],q,e); }); if(hop>=0) cur[9]+=Math.max(0,Math.sin(Math.min(1,hop/.42)*Math.PI))*9;
 hint.classList.toggle('on',!known&&!dir&&still>.9);
 draw(dt);
 /* rest once nothing is left to move */
 if(still<7||dir||auto!==null||hop>=0||bl<1||fx!==face||(open>0&&open<1)) wake(); else last=0; }
function wake(){ if(!raf) raf=requestAnimationFrame(tick); }

/* ── input ── */
function takeOver(){ if(auto!==null&&!dir){ if(after==='enter'&&location.hash===hash) history.replaceState(null,'',location.pathname); stopAuto(); toScroll(pos()); } if(say.classList.contains('on')) shut(); }
addEventListener('scroll',function(){ if(auto===null&&!dir&&say.classList.contains('on')&&Math.abs(want()-pos())>3) shut(); wake(); },{passive:true});
addEventListener('wheel',takeOver,{passive:true}); addEventListener('touchmove',takeOver,{passive:true});
addEventListener('keydown',function(e){ if(e.key==='Escape'){ if(say.classList.contains('on')) shut(); else if(place==='in'||dir>0) exit(); } else if(/^(Arrow|Page|Home|End)/.test(e.key)||(e.key===' '&&e.target===document.body)) takeOver(); });
document.addEventListener('click',function(e){ if(say.classList.contains('on')&&!say.contains(e.target)&&e.target!==tap) shut(); });
tap.addEventListener('click',poke); card.addEventListener('click',function(){ enter(); }); $('out').addEventListener('click',exit);
card.addEventListener('focus',function(){ if(card.matches(':focus-visible')&&place==='out'&&!dir&&Math.abs(wx-DX)>260) goTo(DX-180); });
addEventListener('popstate',function(){ if(location.hash===hash) enter(false); else leave(); });
addEventListener('resize',function(){ size(); wake(); });
history.scrollRestoration='manual';
if(location.hash===hash){ history.replaceState(null,'',location.pathname); history.pushState({in:1},'',hash); wx=DX; zt=1; open=1; place='in'; inn.classList.add('on'); }
size(); wake();
window.__walk=function(){ return {place:place,dir:dir,zt:zt,wx:wx,ix:ix,v:v,face:face,fx:fx,name:name,auto:auto,open:open,shopped:shopped,running:!!raf}; };
}());
