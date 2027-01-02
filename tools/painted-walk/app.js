function $(i){ return document.getElementById(i); }
function clamp(v,a,b){ return v<a?a:v>b?b:v; }
function furled(h){ return '<path d="M'+n(h[0]-6)+' '+n(h[1]+6)+'L'+n(h[0]+13)+' '+n(h[1]-11)+'" stroke="'+INK+'" stroke-width="1.3" stroke-linecap="round"/><path d="M'+n(h[0]-1)+' '+n(h[1]+.5)+'L'+n(h[0]+12)+' '+n(h[1]-10.500)+'" stroke="'+INK+'" stroke-width="4.600" stroke-linecap="round"/><path d="M'+n(h[0]-1)+' '+n(h[1]+.5)+'L'+n(h[0]+12)+' '+n(h[1]-10.500)+'" stroke="#2456d6" stroke-width="3" stroke-linecap="round"/>'; }
var defs=document.createElement('div'); defs.innerHTML='<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs>'+PATS+'</defs></svg>'; document.body.prepend(defs.firstChild);

/* ── the world ── */
var PL=[{n:'Ghatkopar, Bombay',f:'bombay',x:0,w:1440},{n:'The tea hills',f:'tea',x:1320,w:2560},{n:'Pamban Bridge, Rameshwaram',f:'rain',x:3760,w:1440},{n:'Jaipur',f:'jaipur',x:5080,w:1440},{n:'Brahmatal, Uttarakhand',f:'snow',x:6400,w:2200},{n:'Marine Drive, Bombay',f:'marine',x:8480,w:1440}],TW=9920,W0=250,W1=9570,GY=690;
function climb(x){ function b(a,c){ return .5-.5*Math.cos(Math.PI*clamp((x-a)/(c-a),0,1)); } return 690-226*(b(110,1200)-b(1480,2120)); }
function gy(x){ var l=x-6400; return l>0&&l<2200?climb(l)+5:GY; }
$('wsk').innerHTML=PL.map(function(p){ return '<img class="a" src="img/'+p.f+'-sketch.webp" alt="" style="left:'+p.x+'px;width:'+p.w+'px">'; }).join('');
$('wpt').innerHTML=PL.map(function(p){ return '<img class="a" src="img/'+p.f+'.webp" alt="" style="left:'+p.x+'px;width:'+p.w+'px">'; }).join('');
function rnd(s){ return function(){ s=(s*16807)%2147483647; return (s-1)/2147483646; }; }
(function(){ /* rain and snow: behind him and behind every card */
 var r=rnd(23),a='',b='',i,x,y,l; for(i=0;i<130;i++){ x=r()*1560; y=r()*690; l=18+r()*32; var q=' stroke-width="'+n(1+r())+'" opacity="'+n(.3+r()*.5)+'"'; [0,690].forEach(function(d){ a+='<path d="M'+n(x)+' '+n(y+d)+'l'+n(-l*.28)+' '+n(l)+'"'+q+'/>'; }); }
 for(i=0;i<110;i++){ x=r()*2260; y=r()*690; l=1.3+r()*3; [0,690].forEach(function(d){ b+='<circle cx="'+n(x)+'" cy="'+n(y+d)+'" r="'+n(l)+'"/>'; }); }
 $('wfx').innerHTML='<div class="fall wt" data-x="3900" style="left:3870px;width:1230px"><i><svg width="1560" height="1380" stroke="#eef5f8" stroke-linecap="round">'+a+'</svg></i></div><div class="fall sn wt" data-x="6560" style="left:6500px;width:2010px"><i><svg width="2260" height="1380" fill="#fff">'+b+'</svg></i></div><svg class="abs" style="left:6400px;top:0" width="2200" height="810"><defs><clipPath id="trod"><rect id="trodr" x="0" y="0" width="0" height="810"/></clipPath></defs><g clip-path="url(#trod)" fill="#9db6d6">'+(function(){ var s='',i=0; for(var x=120;x<2140;x+=27,i++) s+='<ellipse cx="'+x+'" cy="'+n(climb(x)+(i%2?8:13))+'" rx="7.500" ry="3.200"/>'; return s; })()+'</g></svg>'; })();
$('habs').innerHTML=[[330,344,'01','I start from what we already know.','Policy Portfolio asks no new questions. It reads what people told us at sign-up and what they saved.'],[740,330,'02','I write the words, not only the screens.','In Share Policy, the reason to share comes from the user&rsquo;s own policy.'],[1560,330,'03','I say what the numbers can&rsquo;t prove yet.','Both CoverSure case studies name what isn&rsquo;t measured.']].map(function(q){ var y=climb(q[0]+150)-q[1]; return '<div class="hab" style="left:'+(6400+q[0])+'px;top:'+n(y)+'px;--p:200px"><i>'+q[2]+'</i><b>'+q[3]+'</b><p>'+q[4]+'</p></div>'; }).join('');
document.querySelectorAll('.hab').forEach(function(h){ var x=parseFloat(h.style.left)-6400+150,t=parseFloat(h.style.top); h.style.setProperty('--p',Math.max(0,climb(x)+6-t-h.offsetHeight)+'px'); });
var PH=[['../../../share-policy/img/el_nominee.webp','Share Policy'],['../../v2/img/pp-risk.webp','Policy Portfolio'],['../../v2/img/ss-home.webp','Shoppers Stop'],['../../v2/img/inv-flow.webp','Invesco'],['../../v2/img/kotak-deposits.webp','Kotak'],['../../v2/img/ozone.webp','ICICI Ozone'],['../../v2/img/kingdom.webp','Kingdom OTT']];
$('prints').innerHTML=PH.map(function(q,i){ var x=196+i*162,t=(x+71-130)/1222; return '<div class="ph" data-x="'+(8480+x+150)+'" style="left:'+(8480+x)+'px;top:'+n(360+184*t*(1-t))+'px;rotate:'+[-3,2,-1.5,3,-2,1.5,-2.5][i]+'deg"><span><img src="'+q[0]+'" alt=""></span><p>'+q[1]+'</p></div>'; }).join('');

/* ── walking ── */
var red=matchMedia('(prefers-reduced-motion:reduce)').matches, view=$('view'),sc=$('sc'),him$=$('him'),s=1,vw=1440,anchor=480,wx=W0,E=W0+200,v=0,ph=0,still=0,maxx=W0,cur=null,last=0,raf=0,moved=false,fit='city',splat=null,plane=false,wts=[].slice.call(document.querySelectorAll('[data-x]'));
var SHARE=2369,UMB=3290,DOOR=5345;
function size(){ s=view.clientHeight/810; vw=view.clientWidth/s; anchor=Math.min(vw*.4,560); $('walk').style.height=Math.round((W1-W0)*s+view.clientHeight)+'px'; sc.style.width=vw+'px'; sc.style.transform='scale('+s+')'; $('pw').style.width=(vw+420)+'px'; }
function want(){ return clamp(W0+(scrollY-$('walk').offsetTop)/s,W0,W1); }
var K=[[250,370],[1320,450],[2600,520],[3760,640],[4480,680],[5080,760],[5806,810],[6400,900],[7500,975],[8480,1070],[9570,1125]];
function clock(x){ for(var i=1;i<K.length-1&&K[i][0]<x;i++); var a=K[i-1],b=K[i],m=Math.round((a[1]+(b[1]-a[1])*(x-a[0])/(b[0]-a[0]))/5)*5,h=Math.floor(m/60),q=m%60; return (h>12?h-12:h)+':'+(q<10?'0':'')+q+(h>=12?' pm':' am'); }
function wear(x){ return x<1400?'city':x<3830?'south':x<5130?'rain':x<DOOR?'south':x<6470?'block':x<8545?'snow':'eve'; }
function place(x){ for(var i=PL.length-1;i>0&&x<PL[i].x+60;i--); return i; }
function ls(a,b,t){ return a.map(function(q,i){ return q+(b[i]-q)*t; }); }
var ACT=[[{nh:[39,20],head:14},phone],[{nh:[38,11],fh:[40,13],head:-3},cam(false),cam('#fff')],[{nh:[32,17],head:-10},null],[{nh:[36,9.500],head:-20},bottle],[{nh:[37,15],fh:[36,17],head:6},null],[{},null]];
function pose(pl){ var t=red?2.4:still,o=STAND,p=null,a=ACT[pl]; if(t>.35&&t<1.300) o=mix(STAND,{head:-16}); else if(t>=1.300&&t<4.200){ o=mix(STAND,a[0]); if(t>1.600&&t<4) p=a[2]&&((t>2.100&&t<2.300)||(t>3&&t<3.200)||red)?a[2]:a[1]; } return [o,p]; }
function draw(dt){
  var cam=clamp(wx-anchor,0,TW-vw), sp=Math.abs(v), pl=place(wx), f, prop=null, up=0;
  /* the paint keeps up with him, and spreads on its own when he rests */
  E=Math.max(E,wx+200); if(moved&&(still>.25||red)) { var full=cam+vw+420; if(E<full) E=red?full:Math.min(full,E+Math.max(260,(full-E)*2.200)*dt); } if(wx>W1-60) E=Math.max(E,Math.min(TW+420,E+1400*dt));
  var ex=Math.min(0,E-cam-(vw+420)); $('pw').style.transform='translate3d('+n(ex)+'px,0,0)'; $('wpt').style.transform='translate3d('+n(-cam-ex)+'px,0,0)';
  var t='translate3d('+n(-cam)+'px,0,0)'; $('wsk').style.transform=t; $('wfx').style.transform=t; $('wcd').style.transform=t;
  for(var i=0;i<wts.length;i++) wts[i].classList.toggle('on',E-110>+wts[i].dataset.x);
  $('trodr').setAttribute('width',clamp(maxx-6400-8,0,2200));
  /* how he moves */
  var end=wx>W1-6, want_=wear(wx); if(want_!==fit){ fit=want_; if(!red) splat={x:wx,t:0}; }
  if(end) f=mix(SIT,{}), cur=null;
  else if(sp<12){ var q=pose(pl),o=q[0]; prop=q[1]; if(!cur) cur={legs:STAND.legs,nh:STAND.nh,fh:STAND.fh,head:0,lean:0}; var e=red?1:1-Math.exp(-dt*9); cur={legs:ls(cur.legs,o.legs,e),nh:ls(cur.nh,o.nh,e),fh:ls(cur.fh,o.fh,e),head:cur.head+((o.head||0)-cur.head)*e,lean:cur.lean*(1-e)}; f=mix(cur,{}); }
  else { cur=null; f=gait(ph,sp>760?'run':sp<150?'stroll':'walk'); if(sp<150) f.head=-9+7*Math.sin(ph*.35); }
  if(fit==='snow'&&!end){ var sl=(gy(wx+12)-gy(wx-12))/24; f.lean=(f.lean||0)-sl*26*(v<0?-1:1); if(sp>=12){ f.nh=[39,31]; prop=pole; } }
  /* he uses the cards */
  var near=1-Math.abs(wx-SHARE)/46; if(near>0){ f.nh=[30,-2+(1-near)*26]; f.head=-22*near; prop=null; }
  var go=wx>SHARE-4&&wx<SHARE+900; if(go!==plane){ plane=go; $('plane').classList.toggle('on',go); }
  near=1-Math.abs(wx-UMB)/46; if(near>0){ f.nh=[30,1+(1-near)*24]; f.head=-20*near; prop=null; }
  $('gone').classList.toggle('on',wx>UMB);
  if(wx>UMB+20&&wx<5130){ if(fit==='rain'){ f.nh=[32,17]; prop=brolly('#2456d6'); } else if(!prop&&near<=0){ prop=furled; } }
  if(fit==='block'&&!prop) prop=bag;
  var y=gy(wx), c=him(mix(f,{fit:fit,x:wx,y:y,h:136,face:v<-12?-1:1,prop:prop,shadow:!end}));
  if(splat){ splat.t+=dt; var u=splat.t/.7; if(u>=1) splat=null; else { var C=['#2456d6','#e6267e','#ffc721','#12a05f','#ff6a1f','#8d3bd1'],g=''; for(i=0;i<14;i++){ var a=i*.449+i%3,d=(26+(i*37)%52)*(1-Math.pow(1-u,3)); g+='<circle cx="'+n(splat.x+Math.cos(a*2)*d)+'" cy="'+n(y-70+Math.sin(a*2)*d*1.100)+'" r="'+n((3+(i*5)%9)*(1-u*u))+'" fill="'+C[i%6]+'" opacity=".85"/>'; } c+=g; } }
  var km=(15*(wx-W0)/(W1-W0)), tx=clock(wx)+' · '+(end?'15':km.toFixed(1))+' km', tw=tx.length*7.600+20, ty=y-(fit==='rain'?222:end?138:160), bx=clamp(wx,cam+tw/2+8,cam+vw-tw/2-8);
  var hide=Math.min(1,Math.max(0,(Math.min(Math.abs(wx-SHARE),Math.abs(wx-UMB))-90)/60)); c+='<g transform="translate('+n(bx)+' '+n(ty)+')" opacity="'+n(hide)+'"><rect x="'+n(-tw/2)+'" y="0" width="'+n(tw)+'" height="25" rx="6" fill="#1c1a20"/><text y="17" text-anchor="middle" font-family="PP Neue Montreal,Helvetica,sans-serif" font-weight="500" font-size="14" fill="#fff">'+tx+'</text></g>';
  him$.innerHTML=c; if($('pl').textContent!==PL[pl].n) $('pl').textContent=PL[pl].n;
}
function tick(t){ raf=0; var r=view.getBoundingClientRect(); if(r.bottom<0||r.top>innerHeight){ last=0; view.classList.remove('live'); return; } view.classList.add('live'); var dt=last?Math.min(.05,(t-last)/1000):.016; last=t; var w=want(),o=wx; wx+=(w-wx)*(red?1:1-Math.exp(-dt*13)); if(Math.abs(w-wx)<.3) wx=w; var iv=(wx-o)/dt; v+=(iv-v)*(1-Math.exp(-dt*9)); if(wx===w&&Math.abs(v)<12) v=0; if(Math.abs(wx-W0)>4) moved=true; maxx=Math.max(maxx,wx); var sp=Math.abs(v); still=sp<12?still+dt:0; ph+=Math.abs(wx-o)/(sp>760?205:sp<150?66:98)*Math.PI; draw(dt); raf=requestAnimationFrame(tick); }
function wake(){ if(!raf) raf=requestAnimationFrame(tick); }
size(); addEventListener('resize',function(){ size(); wake(); }); addEventListener('scroll',wake,{passive:true}); wake();
/* the plane leaves from the Share button */
$('plane').style.left='2381px'; $('plane').style.top='566px';

/* ── what he wears, and how he moves ── */
function fig(o,t,d,w,bg){ w=w||260; return '<div><svg viewBox="0 0 '+w+' 290" aria-hidden="true">'+(bg||'')+him(mix({x:w/2-4,y:270,h:214},o))+'</svg><b>'+t+'</b><span>'+(d||'')+'</span></div>'; }
var WK=gait(1.150,'walk');
$('cast').innerHTML=fig(mix(WK,{fit:'city'}),'T-shirt and shorts','Ghatkopar')+fig(mix(WK,{fit:'south'}),'Printed shirt and lungi','Tea hills')+fig(mix(WK,{fit:'rain',h:176,nh:[32,17],prop:brolly('#2456d6')}),'Lungi folded up','Pamban Bridge, in rain')+fig(mix(WK,{fit:'block',prop:bag}),'Block-print shirt','Jaipur, from Shoppers Stop')+fig(mix(gait(1.050,'walk'),{fit:'snow',nh:[39,31],prop:pole,lean:7}),'Thermals and a puffer','Brahmatal')+fig(mix(WK,{fit:'eve'}),'Evening print','Marine Drive');
var wl='<path d="M0 224h260v10H0z" fill="#b9c4cb"/><path d="M14 234v36M70 234v36M196 234v36M246 234v36" stroke="#b9c4cb" stroke-width="8"/>', st='<path d="M20 270V246H62V222H104V198H146V174H188V150H230V126H260V270Z" fill="#e6ddcb"/>';
$('gs').innerHTML=fig(mix(gait(1.200,'stroll'),{fit:'south',head:-12}),'Strolls','You scroll slowly')+fig(mix(WK,{fit:'city'}),'Walks','Your normal pace')+fig(mix(gait(1.150,'run'),{fit:'city'}),'Runs','You scroll fast')+fig({fit:'city',x:118,y:226,h:190,legs:[70,-6,-14,-44],arms:[-46,40,44,128],lean:14,shadow:false},'Takes the stairs','At the station. Not in the walk yet','',st)+fig(mix(WK,{fit:'block',face:-1}),'Turns back','You scroll up')+
 fig({fit:'city',nh:[39,20],head:14,prop:phone},'Checks the map','Ghatkopar')+fig({fit:'south',nh:[38,11],fh:[40,13],legs:[6,2,-10,-12],head:-3,prop:cam(true)},'Takes a photo','At a case study')+fig({fit:'block',nh:[36,9.500],head:-20,prop:bottle},'Drinks water','Jaipur, in the heat')+fig({fit:'snow',nh:[37,15],fh:[36,17],head:6},'Warms his hands','Brahmatal')+
 '<div><svg viewBox="0 0 260 290" aria-hidden="true"><path d="M150 176h110v94H150z" fill="#b98a5e"/><path d="M142 166h118v12H142z" fill="#f4e3c6" stroke="#26222b"/><path d="M140 96h120V62H154z" fill="#e5484d" stroke="#26222b" stroke-width="1.500"/><path d="M168 62l-9 34M200 62l-3 34M232 62v34" stroke="#fff" stroke-width="10"/>'+him({fit:{top:'#f4ead6',sl:'short',bot:'pants',bc:'#4a4550',shoe:'#4a4550',hat:'cap'},x:218,y:262,h:176,face:-1,pack:false,nh:[37,24],shadow:false})+'<path d="M150 178h110v92H150z" fill="#b98a5e" stroke="#26222b" stroke-width="1.500"/><path d="M142 168h118v12H142z" fill="#f4e3c6" stroke="#26222b" stroke-width="1.500"/>'+him({fit:'block',x:84,y:270,h:206,nh:[38,19],prop:cup})+'</svg><b>Talks over chai</b><span>At About. Not in the walk yet</span></div>';
(function(){ var r=rnd(88),C=['#e6267e','#ffb81c','#12a05f','#2f6bff','#ff6a1f'],d=''; for(var i=0;i<26;i++) d+='<circle cx="'+n(18+r()*11)+'" cy="'+n(21+r()*19)+'" r="'+n(.7+r()*1.700)+'" fill="'+C[i%5]+'"/>'; $('holi').innerHTML=him(mix(gait(1.150,'run'),{fit:'city',x:740,y:730,h:330,nh:[37,2],fh:[14,4],head:-10,lean:4,dots:d})); })();
$('dal').innerHTML=him(mix(SIT,{fit:'eve',x:694,y:690,h:138,shadow:false,pack:false}))+him({fit:{top:'#efe6d4',sl:'long',bot:'pants',bc:'#5a4a44',shoe:'#3b2f2b',hat:'beanie'},x:902,y:656,h:140,pack:false,lean:8,nh:[38,32],fh:[36,20],shadow:false,face:-1,prop:function(h){ return '<path d="M'+n(h[0]-3)+' '+n(h[1]-18)+'L'+n(h[0]+9)+' '+n(h[1]+44)+'" stroke="#5d2f28" stroke-width="1.800"/><path d="M'+n(h[0]+10)+' '+n(h[1]+58)+'q-7-7-4-13q3-2 4 1q2-4 5-2q3 6-5 14z" fill="#a8654f" stroke="#26222b" stroke-width=".7"/>'; }});
/* places by latitude and longitude. Dots and his line only, no borders */
(function(){ var L=[['Ghatkopar',19.08,72.910,1,-20,'end'],['Matheran',18.98,73.270,0,16,'start'],['Tea hills (which?)',10.09,77.060,1,-20,'end'],['Madurai',9.930,78.120,0,0,'up'],['Pamban Bridge',9.280,79.200,1,20,'start'],['Pondicherry',11.940,79.830,0,16,'start'],['Udaipur',24.580,73.710,0,-16,'end'],['Jaipur',26.910,75.790,1,-20,'end'],['Mathura',27.490,77.670,0,16,'start'],['Delhi',28.610,77.210,0,-16,'end'],['Rishikesh',30.090,78.270,0,-16,'end'],['Brahmatal',30.150,79.600,1,20,'start'],['Srinagar',34.080,74.800,0,16,'start']];
 function X(o){ return 760+(o-76.400)*58; } function Y(a){ return 72+(34.600-a)*26; } var h='<rect width="1440" height="810" fill="#f4efe2"/>',T=[[0,2,-70],[2,4,20],[4,7,90],[7,11,-20],[11,0,30]];
 T.forEach(function(q){ var a=L[q[0]],b=L[q[1]],x1=X(a[2]),y1=Y(a[1]),x2=X(b[2]),y2=Y(b[1]),dx=x2-x1,dy=y2-y1,d=Math.hypot(dx,dy); h+='<path d="M'+n(x1)+' '+n(y1)+'Q'+n((x1+x2)/2-dy/d*q[2])+' '+n((y1+y2)/2+dx/d*q[2])+' '+n(x2)+' '+n(y2)+'" fill="none" stroke="#d6452f" stroke-width="4" stroke-linecap="round" stroke-dasharray="1 12"/>'; });
 L.forEach(function(q){ var x=X(q[2]),y=Y(q[1]),on=q[3]; h+='<circle cx="'+n(x)+'" cy="'+n(y)+'" r="'+(on?11:6)+'" fill="'+(on?SUN:'#8d8790')+'"'+(on?' stroke="#26222b" stroke-width="2.500"':'')+'/><text x="'+n(q[5]==='up'?x:x+q[4])+'" y="'+n(q[5]==='up'?y-16:y+8)+'" text-anchor="'+(q[5]==='up'?'middle':q[5])+'" font-family="PP Neue Montreal,Helvetica,sans-serif" font-weight="'+(on?700:500)+'" font-size="'+(on?27:21)+'" fill="'+(on?'#1c1a20':'#6b6872')+'">'+q[0]+'</text>'; });
 $('map').innerHTML=h+'<text x="84" y="120" font-family="PP Pangram Sans,sans-serif" font-weight="600" font-size="46" letter-spacing="-1" fill="#1c1a20">Places I&#8217;ve walked</text>'+him(mix(WK,{fit:'city',x:X(72.910)-150,y:Y(19.080)-20,h:120})); })();
