/* ── the walk ── */
function $(i){ return document.getElementById(i); }
function clamp(v,a,b){ return v<a?a:v>b?b:v; }
function sm(a,b,v){ v=clamp((v-a)/(b-a),0,1); return v*v*(3-2*v); }
var red=matchMedia('(prefers-reduced-motion:reduce)').matches,view=$('view'),sc=$('sc'),svg=$('him'),TW=9920,W0=250,W1=9570,H=250,K=H/200,SHARE=2330,UMB=3206;
var PAR={far:.06,mid:.022,near:0},LAY=[],OBJ=[];
$('world').innerHTML='<svg width="0" height="0" style="position:absolute"><defs>'+PATS+'</defs></svg>'+SC.map(function(q,i){ return '<div class="pl-c" data-i="'+i+'">'+['far','mid','near'].map(function(k){ return '<svg class="ly" data-k="'+k+'" width="'+q.w+'" height="810" viewBox="'+q.x+' 0 '+q.w+' 810">'+'<g transform="translate('+q.x+')">'+q[k].join('')+'</g></svg>'; }).join('')+'</div>'; }).join('');
document.querySelectorAll('.pl-c').forEach(function(c,i){ var q=SC[i]; q.el=c; q.show=true; c.querySelectorAll('.ly').forEach(function(l){ LAY.push({el:l,q:q,f:PAR[l.dataset.k]}); }); });
$('habs').innerHTML=[[560,'01','I start from what we already know.','Policy Portfolio asks no new questions. It reads what people told us at sign-up and what they saved.'],[1010,'02','I write the words, not only the screens.','In Share Policy, the reason to share comes from the user&rsquo;s own policy.'],[1480,'03','I say what the numbers can&rsquo;t prove yet.','Both CoverSure case studies name what isn&rsquo;t measured.']].map(function(q){ return '<div class="hab" data-x="'+(6400+q[0]+80)+'" style="left:'+(6400+q[0])+'px;top:96px"><i>'+q[1]+'</i><b>'+q[2]+'</b><p>'+q[3]+'</p></div>'; }).join('');
var PH=[['../../../share-policy/img/el_nominee.webp','Share Policy','../../../share-policy/v7/'],['../../v2/img/pp-risk.webp','Policy Portfolio','../../../?case'],['../../v2/img/ss-home.webp','Shoppers Stop','../../work/shoppers-stop/'],['../../v2/img/inv-flow.webp','Invesco','../../work/invesco/'],['../../v2/img/kotak-deposits.webp','Kotak','../../work/kotak/'],['../../v2/img/ozone.webp','ICICI Ozone','../../work/icici/'],['../../v2/img/kingdom.webp','Kingdom OTT','../../work/kingdom/']];
$('prints').innerHTML=PH.map(function(q,i){ var x=212+i*152,t=(x+64-118)/1154; return '<a class="ph" href="'+q[2]+'" data-x="'+(8480+x+120)+'" style="left:'+(8480+x)+'px;top:'+n(297+232*t*(1-t))+'px;--r:'+[-3,2,-1.500,3,-2,1.500,-2.500][i]+'deg"><span><img src="'+q[0]+'" alt=""></span><p>'+q[1]+'</p></a>'; }).join('');
/* ink frames round the cards, signs and photos */
function frame(el,w,h,r,o){ var p=[[r,0],[w-r,0],[w-r*.3,r*.3],[w,r],[w,h-r],[w-r*.3,h-r*.3],[w-r,h],[r,h],[r*.3,h-r*.3],[0,h-r],[0,r],[r*.3,r*.3],[r,0]]; el.insertAdjacentHTML('beforeend','<svg class="fr o" aria-hidden="true" style="--d:1s">'+L(p,o)+'</svg>'); }
document.querySelectorAll('.k').forEach(function(e){ frame(e,e.offsetWidth,e.offsetHeight,24,{w:3.800,g:240}); });
document.querySelectorAll('.hab').forEach(function(e){ var w=e.offsetWidth,h=e.offsetHeight,x=e.offsetLeft-6400,s=''; frame(e,w,h,18,{w:3.400,g:170}); var a=x+w/2,top=96+h,b=climb(a)+4; e.querySelector('svg').insertAdjacentHTML('beforeend',L([[w/2-4,h],[w/2-4,h+b-top]],{w:3.400})+L([[w/2+4,h],[w/2+4,h+b-top]],{w:3.400})); });
document.querySelectorAll('.ph').forEach(function(e){ frame(e,128,e.offsetHeight,2,{w:2.600,g:120}); e.querySelector('svg').insertAdjacentHTML('beforeend','<path d="M58-9h12v16H58z" fill="#ffc52e" stroke="#17151a" stroke-width="2.400" stroke-linejoin="round"/>'); });
/* rain and snow */
(function(){ var r=rnd(23),a='',b='',i,x,y,l; for(i=0;i<84;i++){ x=r()*1500; y=r()*742; l=20+r()*34; [0,742].forEach(function(d){ a+='<path d="M'+n(x)+' '+n(y+d)+'l'+n(-l*.24)+' '+n(l)+'" stroke-width="'+(r()<.5?3:2.200)+'" stroke="'+(r()<.45?'#fffdf8':'#4d6b86')+'"/>'; }); } for(i=0;i<90;i++){ x=r()*2120; y=r()*742; l=2.200+r()*3.600; [0,742].forEach(function(d){ b+='<circle cx="'+n(x)+'" cy="'+n(y+d)+'" r="'+n(l)+'"/>'; }); }
 $('wfx').innerHTML='<div class="fall" data-x="3900" style="left:3800px;width:1330px"><i><svg width="1500" height="1484" stroke-linecap="round">'+a+'</svg></i></div><div class="fall sn" data-x="6560" style="left:6420px;width:2060px"><i><svg width="2120" height="1484" fill="#fffdf8">'+b+'</svg></i></div>'; })();
document.querySelectorAll('.o,.k,.hab,.ph,.fall').forEach(function(e){ var p=e.closest('[data-x]'); OBJ.push({el:e,x:+(e.dataset.x||p.dataset.x),on:false,fall:e.classList.contains('fall')}); });
OBJ.sort(function(a,b){ return a.x-b.x; });

var s=1,vw=1440,wx=W0,v=0,ph=.02,idle=0,m=0,front=W0+300,maxx=W0,cam=0,last=0,raf=0,face=1,turn=1,cur=STAND.slice(),fit='city',ink=-1,wave=-1,fly=-1,lastPl=-1,seen=false;
function size(){ s=view.clientHeight/810; vw=view.clientWidth/s; $('walk').style.height=Math.round((W1-W0)*s+view.clientHeight)+'px'; sc.style.width=vw+'px'; sc.style.transform='scale('+s+')'; var h=$('hint'); h.style.left=(96*s-0)+'px'; h.style.top=(470*s)+'px'; var c=clamp(W0-Math.min(vw*.4,560),0,TW); $('hi').className=vw<620?'abs sm':'abs'; $('hi').style.left=vw<620?n(c+20)+'px':''; if(vw<620) h.style.cssText='left:20px;right:20px;top:'+Math.round(430*s)+'px'; }
function want(){ return clamp(W0+(scrollY-$('walk').offsetTop)/s,W0,W1); }
var CK=[[250,370],[1440,450],[2600,520],[3760,640],[4480,680],[5080,760],[5806,810],[6400,900],[7500,975],[8480,1070],[9570,1125]];
function clock(x){ for(var i=1;i<CK.length-1&&CK[i][0]<x;i++); var a=CK[i-1],b=CK[i],t=Math.round((a[1]+(b[1]-a[1])*(x-a[0])/(b[0]-a[0]))/5)*5,h=Math.floor(t/60),q=t%60; return (h>12?h-12:h)+':'+(q<10?'0':'')+q+(h>=12?' pm':' am'); }
function wear(x){ return x<1410?'city':x<3800?'south':x<5110?'rain':x<5500?'south':x<6430?'block':x<8520?'snow':'eve'; }
function where(x){ for(var i=SC.length-1;i>0&&x<SC[i].x+20;i--); return i; }
var IDLE=[['phone',phone],['photo',camera,flash],['brolly',brolly],['drink',bottle],['warm',null],['look',null]];
/* his shadow is long in the morning and evening, short at noon */
var SHADE=[['#eeb79c',-150],['#c98f68',-60],null,['#d8a566',-26],['#c3d5ee',-110],['#cfae9f',-170]];
function shadow(i,y){ var q=SHADE[i]; if(!q) return ''; var d=q[1]; return '<path transform="translate('+n(wx)+' '+n(y)+')" d="'+curve([[-20,1],[24,1],[20+d*.45,16],[d*.95,30],[d*1.150-10,33],[d*1.100-26,28],[d*.6-22,14]],true)+'" fill="'+q[0]+'"/>'; }
function plane(t){ /* the policy he sends: a paper plane and its dashed line */
 var X=SHARE+44,Y=494; function at_(u){ return [X+u*300+26*Math.sin(u*8),Y-390*Math.pow(u,.8)+30*Math.sin(u*8)]; } var d='',i,e=Math.min(1,t/2.400),q=at_(e),p=at_(Math.max(0,e-.01)),a=Math.atan2(q[1]-p[1],q[0]-p[0])/R; for(i=0;i<46;i++){ var u=i/46; if(u>e-.03||u<e-.62) continue; var A=at_(u),B=at_(u+.011); d+='M'+n(A[0])+' '+n(A[1])+'L'+n(B[0])+' '+n(B[1]); }
 return '<g opacity="'+n(1-sm(2.300,3,t))+'"><path d="'+d+'" class="l" stroke-width="3"/><g transform="translate('+n(q[0])+' '+n(q[1])+') rotate('+n(a)+')"><path d="M26 0L-20-15-10 0-20 15z" fill="#fffdf8" stroke="#fffdf8" stroke-width="9" stroke-linejoin="round"/><path d="M26 0L-20-15-10 0-20 15z" fill="#fffdf8"/><path d="M26 0L-10 0-20 15z" fill="#bcd0ff"/><path d="M26 0L-20-15-10 0-20 15zM26 0H-10" class="l" stroke-width="3"/></g></g>'; }
function steps(){ /* footprints, only where he has been */ var d=''; for(var x=6520,i=0;x<Math.min(maxx-16,8440);x+=40,i++) if(x>cam-20&&x<cam+vw+20) d+='<ellipse cx="'+x+'" cy="'+n(gy(x)+(i%2?9:15))+'" rx="9" ry="3.400"/>'; return d?'<g fill="#a9c2e6">'+d+'</g>':''; }

function draw(dt){
 var sp=Math.abs(v),i=where(wx),end=wx>W1-5,y=gy(wx),prop=null,t=red?2.400:idle;
 cam=clamp(wx-Math.min(vw*.4,560),0,Math.max(0,TW-vw));
 var tr='translate3d('+n(-cam)+'px,0,0)'; $('wcd').style.transform=tr; $('wfx').style.transform=tr;
 SC.forEach(function(q){ var show=q.x<cam+vw+260&&q.x+q.w>cam-260; if(show!==q.show){ q.show=show; q.el.style.display=show?'':'none'; } });
 LAY.forEach(function(l){ if(!l.q.show) return; var mid=cam+vw/2,c=l.q.x+l.q.w/2,off=red?0:clamp(mid-c,-1800,1800)*l.f; l.el.style.transform='translate3d('+n(l.q.x-cam+off)+'px,0,0)'; });
 /* things are drawn a little ahead of him, and the rest of the view fills in when he waits */
 var ahead=wx+Math.min(vw*.52,720),full=cam+vw+60; front=red?full:Math.max(front,Math.min(ahead,front+2600*dt)); if(idle>.15&&front<full) front=Math.min(full,front+900*dt);
 var g=0; for(var k=0;k<OBJ.length;k++){ var o=OBJ[k]; if(o.x>front) break; if(!o.on){ o.on=true; (function(e,w){ e.style.transitionDelay=''; if(red) e.classList.add('on'); else setTimeout(function(){ e.classList.add('on'); setTimeout(function(){ e.classList.add('done'); },3200); },w); })(o.el,g); g+=seen?45:70; } }
 seen=true; if(i!==lastPl){ lastPl=i; $('pl').textContent=SC[i].name; }
 /* clothes: he goes back to line, then the new colours fill in */
 var w=wear(wx); if(w!==fit&&ink<0){ ink=0; } if(ink>=0){ ink+=dt/.62; if(ink>.45&&fit!==w) fit=w; if(ink>=1||red){ ink=-1; fit=w; } } svg.style.setProperty('--co',ink<0?1:n(ink<.45?1-sm(0,.3,ink):sm(.5,1,ink)));
 /* pose: the walk, and whatever he does when he stands, blended */
 var run=sm(620,1050,sp),ease=1-sm(90,300,sp),wk=gait(ph,run,ease*(1-run)),id=STAND,A=IDLE[i],nm=null;
 if(end) id=SIT; else if(wave>=0){ id=act('wave',wave); nm='wave'; } else if(i===2){ id=act('brolly'); } else if(t>.5&&t<1.200) id=act('look'); else if(t>=1.200&&t<(red?9:5.200)){ id=act(A[0],t); nm=A[0]; }
 var near=sm(70,20,Math.abs(wx-SHARE)); m+=((sp>14&&!end?1:0)-m)*(red?1:1-Math.exp(-dt*11)); var ie=red?1:1-Math.exp(-dt*(wave>=0?16:9)); for(k=0;k<18;k++) cur[k]+=(id[k]-cur[k])*ie; cur[17]=id[17];
 var P=cur.map(function(c,j){ return lerp(c,wk[j],m); }); P[17]=end?1:0;
 function arm(name,q){ var a=act(name); P[9]=lerp(P[9],a[9],q); P[10]=lerp(P[10],a[10],q); }
 if(fit==='rain'&&wx>UMB){ arm('brolly',.98); prop=brolly; }
 else if(fit==='snow'&&m>.3){ arm('pole',.9); P[9]+=7*Math.sin(ph*2*Math.PI)*m; prop=pole; P[8]+=(gy(wx-20)-gy(wx+20))*.22*face; }
 else if(near>0){ arm('press',near); P[13]=lerp(P[13],-14,near); }
 else if(wx>UMB-60&&wx<3800){ var u=sm(60,10,Math.abs(wx-UMB)); arm('press',u); if(wx>UMB) prop=furled; }
 else if(nm&&nm!=='wave'){ prop=A[1]; if(A[2]&&((t>2.200&&t<2.360)||(t>3.300&&t<3.460))) prop=A[2]; }
 else if(fit==='block'){ prop=bag; P[9]=lerp(P[9],0,.5); P[10]=lerp(P[10],6,.5); } else if(end) prop=chai; else if(ease>.5&&m>.4) arm('strap',(ease-.5)*2*m);
 if(nm&&prop&&m>.6&&prop!==pole) prop=null;
 $('gone').classList.toggle('on',wx>UMB);
 if(wx>SHARE&&fly<0&&wx<SHARE+500&&v>0) fly=0; if(wx<SHARE-10) fly=-1; var extra=''; if(fly>=0&&fly<3){ fly+=dt; if(!red) extra=plane(fly); }
 var hop=wave>=0&&wave<.42?Math.sin(wave/.42*Math.PI)*16:0;
 var c=steps()+shadow(i,y)+man({fit:fit,pose:P,x:wx,y:y-hop,h:H,face:face,turn:Math.max(.14,Math.abs(turn)),prop:prop});
 if(ink>=0){ var z=''; for(k=0;k<10;k++){ var an=k/10*Math.PI*2+.3,r0=96+ink*56,r1=r0+18*(1-ink); z+='M'+n(wx+r0*.62*Math.cos(an))+' '+n(y-126+r0*1.150*Math.sin(an))+'L'+n(wx+r1*.62*Math.cos(an))+' '+n(y-126+r1*1.150*Math.sin(an)); } c+='<path d="'+z+'" class="l" stroke-width="3" opacity="'+n(1-ink)+'"/>'; }
 var tx=clock(wx)+' · '+(end?'15':(15*(wx-W0)/(W1-W0)).toFixed(1))+' km',tw=tx.length*7.300+20,ty=y-(prop===brolly?318:end?226:292),bx=clamp(wx,cam+tw/2+10,cam+vw-tw/2-10),hide=Math.min(1,Math.max(sm(90,150,Math.abs(wx-SHARE)),0),sm(90,150,Math.abs(wx-UMB))); if(wx>1440&&wx<3760||i===3&&wx<5860) ty=Math.max(ty,512); var under=ty>=512; if(under){ ty=GY+22; }
 c+='<g transform="translate('+n(bx)+' '+n(ty)+')" opacity="'+n(maxx-W0<30?0:under?1:hide)+'"><rect x="'+n(-tw/2)+'" width="'+n(tw)+'" height="26" rx="13" fill="#17151a"/><text y="17.500" text-anchor="middle" font-family="PP Neue Montreal,Helvetica,sans-serif" font-weight="500" font-size="13.500" fill="#fffdf8">'+tx+'</text></g>';
 svg.innerHTML=c+extra; $('tap').style.transform='translate3d('+n(wx-48)+'px,'+n(y-244)+'px,0)';
}
function furled(c){ var p=c.H(0,6),a=[[p[0]-3,p[1]+24],[p[0]-5,p[1]-18],[p[0],p[1]-46],[p[0]+5,p[1]-18],[p[0]+3,p[1]+24]]; c.part(poly(a),'#2456d6',c.pen(a.concat([a[0]]),[[.3,.34]],1)); c.stroke('M'+n(p[0])+' '+n(p[1]+24)+'v10q0 6-6 5M'+n(p[0])+' '+n(p[1]-46)+'v-8',c.line); }
furled.under=1;
function tick(ts){ raf=0; var b=view.getBoundingClientRect(),vis=b.bottom>0&&b.top<innerHeight; view.classList.toggle('live',vis); if(!vis){ last=0; return; } var dt=last?Math.min(.05,(ts-last)/1000):.016; last=ts; var w=want(),o=wx; wx+=(w-wx)*(red?1:1-Math.exp(-dt*11)); if(Math.abs(w-wx)<.3) wx=w; v+=((wx-o)/dt-v)*(1-Math.exp(-dt*9)); if(wx===w&&Math.abs(v)<14) v=0; maxx=Math.max(maxx,wx);
 var sp=Math.abs(v); idle=sp<14?idle+dt:0; if(sp>=14) face=v<0?-1:1; turn+=clamp(face-turn,-dt*11,dt*11); if(wave>=0){ wave+=dt; if(wave>1.500||sp>60) wave=-1; } if(Math.abs(wx-W0)>30) $('hint').classList.add('off');
 var run=sm(620,1050,sp),ease=1-sm(90,300,sp),st=lerp(lerp(STRIDE[1],STRIDE[0],ease),STRIDE[2],run)*K; ph+=(wx-o)*(face<0?-1:1)/st; draw(red?1:dt); raf=requestAnimationFrame(tick); }
function wake(){ if(!raf) raf=requestAnimationFrame(tick); }
$('tap').addEventListener('click',function(){ wave=0; });
/* keyboard: he walks to whatever has focus */
$('wcd').addEventListener('focusin',function(e){ var f=e.target; view.scrollLeft=view.scrollTop=0; if(f.id==='tap'||!f.matches(':focus-visible')) return; var r=f.getBoundingClientRect(); view.scrollLeft=0; var x=cam+(r.left+Math.min(r.width,400)/2)/s; scrollTo(0,$('walk').offsetTop+(clamp(x,W0,W1)-W0)*s); });
size(); addEventListener('resize',function(){ size(); wake(); }); addEventListener('scroll',wake,{passive:true}); wake();

/* ── close up ── */
function fig(h,t,d){ return '<div><svg viewBox="0 0 220 330" aria-hidden="true">'+h+'</svg><b>'+t+'</b><span>'+d+'</span></div>'; }
var CAST=[['city','T-shirt and shorts','Ghatkopar'],['south','Printed shirt and lungi','Tea hills'],['rain','Lungi folded up','Pamban Bridge, in rain'],['block','Block-print shirt','Jaipur, from Shoppers Stop'],['snow','Thermals and a puffer','Brahmatal'],['eve','Evening print','Marine Drive']];
$('cast').innerHTML=CAST.map(function(q){ return fig('',q[1],q[2]); }).join('');
$('gs').innerHTML=[['city','phone','Checks the map','Ghatkopar',phone],['south','photo','Takes a photo','At a case study',flash],['block','drink','Drinks water','Jaipur, in the heat',bottle],['snow','warm','Warms his hands','Brahmatal'],['eve','sit','Sits with a chai','Marine Drive, at 15 km',chai]].map(function(q){ return fig((q[1]==='sit'?'<path d="M-4 237.500h122v77H-4z" fill="#e3c9c6"/><path d="M-4 236h122M116 236v78" class="l" stroke-width="4"/>':'')+'<path d="M-4 315h228" class="l" stroke-width="4" stroke-dasharray="150 9 52 9"/>'+man({fit:q[0],pose:q[1]==='sit'?SIT:act(q[1]),x:q[1]==='sit'?78:100,y:314,h:280,prop:q[4]}),q[2],q[3]); }).join('');
var casts=[].slice.call($('cast').querySelectorAll('svg'));
function strut(){ var r=$('cast').getBoundingClientRect(); if(r.bottom<-100||r.top>innerHeight+100) return; casts.forEach(function(e,i){ var q=CAST[i],rn=q[0]==='rain',p=gait((red?0:scrollY/230)+i*.13+.02,0,0),a; if(rn){ a=act('brolly'); p[9]=a[9]; p[10]=a[10]; } e.innerHTML='<path d="M-4 315h228" class="l" stroke-width="4" stroke-dasharray="120 9 70 9" stroke-dashoffset="'+n(red?0:scrollY/230*150*1.400+i*40)+'"/>'+man({fit:q[0],pose:p,x:108,y:314,h:rn?250:280,prop:rn?brolly:q[0]==='block'?bag:null}); }); }
addEventListener('scroll',strut,{passive:true}); strut();
